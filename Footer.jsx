import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Portfolio <span>Builder</span>
          </Link>

          <p>
            Build your professional identity and showcase
            your skills, projects, and achievements.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/templates">Templates</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/create">Create Portfolio</Link>
        </div>

        <div className="footer-links">
          <h3>Tools</h3>

          <Link to="/resume-builder">Resume Builder</Link>
          <Link to="/job-matcher">Job Matcher</Link>
          <Link to="/qualityscore">Portfolio Score</Link>
          <Link to="/analytics">Analytics</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Portfolio Builder.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;