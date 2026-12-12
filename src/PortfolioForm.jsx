import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./styles/PortfolioForm.css";

// 🌐 Dynamic API URL setup (Local me Localhost aur Production me Render ka Live URL)
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000' 
    : 'https://portfolio-builder-backend-jdhz.onrender.com'; // 👈 Live Render URL configured

function PortfolioForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const selectedTemplate =
    searchParams.get("template") ||
    localStorage.getItem("selectedTemplate") ||
    "modern-developer";

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    email: "",
    about: "",
    skills: "",
    projects: "",
    projectlink: "",
    github: "",
    linkedin: "",
  });

  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // 📥 1. Page Load par MongoDB database se saved portfolio fetch karke pre-fill karein
  useEffect(() => {
    const fetchMyPortfolio = async () => {
      const token = localStorage.getItem("token");
      if (!token) return; // Login nahi hai toh normal blank form render hoga

      try {
        const response = await fetch(`${API_BASE_URL}/api/portfolio/my-portfolio`, { // 👈 Fixed: Using dynamic URL instead of localhost
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });
        const data = await response.json();
        
        if (response.ok && data.success && data.portfolio) {
          setFormData({
            name: data.portfolio.name || "",
            title: data.portfolio.title || "",
            email: data.portfolio.email || "",
            about: data.portfolio.about || "",
            skills: data.portfolio.skills || "",
            projects: data.portfolio.projects || "",
            projectlink: data.portfolio.projectlink || "",
            github: data.portfolio.github || "",
            linkedin: data.portfolio.linkedin || "",
          });
        }
      } catch (error) {
        console.error("Error fetching portfolio from DB:", error);
      }
    };

    fetchMyPortfolio();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
    setSavedMessage("");
  };

  // 💾 2. Form Submit: MongoDB cloud database mein save karein aur editor par redirect karein
  const handleSubmit = async (event) => {
    event.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      setSavedMessage("⚠️ Please log in to save your portfolio to the database!");
      return;
    }

    try {
      setLoading(true);
      setSavedMessage("Saving on cloud database... ☁️");

      const payload = {
        ...formData,
        selectedTemplate, // Send the selected template style
      };

      const response = await fetch(`${API_BASE_URL}/api/portfolio/save`, { // 👈 Fixed: Using dynamic URL instead of localhost
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save portfolio");
      }

      setSavedMessage("✅ Portfolio saved securely to MongoDB!");

      // Local draft update for offline editor usage
      localStorage.setItem("portfolioDraft", JSON.stringify(payload));

      // Redirect to editor after success
      setTimeout(() => {
        navigate("/editor");
      }, 1200);

    } catch (error) {
      console.error("Save Error:", error);
      setSavedMessage(`❌ Save Failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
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

            <div className="portfolio-field full-width">
              <label htmlFor="projectlink">Project Links (Optional)</label>
              <input
                id="projectlink"
                name="projectlink"
                type="url"
                placeholder="https://github.com/username/project"
                value={formData.projectlink}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="portfolio-form-submit" disabled={loading}>
            {loading ? "Saving Details..." : "Save Details & Continue →"}
          </button>

          {savedMessage && (
            <p style={{ marginTop: "15px", color: "#38bdf8", textAlign: "center", fontWeight: "bold" }}>
              {savedMessage}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default PortfolioForm;
