import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Editor.css";

function Editor() {
  const navigate = useNavigate();

  const [portfolio, setPortfolio] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolioDraft");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [editMode, setEditMode] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setPortfolio((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("portfolioDraft", JSON.stringify(portfolio));
    setEditMode(false);
    setMessage("Portfolio saved successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  const handlePublicPreview = () => {
    localStorage.setItem("portfolioDraft", JSON.stringify(portfolio));
    navigate("/myportfolio");
  };

  if (!portfolio) {
    return (
      <main className="editor-page">
        <div className="editor-empty">
          <h1>No Portfolio Found</h1>
          <p>Create your portfolio first to start editing.</p>

          <button
            className="editor-primary-btn"
            onClick={() => navigate("/templates")}
          >
            Choose Template
          </button>

          <button
            className="editor-secondary-btn"
            onClick={() => navigate("/form")}
          >
            Fill Portfolio Details
          </button>
        </div>
      </main>
    );
  }

  const skills = Array.isArray(portfolio.skills)
    ? portfolio.skills
    : (portfolio.skills || "")
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

  const projects = Array.isArray(portfolio.projects)
    ? portfolio.projects
    : (portfolio.projects || "")
        .split("\n")
        .map((project) => project.trim())
        .filter(Boolean);

  return (
    <main className="editor-page">
      <header className="editor-header">
        <div>
          <span className="editor-eyebrow">PORTFOLIO BUILDER</span>
          <h1>
            Portfolio <span>Editor</span>
          </h1>
          <p>Edit your details and preview your portfolio.</p>
        </div>

        <div className="editor-actions">
          <button
            className="editor-secondary-btn"
            onClick={() => navigate("/form")}
          >
            Back to Form
          </button>

          <button
            className="editor-secondary-btn"
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? "Cancel Edit" : "Edit Details"}
          </button>

          <button className="editor-primary-btn" onClick={handleSave}>
            Save Portfolio
          </button>
        </div>
      </header>

      {message && <div className="editor-success">{message}</div>}

      {/* 🛠️ Fixed: Dynamic grid layout applied inline based on editMode */}
      <section 
        className={`editor-workspace ${editMode ? "split-view" : "full-view"}`}
        style={{
          display: "grid",
          gridTemplateColumns: editMode ? "350px 1fr" : "1fr", // Jab edit mode off ho, tab single column ho jaye
          gap: "2rem",
          transition: "grid-template-columns 0.3s ease",
          width: "100%",
          maxWidth: "100%"
        }}
      >
        {editMode && (
          <aside className="editor-sidebar">
            <h2>Edit Details</h2>

            <label htmlFor="editor-name">Full Name</label>
            <input
              id="editor-name"
              name="name"
              value={portfolio.name || ""}
              onChange={handleChange}
            />

            <label htmlFor="editor-title">Professional Title</label>
            <input
              id="editor-title"
              name="title"
              value={portfolio.title || ""}
              onChange={handleChange}
            />

            <label htmlFor="editor-email">Email</label>
            <input
              id="editor-email"
              name="email"
              type="email"
              value={portfolio.email || ""}
              onChange={handleChange}
            />

            <label htmlFor="editor-about">About Me</label>
            <textarea
              id="editor-about"
              name="about"
              rows="5"
              value={portfolio.about || ""}
              onChange={handleChange}
            />

            <label htmlFor="editor-skills">Skills</label>
            <textarea
              id="editor-skills"
              name="skills"
              rows="3"
              value={skills.join(", ")}
              onChange={handleChange}
            />

            <label htmlFor="editor-projects">Projects</label>
            <textarea
              id="editor-projects"
              name="projects"
              rows="4"
              value={projects.join("\n")}
              onChange={handleChange}
            />

            <label htmlFor="editor-github">GitHub URL</label>
            <input
              id="editor-github"
              name="github"
              type="url"
              value={portfolio.github || ""}
              onChange={handleChange}
            />

            <label htmlFor="editor-linkedin">LinkedIn URL</label>
            <input
              id="editor-linkedin"
              name="linkedin"
              type="url"
              value={portfolio.linkedin || ""}
              onChange={handleChange}
            />

            <button
              className="editor-primary-btn editor-save-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>
          </aside>
        )}

        {/* 🛠️ Fixed: Made sure preview container expands to 100% width when sidebar is hidden */}
        <div 
          className="editor-preview"
          style={{
            width: "100%",
            maxWidth: "100%",
            flex: "1"
          }}
        >
          <div className="editor-preview-bar">
            <span>LIVE PREVIEW</span>
            <span className="editor-template-badge">
              {(portfolio.template || "modern").replace("-", " ")}
            </span>
          </div>

          <div 
            className="portfolio-live-preview"
            style={{
              width: "100%",
              maxWidth: "100%"
            }}
          >
            <nav className="live-portfolio-nav">
              <span className="live-portfolio-logo">
                {portfolio.name || "My Portfolio"}
              </span>

              <div>
                <a href="#live-about">About</a>
                <a href="#live-skills">Skills</a>
                <a href="#live-projects">Projects</a>
              </div>
            </nav>

            <section className="live-portfolio-hero">
              <span className="live-portfolio-label">
                WELCOME TO MY PORTFOLIO
              </span>

              <h1>
                Hi, I'm <span>{portfolio.name || "Your Name"}</span>
              </h1>

              <h2>{portfolio.title || "Your Professional Title"}</h2>

              <p>
                {portfolio.about ||
                  "Add your introduction to tell people about yourself."}
              </p>

              {portfolio.email && (
                <a
                  className="live-contact-btn"
                  href={`mailto:${portfolio.email}`}
                >
                  Contact Me
                </a>
              )}
            </section>

            <section id="live-about" className="live-portfolio-section">
              <h2>
                About <span>Me</span>
              </h2>
              <p>
                {portfolio.about || "Your about section will appear here."}
              </p>
            </section>

            <section id="live-skills" className="live-portfolio-section">
              <h2>
                My <span>Skills</span>
              </h2>

              {skills.length > 0 ? (
                <div className="live-skills-list">
                  {skills.map((skill, index) => (
                    <span key={`${skill}-${index}`}>{skill}</span>
                  ))}
                </div>
              ) : (
                <p>Add your skills in the editor.</p>
              )}
            </section>

            <section id="live-projects" className="live-portfolio-section">
              <h2>
                My <span>Projects</span>
              </h2>

              {projects.length > 0 ? (
                <div className="live-projects-list">
                  {projects.map((project, index) => (
                    <article key={`${project}-${index}`}>
                      <h3>{project.split(" - ")[0]}</h3>
                      <p>
                        {project.includes(" - ")
                          ? project.split(" - ").slice(1).join(" - ")
                          : project}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <p>Add your projects to showcase your work.</p>
              )}
            </section>

            <footer className="live-portfolio-footer">
              <p>
                {portfolio.email || "Your email"} · Built with Portfolio Builder
              </p>

              <div className="live-social-links">
                {portfolio.github && (
                  <a
                    href={portfolio.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                )}

                {portfolio.linkedin && (
                  <a
                    href={portfolio.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </footer>
          </div>
        </div>
      </section>

      <div className="editor-bottom-actions">
        <button className="editor-primary-btn" onClick={handleSave}>
          Save Portfolio
        </button>

        <button
          className="editor-secondary-btn"
          onClick={handlePublicPreview}
        >
          Open My Portfolio →
        </button>
      </div>
    </main>
  );
}

export default Editor;
