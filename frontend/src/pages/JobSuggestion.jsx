import { useMemo, useState } from "react";
import axios from "axios";

function JobSuggestion() {
  const [features, setFeatures] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const examples = useMemo(
    () => [
      "java spring boot mysql rest api",
      "react javascript node mongodb",
      "python pandas numpy machine learning",
      "aws docker linux ci cd",
      "finance accounting excel valuation",
    ],
    []
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");
    setResult(null);

    const cleaned = features.trim();
    if (!cleaned) {
      setErrMsg("Please enter some skills or a short project description.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/ml/predict_job", {
        skill: cleaned,
      });
      setResult(res.data);
    } catch (err) {
      console.log(err);
      setErrMsg(
        err?.response?.data?.msg ||
          err?.response?.data?.error ||
          "Could not fetch job suggestions. Please ensure backend + Flask are running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={page}>
      {/* Header */}
      <div style={headerRow}>
        <div>
          <h2 style={title}>AI Job Suggestion</h2>
          <p style={sub}>
            Enter skills, tools, or a short project summary. You’ll get top roles + confidence and skill gaps.
          </p>
        </div>
      </div>

      {/* Main Card */}
      <div style={card}>
        <form onSubmit={handleSubmit} style={form}>
          <label style={label}>Your Skills / Projects</label>

          <textarea
            rows={3}
            placeholder='Example: "java spring boot mysql" or "built MERN chat app with socket.io"'
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
            style={textarea}
          />

          {/* Example chips */}
          <div style={chipWrap}>
            <span style={hint}>Try:</span>
            {examples.map((ex, i) => (
              <button
                key={i}
                type="button"
                style={chip}
                onClick={() => setFeatures(ex)}
                title="Click to use this example"
              >
                {ex}
              </button>
            ))}
          </div>

          <div style={actions}>
            <button type="submit" style={primaryBtn} disabled={loading}>
              {loading ? "Analyzing..." : "Get Job Suggestion"}
            </button>

            <button
              type="button"
              style={secondaryBtn}
              onClick={() => {
                setFeatures("");
                setResult(null);
                setErrMsg("");
              }}
              disabled={loading}
            >
              Clear
            </button>
          </div>

          {errMsg && <div style={errorBox}>⚠️ {errMsg}</div>}
        </form>
      </div>

      {/* Results */}
      {result?.top_roles?.length > 0 && (
        <div style={resultsCard}>
          <div style={resultsHeader}>
            <div>
              <div style={resultsTitle}>Top Recommended Roles</div>
              <div style={resultsSub}>Based on your input semantics (not just keyword match).</div>
            </div>
          </div>

          <div style={rolesGrid}>
            {result.top_roles.map((r, idx) => (
              <div key={idx} style={roleCard}>
                <div style={roleTop}>
                  <div style={rank}>#{idx + 1}</div>
                  <div style={roleName}>{r.role}</div>
                  <div style={confidence}>{r.confidence}%</div>
                </div>

                <div style={divider} />

                <div style={gapTitle}>Missing Skills (next steps)</div>

                {r.missing_skills?.length > 0 ? (
                  <div style={badgeWrap}>
                    {r.missing_skills.map((s, i) => (
                      <span key={i} style={badge}>
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div style={good}>✅ You already match most skills for this role.</div>
                )}
              </div>
            ))}
          </div>

          <div style={note}>
            Tip: If confidence is low, add more detail (tools, projects, degree, domain). Example: “finance + excel +
            valuation” or “react + node + socket.io”.
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Styles (matches Layout/Navbar theme) ---------- */

const page = { display: "grid", gap: 16 };

const headerRow = { display: "flex", justifyContent: "space-between", alignItems: "flex-start" };
const title = { margin: 0, fontSize: 22, fontWeight: 900, color: "#111827" };
const sub = { margin: "6px 0 0 0", color: "#6b7280", lineHeight: 1.6, fontSize: 13 };

const card = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 16,
  boxShadow: "0 12px 35px rgba(0,0,0,0.05)",
};

const form = { display: "grid", gap: 10 };
const label = { fontWeight: 900, fontSize: 13, color: "#111827" };

const textarea = {
  width: "100%",
  padding: 12,
  borderRadius: 14,
  border: "1px solid #d1d5db",
  outline: "none",
  fontSize: 14,
  lineHeight: 1.5,
  resize: "vertical",
};

const chipWrap = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 2 };
const hint = { fontSize: 12, color: "#6b7280", fontWeight: 800 };

const chip = {
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  borderRadius: 999,
  padding: "7px 10px",
  fontSize: 12,
  fontWeight: 800,
  cursor: "pointer",
  color: "#111827",
};

const actions = { display: "flex", gap: 10, marginTop: 6, flexWrap: "wrap" };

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
  cursor: "pointer",
  fontWeight: 900,
  color: "#111827",
  background: "white",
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

const resultsCard = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 16,
  boxShadow: "0 12px 35px rgba(0,0,0,0.05)",
};

const resultsHeader = { display: "flex", justifyContent: "space-between", alignItems: "flex-start" };
const resultsTitle = { fontWeight: 900, fontSize: 16 };
const resultsSub = { marginTop: 4, fontSize: 13, color: "#6b7280" };

const rolesGrid = {
  marginTop: 14,
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 12,
};

const roleCard = {
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 14,
  background: "linear-gradient(180deg, #ffffff, #f9fafb)",
};

const roleTop = { display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center" };
const rank = {
  width: 34,
  height: 34,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  background: "#eef2ff",
  color: "#1d4ed8",
  fontWeight: 900,
  fontSize: 12,
};

const roleName = { fontWeight: 900, color: "#111827" };
const confidence = { fontWeight: 900, color: "#111827" };

const divider = { height: 1, background: "#e5e7eb", margin: "12px 0" };

const gapTitle = { fontWeight: 900, fontSize: 13, color: "#111827" };
const badgeWrap = { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 };

const badge = {
  padding: "6px 10px",
  borderRadius: 999,
  border: "1px solid #e5e7eb",
  background: "white",
  fontSize: 12,
  fontWeight: 800,
  color: "#111827",
};

const good = { marginTop: 10, fontWeight: 800, color: "#065f46", fontSize: 13 };

const note = {
  marginTop: 14,
  padding: 12,
  borderRadius: 14,
  border: "1px dashed #d1d5db",
  background: "#f9fafb",
  color: "#4b5563",
  fontSize: 13,
  lineHeight: 1.6,
};

export default JobSuggestion;
