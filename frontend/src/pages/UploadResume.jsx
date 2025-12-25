// UploadResume.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UploadResume() {
  const [file, setFile] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) return navigate("/");
    setUserId(JSON.parse(user)._id);
  }, [navigate]);

  const handleFileChange = (e) => {
    setErrMsg("");
    setMsg("");
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setErrMsg("Only PDF files are supported.");
      return;
    }

    setFile(selected);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setErrMsg("");
    setMsg("");

    if (!file) {
      setErrMsg("Please select a PDF resume first.");
      return;
    }
    if (!userId) {
      setErrMsg("User not found. Please login again.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("userId", userId);

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/profile/upload-resume",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setMsg("Resume uploaded and analyzed successfully.");
      setFile(null);
      console.log(res.data);

      // ✅ Go back and force Dashboard to refetch profile
      setTimeout(() => navigate("/dashboard", { state: { refresh: true } }), 700);
    } catch (err) {
      console.log(err);
      setErrMsg(
        err?.response?.data?.msg ||
          "Error uploading resume. Please ensure backend + Flask are running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      {/* Header */}
      <div>
        <h2 style={title}>Upload Resume</h2>
        <p style={sub}>
          Upload your resume (PDF). The system extracts skills and improves job & skill recommendations automatically.
        </p>
      </div>

      {/* Upload Card */}
      <div style={card}>
        <form onSubmit={handleUpload} style={form}>
          <label style={label}>Resume File (PDF only)</label>

          {/* Upload box */}
          <label style={uploadBox}>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            {!file ? (
              <div style={uploadPlaceholder}>
                <div style={uploadIcon}>📄</div>
                <div style={uploadText}>
                  Click to select your resume <br />
                  <span style={uploadHint}>PDF format only</span>
                </div>
              </div>
            ) : (
              <div style={filePreview}>
                <div style={fileIcon}>✅</div>
                <div>
                  <div style={fileName}>{file.name}</div>
                  <div style={fileSize}>{(file.size / 1024).toFixed(1)} KB</div>
                </div>
              </div>
            )}
          </label>

          <div style={actions}>
            <button type="submit" style={primaryBtn} disabled={loading}>
              {loading ? "Uploading..." : "Upload Resume"}
            </button>

            <button
              type="button"
              style={secondaryBtn}
              onClick={() => {
                setFile(null);
                setErrMsg("");
                setMsg("");
              }}
              disabled={loading}
            >
              Clear
            </button>
          </div>

          {errMsg && <div style={errorBox}>⚠️ {errMsg}</div>}
          {msg && <div style={successBox}>✅ {msg}</div>}
        </form>
      </div>

      {/* Info */}
      <div style={note}>
        <b>How this helps:</b> Resume parsing allows the AI to understand your real skills and projects instead of relying
        only on manual input. This leads to more accurate role matching and skill recommendations.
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

const form = { display: "grid", gap: 12 };
const label = { fontWeight: 900, fontSize: 13 };

const uploadBox = {
  border: "2px dashed #d1d5db",
  borderRadius: 16,
  padding: 20,
  cursor: "pointer",
  background: "#f9fafb",
};

const uploadPlaceholder = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
};

const uploadIcon = { fontSize: 28 };
const uploadText = { fontWeight: 800, color: "#111827", textAlign: "center" };
const uploadHint = { fontSize: 12, color: "#6b7280", fontWeight: 700 };

const filePreview = {
  display: "flex",
  alignItems: "center",
  gap: 12,
};

const fileIcon = { fontSize: 22 };
const fileName = { fontWeight: 900 };
const fileSize = { fontSize: 12, color: "#6b7280" };

const actions = { display: "flex", gap: 10, marginTop: 4 };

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

export default UploadResume;
