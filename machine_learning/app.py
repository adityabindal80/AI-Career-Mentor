from flask import Flask, request, jsonify
import os
import pickle
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ---------- Load trained model ----------
def load_pickle(path):
    with open(path, "rb") as f:
        return pickle.load(f)

try:
    job_model = load_pickle("model/job_match_model.pkl")
    vectorizer = load_pickle("model/vectorizer.pkl")
    print("✔ Loaded job model and vectorizer")
except Exception as e:
    print("❌ ERROR loading model:", e)
    job_model = None
    vectorizer = None


@app.route("/")
def home():
    return jsonify({"message": "ML API running 🚀"})



# NEW imports
import pandas as pd
import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity


# ---------- Load embedding model ----------
embedder = SentenceTransformer("all-MiniLM-L6-v2")  # fast + strong

# ---------- Load roles dataset ----------
ROLES_CSV = "model/job_roles.csv"
roles_df = pd.read_csv(ROLES_CSV)

# Precompute role embeddings (for speed)
roles_text = roles_df["skills"].fillna("").tolist()
roles_emb = embedder.encode(roles_text, normalize_embeddings=True)



@app.route("/predict_job", methods=["POST"])
def predict_job():
    data = request.get_json() or {}
    user_text = (data.get("skill", "") or "").strip()

    if not user_text:
        return jsonify({"error": "No skill provided"}), 400

    # Embed user input
    user_emb = embedder.encode([user_text], normalize_embeddings=True)

    # Similarity with each role
    sims = cosine_similarity(user_emb, roles_emb)[0]  # shape: (num_roles,)
    top_idx = np.argsort(sims)[::-1][:3]

    # Build response with skill gaps
    user_skills_set = set([s.strip().lower() for s in user_text.replace(",", " ").split() if s.strip()])

    results = []
    for i in top_idx:
        role = roles_df.iloc[i]["role"]
        role_skills = set([s.strip().lower() for s in str(roles_df.iloc[i]["skills"]).split() if s.strip()])
        missing = sorted(list(role_skills - user_skills_set))[:8]  # limit 8

        results.append({
            "role": role,
            "confidence": float(round(sims[i] * 100, 2)),  # %
            "missing_skills": missing
        })

    return jsonify({
        "top_roles": results,
        "best_role": results[0]["role"]
    })




# ---------- Skill Recommendation (smart fallback rules) ----------
class DummySkillModel:
    def recommend(self, skills):
        # Normalize input
        if isinstance(skills, str):
            skills = [skills]
        skills = [str(s).strip().lower() for s in (skills or []) if str(s).strip()]

        rec = []

        def add(items):
            for x in items:
                if x not in rec:
                    rec.append(x)

        # Java track
        if "java" in skills:
            add(["DSA (Java)", "OOP", "Spring Boot", "Hibernate/JPA", "REST APIs", "MySQL", "Git", "JUnit"])

        # Web track
        if any(s in skills for s in ["javascript", "js"]):
            add(["React", "Node.js", "Express", "TypeScript", "MongoDB", "REST APIs", "Git"])

        # Python track
        if "python" in skills:
            add(["DSA (Python)", "Flask/FastAPI", "SQL", "Pandas", "NumPy", "Git"])

        # ML track
        if any(s in skills for s in ["ml", "machine learning", "ai", "deep learning"]):
            add(["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow/PyTorch", "Model Evaluation", "Projects"])

        # Cloud track
        if any(s in skills for s in ["cloud", "aws", "azure", "gcp"]):
            add(["Linux", "Networking", "Docker", "CI/CD", "AWS (EC2/S3/IAM)", "Monitoring"])

        # If nothing matched
        if not rec:
            add(["DSA", "OOP", "Projects", "Git", "SQL", "Resume + Interview Prep"])

        # Remove already-known skills from recommendations
        for s in skills:
            rec = [r for r in rec if r.lower() != s]

        return rec


skill_model_path = "model/skill_recommender.pkl"
skill_model = load_pickle(skill_model_path) if os.path.exists(skill_model_path) else DummySkillModel()

@app.route("/recommend_skill", methods=["POST"])
def recommend_skill():
    data = request.get_json() or {}
    skills = data.get("skills", [])
    rec = skill_model.recommend(skills)
    return jsonify({"recommendations": rec})



# ---------- Resume Parser (mock) ----------
@app.route("/parse_resume", methods=["POST"])
def parse_resume():
    if "resume" not in request.files:
        return jsonify({"msg": "No file received. Use form-data key: resume"}), 400

    file = request.files["resume"]
    filename = file.filename

    return jsonify({
        "filename": filename,
        "text": f"Extracted text from {filename}",
        "skills": ["Python", "ML", "NLP"]
    })


if __name__ == "__main__":
    # ✅ Flask moved to 5001 to avoid conflict with Node backend (5000)
    app.run(host="0.0.0.0", port=5001, debug=True)
