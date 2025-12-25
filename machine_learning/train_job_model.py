import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
import pickle
import os

# Always resolve absolute path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model")

# Load dataset
csv_path = os.path.join(MODEL_DIR, "jobs.csv")
df = pd.read_csv(csv_path)

X = df["skill"]
y = df["job"]

# TF-IDF
vectorizer = TfidfVectorizer()
X_vec = vectorizer.fit_transform(X)

# Model
model = MultinomialNB()
model.fit(X_vec, y)

# Save PKL files
pickle.dump(model, open(os.path.join(MODEL_DIR, "job_match_model.pkl"), "wb"))
pickle.dump(vectorizer, open(os.path.join(MODEL_DIR, "vectorizer.pkl"), "wb"))

print("✔ Model trained and saved successfully")
