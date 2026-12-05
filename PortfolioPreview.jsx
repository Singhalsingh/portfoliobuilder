import React from "react";
import "./styles/protfoliopreview.css";

function PortfolioPreview({ portfolio = {} }) {
  const {
    name = "Your Name",
    title = "Developer & Problem Solver",
    about = "Write a short introduction about yourself, your skills, and your career goals.",
    skills = [],
    projects = [],
    email = "",
    github = "",
    linkedin = "",
  } = portfolio;

  const skillList = Array.isArray(skills)
    ? skills
    : skills.split(",").map((skill) => skill.trim()).filter(Boolean);

  const projectList = Array.isArray(projects) ? projects : [];

  return (
    <section className="portfolio-preview">
      <header className="preview-header">
        <a href="#preview-home" className="preview-logo">
          Portfo<span>Build</span>
        </a>

        <nav className="preview-nav">
          <a href="#preview-about">About</a>
          <a href="#preview-skills">Skills</a>
          <a href="#preview-projects">Projects</a>
        </nav>
      </header>

      <div id="preview-home" className="preview-hero">
        <p className="preview-label">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>{name}</span>
        </h1>

        <h2>{title}</h2>

        <p className="preview-about-text">{about}</p>

        <div className="preview-contact-buttons">
          {email && (
            <a href={`mailto:${email}`} className="preview-primary-btn">
              Contact Me
            </a>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="preview-secondary-btn"
            >
              GitHub
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="preview-secondary-btn"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>

      <div id="preview-about" className="preview-section">
        <h2>
          About <span>Me</span>
        </h2>
        <p>{about}</p>
      </div>

      <div id="preview-skills" className="preview-section">
        <h2>
          My <span>Skills</span>
        </h2>

        {skillList.length > 0 ? (
          <div className="preview-skills-grid">
            {skillList.map((skill, index) => (
              <div className="preview-skill-card" key={`${skill}-${index}`}>
                {skill}
              </div>
            ))}
          </div>
        ) : (
          <p className="preview-empty">
            Your skills will appear here once added.
          </p>
        )}
      </div>

      <div id="preview-projects" className="preview-section">
        <h2>
          My <span>Projects</span>
        </h2>

        {projectList.length > 0 ? (
          <div className="preview-projects-grid">
            {projectList.map((project, index) => (
              <article
                className="preview-project-card"
                key={project.id || index}
              >
                <h3>{project.title || project.name || `Project ${index + 1}`}</h3>

                <p>
                  {project.description || "Project description goes here."}
                </p>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="preview-project-link"
                  >
                    View Project →
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="preview-empty">
            Your projects will appear here once added.
          </p>
        )}
      </div>

      <footer className="preview-footer">
        <p>
          © {new Date().getFullYear()} {name}. Built with PortfoBuild.
        </p>
      </footer>
    </section>
  );
}

export default PortfolioPreview;