import React, { useState, useEffect, useRef } from 'react';
import './styles/resumebuilder.css';
import { Link } from 'react-router-dom';

// 🌐 Live Render Backend API URL
const API_BASE_URL = window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : 'https://portfolio-builder-backend-jdhz.onrender.com';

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
    certfications: "",
    leadership: "",
    linkedin: "",
    github: "",
};

function ResumeBuilder() {
    // 💡 Always starts with a completely fresh, blank resume state on page load/reload!
    const [resume, setResume] = useState(initialResume);
    const [savedMessage, setSavedMessage] = useState("");
    const [saving, setSaving] = useState(false);
    const [hasPortfolioData, setHasPortfolioData] = useState(false);
    const [hasLocalSavedResume, setHasLocalSavedResume] = useState(false);
    const resumePaperRef = useRef(null);

    useEffect(() => {
        // Check if portfolio draft exists for quick auto-fill option
        const existingPortfolio = localStorage.getItem("portfolioDraft");
        if (existingPortfolio) {
            setHasPortfolioData(true);
        }

        // Check if there is any saved resume in localStorage to enable "Load Saved Resume" button
        const savedLocalResume = localStorage.getItem("resumeDraft") || localStorage.getItem("resumeData");
        if (savedLocalResume) {
            setHasLocalSavedResume(true);
        }
    }, []);

    // 📂 Manually load previous saved resume on-demand
    const handleLoadSavedResume = () => {
        const savedLocalResume = localStorage.getItem("resumeDraft") || localStorage.getItem("resumeData");
        if (savedLocalResume) {
            try {
                const parsed = JSON.parse(savedLocalResume);
                if (parsed && typeof parsed === "object") {
                    setResume((prev) => ({ ...prev, ...parsed }));
                    setSavedMessage("📂 Previous saved resume loaded successfully!");
                }
            } catch (e) {
                console.error("Failed to parse local resume:", e);
                setSavedMessage("⚠️ Failed to load saved resume.");
            }
        } else {
            setSavedMessage("⚠️ No saved resume found in browser memory.");
        }
    };

    // ✨ Import from Portfolio Draft handler
    const handleImportFromPortfolio = () => {
        try {
            const draft = JSON.parse(localStorage.getItem("portfolioDraft") || "null");
            const updatedResume = {
                ...resume,
                name: draft?.name || resume.name || "",
                title: draft?.title || resume.title || "",
                email: draft?.email || resume.email || "",
                phone: draft?.phone || resume.phone || "",
                location: draft?.location || resume.location || "",
                summary: draft?.about || resume.summary || "",
                skills: Array.isArray(draft?.skills)
                    ? draft.skills.join(", ")
                    : (draft?.skills || resume.skills || ""),

                // Graduation defaults
                gradDegree: resume.gradDegree || "Bachelor of Computer Applications (BCA)",
                gradInstitution: resume.gradInstitution || "Invertis University, Bareilly, UP",
                gradScore: resume.gradScore || "CGPA: 6.15*",
                gradDuration: resume.gradDuration || "2024 – 2027",

                // Class XII defaults
                class12Degree: resume.class12Degree || "Intermediate (Class XII)",
                class12Institution: resume.class12Institution || "Saraswati Vidya Mandir, Bareilly",
                class12Score: resume.class12Score || "56.6%",
                class12Duration: resume.class12Duration || "2022 – 2023",

                experience: draft?.experience || resume.experience || "",
                projects: Array.isArray(draft?.projects)
                    ? draft.projects.join("\n")
                    : (draft?.projects || resume.projects || ""),

                projectlink: draft?.projectlink || resume.projectlink || "",
                linkedin: draft?.linkedin || resume.linkedin || "",
                github: draft?.github || resume.github || "",
                certfications: draft?.certfications || resume.certfications || "",
                leadership: draft?.leadership || resume.leadership || "",
            };

            setResume(updatedResume);
            localStorage.setItem("resumeDraft", JSON.stringify(updatedResume));
            setSavedMessage("✨ Portfolio details imported & synced!");
        } catch (error) {
            console.error("Failed to import:", error);
        }
    };

    // ✏️ Handle Input Change + Sync to LocalStorage
    const handleChange = (event) => {
        const { name, value } = event.target;
        setResume((prev) => {
            const updated = { ...prev, [name]: value };
            localStorage.setItem("resumeDraft", JSON.stringify(updated));
            return updated;
        });
        setSavedMessage("");
    };

    // ☁️ Save Resume Data to LocalStorage + MongoDB Cloud Database
    const saveResumeToDatabase = async (showAlert = true) => {
        // Build combined education text so Dashboard modal can also read it easily
        const formattedEducation = [
            resume.gradDegree
                ? `${resume.gradDegree} — ${resume.gradInstitution} (${resume.gradScore || ""} | ${resume.gradDuration || ""})`
                : "",
            resume.class12Degree
                ? `${resume.class12Degree} — ${resume.class12Institution} (${resume.class12Score || ""} | ${resume.class12Duration || ""})`
                : "",
            resume.class10Degree
                ? `${resume.class10Degree} — ${resume.class10Institution} (${resume.class10Score || ""} | ${resume.class10Duration || ""})`
                : "",
        ]
            .filter(Boolean)
            .join("\n");

        const payloadToSave = {
            ...resume,
            education: formattedEducation,
            certifications: resume.certfications, 
        };

        // 1. Always save in localStorage immediately so Dashboard shows it 100% of the time
        localStorage.setItem("resumeDraft", JSON.stringify(payloadToSave));
        setHasLocalSavedResume(true);

        const token = localStorage.getItem("token");

        if (!token) {
            if (showAlert) {
                setSavedMessage("✅ Saved locally! Log in to sync permanently with cloud DB.");
            }
            return true;
        }

        try {
            setSaving(true);
            const response = await fetch(`${API_BASE_URL}/api/resume/save`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(payloadToSave),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save resume");
            }

            if (showAlert) {
                setSavedMessage("✅ Resume saved to MongoDB & Dashboard successfully!");
            }
            return true;
        } catch (error) {
            console.error("Database save error:", error);
            if (showAlert) {
                setSavedMessage("✅ Resume saved to Dashboard! (Cloud sync pending)");
            }
            return false;
        } finally {
            setSaving(false);
        }
    };

    const handleSave = async () => {
        await saveResumeToDatabase(true);
    };

    // 🖨️ Save as PDF
    const handlePrintPDF = async () => {
        await saveResumeToDatabase(false);
        const originalTitle = document.title;
        document.title = resume.name ? `${resume.name}_Resume` : "Resume";
        window.print();
        document.title = originalTitle;
    };

    // 📝 Download as MS Word (.doc) Document
    const handleDownloadWord = async () => {
        await saveResumeToDatabase(false);
        if (!resumePaperRef.current) return;

        const contentHtml = resumePaperRef.current.innerHTML;
        const wordStyles = `
            <style>
                @page { size: A4; margin: 0.6in; }
                body { font-family: 'Times New Roman', Times, serif; color: #111111; line-height: 1.4; font-size: 11pt; }
                h1 { font-size: 20pt; font-weight: bold; text-transform: uppercase; margin: 0 0 4pt 0; text-align: center; }
                .resume-pdf-contact { font-size: 10pt; color: #222222; text-align: center; margin-bottom: 12pt; }
                .section-title { font-size: 11pt; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #111111; padding-bottom: 2pt; margin-top: 10pt; margin-bottom: 6pt; }
                p, li, span, div { font-family: 'Times New Roman', Times, serif; }
                ul { margin-top: 2pt; margin-bottom: 6pt; padding-left: 18pt; }
                li { margin-bottom: 2pt; }
            </style>
        `;

        const fullHtml = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' 
                  xmlns:w='urn:schemas-microsoft-com:office:word' 
                  xmlns='http://www.w3.org/TR/REC-html40'>
            <head>
                <meta charset='utf-8'>
                <title>${resume.name || 'Resume'}</title>
                ${wordStyles}
            </head>
            <body>
                ${contentHtml}
            </body>
            </html>
        `;

        const blob = new Blob(['\ufeff', fullHtml], {
            type: 'application/msword'
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const fileName = resume.name ? `${resume.name.trim().replace(/\s+/g, '_')}_Resume.doc` : 'Resume.doc';
        
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <main className="rb-page" style={{ paddingTop: '1.5rem', paddingBottom: '3rem', minHeight: '100vh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
            
            {/* 🎨 PRINT CSS FIX & BUTTON STYLES */}
            <style>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 0 !important;
                    }
                    body {
                        margin: 0 !important;
                        padding: 0 !important;
                        background: #ffffff !important;
                    }
                    .no-print {
                        display: none !important;
                    }
                    .rb-paper {
                        box-shadow: none !important;
                        border: none !important;
                        margin: 0 !important;
                        padding: 15mm 18mm !important;
                        width: 100% !important;
                        max-width: 100% !important;
                    }
                }

                .cool-action-btn {
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    gap: 10px !important;
                    height: 52px !important;
                    padding: 0 20px !important;
                    font-size: 0.95rem !important;
                    font-weight: 700 !important;
                    border-radius: 12px !important;
                    border: none !important;
                    cursor: pointer !important;
                    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
                    width: 100% !important;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
                    text-transform: none !important;
                }

                .cool-action-btn:active {
                    transform: scale(0.97) !important;
                }

                .cool-save-db {
                    background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%) !important;
                    color: #ffffff !important;
                }
                .cool-save-db:hover {
                    transform: translateY(-2px) !important;
                    box-shadow: 0 6px 20px rgba(14, 165, 233, 0.4) !important;
                    filter: brightness(1.1);
                }

                .cool-save-pdf {
                    background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%) !important;
                    color: #ffffff !important;
                }
                .cool-save-pdf:hover {
                    transform: translateY(-2px) !important;
                    box-shadow: 0 6px 20px rgba(6, 182, 212, 0.4) !important;
                    filter: brightness(1.1);
                }

                .cool-save-word {
                    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%) !important;
                    color: #ffffff !important;
                }
                .cool-save-word:hover {
                    transform: translateY(-2px) !important;
                    box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4) !important;
                    filter: brightness(1.1);
                }
            `}</style>

            {/* Top Navigation Bar */}
            <div className="no-print" style={{ maxWidth: '1250px', width: '100%', margin: '0 auto 1rem auto', padding: '0 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxSizing: 'border-box' }}>
                <Link
                    to="/dashboard"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#38bdf8',
                        textDecoration: 'none',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        background: 'rgba(56, 189, 248, 0.1)',
                        padding: '8px 16px',
                        borderRadius: '50px',
                        border: '1px solid rgba(56, 189, 248, 0.3)'
                    }}
                >
                    ← Back to Dashboard
                </Link>
                
                {/* 📂 On-Demand Load Saved Resume Button */}
                {hasLocalSavedResume && (
                    <button
                        type="button"
                        onClick={handleLoadSavedResume}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#a855f7',
                            background: 'rgba(168, 85, 247, 0.1)',
                            border: '1px solid rgba(168, 85, 247, 0.3)',
                            padding: '8px 16px',
                            borderRadius: '50px',
                            fontWeight: '700',
                            fontSize: '0.95rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        📂 Load Saved Resume
                    </button>
                )}
            </div>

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
                    <input id="rb-phone" name="phone" value={resume.phone} onChange={handleChange} placeholder="e.g. +91 9000000000" />

                    <label htmlFor="rb-location">Location</label>
                    <input id="rb-location" name="location" value={resume.location} onChange={handleChange} placeholder="City, State" />

                    <label htmlFor="rb-summary">Objective / Summary</label>
                    <textarea id="rb-summary" name="summary" rows="4" value={resume.summary} onChange={handleChange} placeholder="Write a strong career objective..." />

                    {/* Graduation Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Graduation (College)</h4>
                        
                        <label>Degree / Program Name</label>
                        <input name="gradDegree" value={resume.gradDegree} onChange={handleChange} placeholder="e.g. Bachelor of Computer Applications (BCA)" />

                        <label>Institution / University Name</label>
                        <input name="gradInstitution" value={resume.gradInstitution} onChange={handleChange} placeholder="e.g. Invertis University" />

                        <label>Score / CGPA</label>
                        <input name="gradScore" value={resume.gradScore} onChange={handleChange} placeholder="e.g. CGPA: 8.2" />

                        <label>Duration (Years)</label>
                        <input name="gradDuration" value={resume.gradDuration} onChange={handleChange} placeholder="e.g. 2024 – 2027" />
                    </div>

                    {/* Class XII Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Class XII (Intermediate)</h4>
                        
                        <label>Degree / Stream</label>
                        <input name="class12Degree" value={resume.class12Degree} onChange={handleChange} placeholder="e.g. Intermediate (Class XII)" />

                        <label>School Name</label>
                        <input name="class12Institution" value={resume.class12Institution} onChange={handleChange} placeholder="School Name" />

                        <label>Score / Percentage</label>
                        <input name="class12Score" value={resume.class12Score} onChange={handleChange} placeholder="e.g. 78%" />

                        <label>Year of Completion</label>
                        <input name="class12Duration" value={resume.class12Duration} onChange={handleChange} placeholder="e.g. 2023" />
                    </div>

                    {/* Class X Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Class X (High School)</h4>
                        
                        <label>Degree / Certificate Name</label>
                        <input name="class10Degree" value={resume.class10Degree} onChange={handleChange} placeholder="e.g. High School (Class X)" />

                        <label>School Name</label>
                        <input name="class10Institution" value={resume.class10Institution} onChange={handleChange} placeholder="School Name" />

                        <label>Score / Percentage</label>
                        <input name="class10Score" value={resume.class10Score} onChange={handleChange} placeholder="e.g. 82%" />

                        <label>Year of Completion</label>
                        <input name="class10Duration" value={resume.class10Duration} onChange={handleChange} placeholder="e.g. 2021" />
                    </div>

                    <label htmlFor="rb-skills" style={{ marginTop: '15px' }}>Technical Skills</label>
                    <textarea id="rb-skills" name="skills" rows="4" value={resume.skills} onChange={handleChange} placeholder="Languages: JavaScript, Python&#10;Frontend: React, HTML, CSS" />

                    <label htmlFor="rb-experience">Work Experience / Internships (Optional)</label>
                    <textarea id="rb-experience" name="experience" rows="4" value={resume.experience} onChange={handleChange} placeholder="Company Name - Role (2025)&#10;• Developed responsive web components..." />

                    <label htmlFor="rb-projects">Projects (Bullets start with •)</label>
                    <textarea id="rb-projects" name="projects" rows="5" value={resume.projects} onChange={handleChange} placeholder="Project Title&#10;• Built a full-stack web application..." />

                    <label htmlFor="rb-projectlink">Project Links (Optional)</label>
                    <input id="rb-projectlink" name="projectlink" value={resume.projectlink} onChange={handleChange} placeholder="e.g. https://github.com/username/project" />

                    {/* Certifications Box */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Certifications & Achievements</h4>
                        <label htmlFor="rb-certifications">Add Certificates (Each on a new line)</label>
                        <textarea 
                            id="rb-certifications" 
                            name="certfications" 
                            rows="4" 
                            value={resume.certfications} 
                            onChange={handleChange} 
                            placeholder="• Full Stack Web Development - Coursera&#10;• Python Data Structures - NPTEL" 
                        />
                    </div>

                    {/* Leadership & Achievements Box */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px', marginBottom: '10px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Leadership & Achievements</h4>
                        <label htmlFor="rb-leadership">Add Details (Each on a new line)</label>
                        <textarea 
                            id="rb-leadership" 
                            name="leadership" 
                            rows="4" 
                            value={resume.leadership} 
                            onChange={handleChange} 
                            placeholder="• Head Coordinator for College Hackathon 2026&#10;• Led a team of 4 developers for graduation capstone project" 
                        />
                    </div>

                    <label htmlFor="rb-linkedin">LinkedIn URL</label>
                    <input id="rb-linkedin" name="linkedin" value={resume.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />

                    <label htmlFor="rb-github">GitHub URL</label>
                    <input id="rb-github" name="github" value={resume.github} onChange={handleChange} placeholder="https://github.com/username" />

                    {/* Action Buttons Grid */}
                    <div className="rb-actions" style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '1.5rem' }}>
                        <button type="button" className="cool-action-btn cool-save-db" onClick={handleSave} disabled={saving}>
                            {saving ? "Saving..." : "💾 Save Resume (Sync to Dashboard & DB)"}
                        </button>
                        <button type="button" className="cool-action-btn cool-save-pdf" onClick={handlePrintPDF}>
                            📄 Save PDF
                        </button>
                        <button type="button" className="cool-action-btn cool-save-word" onClick={handleDownloadWord}>
                            📝 Save Word (.doc)
                        </button>
                    </div>

                    {savedMessage && <p className="rb-save-message" style={{ marginTop: '15px', textAlign: 'center', color: '#38bdf8', fontWeight: 'bold' }}>{savedMessage}</p>}
                </form>

                {/* Right side: Symmetrical Preview Paper */}
                <section className="rb-preview" aria-label="Resume preview" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    
                    {/* Side Quick Download Bar (Hidden in Print) */}
                    <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '10px', background: '#1e293b', padding: '10px 15px', borderRadius: '10px', border: '1px solid #334155', flexWrap: 'wrap' }}>
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem', marginRight: 'auto', fontWeight: '500' }}>
                            Live A4 Preview
                        </span>
                        <button 
                            type="button" 
                            onClick={handleSave} 
                            style={{ backgroundColor: '#0ea5e9', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '8px 14px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}
                        >
                            💾 Save
                        </button>
                        <button 
                            type="button" 
                            onClick={handlePrintPDF} 
                            style={{ backgroundColor: '#ef4444', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '8px 14px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}
                        >
                            📄 Save PDF
                        </button>
                        <button 
                            type="button" 
                            onClick={handleDownloadWord} 
                            style={{ backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '8px 14px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}
                        >
                            📝 Save Word (.doc)
                        </button>
                    </div>

                    <article className="rb-paper" ref={resumePaperRef}>
                        
                        {/* 1. Centered Header */}
                        <div className="resume-pdf-header" style={{ textAlign: 'center', marginBottom: '15px' }}>
                            <h1 style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '1px', margin: '0 0 4px 0', color: '#111111', textTransform: 'uppercase', fontFamily: "'Times New Roman', Times, serif" }}>
                                {resume.name ? resume.name.toUpperCase() : "YOUR NAME"}
                            </h1>
                            {resume.title && resume.title.trim() && (
                                <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#333333', margin: '0 0 4px 0', fontFamily: "'Times New Roman', Times, serif" }}>
                                    {resume.title}
                                </p>
                            )}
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
                                <p className="section-content" style={{ fontSize: '11px', lineHeight: '1.4', margin: '0', color: '#111111' }}>
                                    {resume.summary}
                                </p>
                            </section>
                        )}

                        {/* 3. Education */}
                        {((resume.gradDegree && resume.gradDegree.trim()) || 
                          (resume.class12Degree && resume.class12Degree.trim()) || 
                          (resume.class10Degree && resume.class10Degree.trim())) && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">EDUCATION</h3>
                                <div className="education-grid" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    
                                    {/* A. Graduation */}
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

                                    {/* B. Class XII */}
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

                                    {/* C. Class X */}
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
                                                <p key={idx} className="skill-line" style={{ fontSize: '11px', margin: '0 0 4px 0', lineHeight: '1.35', color: '#111111' }}>
                                                    <strong>{category}:</strong>{list}
                                                </p>
                                            );
                                        }
                                        return <p key={idx} className="skill-line" style={{ fontSize: '11px', margin: '0 0 4px 0', lineHeight: '1.35', color: '#111111' }}>{skillLine}</p>;
                                    })}
                                </div>
                            </section>
                        )}

                        {/* 5. Work Experience */}
                        {resume.experience && resume.experience.trim() && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">WORK EXPERIENCE</h3>
                                <div className="projects-content">
                                    {resume.experience.split('\n').map((line, idx) => {
                                        if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
                                            return (
                                                <li key={idx} style={{ fontSize: '11px', marginLeft: '15px', marginBottom: '2px', listStyleType: 'disc', lineHeight: '1.35', color: '#111111' }}>
                                                    {line.replace(/^[•-]\s*/, '')}
                                                </li>
                                            );
                                        }
                                        return (
                                            <h4 key={idx} style={{ fontSize: '11.5px', fontWeight: 'bold', marginTop: '6px', marginBottom: '2px', color: '#111111' }}>
                                                {line}
                                            </h4>
                                        );
                                    })}
                                </div>
                            </section>
                        )}

                        {/* 6. Projects */}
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
                                    {resume.projectlink && resume.projectlink.trim() && (
                                        <p style={{ fontSize: '10.5px', marginTop: '4px', color: '#111111' }}>
                                            <strong>Project Link: </strong>{resume.projectlink}
                                        </p>
                                    )}
                                </div>
                            </section>
                        )}

                        {/* 7. Certifications Section */}
                        {resume.certfications && resume.certfications.trim() && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">CERTIFICATIONS</h3>
                                <ul style={{ margin: '0', paddingLeft: '16px', color: '#111111' }}>
                                    {resume.certfications.split('\n').filter(line => line.trim() !== '').map((certLine, idx) => (
                                        <li key={idx} style={{ fontSize: '11px', marginBottom: '3px', lineHeight: '1.35', color: '#111111' }}>
                                            {certLine.replace(/^[•-]\s*/, '')}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* 8. Leadership & Achievements */}
                        {resume.leadership && resume.leadership.trim() && (
                            <section className="resume-pdf-section">
                                <h3 className="section-title">LEADERSHIP & ACHIEVEMENTS</h3>
                                <ul style={{ margin: '0', paddingLeft: '16px', color: '#111111' }}>
                                    {resume.leadership.split('\n').filter(line => line.trim() !== '').map((leadLine, idx) => (
                                        <li key={idx} style={{ fontSize: '11px', marginBottom: '3px', lineHeight: '1.35', color: '#111111' }}>
                                            {leadLine.replace(/^[•-]\s*/, '')}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                    </article>
                </section>
            </div>
        </main>
    );
}

export default ResumeBuilder;
