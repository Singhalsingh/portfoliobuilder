import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "./styles/publicPortfolio.css";

// Aapke 6 Templates ka Configuration
const TEMPLATES = {
  "modern-developer": {
    name: "Modern Developer",
    accent: "#00d2ff",
    bg: "#0a0f1d",
    cardBg: "#111827",
    text: "#f9fafb",
    subtle: "#9ca3af",
    layout: "layout-modern"
  },
  "professional": {
    name: "Professional Corporate",
    accent: "#a855f7",
    bg: "#0f0a1c",
    cardBg: "#1a122e",
    text: "#f8fafc",
    subtle: "#cbd5e1",
    layout: "layout-split"
  },
  "data-analyst": {
    name: "Data Analyst",
    accent: "#10b981",
    bg: "#061512",
    cardBg: "#0d2621",
    text: "#ecfdf5",
    subtle: "#a7f3d0",
    layout: "layout-grid"
  },
  "creative": {
    name: "Creative Designer",
    accent: "#ec4899",
    bg: "#180814",
    cardBg: "#291022",
    text: "#fdf2f8",
    subtle: "#fbcfe8",
    layout: "layout-modern"
  },
  "student": {
    name: "Student / Fresher",
    accent: "#f59e0b",
    bg: "#171206",
    cardBg: "#271f0b",
    text: "#fffbeb",
    subtle: "#fde68a",
    layout: "layout-split"
  },
  "minimal": {
    name: "Clean Minimal",
    accent: "#3b82f6",
    bg: "#f8fafc",
    cardBg: "#ffffff",
    text: "#0f172a",
    subtle: "#475569",
    layout: "layout-minimal"
  }
};

