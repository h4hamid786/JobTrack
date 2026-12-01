import { NavLink } from "react-router-dom";
import "../assets/Navbar.css";

function Navbar() {
  return (
    <nav className="public-navbar">
      <div className="navbar-container">

        <NavLink to="/" className="navbar-brand">
          <span className="brand-icon">J</span>
          <span>JobTrack</span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/login" className="nav-login">
            Login
          </NavLink>
          <NavLink to="/register" className="nav-register">
            Get Started
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
