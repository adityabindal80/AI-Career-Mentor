import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    skills: "",
    education: "",
    interests: "",
    goal: "",
  });

  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
  const u = localStorage.getItem("user");
  if (!u) return navigate("/");

  const id = JSON.parse(u)._id;
  setUserId(id);

  // 👇 fetch existing profile
  axios
    .get(`http://localhost:5000/api/profile/${id}`)
    .then((res) => {
      if (res.data) {
        setForm({
          skills: res.data.skills || "",
          education: res.data.education || "",
          interests: res.data.interests || "",
          goal: res.data.goal || "",
        });
      }
    })
    .catch(() => {
      // no profile exists yet → create mode
    });
}, [navigate]);


  const handleChange = (e) => {
    setErrMsg("");
    setMsg("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");
    setMsg("");

    if (!form.skills || !form.education || !form.interests || !form.goal) {
      setErrMsg("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/profile", {
        userId,
        ...form,
      });

      setMsg("Profile saved successfully.");
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      console.log(err);
      setErrMsg(
        err?.response?.data?.msg ||
          "Error saving profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      {/* Header */}
      <div>
        <h2 style={title}>Create / Update Profile</h2>
        <p style={sub}>
          Your profile helps the AI understand your background and career goals.
          More detail = better recommendations.
        </p>
      </div>

      {/* Form Card */}
      <div style={card}>
        <form onSubmit={handleSubmit} style={formStyle}>
          {/* Skills */}
          <div>
            <label style={label}>Skills</label>
            <input
              type="text"
              name="skills"
              placeholder="React, Node, SQL, Python, ML"
              value={form.skills}
              onChange={handleChange}
              style={input}
            />
            <div style={help}>
              Mention technical skills, tools, or frameworks you are comfortable with.
            </div>
          </div>

          {/* Education */}
          <div>
            <label style={label}>Education</label>
            <input
              type="text"
              name="education"
              placeholder="B.Tech CSE (2022–2026)"
              value={form.education}
              onChange={handleChange}
              style={input}
            />
            <div style={help}>
              Include degree, branch, and year if possible.
            </div>
          </div>

          {/* Interests */}
          <div>
            <label style={label}>Interests</label>
            <input
              type="text"
              name="interests"
              placeholder="AI, Full Stack, Cloud, Finance"
              value={form.interests}
              onChange={handleChange}
              style={input}
            />
            <div style={help}>
              Areas you enjoy or want to explore further.
            </div>
          </div>

          {/* Goal */}
          <div>
            <label style={label}>Career Goal</label>
            <input
              type="text"
              name="goal"
              placeholder="Backend Developer at product-based company"
              value={form.goal}
              onChange={handleChange}
              style={input}
            />
            <div style={help}>
              Your long-term target role or career direction.
            </div>
          </div>

          {/* Actions */}
          <div style={actions}>
            <button type="submit" style={primaryBtn} disabled={loading}>
              {loading ? "Saving..." : "Save Profile"}
            </button>

            <button
              type="button"
              style={secondaryBtn}
              onClick={() => navigate("/dashboard")}
              disabled={loading}
            >
              Cancel
            </button>
          </div>

          {errMsg && <div style={errorBox}>⚠️ {errMsg}</div>}
          {msg && <div style={successBox}>✅ {msg}</div>}
        </form>
      </div>

      {/* Info */}
      <div style={note}>
        <b>Why this matters:</b> Your profile acts as structured input for the AI.
        It complements resume parsing and manual skill input to improve accuracy
        of job and skill recommendations.
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const page = { display: "grid", gap: 16 };

const title = { margin: 0, fontSize: 22, fontWeight: 900, color: "#111827" };
const sub = { marginTop: 6, color: "#6b7280", fontSize: 13, lineHeight: 1.6 };

const card = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 16,
  boxShadow: "0 12px 35px rgba(0,0,0,0.05)",
};

const formStyle = { display: "grid", gap: 14 };

const label = { fontWeight: 900, fontSize: 13, color: "#111827" };

const input = {
  width: "100%",
  padding: 12,
  borderRadius: 14,
  border: "1px solid #d1d5db",
  fontSize: 14,
};

const help = {
  marginTop: 4,
  fontSize: 12,
  color: "#6b7280",
  lineHeight: 1.5,
};

const actions = { display: "flex", gap: 10, marginTop: 8 };

const primaryBtn = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "none",
  cursor: "pointer",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(90deg, #4a90e2, #357ABD)",
};

const secondaryBtn = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #d1d5db",
  background: "white",
  fontWeight: 900,
  cursor: "pointer",
};

const errorBox = {
  marginTop: 6,
  padding: 12,
  borderRadius: 12,
  background: "#fff7ed",
  border: "1px solid #fed7aa",
  color: "#9a3412",
  fontWeight: 800,
  fontSize: 13,
};

const successBox = {
  marginTop: 6,
  padding: 12,
  borderRadius: 12,
  background: "#ecfdf5",
  border: "1px solid #a7f3d0",
  color: "#065f46",
  fontWeight: 800,
  fontSize: 13,
};

const note = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 14,
  fontSize: 13,
  color: "#4b5563",
  lineHeight: 1.6,
};

export default CreateProfile;
