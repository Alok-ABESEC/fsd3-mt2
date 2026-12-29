import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            LF
          </span>
          <span className="brand-text">
            <strong>Campus Lost &amp; Found</strong>
            <small>Student Portal</small>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/items" className={linkClass}>
            Browse Items
          </NavLink>
          <NavLink to="/report" className="nav-cta">
            + Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
