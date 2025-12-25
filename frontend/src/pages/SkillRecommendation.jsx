import { useMemo, useState } from "react";
import axios from "axios";

function SkillRecommendation() {
  // -------------------- Skill Recommendation --------------------
  const [skills, setSkills] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  // -------------------- Resume Parsing --------------------
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUploadInfo, setResumeUploadInfo] = useState(null); // { fileUrl, filename, ... }
  const [parsing, setParsing] = useState(false);
  const [parseErr, setParseErr] = useState("");
  const [parsed, setParsed] = useState(null); // whatever backend returns

  // ✅ Change these if your URLs differ
  const NODE_UPLOAD_URL = "http://localhost:5000/api/resume/upload";
  const FLASK_PARSE_URL = "http://localhost:5001/parse_resume";
  const FLASK_RECOMMEND_URL = "http://localhost:5001/recommend_skill";

  const examples = useMemo(
    () => [
      "java spring boot",
      "react javascript",
      "python data analysis",
      "finance accounting",
      "aws docker linux",
    ],
    []
  );

  // -------------------- Skill Recommend Submit --------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");
    setRecommendations([]);

    if (!skills.trim()) {
      setErrMsg("Please enter at least one skill.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(FLASK_RECOMMEND_URL, {
        skills: skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });

      setRecommendations(res.data.recommendations || []);
    } catch (err) {
      console.log(err);
      setErrMsg(
        err?.response?.data?.msg ||
          "Could not fetch recommendations. Please ensure backend + Flask are running."
      );
    } finally {
      setLoading(false);
    }
  };

  // -------------------- Resume Upload --------------------
  const onPickFile = (file) => {
    setParseErr("");
    setParsed(null);
    setResumeUploadInfo(null);
    setResumeFile(file || null);
  };

  const handleResumeUpload = async () => {
    setParseErr("");
    setParsed(null);
    setResumeUploadInfo(null);

    if (!resumeFile) {
      setParseErr("Please choose a resume PDF/DOCX first.");
      return;
    }

    try {
      setParsing(true);

      const form = new FormData();
      form.append("resume", resumeFile);

      const res = await axios.post(NODE_UPLOAD_URL, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Support multiple possible response shapes
      // Prefer: { fileUrl: "...", filename: "..." }
      const fileUrl =
        res?.data?.fileUrl ||
        res?.data?.url ||
        res?.data?.path ||
        res?.data?.resumeUrl ||
        "";
      const filename =
        res?.data?.filename || res?.data?.fileName || resumeFile.name;

      setResumeUploadInfo({ ...res.data, fileUrl, filename });
    } catch (err) {
      console.log(err);
      setParseErr(
        err?.response?.data?.msg ||
          err?.response?.data?.message ||
          "Resume upload failed. Check Node backend route + multer config."
      );
    } finally {
      setParsing(false);
    }
  };

  // -------------------- Resume Parse --------------------
  const handleParseResume = async () => {
    setParseErr("");
    setParsed(null);

    // You can parse directly from file as well, but this version uses uploaded fileUrl (cleaner)
    const fileUrl = resumeUploadInfo?.fileUrl;

    if (!fileUrl) {
      setParseErr("Upload resume first (so we get a fileUrl) then click Parse.");
      return;
    }

    try {
      setParsing(true);

      // Send fileUrl to Flask
      const res = await axios.post(FLASK_PARSE_URL, { fileUrl });

      setParsed(res.data || null);
    } catch (err) {
      console.log(err);
      setParseErr(
        err?.response?.data?.msg ||
          err?.response?.data?.message ||
          "Resume parsing failed. Ensure Flask route /parse_resume exists and is running on 5001."
      );
    } finally {
      setParsing(false);
    }
  };

  const extractedSkills = useMemo(() => {
    if (!parsed) return [];

    // Try common shapes:
    // { skills: [...] } OR { extracted: { skills: [...] } } OR { data: { skills: [...] } }
    const s =
      parsed?.skills ||
      parsed?.extracted?.skills ||
      parsed?.data?.skills ||
      parsed?.result?.skills ||
      [];

    if (Array.isArray(s)) return s.filter(Boolean);

    // if backend returns comma string
    if (typeof s === "string")
      return s
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);

    return [];
  }, [parsed]);

  const useExtractedSkills = () => {
    if (!extractedSkills.length) return;
    setSkills(extractedSkills.join(", "));
    // optional: scroll focus to skills input feel
    const el = document.getElementById("skills-input");
    if (el) el.focus();
  };

  // -------------------- Categorize recommendations --------------------
  const categorized = useMemo(() => {
    const core = recommendations.slice(0, 2);
    const next = recommendations.slice(2, 4);
    const bonus = recommendations.slice(4);
    return { core, next, bonus };
  }, [recommendations]);

  return (
    <div style={page}>
      {/* Header */}
      <div style={{ width: "100%", maxWidth: 860 }}>
        <h2 style={title}>Skill Recommendation + Resume Parsing</h2>
        <p style={sub}>
          Upload your resume to extract skills (UI first), then get a skill
          roadmap to improve job readiness.
        </p>
      </div>

      {/* Resume Parsing Card */}
      <div style={{ ...card, width: "100%", maxWidth: 860 }}>
        <div style={blockTitle}>Resume Parsing</div>
        <div style={blockSub}>
          Step 1: choose file → Step 2: upload → Step 3: parse → Step 4: use
          extracted skills.
        </div>

        {/* Upload Box */}
        <div
          style={uploadBox}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files?.[0];
            if (file) onPickFile(file);
          }}
        >
          <div style={uploadIcon}>📄</div>
          <div style={uploadText}>
            <div style={uploadTitle}>Drop your resume here</div>
            <div style={uploadHint}>PDF or DOCX • or click to browse</div>
          </div>

          <input
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            style={hiddenInput}
            onChange={(e) => onPickFile(e.target.files?.[0])}
          />

          {/* clickable overlay */}
          <button
            type="button"
            style={uploadOverlayBtn}
            onClick={() => {
              const input = document.getElementById("resume-file-input");
              if (input) input.click();
            }}
            aria-label="Browse resume"
          />
        </div>

        {/* Real hidden input with id to trigger from overlay */}
        <input
          id="resume-file-input"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          style={{ display: "none" }}
          onChange={(e) => onPickFile(e.target.files?.[0])}
        />

        {/* Selected file info */}
        <div style={fileRow}>
          <div style={fileMeta}>
            <div style={fileName}>
              {resumeFile ? resumeFile.name : "No file selected"}
            </div>
            <div style={fileSmall}>
              {resumeFile
                ? `${Math.max(1, Math.round(resumeFile.size / 1024))} KB`
                : "Select a resume to enable upload + parse"}
            </div>
          </div>

          <div style={btnRow}>
            <button
              type="button"
              style={primaryBtn}
              onClick={handleResumeUpload}
              disabled={!resumeFile || parsing}
            >
              {parsing ? "Working..." : "Upload Resume"}
            </button>

            <button
              type="button"
              style={secondaryBtn}
              onClick={handleParseResume}
              disabled={!resumeUploadInfo?.fileUrl || parsing}
              // you can still allow parse without upload if your flask accepts raw file
            >
              {parsing ? "Parsing..." : "Parse Resume"}
            </button>

            <button
              type="button"
              style={ghostBtn}
              onClick={() => {
                setResumeFile(null);
                setResumeUploadInfo(null);
                setParsed(null);
                setParseErr("");
              }}
              disabled={parsing}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Upload info */}
        {resumeUploadInfo?.fileUrl && (
          <div style={successBox}>
            ✅ Uploaded: <b>{resumeUploadInfo.filename || "resume"}</b>
            <div style={successSub}>
              File URL received (used for parsing). If your “view resume” was
              failing earlier, that’s backend static-path issue — UI is fine now.
            </div>
          </div>
        )}

        {parseErr && <div style={errorBox}>⚠️ {parseErr}</div>}

        {/* Parsed output */}
        {parsed && (
          <div style={parsedWrap}>
            <div style={parsedHeader}>
              <div>
                <div style={parsedTitle}>Parsed Resume Output</div>
                <div style={parsedSub}>
                  We’ll map this properly once your final parser/API is fixed.
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <button
                  type="button"
                  style={{
                    ...secondaryBtn,
                    opacity: extractedSkills.length ? 1 : 0.5,
                    cursor: extractedSkills.length ? "pointer" : "not-allowed",
                  }}
                  onClick={useExtractedSkills}
                  disabled={!extractedSkills.length}
                  title={
                    extractedSkills.length
                      ? "Fill skills input using extracted skills"
                      : "No skills found in parsed output"
                  }
                >
                  Use extracted skills
                </button>
              </div>
            </div>

            {/* Extracted skills chips */}
            {extractedSkills.length > 0 && (
              <div style={chipWrap}>
                {extractedSkills.slice(0, 24).map((s, i) => (
                  <span key={i} style={{ ...badge, background: "#e0e7ff" }}>
                    {s}
                  </span>
                ))}
              </div>
            )}

            {/* Raw JSON view (safe UI first) */}
            <pre style={jsonBox}>{JSON.stringify(parsed, null, 2)}</pre>
          </div>
        )}

      <div style={noteInsideCard}>
  <b>Resume Parsing Workflow:</b> This module focuses on extracting meaningful
  information from resumes such as skills, education, and experience. The
  extracted data will be structured and reused across the platform for skill
  recommendations, profile enrichment, and career insights.
