import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState("");
  const location = useLocation();

  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    // small toast auto-hide
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    // on route change, close any toast
    setToast("");
  }, [location.pathname]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const val = String(email).trim();
    if (!val || !val.includes("@")) {
      setToast("Please enter a valid email.");
      return;
    }
    setEmail("");
    setToast("Subscribed! You’ll get updates soon.");
  };

  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={wrap}>
      {/* top gradient strip */}
      <div style={topStrip} />

      <div style={container}>
        {/* MAIN GRID */}
        <div style={grid}>
          {/* Brand / about */}
          <div>
            <div style={brandRow}>
              <div style={logo}>AI</div>
              <div>
                <div style={brandTitle}>AI Career Mentor</div>
                <div style={brandSub}>
                  Build your profile, parse resume, and follow a guided roadmap.
                </div>
              </div>
            </div>

            <div style={metaText}>
              Trusted dashboard for students & early professionals. Clean UX,
              accurate suggestions, and quick actions.
            </div>

            <div style={pillRow}>
              <span style={pill}>Resume Parsing</span>
              <span style={pill}>Job Matching</span>
              <span style={pill}>Skill Roadmap</span>
            </div>

            <div style={socialRow}>
              <a style={socialBtn} href="#" onClick={(e) => e.preventDefault()} aria-label="Twitter/X">
                𝕏
              </a>
              <a style={socialBtn} href="https://www.linkedin.com/in/aditya-bindal-4a709628a/?originalSubdomain=in" onClick={(e) => e.preventDefault()} aria-label="LinkedIn">
                in
              </a>
              <a style={socialBtn} href="#" onClick={(e) => e.preventDefault()} aria-label="GitHub">
                ⌂
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <div style={colTitle}>Product</div>
            <div style={linkCol}>
              <FooterLink to="/dashboard">Dashboard</FooterLink>
              <FooterLink to="/profile/create">Profile</FooterLink>
              <FooterLink to="/upload-resume">Upload Resume</FooterLink>
              <FooterLink to="/job-suggestion">Job Suggestions</FooterLink>
              <FooterLink to="/skill-recommendation">Skill Recommendation</FooterLink>
            </div>
          </div>

          {/* Resources */}
          <div>
            <div style={colTitle}>Resources</div>
            <div style={linkCol}>
              <FooterLink to="/help">Help Center</FooterLink>
              <FooterLink to="/roadmap">Roadmap Guide</FooterLink>
              <FooterLink to="/interview-prep">Interview Prep</FooterLink>
              <FooterLink to="/community">Community</FooterLink>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <div style={colTitle}>Get updates</div>
            <div style={metaText}>
              Monthly tips on skills, resume, and job trends. No spam.
            </div>

            <form onSubmit={handleSubscribe} style={formRow}>
              <input
                style={input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email"
              />
              <button style={btn} type="submit">
                Subscribe
              </button>
            </form>

            <div style={miniText}>
              By subscribing you agree to receive emails related to product updates.
            </div>

            <button style={topBtn} onClick={goTop} type="button">
              ↑ Back to top
            </button>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div style={bottom}>
          <div style={copyright}>
            © {year} AI Career Mentor. All rights reserved.
          </div>

          <div style={bottomLinks}>
           <FooterLink to="/PrivacyPolicy">Privacy</FooterLink>
            <span style={dot}>•</span>
            <FooterLink to="/Terms">Terms</FooterLink>
            <span style={dot}>•</span>
            <FooterLink to="/Security">Security</FooterLink>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && <div style={toastBox}>{toast}</div>}
    </footer>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link to={to} style={a}>
      {children}
    </Link>
  );
}

/* ---------------- Styles ---------------- */

const wrap = {
  marginTop: 50,
  position: "relative",
  background: "linear-gradient(180deg, #0b1220 0%, #070b12 100%)",
  color: "#e5e7eb",
  borderTop: "1px solid rgba(255,255,255,0.08)",
};

const topStrip = {
  height: 5,
  background: "linear-gradient(90deg, #4a90e2, #357ABD, #22c55e, #f59e0b)",
  opacity: 0.95,
};

const container = {
  width: "min(1100px, 92%)",
  margin: "0 auto",
  padding: "26px 0 18px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1.3fr 1fr 1fr 1.2fr",
  gap: 18,
};

const brandRow = { display: "flex", gap: 12, alignItems: "center" };

const logo = {
  width: 44,
  height: 44,
  borderRadius: 14,
  display: "grid",
  placeItems: "center",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(135deg, #4a90e2, #357ABD)",
  boxShadow: "0 16px 40px rgba(74,144,226,0.25)",
};

const brandTitle = { fontWeight: 900, fontSize: 15, letterSpacing: 0.2 };
const brandSub = { marginTop: 3, fontSize: 12, color: "rgba(229,231,235,0.75)", lineHeight: 1.5 };

const metaText = { marginTop: 12, color: "rgba(229,231,235,0.75)", fontSize: 13, lineHeight: 1.7 };

const pillRow = { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 };
const pill = {
  padding: "6px 10px",
  borderRadius: 999,
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.05)",
  fontSize: 12,
  fontWeight: 800,
  color: "rgba(255,255,255,0.9)",
};

const socialRow = { display: "flex", gap: 10, marginTop: 14 };
const socialBtn = {
  width: 38,
  height: 38,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  textDecoration: "none",
  color: "rgba(255,255,255,0.92)",
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.05)",
  fontWeight: 900,
};

const colTitle = { fontWeight: 900, fontSize: 13, marginTop: 6 };
const linkCol = { marginTop: 12, display: "grid", gap: 10 };

const a = {
  textDecoration: "none",
  color: "rgba(229,231,235,0.82)",
  fontSize: 13,
  fontWeight: 700,
};

const formRow = { marginTop: 12, display: "flex", gap: 10 };
const input = {
  flex: 1,
  padding: "11px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.14)",
  background: "rgba(255,255,255,0.06)",
  color: "white",
  outline: "none",
};

const btn = {
  padding: "11px 12px",
  borderRadius: 12,
  border: "none",
  cursor: "pointer",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(90deg, #4a90e2, #357ABD)",
};

const miniText = { marginTop: 10, fontSize: 12, color: "rgba(229,231,235,0.65)", lineHeight: 1.6 };

const topBtn = {
  marginTop: 12,
  padding: "10px 12px",
  width: "fit-content",
  borderRadius: 12,
  cursor: "pointer",
  border: "1px solid rgba(255,255,255,0.14)",
  background: "rgba(255,255,255,0.05)",
  color: "rgba(255,255,255,0.92)",
  fontWeight: 900,
};

const bottom = {
  marginTop: 18,
  paddingTop: 14,
  borderTop: "1px solid rgba(255,255,255,0.10)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
  flexWrap: "wrap",
};

const copyright = { fontSize: 12, color: "rgba(229,231,235,0.7)", fontWeight: 700 };

const bottomLinks = { display: "flex", alignItems: "center", gap: 10 };
const aSmall = { ...a, fontSize: 12, fontWeight: 800 };
const dot = { color: "rgba(229,231,235,0.25)" };

const toastBox = {
  position: "fixed",
  bottom: 18,
  left: "50%",
  transform: "translateX(-50%)",
  padding: "12px 14px",
  borderRadius: 14,
  background: "rgba(17,24,39,0.95)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
  fontWeight: 900,
  zIndex: 9999,
};