function PublicPortfolio() {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [activeTemplate, setActiveTemplate] = useState("modern-developer");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPortfolio = async () => {
      setLoading(true);

      // 1. Pehle check karein ki user ne kaunsa template select kiya hai
      const savedTemplate = localStorage.getItem("selectedTemplate");
      if (savedTemplate && TEMPLATES[savedTemplate]) {
        setActiveTemplate(savedTemplate);
      }

      // 2. Try fetching from Backend API first (taaki dusre log bhi link par dekh sakein)
      try {
        const res = await fetch(`http://localhost:5000/api/portfolio/${username}`);
        if (res.ok) {
          const dbData = await res.json();
          setPortfolio(dbData);
          if (dbData.template && TEMPLATES[dbData.template]) {
            setActiveTemplate(dbData.template);
          }
          setLoading(false);
          return;
        }
      } catch (err) {
        // Agar backend API abhi ready nahi hai, toh silently localStorage par fallback karega
      }

      // 3. Fallback to Browser LocalStorage (portfolioDraft)
      try {
        const localData = JSON.parse(
          localStorage.getItem("portfolioDraft") || "null"
        );
        setPortfolio(localData);
        if (localData?.template && TEMPLATES[localData.template]) {
          setActiveTemplate(localData.template);
        }
      } catch {
        setPortfolio(null);
      } finally {
        setLoading(false);
      }
    };

    loadPortfolio();
  }, [username]);

  // Jab user upar switcher se template change kare
  const handleTemplateChange = (templateKey) => {
    setActiveTemplate(templateKey);
    localStorage.setItem("selectedTemplate", templateKey);
  };

  if (loading) {
    return (
      <main className="pp-page" style={{ display: "grid", placeItems: "center" }}>
        <h2>Loading Portfolio...</h2>
      </main>
    );
  }

  if (!portfolio) {
    return (
      <main className="pp-page">
        <section className="pp-empty">
          <h1>Portfolio Not Available</h1>
          <p>No saved portfolio was found for "{username}".</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
            <Link to="/create" className="pp-button">
              Create Portfolio Now
            </Link>
            <Link to="/" className="pp-button" style={{ background: "transparent", border: "1px solid #444" }}>
              Return Home
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const currentTheme = TEMPLATES[activeTemplate] || TEMPLATES["modern-developer"];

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
    <main
      className={`pp-page ${currentTheme.layout}`}
      style={{
        "--pp-accent": currentTheme.accent,
        "--pp-bg": currentTheme.bg,
        "--pp-card": currentTheme.cardBg,
        "--pp-text": currentTheme.text,
        "--pp-subtle": currentTheme.subtle,
        backgroundColor: "var(--pp-bg)",
        color: "var(--pp-text)",
        minHeight: "100vh",
        transition: "all 0.3s ease"
      }}
    >
      {/* 🎨 Top Live Template Switcher Bar */}
      <div className="pp-template-bar">
        <span>🎨 Switch Template Live:</span>
        <div className="pp-template-pills">
          {Object.entries(TEMPLATES).map(([key, item]) => (
            <button
              key={key}
              onClick={() => handleTemplateChange(key)}
              className={activeTemplate === key ? "active" : ""}
              style={{
                borderColor: activeTemplate === key ? item.accent : "transparent",
                backgroundColor: activeTemplate === key ? item.accent : "rgba(255,255,255,0.08)",
                color: activeTemplate === key ? "#000" : "#fff"
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <nav className="pp-nav">
        <Link to="/" className="pp-logo" style={{ color: "var(--pp-text)" }}>
          {portfolio.name || username} <span style={{ color: "var(--pp-accent)" }}>.</span>
        </Link>

        <div className="pp-nav-links">
          <a href="#pp-about">About</a>
          <a href="#pp-skills">Skills</a>
          <a href="#pp-projects">Projects</a>
          <Link to="/create" className="pp-edit-btn">Edit Portfolio</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pp-hero">
        <span className="pp-eyebrow" style={{ color: "var(--pp-accent)" }}>
          {currentTheme.name.toUpperCase()} PORTFOLIO
        </span>

        <h1>
          Hi, I'm <span style={{ color: "var(--pp-accent)" }}>{portfolio.name || username}</span>
        </h1>

        <h2 style={{ color: "var(--pp-subtle)" }}>{portfolio.title || "Full Stack Developer"}</h2>

        <p style={{ color: "var(--pp-subtle)" }}>
          {portfolio.about || "Welcome to my professional portfolio."}
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1.5rem" }}>
          {portfolio.email && (
            <a
              className="pp-button"
              href={`mailto:${portfolio.email}`}
              style={{ backgroundColor: "var(--pp-accent)", color: "#000", fontWeight: "700" }}
            >
              Contact Me
            </a>
          )}
          <a
            href="#pp-projects"
            className="pp-button-outline"
            style={{ borderColor: "var(--pp-accent)", color: "var(--pp-text)" }}
          >
            View My Work
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="pp-section" id="pp-about">
        <h2>
          About <span style={{ color: "var(--pp-accent)" }}>Me</span>
        </h2>
        <div className="pp-card" style={{ backgroundColor: "var(--pp-card)" }}>
          <p>{portfolio.about || "No introduction added yet."}</p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="pp-section" id="pp-skills">
        <h2>
          My <span style={{ color: "var(--pp-accent)" }}>Skills</span>
        </h2>

        <div className="pp-skills">
          {skills.length ? (
            skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                style={{
                  backgroundColor: "var(--pp-card)",
                  border: "1px solid var(--pp-accent)",
                  color: "var(--pp-text)"
                }}
              >
                {skill}
              </span>
            ))
          ) : (
            <p>No skills added yet.</p>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section className="pp-section" id="pp-projects">
        <h2>
          Featured <span style={{ color: "var(--pp-accent)" }}>Projects</span>
        </h2>

        <div className="pp-projects">
          {projects.length ? (
            projects.map((project, index) => {
              const title = typeof project === "string" ? project.split(" - ")[0] : project.title;
              const desc = typeof project === "string" ? project : project.description;
              return (
                <article
                  key={`${title}-${index}`}
                  style={{
                    backgroundColor: "var(--pp-card)",
                    borderTop: `3px solid var(--pp-accent)`
                  }}
                >
                  <h3 style={{ color: "var(--pp-accent)" }}>{title}</h3>
                  <p style={{ color: "var(--pp-subtle)" }}>{desc}</p>
                </article>
              );
            })
          ) : (
            <p>No projects added yet.</p>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="pp-section pp-contact">
        <h2>Connect With Me</h2>

        <div className="pp-links">
          {portfolio.email && (
            <a href={`mailto:${portfolio.email}`} style={{ borderColor: "var(--pp-accent)" }}>
              Email
            </a>
          )}
          {portfolio.github && (
            <a href={portfolio.github} target="_blank" rel="noreferrer" style={{ borderColor: "var(--pp-accent)" }}>
              GitHub
            </a>
          )}
          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer" style={{ borderColor: "var(--pp-accent)" }}>
              LinkedIn
            </a>
          )}
        </div>
      </section>

      <footer className="pp-footer" style={{ color: "var(--pp-subtle)" }}>
        © {new Date().getFullYear()} {portfolio.name || username} • Built with PortfolioBuilder AI
      </footer>
    </main>
  );
}

export default PublicPortfolio;
