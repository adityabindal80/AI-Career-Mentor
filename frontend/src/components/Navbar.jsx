import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ user }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header style={navbar}>
      <div style={left}>
        <div style={logo}>AI</div>
        <div>
          <div style={title}>AI Career Mentor</div>
          <div style={sub}>Smarter career decisions</div>
        </div>
      </div>

      <nav style={center}>
        <NavLink to="/dashboard" style={({ isActive }) => (isActive ? linkActive : link)}>Dashboard</NavLink>
        <NavLink to="/job-suggestion" style={({ isActive }) => (isActive ? linkActive : link)}>Job Suggestion</NavLink>
        <NavLink to="/skill-recommendation" style={({ isActive }) => (isActive ? linkActive : link)}>Skill Reco</NavLink>
        <NavLink to="/upload-resume" style={({ isActive }) => (isActive ? linkActive : link)}>Resume</NavLink>
        <NavLink to="/profile/create" style={({ isActive }) => (isActive ? linkActive : link)}>Profile</NavLink>
      </nav>

      <div style={right}>
        {user?.name && <div style={chip}>👤 {user.name}</div>}
        <button onClick={logout} style={logoutBtn}>Logout</button>
      </div>
    </header>
  );
}

const navbar = {
  position: "sticky",
  top: 0,
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  background: "rgba(255,255,255,0.9)",
  borderBottom: "1px solid #e5e7eb",
  backdropFilter: "blur(10px)",
};

const left = { display: "flex", alignItems: "center", gap: 10 };
const logo = {
  width: 36,
  height: 36,
  borderRadius: 10,
  display: "grid",
  placeItems: "center",
  fontWeight: 900,
  color: "white",
  background: "linear-gradient(135deg, #4a90e2, #357ABD)",
};
const title = { fontWeight: 900, fontSize: 14, lineHeight: 1.1 };
const sub = { fontSize: 12, color: "#6b7280" };

const center = { display: "flex", alignItems: "center", gap: 10 };

const link = {
  textDecoration: "none",
  color: "#374151",
  padding: "8px 10px",
  borderRadius: 10,
  fontWeight: 700,
  fontSize: 13,
};

const linkActive = {
  ...link,
  background: "#eef2ff",
  color: "#1d4ed8",
};

const right = { display: "flex", alignItems: "center", gap: 10 };
const chip = {
  padding: "8px 10px",
  borderRadius: 999,
  background: "#f3f4f6",
  fontWeight: 800,
  fontSize: 13,
};

const logoutBtn = {
  padding: "8px 10px",
  borderRadius: 10,
  border: "1px solid #ef4444",
  background: "white",
  color: "#ef4444",
  fontWeight: 900,
  cursor: "pointer",
};

export default Navbar;
