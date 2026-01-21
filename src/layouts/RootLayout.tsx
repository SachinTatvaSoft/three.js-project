import { Link, Outlet, useLocation } from "react-router-dom";

export default function RootLayout() {
  const location = useLocation();

  return (
    <div className="layout-container">
      <nav className="navbar">
        <div className="logo">
          <Link to="/">ThreeJS Project</Link>
        </div>
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
          <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
