import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div style={shell}>
      <Outlet />
    </div>
  );
}

const shell = {
  minHeight: "100vh",
  width: "100vw",
  display: "grid",
  placeItems: "center",
  background:
    "radial-gradient(circle at 20% 20%, #eef2ff, #ffffff 55%, #f6f8fb 100%)",
  padding: 16,
};

export default AuthLayout;
