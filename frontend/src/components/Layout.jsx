import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("user"));
      if (!stored) return navigate("/");
      setUser(stored);
    } catch {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div style={shell}>
      <Navbar user={user} />

      <main style={main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

const shell = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  background: "linear-gradient(180deg, #f6f8fb 0%, #ffffff 100%)",
  color: "#111827",
  fontFamily: "Inter, Arial, sans-serif",
};

const main = {
  width: "min(1100px, 92%)",
  margin: "22px auto 0",
  flex: 1, // 👈 pushes footer to bottom
};

export default Layout;
