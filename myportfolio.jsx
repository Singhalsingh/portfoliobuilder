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
      <main className="mp-page">
        <section className="mp-empty">
          <h1>My Portfolio</h1>
          <p>You have not created a portfolio yet.</p>
          <Link className="mp-button" to="/templates">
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
    <main className="mp-page">
      <nav className="mp-navbar">
        <Link to="/" className="mp-logo">
          PortfoBuild
        </Link>

        <div>
          <Link to="/editor">Edit Portfolio</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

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

      <section className="mp-section">
        <h2>
          About <span>Me</span>
        </h2>
        <p>{portfolio.about || "No introduction added yet."}</p>
      </section>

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
            <p>No skills added yet.</p>
          )}
        </div>
      </section>

      <section className="mp-section">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="mp-projects">
          {projects.length ? (
            projects.map((project, index) => (
              <article key={`${project}-${index}`}>
                <h3>{project.split(" - ")[0]}</h3>
                <p>{project}</p>
              </article>
            ))
          ) : (
            <p>No projects added yet.</p>
          )}
        </div>
      </section>

      <section className="mp-section mp-contact">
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

      <footer className="mp-footer">
        © {new Date().getFullYear()} {portfolio.name || "My Portfolio"}
      </footer>
    </main>
  );
}

export default MyPortfolio;