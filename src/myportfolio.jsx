import React from "react";
import { Link } from "react-router-dom";

function MyPortfolio() {
  let portfolio = null;

  try {
    const saved = localStorage.getItem("portfolioDraft");
    portfolio = saved ? JSON.parse(saved) : null;
  } catch {
    portfolio = null;
  }

  if (!portfolio) {
    return (
      <main className="mp-page" style={{ background: "#030712", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#f3f4f6", fontFamily: "'Inter', sans-serif" }}>
        <section className="mp-empty" style={{ textAlign: "center", padding: "2rem", background: "#1f2937", borderRadius: "16px", border: "1px solid #374151" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem", color: "#38bdf8" }}>My Portfolio</h1>
          <p style={{ color: "#9ca3af", marginBottom: "1.5rem" }}>You have not created a portfolio yet.</p>
          <Link className="mp-button" to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#0ea5e9", color: "#fff", textDecoration: "none", borderRadius: "8px", fontWeight: "bold", transition: "all 0.2s" }}>
            Choose a Template
          </Link>
        </section>
      </main>
    );
  }

  const skills = Array.isArray(portfolio.skills)
    ? portfolio.skills
    : (portfolio.skills || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  const projects = Array.isArray(portfolio.projects)
    ? portfolio.projects
    : (portfolio.projects || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

  return (
    <main className="mp-page" style={{ background: "#03001e", background: "linear-gradient(135deg, #03001e 0%, #7303c0 50%, #ec38bc 100%)", minHeight: "100vh", color: "#f3f4f6", fontFamily: "'Inter', sans-serif", paddingBottom: "4rem" }}>
      {/* 🎨 Premium Stylesheet Injected Directly */}
      <style>{`
        .mp-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 5%;
          background: rgba(3, 0, 30, 0.7);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .mp-logo {
          font-size: 1.5rem;
          fontWeight: 900;
          color: #fff;
          text-decoration: none;
          background: linear-gradient(to right, #38bdf8, #ec38bc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .mp-nav-links a {
          color: #e5e7eb;
          text-decoration: none;
          margin-left: 1.5rem;
          font-weight: 500;
          transition: color 0.2s;
        }
        .mp-nav-links a:hover {
          color: #38bdf8;
        }
        .mp-hero {
          max-width: 800px;
          margin: 6rem auto 4rem auto;
          text-align: center;
          padding: 0 1.5rem;
        }
        .mp-eyebrow {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: #38bdf8;
          text-transform: uppercase;
        }
        .mp-hero h1 {
          font-size: 4rem;
          font-weight: 900;
          margin-top: 1rem;
          margin-bottom: 0.5rem;
          line-height: 1.1;
        }
        .mp-hero h1 span {
          background: linear-gradient(to right, #00f2fe, #4facfe);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .mp-hero h2 {
          font-size: 1.8rem;
          color: #ec38bc;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }
        .mp-hero p {
          font-size: 1.2rem;
          color: #d1d5db;
          line-height: 1.6;
          margin-bottom: 2rem;
        }
        .mp-button {
          display: inline-block;
          padding: 0.85rem 2rem;
          background: linear-gradient(to right, #00f2fe, #4facfe);
          color: #03001e;
          text-decoration: none;
          border-radius: 50px;
          font-weight: bold;
          box-shadow: 0 4px 20px rgba(0, 242, 254, 0.4);
          transition: all 0.3s ease;
        }
        .mp-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 25px rgba(0, 242, 254, 0.6);
        }
        .mp-section {
          max-width: 850px;
          margin: 3rem auto;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2.5rem;
          border-radius: 20px;
        }
        .mp-section h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          font-weight: bold;
          border-bottom: 2px solid rgba(255, 255, 255, 0.1);
          padding-bottom: 0.5rem;
        }
        .mp-section h2 span {
          color: #38bdf8;
        }
        .mp-section p {
          color: #e5e7eb;
          line-height: 1.7;
          font-size: 1.05rem;
        }
        .mp-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .mp-skills span {
          background: rgba(56, 189, 248, 0.15);
          color: #38bdf8;
          border: 1px solid rgba(56, 189, 248, 0.3);
          padding: 0.5rem 1.2rem;
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 500;
        }
        .mp-projects {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        .mp-projects article {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 1.5rem;
          border-radius: 12px;
          transition: transform 0.2s;
        }
        .mp-projects article:hover {
          transform: scale(1.02);
          background: rgba(255, 255, 255, 0.05);
        }
        .mp-projects h3 {
          font-size: 1.3rem;
          color: #ec38bc;
          margin-bottom: 0.5rem;
        }
        .mp-links {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          margin-top: 1.5rem;
        }
        .mp-links a {
          color: #38bdf8;
          text-decoration: none;
          font-weight: bold;
          font-size: 1.1rem;
          border: 1px solid #38bdf8;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          transition: all 0.2s;
        }
        .mp-links a:hover {
          background: #38bdf8;
          color: #03001e;
        }
        .mp-footer {
          text-align: center;
          margin-top: 5rem;
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
        }
      `}</style>

      {/* Navbar */}
      <nav className="mp-navbar">
        <Link to="/" className="mp-logo">
          PortfoBuild
        </Link>

        <div className="mp-nav-links">
          <Link to="/editor">Edit Portfolio</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mp-hero">
        <span className="mp-eyebrow">MY PROFESSIONAL PORTFOLIO</span>

        <h1>
          Hi, I'm <span>{portfolio.name || "Your Name"}</span>
        </h1>

        <h2>{portfolio.title || "Professional Title"}</h2>

        <p>{portfolio.about || "Add your professional introduction."}</p>

        {portfolio.email && (
          <a className="mp-button" href={`mailto:${portfolio.email}`}>
            Contact Me
          </a>
        )}
      </section>

      {/* About Me Section */}
      <section className="mp-section">
        <h2>
          About <span>Me</span>
        </h2>
        <p>{portfolio.about || "No introduction added yet."}</p>
      </section>

      {/* Skills Section */}
      <section className="mp-section">
        <h2>
          My <span>Skills</span>
        </h2>

        <div className="mp-skills">
          {skills.length ? (
            skills.map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))
          ) : (
            <p style={{ color: "#9ca3af" }}>No skills added yet.</p>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section className="mp-section">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="mp-projects">
          {projects.length ? (
            projects.map((project, index) => (
              <article key={`${project}-${index}`}>
                <h3>{project.split(" - ")[0]}</h3>
                <p style={{ color: "#d1d5db" }}>{project}</p>
              </article>
            ))
          ) : (
            <p style={{ color: "#9ca3af" }}>No projects added yet.</p>
          )}
        </div>
      </section>

      {/* Contact Link Section */}
      <section className="mp-section mp-contact" style={{ textAlign: "center" }}>
        <h2>Let's Connect</h2>

        <div className="mp-links">
          {portfolio.email && (
            <a href={`mailto:${portfolio.email}`}>Email</a>
          )}

          {portfolio.github && (
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}

          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mp-footer">
        © {new Date().getFullYear()} {portfolio.name || "My Portfolio"} · Built with Portfolio Builder
      </footer>
    </main>
  );
}

export default MyPortfolio;
