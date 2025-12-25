// Dashboard.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link, NavLink, useLocation } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const API_BASE = "http://localhost:5000";

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return navigate("/");

    const parsed = JSON.parse(storedUser);
    setUser(parsed);
    fetchProfile(parsed._id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If UploadResume navigates back with state: { refresh: true }, re-fetch profile
  useEffect(() => {
    if (location?.state?.refresh && user?._id) {
      fetchProfile(user._id);
      // Clear the state so it doesn't refetch on every re-render
      navigate(location.pathname, { replace: true, state: {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location?.state, user?._id]);

  const fetchProfile = async (userId) => {
    setLoadingProfile(true);
    try {
      const res = await axios.get(`${API_BASE}/api/profile/${userId}`);
      setProfile(res.data);
    } catch (err) {
      setProfile(null);
      console.log("No profile found yet");
    } finally {
      setLoadingProfile(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const skillBadges = useMemo(() => {
    const s = profile?.skills;
    if (!s) return [];
    return String(s)
      .split(/,|\n/)
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 10);
  }, [profile]);

  // ✅ Fix: build proper resume URL even if fileUrl already starts with "/"
  const resumeHref = useMemo(() => {
    const fileUrl = profile?.resume?.fileUrl;
    if (!fileUrl) return "";
    if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) return fileUrl;

    const cleaned = fileUrl.startsWith("/") ? fileUrl : `/${fileUrl}`;
    return `${API_BASE}${cleaned}`; // avoids http://localhost:5000//uploads...
  }, [profile]);

  return (
    <div style={shell}>
     
      {/* CONTENT */}
      <div style={container}>
        {/* HERO */}
        <div style={hero}>
          <div>
            <h1 style={heroTitle}>Your AI-powered career dashboard</h1>
            <p style={heroPara}>
              This is your all-in-one hub to build your profile, upload your resume, and get job/skill recommendations.
              The system connects your skills + goals to real career paths so you can move step-by-step.
            </p>
            <p style={heroPara}>
              Tip: For best results, keep your profile updated and upload a resume. The recommendations get stronger when
              the system has more context.
            </p>
            <div style={heroCtas}>
              <button style={primaryBtn} onClick={() => navigate("/job-suggestion")}>
                🔍 Get Job Suggestions
              </button>
              <button style={secondaryBtn} onClick={() => navigate("/skill-recommendation")}>
                🚀 Get Skill Roadmap
              </button>
            </div>
          </div>

          {/* IMAGE / ILLUSTRATION */}
          <div style={heroArt}>
            <div style={artCard}>
              <div style={artTop}>📈</div>
              <div style={artTitle}>Smart Recommendations</div>
              <div style={artText}>Role matching + skill gaps + next steps — in one place.</div>
            </div>
            <div style={artCard}>
              <div style={artTop}>📄</div>
              <div style={artTitle}>Resume Intelligence</div>
              <div style={artText}>Upload your resume and auto-extract skills to improve accuracy.</div>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div style={grid}>
          {/* PROFILE CARD */}
          <div style={card}>
            <div style={cardHeader}>
              <div>
                <div style={cardTitle}>Your Profile</div>
                <div style={cardSub}>Skills, education, interests, goals</div>
              </div>

              {!profile && !loadingProfile && (
                <Link to="/profile/create" style={smallLinkBtn}>
                  ➕ Create
                </Link>
              )}
              {profile && !loadingProfile && (
                <Link to="/profile/create" style={smallLinkBtnDark}>
                  ✏️ Edit
                </Link>
              )}
            </div>

            {loadingProfile ? (
              <div style={skeletonBox}>
                <div style={skeletonLine} />
                <div style={skeletonLine} />
                <div style={skeletonLineShort} />
              </div>
            ) : profile ? (
              <div>
                <div style={infoRow}>
                  <span style={label}>Education:</span> <span>{profile.education || "—"}</span>
                </div>
                <div style={infoRow}>
                  <span style={label}>Interests:</span> <span>{profile.interests || "—"}</span>
                </div>
                <div style={infoRow}>
                  <span style={label}>Goal:</span> <span>{profile.goal || "—"}</span>
                </div>

                <div style={{ marginTop: 14 }}>
                  <div style={label}>Top Skills</div>
                  <div style={badgeWrap}>
                    {skillBadges.length > 0 ? (
                      skillBadges.map((s, i) => (
                        <span key={i} style={badge}>
                          {s}
                        </span>
                      ))
                    ) : (
                      <span style={muted}>No skills added yet</span>
                    )}
                  </div>
                </div>

                {profile.resume?.fileUrl ? (
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={resumeBtn}
                  >
                    📄 View Resume
                  </a>
                ) : (
                  <div style={{ marginTop: 14 }}>
                    <span style={muted}>No resume uploaded yet.</span>
                  </div>
                )}
              </div>
            ) : (
              <div style={emptyState}>
                <div style={emptyTitle}>No profile found</div>
                <div style={emptyText}>
                  Create a profile to unlock better recommendations. Add skills, education, interests, and a clear goal.
                </div>
                <Link to="/profile/create" style={primaryLinkBtn}>
                  Create Profile
                </Link>
              </div>
            )}
          </div>

          {/* QUICK ACTIONS */}
          <div style={card}>
            <div style={cardHeader}>
              <div>
                <div style={cardTitle}>Quick Actions</div>
                <div style={cardSub}>Jump to important tools</div>
              </div>
            </div>

            <div style={actionGrid}>
              <ActionCard
                icon="📝"
                title="Create / Update Profile"
                desc="Tell the system your skills and goals."
                onClick={() => navigate("/profile/create")}
              />
              <ActionCard
                icon="📤"
                title="Upload Resume"
                desc="Boost accuracy using resume parsing."
                onClick={() => navigate("/upload-resume")}
              />
              <ActionCard
                icon="🔍"
                title="AI Job Suggestion"
                desc="Get top roles + confidence + missing skills."
                onClick={() => navigate("/job-suggestion")}
              />
              <ActionCard
                icon="🚀"
                title="Skill Recommendation"
                desc="Get next skills to learn for your target role."
                onClick={() => navigate("/skill-recommendation")}
              />
            </div>
          </div>
        </div>

        {/* FOOTER NOTE */}
        <div style={footerNote}>
          <div style={footerTitle}>How to use this dashboard (1 minute)</div>
          <ol style={footerList}>
            <li>Create your profile → add real skills + goal.</li>
            <li>Upload resume → system extracts skills automatically.</li>
            <li>Use Job Suggestion → choose 1 role.</li>
            <li>Use Skill Recommendation → follow the roadmap.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ icon, title, desc, onClick }) {
  return (
    <button style={actionCard} onClick={onClick} type="button">
      <div style={actionIcon}>{icon}</div>
      <div>
        <div style={actionTitle}>{title}</div>
        <div style={actionDesc}>{desc}</div>
      </div>
    </button>
  );
}

/* ---------- STYLES ---------- */

const shell = {
  minHeight: "100vh",
  background: "linear-gradient(180deg, #f6f8fb 0%, #ffffff 100%)",
  color: "#1f2937",
  fontFamily: "Inter, Arial, sans-serif",
};

const navbar = {
  position: "sticky",
  top: 0,
  zIndex: 20,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(10px)",
  borderBottom: "1px solid #e5e7eb",
};

const navLeft = { display: "flex", alignItems: "center", gap: 10 };
const brandIcon = {
  width: 36,
  height: 36,
  borderRadius: 10,
  display: "grid",
  placeItems: "center",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(135deg, #4a90e2, #357ABD)",
};
const brandTitle = { fontWeight: 800, fontSize: 14, lineHeight: 1.1 };
const brandSub = { fontSize: 12, color: "#6b7280" };

const navCenter = { display: "flex", gap: 10, alignItems: "center" };
const navLink = {
  textDecoration: "none",
  color: "#374151",
  padding: "8px 10px",
  borderRadius: 10,
  fontWeight: 600,
  fontSize: 13,
};
const navLinkActive = {
  ...navLink,
  background: "#eef2ff",
  color: "#1d4ed8",
};

const navRight = { display: "flex", gap: 10, alignItems: "center" };
const userChip = {
  padding: "8px 10px",
  borderRadius: 999,
  background: "#f3f4f6",
  fontWeight: 700,
  fontSize: 13,
};

const logoutSmallBtn = {
  padding: "8px 10px",
  borderRadius: 10,
  border: "1px solid #ef4444",
  background: "white",
  color: "#ef4444",
  fontWeight: 800,
  cursor: "pointer",
};

const container = {
  width: "min(1100px, 92%)",
  margin: "22px auto 50px",
};

const hero = {
  display: "grid",
  gridTemplateColumns: "1.3fr 1fr",
  gap: 18,
  padding: 18,
  borderRadius: 18,
  background: "white",
  border: "1px solid #e5e7eb",
  boxShadow: "0 12px 35px rgba(0,0,0,0.06)",
};

const heroTitle = { margin: 0, fontSize: 28, fontWeight: 900, color: "#111827" };
const heroPara = { margin: "10px 0", color: "#4b5563", lineHeight: 1.7, fontSize: 14 };

const heroCtas = { display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" };

const primaryBtn = {
  padding: "12px 14px",
  borderRadius: 12,
  border: "none",
  cursor: "pointer",
  fontWeight: 800,
  color: "white",
  background: "linear-gradient(90deg, #4a90e2, #357ABD)",
};

const secondaryBtn = {
  padding: "12px 14px",
  borderRadius: 12,
  border: "1px solid #d1d5db",
  cursor: "pointer",
  fontWeight: 800,
  color: "#111827",
  background: "white",
};

const heroArt = { display: "grid", gap: 10 };
const artCard = {
  padding: 14,
  borderRadius: 14,
  border: "1px solid #e5e7eb",
  background: "linear-gradient(180deg, #ffffff, #f9fafb)",
};
const artTop = { fontSize: 22 };
const artTitle = { fontWeight: 900, marginTop: 6 };
const artText = { marginTop: 6, color: "#6b7280", fontSize: 13, lineHeight: 1.5 };

const grid = {
  marginTop: 18,
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 18,
};

const card = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 16,
  boxShadow: "0 12px 35px rgba(0,0,0,0.05)",
};

const cardHeader = { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 };
const cardTitle = { fontWeight: 900, fontSize: 16 };
const cardSub = { fontSize: 13, color: "#6b7280", marginTop: 4 };

const smallLinkBtn = {
  textDecoration: "none",
  padding: "8px 10px",
  borderRadius: 10,
  background: "#22c55e",
  color: "white",
  fontWeight: 900,
  fontSize: 13,
};
const smallLinkBtnDark = {
  ...smallLinkBtn,
  background: "#111827",
};

const infoRow = { marginTop: 8, color: "#374151", fontSize: 14 };
const label = { color: "#6b7280", fontWeight: 800, marginRight: 6 };

const badgeWrap = { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 };
const badge = {
  padding: "6px 10px",
  borderRadius: 999,
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  fontSize: 12,
  fontWeight: 800,
  color: "#111827",
};

const muted = { color: "#9ca3af", fontSize: 13 };

const resumeBtn = {
  display: "inline-block",
  marginTop: 14,
  padding: "10px 12px",
  borderRadius: 12,
  textDecoration: "none",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(90deg, #4a90e2, #357ABD)",
};

const emptyState = { marginTop: 14, padding: 14, borderRadius: 14, background: "#f9fafb", border: "1px dashed #d1d5db" };
const emptyTitle = { fontWeight: 900 };
const emptyText = { color: "#6b7280", marginTop: 6, lineHeight: 1.6, fontSize: 13 };
const primaryLinkBtn = {
  display: "inline-block",
  marginTop: 10,
  padding: "10px 12px",
  borderRadius: 12,
  textDecoration: "none",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(90deg, #4a90e2, #357ABD)",
};

const actionGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 };

const actionCard = {
  display: "flex",
  gap: 10,
  alignItems: "flex-start",
  textAlign: "left",
  padding: 12,
  borderRadius: 14,
  border: "1px solid #e5e7eb",
  background: "white",
  cursor: "pointer",
};
const actionIcon = {
  width: 36,
  height: 36,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  background: "#f3f4f6",
  fontSize: 18,
};
const actionTitle = { color: "#000000ff", fontWeight: 900, fontSize: 13, marginTop: 2 };
const actionDesc = { color: "#6b7280", fontSize: 12, marginTop: 4, lineHeight: 1.4 };

const skeletonBox = { marginTop: 12 };
const skeletonLine = { height: 12, borderRadius: 8, background: "#eef2f7", marginTop: 10 };
const skeletonLineShort = { height: 12, width: "70%", borderRadius: 8, background: "#eef2f7", marginTop: 10 };

const footerNote = {
  marginTop: 18,
  padding: 16,
  borderRadius: 18,
  border: "1px solid #e5e7eb",
  background: "white",
};
const footerTitle = { fontWeight: 900, fontSize: 15 };
const footerList = { marginTop: 10, color: "#4b5563", lineHeight: 1.8, fontSize: 13 };

export default Dashboard;