</div>

      </div>

      {/* Skill Recommendation Card */}
      <div style={{ ...card, width: "100%", maxWidth: 860 }}>
        <form onSubmit={handleSubmit} style={form}>
          <div style={blockTitle}>Skill Recommendation</div>
          <div style={blockSub}>
            Enter skills separated by commas, or use extracted skills from resume
            above.
          </div>

          <label style={label}>Your Current Skills</label>

          <input
            id="skills-input"
            type="text"
            placeholder='Example: "java, spring, mysql"'
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            style={input}
            disabled={loading}
          />

          {/* Example chips */}
          <div style={chipBox}>
            <div style={chipHeader}>
              <span style={chipLabel}>Try:</span>
              <span style={chipHint}>click any example to autofill</span>
            </div>

            <div style={chipWrap}>
              {examples.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  style={chip}
                  onClick={() => setSkills(ex)}
                  disabled={loading}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          <div style={actions}>
            <button type="submit" style={primaryBtn} disabled={loading}>
              {loading ? "Analyzing..." : "Get Recommendations"}
            </button>

            <button
              type="button"
              style={secondaryBtn}
              onClick={() => {
                setSkills("");
                setRecommendations([]);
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
      {recommendations.length > 0 && (
        <div style={{ ...card, width: "100%", maxWidth: 860 }}>
          <div style={resultsTitle}>Recommended Skills Roadmap</div>
          <div style={resultsSub}>
            These are ordered suggestions — focus on core skills first.
          </div>

          <div style={sections}>
            {categorized.core.length > 0 && (
              <SkillSection
                title="Core Skills (High Priority)"
                color="#dcfce7"
                skills={categorized.core}
              />
            )}

            {categorized.next.length > 0 && (
              <SkillSection
                title="Next Skills (Medium Priority)"
                color="#e0e7ff"
                skills={categorized.next}
              />
            )}

            {categorized.bonus.length > 0 && (
              <SkillSection
                title="Bonus Skills (Nice to Have)"
                color="#fef9c3"
                skills={categorized.bonus}
              />
            )}
          </div>

          <div style={noteInsideCard}>
            <b>Tip:</b> Combine these skills with 1–2 projects. For example, if
            “Docker” is suggested, build and deploy a small app using Docker to
            strengthen your profile.
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div style={{ ...note, width: "100%", maxWidth: 860 }}>
        <b>How to use this:</b> Upload + parse your resume to auto-extract
        skills, then generate your roadmap from core → next → bonus.
      </div>
    </div>
  );
}

function SkillSection({ title, color, skills }) {
  return (
    <div style={section}>
      <div style={sectionTitle}>{title}</div>
      <div style={badgeWrap}>
        {skills.map((s, i) => (
          <span key={i} style={{ ...badge, background: color }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Styles (kept in same vibe as your existing file) ---------- */

const page = {
  display: "grid",
  gap: 16,
  placeItems: "center",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "24px",
};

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

const blockTitle = { fontWeight: 900, fontSize: 16, color: "#111827" };
const blockSub = { marginTop: 4, color: "#6b7280", fontSize: 13 };

const label = { fontWeight: 900, fontSize: 13 };

const input = {
  padding: 12,
  borderRadius: 14,
  border: "1px solid #d1d5db",
  fontSize: 14,
};

const actions = { display: "flex", gap: 10, marginTop: 4, flexWrap: "wrap" };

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

const ghostBtn = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  fontWeight: 900,
  cursor: "pointer",
  color: "#374151",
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
  marginTop: 10,
  padding: 12,
  borderRadius: 12,
  background: "#ecfdf5",
  border: "1px solid #a7f3d0",
  color: "#065f46",
  fontWeight: 800,
  fontSize: 13,
};

const successSub = {
  marginTop: 6,
  color: "#047857",
  fontWeight: 700,
  fontSize: 12,
  lineHeight: 1.5,
};

/* Upload box */
const uploadBox = {
  position: "relative",
  border: "2px dashed #d1d5db",
  borderRadius: 16,
  padding: 16,
  cursor: "pointer",
  background: "#f9fafb",
  display: "flex",
  gap: 12,
  alignItems: "center",
};

const uploadIcon = {
  width: 42,
  height: 42,
  borderRadius: 14,
  display: "grid",
  placeItems: "center",
  background: "white",
  border: "1px solid #e5e7eb",
  fontSize: 18,
};

const uploadText = { display: "grid", gap: 3 };
const uploadTitle = { fontWeight: 900, color: "#111827", fontSize: 13 };
const uploadHint = { fontSize: 12, color: "#6b7280", fontWeight: 700 };

const hiddenInput = { display: "none" };

const uploadOverlayBtn = {
  position: "absolute",
  inset: 0,
  border: "none",
  background: "transparent",
  cursor: "pointer",
};

/* File row */
const fileRow = {
  marginTop: 12,
  display: "flex",
  gap: 12,
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
};

const fileMeta = { display: "grid", gap: 2 };
const fileName = { fontWeight: 900, color: "#111827", fontSize: 13 };
const fileSmall = { fontSize: 12, color: "#6b7280", fontWeight: 700 };

const btnRow = { display: "flex", gap: 10, flexWrap: "wrap" };

/* Chips */
const chipBox = {
  border: "2px dashed #d1d5db",
  borderRadius: 16,
  padding: 16,
  cursor: "default",
  background: "#f9fafb",
  display: "grid",
  gap: 10,
};

const chipHeader = {
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: 12,
};

const chipLabel = { fontWeight: 900, color: "#111827", fontSize: 13 };
const chipHint = { fontSize: 12, color: "#6b7280", fontWeight: 700 };

const chipWrap = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
};

const chip = {
  border: "1px solid #e5e7eb",
  background: "white",
  borderRadius: 999,
  padding: "6px 10px",
  fontSize: 12,
  fontWeight: 800,
  cursor: "pointer",
  color: "#111827",
};

/* Results */
const resultsTitle = { fontWeight: 900, fontSize: 16, color: "#111827" };
const resultsSub = { marginTop: 4, color: "#6b7280", fontSize: 13 };

const sections = { display: "grid", gap: 14, marginTop: 14 };

const section = {
  border: "1px solid #e5e7eb",
  borderRadius: 14,
  padding: 12,
  background: "white",
};

const sectionTitle = { fontWeight: 900, fontSize: 14, marginBottom: 8 };

const badgeWrap = { display: "flex", gap: 8, flexWrap: "wrap" };

const badge = {
  padding: "6px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 800,
  border: "1px solid #e5e7eb",
  color: "#111827",
};

/* Parsed */
const parsedWrap = {
  marginTop: 14,
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 12,
  background: "white",
};

const parsedHeader = {
  display: "flex",
  justifyContent: "space-between",
  gap: 12,
  flexWrap: "wrap",
  alignItems: "center",
  marginBottom: 10,
};

const parsedTitle = { fontWeight: 900, fontSize: 14, color: "#111827" };
const parsedSub = { marginTop: 2, color: "#6b7280", fontSize: 12 };

const jsonBox = {
  marginTop: 10,
  background: "#0b1220",
  color: "white",
  padding: 12,
  borderRadius: 14,
  overflowX: "auto",
  fontSize: 12,
  lineHeight: 1.6,
};

const noteInsideCard = {
  marginTop: 14,
  padding: 12,
  borderRadius: 14,
  border: "1px dashed #d1d5db",
  background: "#f9fafb",
  color: "#4b5563",
  fontSize: 13,
  lineHeight: 1.6,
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

export default SkillRecommendation;
