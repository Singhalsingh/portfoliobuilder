import React, { useState, useEffect } from 'react';
import './CreatePortfolio.css';
import { Link, useNavigate } from 'react-router-dom';

// 🌐 Dynamic API URL setup (Local me Localhost aur Production me Render ka Live URL)
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000' 
    : 'https://portfolio-builder-backend-jdhz.onrender.com'; // 👈 Live Render URL Connected

const CreatePortfolio = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        title: '',
        about: '',
        email: '',
        skills: '',
        experience: '',
        education: '',
        projects: '',
        projectlink: '',
        contact: '',
        givenservices: '',
    });

    const [savedMessage, setSavedMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // 📥 1. Page Load par MongoDB database se saved portfolio fetch karke pre-fill karein
    useEffect(() => {
        const fetchMyPortfolio = async () => {
            const token = localStorage.getItem("token");
            if (!token) return; // Login nahi hai toh normal blank form render hoga

            try {
                // 👈 Fixed: GET `/api/portfolio/my-portfolio` ki jagah `/api/portfolio` use kiya
                const response = await fetch(`${API_BASE_URL}/api/portfolio`, { 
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
                        experience: data.portfolio.experience || "",
                        education: data.portfolio.education || "",
                        projects: data.portfolio.projects || "",
                        projectlink: data.portfolio.projectlink || data.portfolio.projectlinks || "",
                        contact: data.portfolio.contact || "",
                        givenservices: data.portfolio.givenservices || "",
                    });
                }
            } catch (error) {
                console.error("Error fetching portfolio from DB:", error);
            }
        };

        fetchMyPortfolio();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
        setSavedMessage("");
    };

    // 💾 2. Save Portfolio to MongoDB Cloud Database on Click
    const handleCreate = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setSavedMessage("⚠️ Please log in to save your portfolio to the database!");
            return;
        }

        if (!formData.name.trim()) {
            setSavedMessage("❌ Full Name is required to save your portfolio!");
            return;
        }

        try {
            setLoading(true);
            setSavedMessage("Saving on cloud database... ☁️");

            const payload = {
                ...formData,
                selectedTemplate: localStorage.getItem("selectedTemplate") || "modern-developer"
            };

            // 👈 Fixed: POST `/api/portfolio/save` ki jagah direct `/api/portfolio` use kiya
            const response = await fetch(`${API_BASE_URL}/api/portfolio`, { 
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

            // Local draft backup
            localStorage.setItem("portfolioDraft", JSON.stringify(payload));

            // Redirect to editor page after 1.2s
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

    const suggestedSkills = [
        "React", "Node.js", "Python", "Design",
        "Java", "Typing", "C++", "Vite", "OS",
        "HTML", "HTML5", "CSS", "JAVASCRIPT",
        "POWER BI", "EXCEL", "MICROSOFT WORD","C", "C#", "SQL", "MongoDB", "Express.js",
        "Django", "Flask", "Angular", "Vue.js",
        "SASS", "LESS", "Bootstrap", "Tailwind CSS","Material-UI", "jQuery", "TypeScript", "GraphQL",
        "RESTful APIs", "WebSockets", "Docker", "Kubernetes",
        "AWS", "Azure", "GCP", "Firebase",
        "Machine Learning", "Deep Learning", "Data Science",
        "Natural Language Processing", "Computer Vision",
        "TensorFlow", "PyTorch", "Scikit-learn",
        "Pandas", "NumPy", "Matplotlib", "Seaborn",
        "Plotly", "Power BI", "Tableau",
        "Agile Methodologies", "Scrum", "Kanban",
        "Git", "GitHub", "GitLab", "Bitbucket",
        "CI/CD Pipelines", "Jenkins", "Travis CI",
        "CircleCI", "Ansible", "Terraform",
    ];

    return (
        <div 
            className="cp-container"
            style={{
                paddingTop: '0',        /* Top padding ko bilkul 0 kar diya */
                paddingBottom: '3rem',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxSizing: 'border-box'
            }}
        >
            {/* Navbar Section */}
            <header 
                className="cp-navbar"
                style={{
                    width: '100%',
                    maxWidth: '1400px',
                    padding: '1.5rem 2rem',      /* Clean horizontal alignment padding */
                    margin: '0 auto',            /* Centered alignment */
                    boxSizing: 'border-box',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}
            >
                <div className="cp-logo">
                    Portfolio <span>Builder</span>
                </div>

                <nav className="cp-nav-links">
                    <Link to="/">Home</Link>
                    <a href="#get-started" className="cp-nav-btn">
                        Get Started
                    </a>
                </nav>
            </header>

            {/* Main Content Section */}
            <main 
                className="cp-main" 
                id="get-started"
                style={{
                    width: '100%',
                    maxWidth: '900px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginTop: '2rem',          /* Navbar ke baad perfect subtle gap */
                    textAlign: 'center',
                    padding: '0 1.5rem'
                }}
            >
                <div 
                    className="cp-heading"
                    style={{
                        marginBottom: '2rem'    /* Heading aur main form box ke beech 32px gap */
                    }}
                >
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '0.75rem' }}>
                        Build Your <span>Dream Portfolio</span>
                    </h1>

                    <p style={{ fontSize: '1.1rem', color: 'var(--text-subtle)' }}>
                        Boss, fill in your details below to start creating your stunning professional presence.
                    </p>
                </div>

                {/* Portfolio Form Card */}
                <div 
                    className="cp-form-card"
                    style={{
                        width: '100%',
                        maxWidth: '700px',
                        margin: '0 auto'
                    }}
                >
                    <div className="cp-form-group">
                        <label>Your Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Boss, enter your full name"
                            required
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Portfolio Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="e.g., Senior Full Stack Developer"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="you@company.com"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Skills (comma separated)</label>
                        <input
                            type="text"
                            name="skills"
                            list="skill_suggestions"
                            value={formData.skills}
                            onChange={handleInputChange}
                            placeholder="React, Node.js, Design, Typing"
                        />
                        <datalist id="skill_suggestions">
                            {suggestedSkills.map((skill, index) => (
                                <option key={index} value={skill} />
                            ))}
                        </datalist>
                    </div>

                    <div className="cp-form-group">
                        <label>About Yourself</label>
                        <textarea
                            name="about"
                            value={formData.about}
                            onChange={handleInputChange}
                            rows="4"
                            placeholder="Talk about yourself, Boss"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Experience</label>
                        <textarea
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            rows="4"
                            placeholder="Your work experience, Boss"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Education</label>
                        <textarea
                            name="education"
                            value={formData.education}
                            onChange={handleInputChange}
                            rows="4"
                            placeholder="Your educational background, Boss"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Projects</label>
                        <textarea
                            name="projects"
                            value={formData.projects}
                            onChange={handleInputChange}
                            rows="4"
                            placeholder="Your notable projects, Boss"
                        />
                    </div>
                    <div className="cp-form-group">
                        <label>Project Links</label>
                        <input
                            type="text"
                            name="projectlink"
                            value={formData.projectlink}
                            onChange={handleInputChange}
                            placeholder="Links to your projects, Boss"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Contact Information</label>
                        <textarea
                            name="contact"
                            value={formData.contact}
                            onChange={handleInputChange}
                            rows="4"
                            placeholder="How can people reach you, Boss?"
                        />
                    </div>

                    <div className="cp-form-group">
                        <label>Services Offered</label>
                        <textarea
                            name="givenservices"
                            value={formData.givenservices}
                            onChange={handleInputChange}
                            rows="4"
                            placeholder="What services do you provide, Boss?"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="button"
                        onClick={handleCreate}
                        disabled={loading}
                        className="cp-submit-btn"
                        style={{ marginTop: '1.5rem', cursor: loading ? 'not-allowed' : 'pointer' }}
                    >
                        {loading ? "Saving Portfolio..." : "Create Portfolio"}
                    </button>

                    {savedMessage && (
                        <p style={{ marginTop: "15px", color: "#38bdf8", fontWeight: "bold" }}>
                            {savedMessage}
                        </p>
                    )}
                </div>
            </main>
        </div>
    );
};

export default CreatePortfolio;
