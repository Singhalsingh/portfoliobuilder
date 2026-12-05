import React, { useState, useEffect } from 'react';
import './styles/resumeBuilder.css';
import { Link } from 'react-router-dom';

const initialResume = {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: "",
    
    // Separated Education fields to stop mix-up
    eduDegree: "",
    eduInstitution: "",
    eduScore: "",
    eduDuration: "",

    experience: "",
    projects: "",
    linkedin: "",
    github: "",
};

function ResumeBuilder() {
    const [resume, setResume] = useState(initialResume);
    const [savedMessage, setSavedMessage] = useState("");
    const [hasPortfolioData, setHasPortfolioData] = useState(false);

    useEffect(() => {
        const existingData = localStorage.getItem("portfolioDraft");
        if (existingData) {
            setHasPortfolioData(true);
        }
    }, []);

    const handleImportFromPortfolio = () => {
        try {
            const draft = JSON.parse(localStorage.getItem("portfolioDraft") || "null");
            if (draft) {
                setResume({
                    name: draft.name || "SINGHAL SINGH",
                    title: draft.title || "BCA Student / Full Stack Developer",
                    email: draft.email || "singhalsingh997@gmail.com",
                    phone: draft.phone || "+91 9997219343",
                    location: draft.location || "Bareilly, UP",
                    summary: draft.about || "BCA student at Invertis University with hands-on experience building full-stack applications...",
                    skills: "Languages: JavaScript, Python\nFrontend: React.js, Next.js, HTML, CSS, Tailwind CSS\nBackend: Node.js, Express.js, REST APIs\nDatabases & Tools: MongoDB, Git, GitHub",
                    
                    // Clear Separated Default Values
                    eduDegree: "Bachelor of Computer Applications (BCA)",
                    eduInstitution: "Invertis University, Bareilly, UP",
                    eduScore: "CGPA: 6.15*",
                    eduDuration: "2024 – 2027",

                    experience: draft.experience || "",
                    projects: "Skillbridge – Industry-Aligned Skill Development Platform\n• Built a responsive platform that bridges the gap between industry requirements and job-market demand.\n• Integrated MongoDB Atlas, APIs, and Google OAuth.",
                    linkedin: draft.linkedin || "linkedin.com/in/Singhalsingh",
                    github: draft.github || "github.com/Singhalsingh",
                });
                setSavedMessage("Successfully imported your data into structured sections!");
            }
        } catch (error) {
            console.error("Failed to import:", error);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setResume((prev) => ({ ...prev, [name]: value }));
        setSavedMessage("");
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <main className="rb-page" style={{ paddingTop: '1.5rem', paddingBottom: '3rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
            {/* Page Header */}
            <header className="rb-header no-print" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span className="rb-eyebrow">CAREER TOOLKIT</span>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                    Resume <span>Builder</span>
                </h1>
                <p style={{ color: 'var(--text-subtle)', fontSize: '1.1rem' }}>
                    Create an ATS-friendly, highly professional corporate resume.
                </p>
                {hasPortfolioData && (
                    <button type="button" onClick={handleImportFromPortfolio} className="import-btn">
                         Import Details (Executive Style)
                    </button>
                )}
            </header>

            {/* Split Grid */}
            <div className="rb-layout">
                {/* Form Panels */}
                <form className="rb-form no-print" onSubmit={(e) => e.preventDefault()}>
                    <h2>Your Information</h2>

                    <label htmlFor="rb-name">Full Name</label>
                    <input id="rb-name" name="name" value={resume.name} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-title">Professional Title</label>
                    <input id="rb-title" name="title" value={resume.title} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-email">Email</label>
                    <input id="rb-email" name="email" value={resume.email} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-phone">Phone</label>
                    <input id="rb-phone" name="phone" value={resume.phone} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-location">Location</label>
                    <input id="rb-location" name="location" value={resume.location} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-summary">Objective / Summary</label>
                    <textarea id="rb-summary" name="summary" rows="4" value={resume.summary} onChange={handleChange} placeholder="" />

                    {/* 🎓 Isolated Education Fields */}
                    <div className="education-form-section" style={{ border: '1px solid #1e293b', padding: '15px', borderRadius: '10px', marginTop: '10px' }}>
                        <h3 style={{ fontSize: '1rem', color: '#38bdf8', marginBottom: '10px', textTransform: 'uppercase' }}>Education Details</h3>
                        
                        <label>Degree / Program</label>
                        <input name="eduDegree" value={resume.eduDegree} onChange={handleChange} placeholder="" />

                        <label>Institution / University</label>
                        <input name="eduInstitution" value={resume.eduInstitution} onChange={handleChange} placeholder="" />

                        <label>Score / CGPA</label>
                        <input name="eduScore" value={resume.eduScore} onChange={handleChange} placeholder="" />

                        <label>Duration / Year</label>
                        <input name="eduDuration" value={resume.eduDuration} onChange={handleChange} placeholder="" />
                    </div>

                    <label htmlFor="rb-skills">Technical Skills</label>
                    <textarea id="rb-skills" name="skills" rows="4" value={resume.skills} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-projects">Projects (Bullets start with •)</label>
                    <textarea id="rb-projects" name="projects" rows="5" value={resume.projects} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-linkedin">LinkedIn URL</label>
                    <input id="rb-linkedin" name="linkedin" value={resume.linkedin} onChange={handleChange} placeholder="" />

                    <label htmlFor="rb-github">GitHub URL</label>
                    <input id="rb-github" name="github" value={resume.github} onChange={handleChange} placeholder="" />

                    <div className="rb-actions">
                        <button type="button" className="rb-print-btn" onClick={handlePrint}>
                            🖨️ Print / Save PDF
                        </button>
                    </div>

                    {savedMessage && <p className="rb-save-message">{savedMessage}</p>}
                </form>

                {/* 📄 ATS Paper Preview */}
                <section className="rb-preview" aria-label="Resume preview">
                    <article className="rb-paper">
                        
                        {/* 1. Centered Header */}
                        <header className="resume-pdf-header">
                            <h1>{resume.name.toUpperCase() || ""}</h1>
                            <p className="resume-pdf-contact">
                                {[
                                    resume.phone,
                                    resume.email,
                                    resume.github,
                                    resume.linkedin,
                                    resume.location
                                ].filter(Boolean).join("  |  ")}
                            </p>
                        </header>

                        {/* 2. Objective */}
                        {resume.summary && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">OBJECTIVE</h3>
                                <p className="section-content" style={{ fontSize: '11px', lineHeight: '1.4', margin: '0' }}>
                                    {resume.summary}
                                </p>
                            </section>
                        )}

                        {/* 3. Clean Separated Education Section */}
                        {(resume.eduDegree || resume.eduInstitution) && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">EDUCATION</h3>
                                <div className="education-grid">
                                    <div className="edu-row" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                        {/* Left Column (Degree & College) */}
                                        <div className="edu-left" style={{ textAlign: 'left', flex: '1' }}>
                                            <strong style={{ fontSize: '12px', display: 'block', color: '#111111' }}>
                                                {resume.eduDegree || "Bachelor of Computer Applications (BCA)"}
                                            </strong>
                                            <span className="edu-sub" style={{ fontSize: '11px', fontStyle: 'italic', color: '#333333' }}>
                                                {resume.eduInstitution || "Invertis University, Bareilly, UP"}
                                            </span>
                                        </div>
                                        {/* Right Column (Percentage/CGPA & Duration) - Cleanly Isolated */}
                                        <div className="edu-right" style={{ textAlign: 'right', minWidth: '120px' }}>
                                            <strong style={{ fontSize: '11.5px', display: 'block', color: '#111111' }}>
                                                {resume.eduScore || "CGPA: 6.15*"}
                                            </strong>
                                            <span style={{ fontSize: '11px', color: '#111111' }}>
                                                {resume.eduDuration || "2024 – 2027"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* 4. Technical Skills */}
                        {resume.skills && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">TECHNICAL SKILLS</h3>
                                <div className="skills-content">
                                    {resume.skills.split('\n').map((skillLine, idx) => {
                                        const colonIdx = skillLine.indexOf(':');
                                        if (colonIdx !== -1) {
                                            const category = skillLine.substring(0, colonIdx);
                                            const list = skillLine.substring(colonIdx + 1);
                                            return (
                                                <p key={idx} className="skill-line" style={{ fontSize: '11px', margin: '0 0 4px 0', lineHeight: '1.35' }}>
                                                    <strong>{category}:</strong>{list}
                                                </p>
                                            );
                                        }
                                        return <p key={idx} className="skill-line" style={{ fontSize: '11px', margin: '0 0 4px 0', lineHeight: '1.35' }}>{skillLine}</p>;
                                    })}
                                </div>
                            </section>
                        )}

                        {/* 5. Projects */}
                        {resume.projects && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">PROJECTS</h3>
                                <div className="projects-content">
                                    {resume.projects.split('\n').map((line, idx) => {
                                        if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
                                            return (
                                                <li key={idx} className="project-bullet" style={{ fontSize: '11px', marginLeft: '15px', marginBottom: '2px', listStyleType: 'disc', lineHeight: '1.35', color: '#111111' }}>
                                                    {line.replace(/^[•-]\s*/, '')}
                                                </li>
                                            );
                                        }
                                        return (
                                            <h4 key={idx} className="project-heading" style={{ fontSize: '11.5px', fontWeight: 'bold', marginTop: '6px', marginBottom: '2px', color: '#111111' }}>
                                                {line}
                                            </h4>
                                        );
                                    })}
                                </div>
                            </section>
                        )}

                    </article>
                </section>
            </div>
        </main>
    );
}

export default ResumeBuilder;
