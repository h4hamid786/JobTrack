import { Link } from "react-router-dom";
import "../assets/Footer.css";

function Footer() {
  return (
    <footer className="public-footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>JobTrack</h2>
          <p>
            Your personal job application tracker.
            Organize your applications, track interview
            progress, and stay focused on your career goals.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-features">
          <h3>Features</h3>
          <p>Track Applications</p>
          <p>Manage Interviews</p>
          <p>Monitor Job Status</p>
          <p>Organize Your Career</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} JobTrack.
          All rights reserved.
        </p>
        <p>Built to make your job search easier.</p>
      </div>

    </footer>
  );
}

export default Footer;
