import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./styles/PortfolioForm.css";


function PortfolioForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const selectedTemplate =
    searchParams.get("template") ||
    localStorage.getItem("selectedTemplate") ||
    "modern";

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    email: "",
    about: "",
    skills: "",
    projects: "",
    github: "",
    linkedin: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const portfolio = {
      ...formData,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      projects: formData.projects
        .split("\n")
        .map((project) => project.trim())
        .filter(Boolean),
      template: selectedTemplate,
    };

    localStorage.setItem(
      "portfolioDraft",
      JSON.stringify(portfolio)
    );

    navigate("/editor");
  };

  return (
    <main className="portfolio-form-page">
      <section className="portfolio-form-container">
        <div className="portfolio-form-heading">
          <span className="portfolio-form-eyebrow">
            BUILD YOUR FUTURE
          </span>

          <h1>
            Create Your <span>Portfolio</span>
          </h1>

          <p>
            Enter your details to start building your professional portfolio.
          </p>

          <div className="selected-template-info">
            Selected template:{" "}
            <strong>{selectedTemplate}</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="portfolio-form">
          <div className="portfolio-form-grid">
            <div className="portfolio-field">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="portfolio-field">
              <label htmlFor="title">Professional Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Frontend Developer"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="portfolio-field">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="portfolio-field">
              <label htmlFor="github">GitHub Profile</label>
              <input
                id="github"
                name="github"
                type="url"
                placeholder="https://github.com/username"
                value={formData.github}
                onChange={handleChange}
              />
            </div>

            <div className="portfolio-field">
              <label htmlFor="linkedin">LinkedIn Profile</label>
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={formData.linkedin}
                onChange={handleChange}
              />
            </div>

            <div className="portfolio-field">
              <label htmlFor="skills">Skills *</label>
              <input
                id="skills"
                name="skills"
                type="text"
                placeholder="Python, Excel, SQL"
                value={formData.skills}
                onChange={handleChange}
                required
              />
              <small>Separate skills with commas.</small>
            </div>

            <div className="portfolio-field full-width">
              <label htmlFor="about">About Me *</label>
              <textarea
                id="about"
                name="about"
                rows="5"
                placeholder="Write a short professional introduction..."
                value={formData.about}
                onChange={handleChange}
                required
              />
            </div>

            <div className="portfolio-field full-width">
              <label htmlFor="projects">Projects</label>
              <textarea
                id="projects"
                name="projects"
                rows="5"
                placeholder={"E-Commerce Analysis - Excel and SQL\nPortfolio Builder - React"}
                value={formData.projects}
                onChange={handleChange}
              />
              <small>Enter each project on a new line.</small>
            </div>
          </div>

          <button type="submit" className="portfolio-form-submit">
            Save Details & Continue →
          </button>
        </form>
      </section>
    </main>
  );
}

export default PortfolioForm;