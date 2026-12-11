import React, { useState, useEffect } from 'react';
import './styles/resumebuilder.css';
import { Link } from 'react-router-dom';

const initialResume = {
    name: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: "",

    // 🎓 Graduation
    gradDegree: "",
    gradInstitution: "",
    gradScore: "",
    gradDuration: "",

    // 🏫 Class XII
    class12Degree: "",
    class12Institution: "",
    class12Score: "",
    class12Duration: "",

    // 🎒 Class X
    class10Degree: "",
    class10Institution: "",
    class10Score: "",
    class10Duration: "",

    experience: "",
    projects: "",
    projectlink: "",
    linkedin: "",
    github: "",
};

function ResumeBuilder() {
    // 🛡️ FIX: Page refresh karne par state hamesha 100% BLANK start hogi! No auto-restore.
    const [resume, setResume] = useState(initialResume);
    const [savedMessage, setSavedMessage] = useState("");
    const [saving, setSaving] = useState(false);
    const [hasPortfolioData, setHasPortfolioData] = useState(false);

    // Check if portfolio draft exists for quick auto-fill option
    useEffect(() => {
        const existingData = localStorage.getItem("portfolioDraft");
        if (existingData) {
            setHasPortfolioData(true);
        }
    }, []);

    // Import from Portfolio Draft handler
    const handleImportFromPortfolio = () => {
        try {
            const draft = JSON.parse(localStorage.getItem("portfolioDraft") || "null");
            setResume({
                name: draft?.name || "",
                title: draft?.title || "",
                email: draft?.email || "",
                phone: draft?.phone || "",
                location: draft?.location || "",
                summary: draft?.about || "",
                skills: Array.isArray(draft?.skills) ? draft.skills.join(", ") : (draft?.skills || ""),
                
                // Graduation
                gradDegree: "Bachelor of Computer Applications (BCA)",
                gradInstitution: "Invertis University, Bareilly, UP",
                gradScore: "CGPA: 6.15*",
                gradDuration: "2024 – 2027",

                // Class XII
                class12Degree: "Intermediate (Class XII)",
                class12Institution: "Saraswati Vidya Mandir, Bareilly",
                class12Score: "56.6%",
                class12Duration: "2022 – 2023",

                // Class X
                class10Degree: "High School (Class X)",
                class10Institution: "Saraswati Vidya Mandir, Bareilly",
                class10Score: "70.1%",
                class10Duration: "2020 – 2021",

                experience: draft?.experience || "",
                projects: "Skillbridge – Skill Development Platform\n• Built a responsive platform that bridges the gap between industry requirements and job-market demand.\n• Integrated MongoDB Atlas, APIs, and Google OAuth.",
                projectlink: draft?.projectlink || "",
                linkedin: draft?.linkedin || "",
                github: draft?.github || "",
            });
            setSavedMessage("✨ Portfolio details imported successfully!");
        } catch (error) {
            console.error("Failed to import:", error);
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setResume((prev) => ({ ...prev, [name]: value }));
        setSavedMessage("");
    };

    // ☁️ Save Resume Data to MongoDB Cloud Database on explicit click
    const saveResumeToDatabase = async (showAlert = true) => {
        const token = localStorage.getItem("token");

        if (!token) {
            if (showAlert) {
                setSavedMessage("⚠️ Please log in to save your resume permanently to the database.");
            }
            return false;
        }

        try {
            setSaving(true);
            const response = await fetch("http://localhost:5000/api/resume/save", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(resume),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save resume");
            }

            if (showAlert) {
                setSavedMessage("✅ Resume saved to database successfully!");
            }
            return true;
        } catch (error) {
            console.error("Database save error:", error);
            if (showAlert) {
                setSavedMessage("⚠️ Server unreachable. Failed to save.");
            }
            return false;
        } finally {
            setSaving(false);
        }
    };

    const handleSave = async () => {
        await saveResumeToDatabase(true);
    };

    const handlePrint = async () => {
        await saveResumeToDatabase(false);
        window.print();
    };

    return (
        <main className="rb-page" style={{ paddingTop: '1.5rem', paddingBottom: '3rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
            {/* Header Area */}
            <header className="rb-header no-print" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span className="rb-eyebrow">CAREER TOOLKIT</span>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                    Resume <span>Builder</span>
                </h1>
                <p style={{ color: 'var(--text-subtle)', fontSize: '1.1rem' }}>
                    Generate an elite, ATS-friendly single page corporate resume.
                </p>
                {hasPortfolioData && (
                    <button type="button" onClick={handleImportFromPortfolio} className="import-btn">
                        ✨ Import Details from Portfolio
                    </button>
                )}
            </header>

            {/* Split layout grid */}
            <div className="rb-layout">
                {/* Left side: Form Panel */}
                <form className="rb-form no-print" onSubmit={(e) => e.preventDefault()}>
                    <h2>Your Information</h2>

                    <label htmlFor="rb-name">Full Name</label>
                    <input id="rb-name" name="name" value={resume.name} onChange={handleChange} placeholder="Enter your full name" />

                    <label htmlFor="rb-title">Professional Title</label>
                    <input id="rb-title" name="title" value={resume.title} onChange={handleChange} placeholder="e.g. Full Stack Developer" />

                    <label htmlFor="rb-email">Email</label>
                    <input id="rb-email" name="email" value={resume.email} onChange={handleChange} placeholder="you@example.com" />

                    <label htmlFor="rb-phone">Phone</label>
                    <input id="rb-phone" name="phone" value={resume.phone} onChange={handleChange} placeholder="e.g. +91 9876543210" />

                    <label htmlFor="rb-location">Location</label>
                    <input id="rb-location" name="location" value={resume.location} onChange={handleChange} placeholder="City, State" />

                    <label htmlFor="rb-summary">Objective / Summary</label>
                    <textarea id="rb-summary" name="summary" rows="4" value={resume.summary} onChange={handleChange} placeholder="Write a strong career objective..." />

                    {/* 🎓 1. Graduation Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Graduation (BCA / College)</h4>
                        
                        <label>Degree / Program Name</label>
                        <input name="gradDegree" value={resume.gradDegree} onChange={handleChange} placeholder="e.g. Bachelor of Computer Applications (BCA)" />

                        <label>Institution / University Name</label>
                        <input name="gradInstitution" value={resume.gradInstitution} onChange={handleChange} placeholder="e.g. Invertis University, Bareilly" />

                        <label>Score / CGPA</label>
                        <input name="gradScore" value={resume.gradScore} onChange={handleChange} placeholder="e.g. CGPA: 7.2" />

                        <label>Duration (Years)</label>
                        <input name="gradDuration" value={resume.gradDuration} onChange={handleChange} placeholder="e.g. 2024 – 2027" />
                    </div>

                    {/* 🏫 2. Class XII Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Class XII (Intermediate)</h4>
                        
                        <label>Degree / Stream</label>
                        <input name="class12Degree" value={resume.class12Degree} onChange={handleChange} placeholder="e.g. Intermediate (Class XII - PCM)" />

                        <label>School Name</label>
                        <input name="class12Institution" value={resume.class12Institution} onChange={handleChange} placeholder="e.g. Saraswati Vidya Mandir" />

                        <label>Score / Percentage</label>
                        <input name="class12Score" value={resume.class12Score} onChange={handleChange} placeholder="e.g. 70%" />

                        <label>Year of Completion</label>
                        <input name="class12Duration" value={resume.class12Duration} onChange={handleChange} placeholder="e.g. 2022 – 2023" />
                    </div>

                    {/* 🎒 3. Class X Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Class X (High School)</h4>
                        
                        <label>Degree / Certificate Name</label>
                        <input name="class10Degree" value={resume.class10Degree} onChange={handleChange} placeholder="e.g. High School (Class X)" />

                        <label>School Name</label>
                        <input name="class10Institution" value={resume.class10Institution} onChange={handleChange} placeholder="e.g. Saraswati Vidya Mandir" />

                        <label>Score / Percentage</label>
                        <input name="class10Score" value={resume.class10Score} onChange={handleChange} placeholder="e.g. 75%" />

                        <label>Year of Completion</label>
                        <input name="class10Duration" value={resume.class10Duration} onChange={handleChange} placeholder="e.g. 2020 – 2021" />
                    </div>

                    <label htmlFor="rb-skills">Technical Skills</label>
                    <textarea id="rb-skills" name="skills" rows="4" value={resume.skills} onChange={handleChange} placeholder="Languages: JavaScript, Python&#10;Frontend: React, HTML, CSS" />

                    <label htmlFor="rb-projects">Projects (Bullets start with •)</label>
                    <textarea id="rb-projects" name="projects" rows="5" value={resume.projects} onChange={handleChange} placeholder="Project Title&#10;• Built a full-stack web application..." />

                    <label htmlFor="rb-projectlink">Project Links (Optional)</label>
                    <input id="rb-projectlink" name="projectlink" value={resume.projectlink} onChange={handleChange} placeholder="e.g. https://github.com/username/project" />

                    <label htmlFor="rb-linkedin">LinkedIn URL</label>
                    <input id="rb-linkedin" name="linkedin" value={resume.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />

                    <label htmlFor="rb-github">GitHub URL</label>
                    <input id="rb-github" name="github" value={resume.github} onChange={handleChange} placeholder="https://github.com/username" />

                    <div className="rb-actions" style={{ display: 'flex', gap: '10px' }}>
                        <button type="button" className="rb-save-btn" onClick={handleSave} disabled={saving}>
                            {saving ? "Saving..." : "💾 Save to Database"}
                        </button>
                        <button type="button" className="rb-print-btn" onClick={handlePrint}>
                            🖨️ Print / Save PDF
                        </button>
                    </div>

                    {savedMessage && <p className="rb-save-message">{savedMessage}</p>}
                </form>

                {/* Right side: Symmetrical Preview Paper */}
                <section className="rb-preview" aria-label="Resume preview">
                    <article className="rb-paper">
                        
                        {/* 1. Centered Header (div tag so print CSS never hides it) */}
                        <div className="resume-pdf-header" style={{ textAlign: 'center', marginBottom: '15px' }}>
                            <h1 style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '1px', margin: '0 0 4px 0', color: '#111111', textTransform: 'uppercase', fontFamily: "'Times New Roman', Times, serif" }}>
                                {resume.name ? resume.name.toUpperCase() : "YOUR NAME"}
                            </h1>
                            <p className="resume-pdf-contact" style={{ fontSize: '10.5px', color: '#222222', margin: '0', fontWeight: '500', fontFamily: "'Times New Roman', Times, serif" }}>
                                {[
                                    resume.phone,
                                    resume.email,
                                    resume.github,
                                    resume.linkedin,
                                    resume.location
                                ].filter(Boolean).join("  |  ")}
                            </p>
                        </div>

                        {/* 2. Objective */}
                        {resume.summary && resume.summary.trim() && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">OBJECTIVE</h3>
                                <p className="section-content" style={{ fontSize: '11px', lineHeight: '1.4', margin: '0' }}>
                                    {resume.summary}
                                </p>
                            </section>
                        )}

                        {/* 3. Pure Separated Education Rows (Only render if there is actual input text) */}
                        {((resume.gradDegree && resume.gradDegree.trim()) || 
                          (resume.class12Degree && resume.class12Degree.trim()) || 
                          (resume.class10Degree && resume.class10Degree.trim())) && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">EDUCATION</h3>
                                <div className="education-grid" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    
                                    {/* 🎓 A. Graduation */}
                                    {resume.gradDegree && resume.gradDegree.trim() && (
                                        <div className="edu-row" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'flex-start' }}>
                                            <div className="edu-left" style={{ textAlign: 'left', flex: '1' }}>
                                                <strong style={{ fontSize: '11.5px', display: 'block', color: '#111111', margin: '0' }}>{resume.gradDegree}</strong>
                                                <span style={{ fontSize: '11px', fontStyle: 'italic', color: '#333333', display: 'block', marginTop: '2px' }}>{resume.gradInstitution}</span>
                                            </div>
                                            <div className="edu-right" style={{ textAlign: 'right', minWidth: '120px' }}>
                                                <strong style={{ fontSize: '11px', display: 'block', color: '#111111', margin: '0' }}>{resume.gradScore}</strong>
                                                <span style={{ fontSize: '11px', color: '#111111', display: 'block', marginTop: '2px' }}>{resume.gradDuration}</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* 🏫 B. Class XII */}
                                    {resume.class12Degree && resume.class12Degree.trim() && (
                                        <div className="edu-row" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginTop: '4px', alignItems: 'flex-start' }}>
                                            <div className="edu-left" style={{ textAlign: 'left', flex: '1' }}>
                                                <strong style={{ fontSize: '11.5px', display: 'block', color: '#111111', margin: '0' }}>{resume.class12Degree}</strong>
                                                <span style={{ fontSize: '11px', fontStyle: 'italic', color: '#333333', display: 'block', marginTop: '2px' }}>{resume.class12Institution}</span>
                                            </div>
                                            <div className="edu-right" style={{ textAlign: 'right', minWidth: '120px' }}>
                                                <strong style={{ fontSize: '11px', display: 'block', color: '#111111', margin: '0' }}>{resume.class12Score}</strong>
                                                <span style={{ fontSize: '11px', color: '#111111', display: 'block', marginTop: '2px' }}>{resume.class12Duration}</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* 🎒 C. Class X */}
                                    {resume.class10Degree && resume.class10Degree.trim() && (
                                        <div className="edu-row" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginTop: '4px', alignItems: 'flex-start' }}>
                                            <div className="edu-left" style={{ textAlign: 'left', flex: '1' }}>
                                                <strong style={{ fontSize: '11.5px', display: 'block', color: '#111111', margin: '0' }}>{resume.class10Degree}</strong>
                                                <span style={{ fontSize: '11px', fontStyle: 'italic', color: '#333333', display: 'block', marginTop: '2px' }}>{resume.class10Institution}</span>
                                            </div>
                                            <div className="edu-right" style={{ textAlign: 'right', minWidth: '120px' }}>
                                                <strong style={{ fontSize: '11px', display: 'block', color: '#111111', margin: '0' }}>{resume.class10Score}</strong>
                                                <span style={{ fontSize: '11px', color: '#111111', display: 'block', marginTop: '2px' }}>{resume.class10Duration}</span>
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </section>
                        )}

                        {/* 4. Technical Skills */}
                        {resume.skills && resume.skills.trim() && (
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
                        {resume.projects && resume.projects.trim() && (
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
