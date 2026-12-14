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
      <main className="mp-page" style={{ background: "#06060c", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#f3f4f6", fontFamily: "'Inter', sans-serif" }}>
        <section className="mp-empty" style={{ textAlign: "center", padding: "2.5rem", background: "#0d0d15", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem", color: "#a855f7" }}>My Portfolio</h1>
          <p style={{ color: "#94a3b8", marginBottom: "1.5rem" }}>You have not created a portfolio yet.</p>
          <Link className="mp-button" to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#a855f7", color: "#fff", textDecoration: "none", borderRadius: "8px", fontWeight: "bold" }}>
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
    <main className="mp-page" style={{ background: "#06060c", minHeight: "100vh", color: "#f3f4f6", fontFamily: "'Inter', sans-serif", paddingBottom: "6rem", position: "relative", overflowX: "hidden" }}>
      
      {/* 🚀 GLOWING RADIAL GRADIENT AURAS IN THE BACKGROUND */}
      <div style={{ position: "absolute", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(0,0,0,0) 70%)", top: "10%", left: "-100px", zIndex: 0, pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(0,0,0,0) 70%)", top: "50%", right: "-150px", zIndex: 0, pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, rgba(0,0,0,0) 70%)", bottom: "5%", left: "10%", zIndex: 0, pointerEvents: "none" }} />

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: #06060c !important;
            color: #f3f4f6 !important;
          }
        }

        /* Nav Header styles */
        .mp-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 8%;
          background: rgba(6, 6, 12, 0.7);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .mp-logo {
          font-size: 1.6rem;
          font-weight: 900;
          color: #fff;
          text-decoration: none;
          background: linear-gradient(to right, #a855f7, #6366f1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.5px;
        }

        .mp-nav-links a {
          color: #94a3b8;
          text-decoration: none;
          margin-left: 1.8rem;
          font-weight: 600;
          font-size: 0.95rem;
          transition: color 0.25s ease;
        }

        .mp-nav-links a:hover {
          color: #a855f7;
        }

        /* Control Panel */
        .portfolio-control-bar {
          max-width: 1000px;
          margin: 2rem auto -2rem auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(13, 13, 21, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 12px 24px;
          border-radius: 16px;
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
          position: relative;
          z-index: 10;
        }

        .action-glowing-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          padding: 8px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.85rem;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .action-glowing-btn:hover {
          background: #a855f7;
          color: #ffffff;
          border-color: #a855f7;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(168, 85, 247, 0.4);
        }

        /* Designer Hero Layout */
        .mp-hero {
          max-width: 1000px;
          margin: 7rem auto 5rem auto;
          text-align: left;
          padding: 0 5%;
          position: relative;
          z-index: 5;
        }

        .hero-avatar-area {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 2.5rem;
        }

        .hero-avatar-glowing {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: 900;
          color: white;
          box-shadow: 0 0 35px rgba(168, 85, 247, 0.4);
        }

        .hello-tag {
          font-size: 1rem;
          color: #a855f7;
          font-family: 'Courier New', Courier, monospace;
          font-weight: bold;
        }

        .figma-statement {
          font-size: 4.5rem;
          font-weight: 900;
          letter-spacing: -2px;
          line-height: 1.05;
          margin-bottom: 2rem;
          color: #ffffff;
        }

        .figma-statement span {
          background: linear-gradient(to right, #a855f7, #6366f1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .designer-desc {
          font-size: 1.4rem;
          color: #94a3b8;
          line-height: 1.6;
          max-width: 750px;
          font-weight: 300;
        }

        /* ✅ FIXED: Glowing Get in Touch Button */
        .mp-button {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 8px !important;
          padding: 0.9rem 2.2rem !important;
          background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%) !important;
          color: #ffffff !important;
          text-decoration: none !important;
          border-radius: 50px !important;
          font-weight: 800 !important;
          font-size: 0.95rem !important;
          letter-spacing: 0.3px !important;
          box-shadow: 0 6px 25px rgba(168, 85, 247, 0.4) !important;
          border: 1px solid rgba(255, 255, 255, 0.15) !important;
          transition: all 0.25s ease !important;
        }

        .mp-button:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 10px 30px rgba(168, 85, 247, 0.65) !important;
          color: #ffffff !important;
          text-decoration: none !important;
          filter: brightness(1.08);
        }

        /* ✅ FIXED: Section & Skills Container Styles */
        .mp-section {
          max-width: 1000px;
          margin: 4rem auto;
          padding: 0 5%;
          position: relative;
          z-index: 5;
        }

        .mp-section h2 span {
          color: #a855f7;
        }

        .mp-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }

        .mp-eyebrow {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: #a855f7;
          text-transform: uppercase;
          display: block;
          margin-bottom: 0.5rem;
        }

        .mp-footer {
          text-align: center;
          margin-top: 5rem;
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.9rem;
        }

        /* Horizontal Experience & Education Cards */
        .premium-card-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          max-width: 1000px;
          margin: 4rem auto;
          padding: 0 5%;
        }

        @media (max-width: 768px) {
          .premium-card-grid {
            grid-template-columns: 1fr;
          }
          .figma-statement {
            font-size: 2.8rem;
          }
        }

        .premium-capsule {
          background: rgba(13, 13, 21, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 2.5rem;
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .premium-capsule:hover {
          transform: translateY(-4px);
          border-color: rgba(168, 85, 247, 0.3);
          box-shadow: 0 15px 45px rgba(168, 85, 247, 0.15);
        }

        .capsule-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 1.5rem;
          border-left: 3px solid #a855f7;
          padding-left: 10px;
        }

        /* Alternating Projects Layout (Figma Splitted) */
        .projects-section-container {
          max-width: 1000px;
          margin: 6rem auto;
          padding: 0 5%;
        }

        .projects-section-container h2 {
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 3rem;
          letter-spacing: -1px;
        }

        .alternating-project-row {
          display: flex;
          align-items: center;
          gap: 3rem;
          margin-bottom: 5rem;
        }

        .alternating-project-row:nth-child(even) {
          flex-direction: row-reverse;
        }

        @media (max-width: 768px) {
          .alternating-project-row, .alternating-project-row:nth-child(even) {
            flex-direction: column;
            gap: 1.5rem;
          }
        }

        .project-details-block {
          flex: 1;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 2.5rem;
          border-radius: 24px;
          backdrop-filter: blur(8px);
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.4);
        }

        .project-mockup-frame {
          flex: 1;
          background: linear-gradient(135deg, #131127 0%, #0d0c1b 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 1.5rem;
          box-shadow: 0 20px 50px rgba(168, 85, 247, 0.1);
          min-height: 250px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        /* Skill badge glow styles */
        .skill-orbit-badge {
          background: rgba(168, 85, 247, 0.1);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.25);
          padding: 0.6rem 1.4rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.95rem;
          transition: all 0.25s ease;
          cursor: default;
        }

        .skill-orbit-badge:hover {
          background: #a855f7;
          color: #ffffff;
          box-shadow: 0 0 20px rgba(168, 85, 247, 0.6);
          transform: translateY(-2px);
        }

        /* Services cards */
        .services-section-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          max-width: 1000px;
          margin: 5rem auto;
          padding: 0 5%;
        }

        @media (max-width: 768px) {
          .services-section-grid {
            grid-template-columns: 1fr;
          }
        }

        .premium-service-card {
          background: rgba(168, 85, 247, 0.02);
          border: 1px solid rgba(168, 85, 247, 0.05);
          padding: 2.2rem;
          border-radius: 20px;
          transition: all 0.3s ease;
        }

        .premium-service-card:hover {
          background: rgba(168, 85, 247, 0.04);
          border-color: rgba(168, 85, 247, 0.2);
          transform: translateY(-3px);
        }

        .premium-service-card h3 {
          font-size: 1.3rem;
          color: #c084fc;
          font-weight: bold;
          margin-bottom: 0.5rem;
        }

        /* Contact Details */
        .modern-contact-section {
          max-width: 1000px;
          margin: 6rem auto 3rem auto;
          padding: 0 5%;
          text-align: left;
        }

        .modern-contact-section h2 {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 1.5rem;
          letter-spacing: -1.5px;
        }

        .modern-contact-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .modern-contact-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 10px 24px;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.02);
          transition: all 0.25s ease;
        }

        .modern-contact-links a:hover {
          color: #a855f7;
          border-color: #a855f7;
          background: rgba(168, 85, 247, 0.05);
          box-shadow: 0 5px 15px rgba(168, 85, 247, 0.2);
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

      {/* 🚀 ELITE RADIAL GLOW CONTROLS HEADER BAR */}
      <div className="portfolio-control-bar no-print">
        <span style={{ fontSize: "0.85rem", fontWeight: "800", color: "#94a3b8", display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%", display: "inline-block" }}></span>
          Live Portfolio Control
        </span>
        <div style={{ display: "flex", gap: "12px" }}>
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
        <div style={{ width: "100%", maxWidth: "1000px", margin: "10px auto -15px auto", padding: "10px", background: "rgba(16, 185, 129, 0.15)", border: "1px solid #10b981", color: "#10b981", borderRadius: "8px", textAlign: "center", fontSize: "0.85rem", fontWeight: "bold", position: "relative", zIndex: 10 }}>
          {copySuccess}
        </div>
      )}

      {/* 👑 PREMIUM FIGMA HERO DESIGN */}
      <section className="mp-hero">
        <div className="hero-avatar-area">
          <div className="hero-avatar-glowing">
            {portfolio.name ? portfolio.name.charAt(0).toUpperCase() : "P"}
          </div>
          <div>
            <span className="hello-tag">Hello! I am {portfolio.name || "User"}</span>
          </div>
        </div>

        <h1 className="figma-statement">
          I'm a <span>{portfolio.title || "Professional Developer"}</span>.
        </h1>

        <p className="designer-desc">
          {portfolio.about || "Enter your professional introduction to tell your story in a clean, sophisticated way."}
        </p>

        {portfolio.email && (
          <div style={{ marginTop: "2.5rem" }} className="no-print">
            <a
              className="mp-button"
              href={`mailto:${portfolio.email}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "0.9rem 2.2rem",
                background: "linear-gradient(135deg, #a855f7 0%, #6366f1 100%)",
                color: "#ffffff",
                textDecoration: "none",
                borderRadius: "50px",
                fontWeight: "800",
                boxShadow: "0 6px 25px rgba(168, 85, 247, 0.4)"
              }}
            >
              ✉️ Get in Touch (Email)
            </a>
          </div>
        )}
      </section>

      {/* 👑 HORIZONTAL EXPERIENCE & EDUCATION CAPSULES */}
      <section className="premium-card-grid">
        {/* Work Experience */}
        {portfolio.experience && portfolio.experience.trim() && (
          <div className="premium-capsule">
            <div className="capsule-title">Work Experience</div>
            <div style={{ whiteSpace: "pre-line", color: "#cbd5e1", lineHeight: "1.7", fontSize: "1rem" }}>
              {portfolio.experience}
            </div>
          </div>
        )}

        {/* Education Details */}
        {portfolio.education && portfolio.education.trim() && (
          <div className="premium-capsule">
            <div className="capsule-title">Education Details</div>
            <div style={{ whiteSpace: "pre-line", color: "#cbd5e1", lineHeight: "1.7", fontSize: "1rem" }}>
              {portfolio.education}
            </div>
          </div>
        )}
      </section>

      {/* 👑 NEON GLOWING SKILLS SECTION */}
      <section className="mp-section" style={{ maxWidth: "1000px", margin: "4rem auto" }}>
        <h2 style={{ fontSize: "1.6rem", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "10px" }}>
          Core <span>Skills</span> & Technologies
        </h2>
        <div className="mp-skills" style={{ marginTop: "1.5rem" }}>
          {skills.length ? (
            skills.map((skill, index) => (
              <span key={`${skill}-${index}`} className="skill-orbit-badge">{skill}</span>
            ))
          ) : (
            <p style={{ color: "#94a3b8" }}>No skills added yet.</p>
          )}
        </div>
      </section>

      {/* 👑 SERVICES OFFERED SECTION */}
      {portfolio.givenservices && portfolio.givenservices.trim() && (
        <section className="services-section-grid">
          {portfolio.givenservices.split("\n").map((service, index) => (
            <div key={index} className="premium-service-card">
              <h3>✦ {service.split(" - ")[0]}</h3>
              <p style={{ color: "#cbd5e1", margin: "0", fontSize: "0.95rem" }}>
                {service.includes(" - ") ? service.split(" - ").slice(1).join(" - ") : "Premium services and professional implementations."}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 👑 ALTERNATING PROJECTS SECTION (Premium Figma Split view) */}
      <section className="projects-section-container">
        <h2>Featured Projects</h2>
        {projects.length ? (
          projects.map((project, index) => (
            <div className="alternating-project-row" key={`${project}-${index}`}>
              {/* Left/Right details box */}
              <div className="project-details-block">
                <span style={{ fontSize: "0.8rem", color: "#a855f7", fontWeight: "bold", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                  Project {index + 1}
                </span>
                <h3>{project.split(" - ")[0]}</h3>
                <p style={{ color: "#94a3b8", fontSize: "1rem", lineHeight: "1.6", marginTop: "10px" }}>
                  {project.includes(" - ") ? project.split(" - ").slice(1).join(" - ") : project}
                </p>
                {portfolio.projectlink && (
                  <div style={{ marginTop: "1.5rem" }} className="no-print">
                    <a 
                      href={portfolio.projectlink} 
                      target="_blank" 
                      rel="noreferrer" 
                      style={{ color: "#a855f7", textDecoration: "none", fontWeight: "bold", fontSize: "0.9rem", display: "inline-flex", alignItems: "center", gap: "6px" }}
                    >
                      🔗 Launch Project Live →
                    </a>
                  </div>
                )}
              </div>

              {/* Symmetrical mockup placeholder frame */}
              <div className="project-mockup-frame">
                <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "rgba(168,85,247,0.3)", filter: "blur(6px)", position: "absolute", top: "15px", left: "20px" }}></div>
                <div style={{ color: "#4b5563", fontSize: "2rem", fontWeight: "900", userSelect: "none" }}>
                  {project.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: "0.8rem", color: "#4b5563", marginTop: "8px", fontWeight: "bold" }}>
                  VISUAL PREVIEW FRAME
                </span>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: "#94a3b8" }}>No projects added yet.</p>
        )}
      </section>

      {/* 👑 MODERN CONTACT & SOCIAL NETWORKS */}
      <section className="modern-contact-section">
        <span className="mp-eyebrow">Contact</span>
        <h2>Let's connect.</h2>
        <p style={{ fontSize: "1.15rem", color: "#94a3b8", maxWidth: "600px", lineHeight: "1.6" }}>
          I am currently looking to join a cross-functional team that values improving people's lives through accessible design. Have a project in mind? Let's talk.
        </p>

        {portfolio.contact && (
          <p style={{ color: "#a855f7", fontStyle: "italic", marginTop: "1rem", fontWeight: "600" }}>
            📌 {portfolio.contact}
          </p>
        )}

        <div className="modern-contact-links no-print">
          {portfolio.email && (
            <a href={`mailto:${portfolio.email}`}>✉️ {portfolio.email}</a>
          )}

          {portfolio.github && (
            <a href={portfolio.github} target="_blank" rel="noreferrer">💻 GitHub</a>
          )}

          {portfolio.linkedin && (
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">👔 LinkedIn</a>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mp-footer">
        © {new Date().getFullYear()} {portfolio.name || "My Portfolio"} · Designed with PortfoBuild
      </footer>
    </main>
  );
}

export default MyPortfolio;
