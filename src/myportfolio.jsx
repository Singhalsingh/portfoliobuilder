import React, { useState } from "react";
import { Link } from "react-router-dom";

function MyPortfolio() {
  const [copySuccess, setCopySuccess] = useState("");
  let portfolio = null;

  try {
    const saved = localStorage.getItem("portfolioDraft");
    portfolio = saved ? JSON.parse(saved) : null;
  } catch {
    portfolio = null;
  }

  // 📄 1. Save as PDF (Print)
  const handleSavePDF = () => {
    window.print();
  };

  // 💾 2. Download Offline HTML File
  const handleDownloadHTML = () => {
    if (!portfolio) return;
    const element = document.documentElement.outerHTML;
    const blob = new Blob([element], { type: "text/html" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `${portfolio.name || "My"}_Portfolio.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  };

  // 🔗 3. Share Portfolio (Copy Link)
  const handleShareLink = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        setCopySuccess("🔗 Link Copied Successfully!");
        setTimeout(() => setCopySuccess(""), 2500);
      })
      .catch((err) => console.error("Failed to copy link:", err));
  };

  if (!portfolio) {
    return (
      <main className="mp-page" style={{ background: "#020617", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#f3f4f6", fontFamily: "'Inter', sans-serif" }}>
        <section className="mp-empty" style={{ textAlign: "center", padding: "2.5rem", background: "#1e293b", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem", color: "#38bdf8" }}>My Portfolio</h1>
          <p style={{ color: "#94a3b8", marginBottom: "1.5rem" }}>You have not created a portfolio yet.</p>
          <Link className="mp-button" to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#38bdf8", color: "#0f172a", textDecoration: "none", borderRadius: "8px", fontWeight: "bold" }}>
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
    <main className="mp-page" style={{ background: "#020617", minHeight: "100vh", color: "#f3f4f6", fontFamily: "'Inter', sans-serif", paddingBottom: "5rem" }}>
      
      {/* 🎨 ELITE CUSTOM STYLESHEET INJECTED DIRECTLY */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: #020617 !important;
            color: #f3f4f6 !important;
          }
          .mp-section {
            box-shadow: none !important;
            border: none !important;
            background: transparent !important;
          }
        }

        /* Navbar Layout */
        .mp-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 8%;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .mp-logo {
          font-size: 1.6rem;
          font-weight: 900;
          color: #fff;
          text-decoration: none;
          background: linear-gradient(to right, #00f2fe, #4facfe);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .mp-nav-links a {
          color: #94a3b8;
          text-decoration: none;
          margin-left: 1.5rem;
          font-weight: 600;
          font-size: 0.95rem;
          transition: color 0.2s;
        }

        .mp-nav-links a:hover {
          color: #38bdf8;
        }

        /* Control Bar styling */
        .portfolio-control-bar {
          max-width: 900px;
          margin: 2rem auto -2rem auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(30, 41, 59, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 14px 28px;
          border-radius: 16px;
          backdrop-filter: blur(8px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        .action-glowing-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          padding: 8px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.85rem;
          transition: all 0.25s ease;
        }

        .action-glowing-btn:hover {
          background: #38bdf8;
          color: #020617;
          border-color: #38bdf8;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(56, 189, 248, 0.4);
        }

        /* Premium Hero section with glow */
        .mp-hero {
          max-width: 900px;
          margin: 6rem auto 3rem auto;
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
          line-height: 1.15;
        }

        .mp-hero h1 span {
          background: linear-gradient(to right, #38bdf8, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .mp-hero h2 {
          font-size: 1.8rem;
          color: #f43f5e;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        .mp-hero p {
          font-size: 1.15rem;
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .social-hero-links {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 2rem;
        }

        .social-hero-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 8px 18px;
          border-radius: 50px;
          transition: all 0.2s ease;
          background: rgba(255, 255, 255, 0.02);
        }

        .social-hero-links a:hover {
          color: #38bdf8;
          border-color: #38bdf8;
          background: rgba(56, 189, 248, 0.05);
        }

        .mp-button {
          display: inline-block;
          padding: 0.85rem 2.2rem;
          background: linear-gradient(to right, #38bdf8, #818cf8);
          color: #020617;
          text-decoration: none;
          border-radius: 50px;
          font-weight: bold;
          box-shadow: 0 4px 20px rgba(56, 189, 248, 0.35);
          transition: all 0.3s ease;
        }

        .mp-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 25px rgba(56, 189, 248, 0.5);
        }

        /* Glass Cards Container Styles */
        .mp-section {
          max-width: 900px;
          margin: 2.5rem auto;
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.25);
        }

        .mp-section h2 {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          font-weight: bold;
          border-bottom: 2px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 0.6rem;
        }

        .mp-section h2 span {
          color: #38bdf8;
        }

        .mp-section p {
          color: #cbd5e1;
          line-height: 1.7;
          font-size: 1.05rem;
        }

        /* Skills Layout */
        .mp-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .mp-skills span {
          background: rgba(56, 189, 248, 0.1);
          color: #38bdf8;
          border: 1px solid rgba(56, 189, 248, 0.25);
          padding: 0.5rem 1.2rem;
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 600;
        }

        /* Projects Grid and Items */
        .mp-projects {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .mp-projects article {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1.5rem;
          border-radius: 12px;
          transition: transform 0.2s;
        }

        .mp-projects article:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.04);
        }

        .mp-projects h3 {
          font-size: 1.35rem;
          color: #818cf8;
          margin-bottom: 0.5rem;
          font-weight: bold;
        }

        /* Services Grid Styling */
        .services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .service-card {
          background: rgba(56, 189, 248, 0.03);
          border: 1px solid rgba(56, 189, 248, 0.08);
          padding: 1.5rem;
          border-radius: 12px;
        }

        .service-card h3 {
          color: #38bdf8;
          font-size: 1.2rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        /* Contact Details and Links */
        .mp-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          justify-content: center;
          margin-top: 1.5rem;
        }

        .mp-links a {
          color: #38bdf8;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          border: 1px solid rgba(56, 189, 248, 0.4);
          padding: 0.6rem 1.8rem;
          border-radius: 50px;
          transition: all 0.2s;
        }

        .mp-links a:hover {
          background: #38bdf8;
          color: #0f172a;
          border-color: #38bdf8;
        }

        .mp-footer {
          text-align: center;
          margin-top: 5rem;
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.9rem;
        }
      `}</style>

      {/* Navbar */}
      <nav className="mp-navbar no-print">
        <Link to="/" className="mp-logo">
          PortfoBuild
        </Link>

        <div className="mp-nav-links">
          <Link to="/editor">Edit Portfolio</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      {/* 🚀 FLOATING ACTIONS CONTROL PANEL (Save PDF, Download HTML, Copy Link) */}
      <div className="portfolio-control-bar no-print">
        <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "#94a3b8" }}>
          Portfolio Controls
        </span>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="action-glowing-btn" onClick={handleSavePDF}>
            📄 Save PDF
          </button>
          <button className="action-glowing-btn" onClick={handleDownloadHTML}>
            💾 Download HTML
          </button>
          <button className="action-glowing-btn" onClick={handleShareLink}>
            🔗 Share Link
          </button>
        </div>
      </div>

      {copySuccess && (
        <div style={{ width: "100%", maxWidth: "900px", margin: "10px auto -15px auto", padding: "10px", background: "rgba(16, 185, 129, 0.15)", border: "1px solid #10b981", color: "#10b981", borderRadius: "8px", textAlign: "center", fontSize: "0.85rem", fontWeight: "bold" }}>
          {copySuccess}
        </div>
      )}

      {/* Hero Section with name and social link pill icons */}
      <section className="mp-hero">
        <span className="mp-eyebrow">MY PROFESSIONAL PORTFOLIO</span>

        <h1>
          Hi, I'm <span>{portfolio.name || "Your Name"}</span>
        </h1>

        <h2>{portfolio.title || "Professional Title"}</h2>

        <p>{portfolio.about || "Add your professional introduction."}</p>

        {/* 🌐 GitHub & LinkedIn Pills directly visible in Hero Section */}
        <div className="social-hero-links no-print">
          {portfolio.github && (
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              💻 GitHub Profile
            </a>
          )}

          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              👔 LinkedIn Profile
            </a>
          )}
        </div>

        {portfolio.email && (
          <a className="mp-button no-print" href={`mailto:${portfolio.email}`}>
            Contact Me (Direct Mail)
          </a>
        )}
      </section>

      {/* About Me Card */}
      <section className="mp-section">
        <h2>About <span>Me</span></h2>
        <p>{portfolio.about || "No introduction added yet."}</p>
      </section>

      {/* Skills Card */}
      <section className="mp-section">
        <h2>My <span>Skills</span></h2>
        <div className="mp-skills">
          {skills.length ? (
            skills.map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))
          ) : (
            <p style={{ color: "#94a3b8" }}>No skills added yet.</p>
          )}
        </div>
      </section>

      {/* 💼 WORK EXPERIENCE CARD */}
      {portfolio.experience && portfolio.experience.trim() && (
        <section className="mp-section">
          <h2>Work <span>Experience</span></h2>
          <div style={{ whiteSpace: "pre-line", color: "#cbd5e1", lineHeight: "1.7" }}>
            {portfolio.experience}
          </div>
        </section>
      )}

      {/* 🎓 EDUCATION DETAILS CARD */}
      {portfolio.education && portfolio.education.trim() && (
        <section className="mp-section">
          <h2>Education <span>Details</span></h2>
          <div style={{ whiteSpace: "pre-line", color: "#cbd5e1", lineHeight: "1.7" }}>
            {portfolio.education}
          </div>
        </section>
      )}

      {/* 🛠️ SERVICES OFFERED CARD ("I am providing services") */}
      {portfolio.givenservices && portfolio.givenservices.trim() && (
        <section className="mp-section">
          <h2>Services <span>Offered</span></h2>
          <div className="services-grid">
            {portfolio.givenservices.split("\n").map((service, index) => (
              <div key={index} className="service-card">
                <h3>{service.split(" - ")[0]}</h3>
                <p style={{ color: "#cbd5e1", margin: "0" }}>
                  {service.includes(" - ") ? service.split(" - ").slice(1).join(" - ") : service}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Card with direct View Live buttons */}
      <section className="mp-section">
        <h2>My <span>Projects</span></h2>
        <div className="mp-projects">
          {projects.length ? (
            projects.map((project, index) => (
              <article key={`${project}-${index}`}>
                <h3>{project.split(" - ")[0]}</h3>
                <p style={{ color: "#cbd5e1", marginBottom: "1rem" }}>{project}</p>
                {/* 🔗 Dynamic Project Link button inside each project card */}
                {portfolio.projectlink && (
                  <a 
                    href={portfolio.projectlink} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ color: "#38bdf8", textDecoration: "none", fontSize: "0.85rem", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}
                  >
                    🔗 View Live Project →
                  </a>
                )}
              </article>
            ))
          ) : (
            <p style={{ color: "#94a3b8" }}>No projects added yet.</p>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="mp-section mp-contact no-print" style={{ textAlign: "center" }}>
        <h2>Let's Connect</h2>
        {portfolio.contact && (
          <p style={{ color: "#94a3b8", marginBottom: "1.5rem" }}>
            {portfolio.contact}
          </p>
        )}

        <div className="mp-links">
          {portfolio.email && (
            <a href={`mailto:${portfolio.email}`}>✉️ Email Me</a>
          )}

          {portfolio.github && (
            <a href={portfolio.github} target="_blank" rel="noreferrer">
              💻 GitHub
            </a>
          )}

          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
              👔 LinkedIn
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
