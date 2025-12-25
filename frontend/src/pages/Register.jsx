import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/auth/register", form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        {/* Branding */}
        <div style={brand}>
          <div style={logo}>AI</div>
          <div>
            <div style={brandTitle}>AI Career Mentor</div>
            <div style={brandSub}>Create your account</div>
          </div>
        </div>

        <h2 style={title}>Register</h2>
        <p style={sub}>
          Create an account to start receiving AI-powered job and skill recommendations.
        </p>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
            style={input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
            style={input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={input}
          />

          <button type="submit" style={primaryBtn} disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>

          {error && <div style={errorBox}>⚠️ {error}</div>}
        </form>

        <div style={footer}>
          Already have an account?{" "}
          <Link to="/" style={link}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const page = {
  minHeight: "100vh",
  display: "grid",
  placeItems: "center",
  background: "linear-gradient(180deg, #f6f8fb 0%, #ffffff 100%)",
};

const card = {
  width: "100%",
  maxWidth: 420,
  padding: 22,
  background: "white",
  borderRadius: 20,
  border: "1px solid #e5e7eb",
  boxShadow: "0 25px 60px rgba(0,0,0,0.08)",
};

const brand = { display: "flex", alignItems: "center", gap: 10, marginBottom: 12 };
const logo = {
  width: 40,
  height: 40,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(135deg, #4a90e2, #357ABD)",
};
const brandTitle = { fontWeight: 900, fontSize: 15 };
const brandSub = { fontSize: 12, color: "#6b7280" };

const title = { margin: "10px 0 4px", fontWeight: 900 };
const sub = { margin: "0 0 16px", fontSize: 13, color: "#6b7280", lineHeight: 1.6 };

const formStyle = { display: "grid", gap: 12 };

const input = {
  padding: 12,
  borderRadius: 14,
  border: "1px solid #d1d5db",
  fontSize: 14,
};

const primaryBtn = {
  marginTop: 6,
  padding: "12px",
  borderRadius: 14,
  border: "none",
  cursor: "pointer",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(90deg, #4a90e2, #357ABD)",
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

const footer = { marginTop: 14, fontSize: 13, color: "#4b5563", textAlign: "center" };
const link = { color: "#2563eb", fontWeight: 900, textDecoration: "none" };

export default Register;
