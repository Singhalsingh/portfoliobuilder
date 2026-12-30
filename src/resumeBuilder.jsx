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
    profilePic: "", // 📸 Profile Picture State Added!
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
    
    // 🎨 Live Template Choice State: "corporate" | "nonit" | "student"
    const [selectedTemplate, setSelectedTemplate] = useState("corporate");
    
    const resumePaperRef = useRef(null);

    useEffect(() => {
        const existingPortfolio = localStorage.getItem("portfolioDraft");
        if (existingPortfolio) {
            setHasPortfolioData(true);
        }
        const savedLocalResume = localStorage.getItem("resumeDraft") || localStorage.getItem("resumeData");
        if (savedLocalResume) {
            setHasLocalSavedResume(true);
        }
    }, []);

    // 📂 Load previous saved resume on-demand
    const handleLoadSavedResume = () => {
        const savedLocalResume = localStorage.getItem("resumeDraft") || localStorage.getItem("resumeData");
        if (savedLocalResume) {
            try {
                const parsed = JSON.parse(savedLocalResume);
                if (parsed && typeof parsed === "object") {
                    setResume((prev) => ({ ...prev, ...parsed }));
                    if (parsed.selectedTemplate) {
                        setSelectedTemplate(parsed.selectedTemplate);
                    }
                    setSavedMessage(" Previous saved resume loaded successfully!");
                }
            } catch (e) {
                console.error("Failed to parse local resume:", e);
                setSavedMessage(" Failed to load saved resume.");
            }
        }
    };

    // ✨ Import from Portfolio Draft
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
                profilePic: resume.profilePic || "",
                gradDegree: resume.gradDegree || "Bachelor's Degree",
                gradInstitution: resume.gradInstitution || "",
                gradScore: resume.gradScore || "",
                gradDuration: resume.gradDuration || "",
                class12Degree: resume.class12Degree || "Intermediate (Class XII)",
                class12Institution: resume.class12Institution || "",
                class12Score: resume.class12Score || "",
                class12Duration: resume.class12Duration || "",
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
            localStorage.setItem("resumeDraft", JSON.stringify({ ...updatedResume, selectedTemplate }));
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
            localStorage.setItem("resumeDraft", JSON.stringify({ ...updated, selectedTemplate }));
            return updated;
        });
        setSavedMessage("");
    };

    // 📸 Handle Profile Pic Upload (Convert to Base64)
    const handleProfilePicChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setResume((prev) => {
                    const updated = { ...prev, profilePic: reader.result };
                    localStorage.setItem("resumeDraft", JSON.stringify({ ...updated, selectedTemplate }));
                    return updated;
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const saveResumeToDatabase = async (showAlert = true) => {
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
            selectedTemplate,
            education: formattedEducation,
            certifications: resume.certfications, 
        };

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

    const handlePrintPDF = async () => {
        await saveResumeToDatabase(false);
        const originalTitle = document.title;
        document.title = resume.name ? `${resume.name}_Resume` : "Resume";
        window.print();
        document.title = originalTitle;
    };

    const handleDownloadWord = async () => {
        await saveResumeToDatabase(false);
        if (!resumePaperRef.current) return;
        const contentHtml = resumePaperRef.current.innerHTML;
        const wordStyles = `
            <style>
                @page { size: A4; margin: 0.5in; }
                body { font-family: ${selectedTemplate === 'corporate' ? "'Times New Roman', Times, serif" : "'Calibri', 'Arial', sans-serif"}; color: #111111; line-height: 1.4; font-size: 11pt; }
                h1 { font-size: 20pt; font-weight: bold; text-transform: uppercase; margin: 0 0 4pt 0; }
                .resume-pdf-contact { font-size: 10pt; color: #222222; text-align: center; margin-bottom: 12pt; }
                .section-title { font-size: 11pt; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #111111; padding-bottom: 2pt; margin-top: 10pt; margin-bottom: 6pt; }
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

    const parsedSkillsList = (resume.skills || "")
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean);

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
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    .no-print {
                        display: none !important;
                    }
                    .rb-paper {
                        box-shadow: none !important;
                        border: none !important;
                        margin: 0 !important;
                        padding: ${selectedTemplate === "nonit" ? "0 !important" : "15mm 18mm !important"};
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
                /* 🎨 Template Switcher Bar styles */
                .template-switcher-bar {
                    display: flex;
                    gap: 8px;
                    background: #0f172a;
                    padding: 6px;
                    border-radius: 10px;
                    border: 1px solid #334155;
                    flex-wrap: wrap;
                }
                .tpl-btn {
                    padding: 7px 13px;
                    border-radius: 7px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    cursor: pointer;
                    border: none;
                    transition: all 0.2s ease;
                    color: #94a3b8;
                    background: transparent;
                }
                .tpl-btn:hover {
                    color: #ffffff;
                    background: rgba(255, 255, 255, 0.06);
                }
                .tpl-btn.active {
                    background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
                    color: #ffffff;
                    box-shadow: 0 3px 12px rgba(168, 85, 247, 0.35);
                }
            `}</style>

            {/* Top Navigation Bar */}
            <div className="no-print" style={{ maxWidth: '1250px', width: '100%', margin: '0 auto 1rem auto', padding: '0 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxSizing: 'border-box', flexWrap: 'wrap', gap: '10px' }}>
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
                <span className="rb-eyebrow">CAREER TOOLKIT FOR IT, NON-IT & STUDENTS</span>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                    Resume <span>Builder</span>
                </h1>
                <p style={{ color: 'var(--text-subtle)', fontSize: '1.1rem' }}>
                    Switch between Corporate IT, Modern Non-IT Executive, and Student Fresher templates in one click.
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

                    {/* 📸 Profile Picture Upload Field */}
                    <div style={{ marginBottom: '15px', border: '1px dashed #334155', padding: '12px', borderRadius: '10px', background: '#0f172a' }}>
                        <label htmlFor="rb-profilePic" style={{ display: 'block', color: '#38bdf8', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '6px' }}>
                            Profile Picture (Recommended for Non-IT Executive)
                        </label>
                        <input 
                            id="rb-profilePic" 
                            type="file" 
                            accept="image/*" 
                            onChange={handleProfilePicChange} 
                            style={{ display: 'block', width: '100%', color: '#94a3b8', fontSize: '0.85rem' }}
                        />
                        {resume.profilePic && (
                            <button 
                                type="button" 
                                onClick={() => setResume(prev => ({ ...prev, profilePic: "" }))} 
                                style={{ marginTop: '8px', background: '#ef4444', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '5px 10px', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}
                            >
                                Remove Photo
                            </button>
                        )}
                    </div>

                    <label htmlFor="rb-name">Full Name</label>
                    <input id="rb-name" name="name" value={resume.name} onChange={handleChange} placeholder="Enter your full name" />
                    
                    <label htmlFor="rb-title">Professional Title / Role</label>
                    <input
                        id="rb-title"
                        name="title"
                        value={resume.title}
                        onChange={handleChange}
                        placeholder={
                            selectedTemplate === "nonit"
                                ? "e.g. Marketing Manager / HR Executive / Financial Analyst"
                                : selectedTemplate === "student"
                                ? "e.g. Final Year Undergraduate / Management Trainee"
                                : "e.g. Full Stack Developer / Data Analyst"
                        }
                    />
                    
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
                        <input name="gradDegree" value={resume.gradDegree} onChange={handleChange} placeholder="" />
                        <label>Institution / University Name</label>
                        <input name="gradInstitution" value={resume.gradInstitution} onChange={handleChange} placeholder="University / College Name" />
                        <label>Score / CGPA / Percentage</label>
                        <input name="gradScore" value={resume.gradScore} onChange={handleChange} placeholder="" />
                        <label>Duration (Years)</label>
                        <input name="gradDuration" value={resume.gradDuration} onChange={handleChange} placeholder="" />
                    </div>

                    {/* Class XII Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Class XII (Intermediate)</h4>
                        
                        <label>Degree / Stream</label>
                        <input name="class12Degree" value={resume.class12Degree} onChange={handleChange} placeholder="e.g. Intermediate (Class XII - Commerce / Science / Arts)" />
                        <label>School Name</label>
                        <input name="class12Institution" value={resume.class12Institution} onChange={handleChange} placeholder="School Name" />
                        <label>Score / Percentage</label>
                        <input name="class12Score" value={resume.class12Score} onChange={handleChange} placeholder="" />
                        <label>Year of Completion</label>
                        <input name="class12Duration" value={resume.class12Duration} onChange={handleChange} placeholder="" />
                    </div>

                    {/* Class X Details */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Class X (High School)</h4>
                        
                        <label>Degree / Certificate Name</label>
                        <input name="class10Degree" value={resume.class10Degree} onChange={handleChange} placeholder="e.g. High School (Class X)" />
                        <label>School Name</label>
                        <input name="class10Institution" value={resume.class10Institution} onChange={handleChange} placeholder="School Name" />
                        <label>Score / Percentage</label>
                        <input name="class10Score" value={resume.class10Score} onChange={handleChange} placeholder="" />
                        <label>Year of Completion</label>
                        <input name="class10Duration" value={resume.class10Duration} onChange={handleChange} placeholder="" />
                    </div>

                    <label htmlFor="rb-skills" style={{ marginTop: '15px' }}>
                        {selectedTemplate === "nonit" ? "Core Competencies & Professional Skills" : "Skills (Technical / Soft Skills)"}
                    </label>
                    <textarea
                        id="rb-skills"
                        name="skills"
                        rows="4"
                        value={resume.skills}
                        onChange={handleChange}
                        placeholder={
                            selectedTemplate === "nonit"
                                ? "Project Management, Client Relations, MS Excel, Financial Modeling, Team Leadership, Public Speaking"
                                : "Languages: JavaScript, Python\nTools & Soft Skills: React, SQL, Communication, Teamwork"
                        }
                    />

                    <label htmlFor="rb-experience">Work Experience / Internships (Optional)</label>
                    <textarea
                        id="rb-experience"
                        name="experience"
                        rows="4"
                        value={resume.experience}
                        onChange={handleChange}
                        placeholder="Organization Name - Role (Year)&#10;• Managed key operations and improved efficiency by 25%..."
                    />

                    <label htmlFor="rb-projects">
                        {selectedTemplate === "nonit"
                            ? "Key Campaigns / Case Studies / Assignments (Optional)"
                            : "Academic / Key Projects (Bullets start with •)"}
                    </label>
                    <textarea
                        id="rb-projects"
                        name="projects"
                        rows="5"
                        value={resume.projects}
                        onChange={handleChange}
                        placeholder={
                            selectedTemplate === "nonit"
                                ? "Market Expansion Research&#10;• Conducted survey of 200+ customers and presented growth strategy..."
                                : "Project Title&#10;• Built and presented a comprehensive project..."
                        }
                    />

                    <label htmlFor="rb-projectlink">Portfolio / Project / Reference Link (Optional)</label>
                    <input id="rb-projectlink" name="projectlink" value={resume.projectlink} onChange={handleChange} placeholder="e.g. https://yourportfolio.com" />
                    {/* Certifications Box */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Certifications & Courses</h4>
                        <label htmlFor="rb-certifications">Add Certificates (Each on a new line)</label>
                        <textarea 
                            id="rb-certifications" 
                            name="certfications" 
                            rows="4" 
                            value={resume.certfications} 
                            onChange={handleChange} 
                            placeholder="• Digital Marketing Certification - Google&#10;•" 
                        />
                    </div>

                    {/* Leadership & Achievements Box */}
                    <div className="education-form-section" style={{ border: '1px solid #334155', padding: '15px', borderRadius: '10px', marginTop: '15px', marginBottom: '10px' }}>
                        <h4 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '8px', textTransform: 'uppercase' }}>Leadership & Extra-Curricular Achievements</h4>
                        <label htmlFor="rb-leadership">Add Details (Each on a new line)</label>
                        <textarea 
                            id="rb-leadership" 
                            name="leadership" 
                            rows="4" 
                            value={resume.leadership} 
                            onChange={handleChange} 
                            placeholder="• Event Head for Annual University Fest&#10;• Winner of Inter-College Debate / Business Plan Competition" 
                        />
                    </div>

                    <label htmlFor="rb-linkedin">LinkedIn Profile URL</label>
                    <input id="rb-linkedin" name="linkedin" value={resume.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />

                    <label htmlFor="rb-github">GitHub / Behance / Other Link (Optional)</label>
                    <input id="rb-github" name="github" value={resume.github} onChange={handleChange} placeholder="Optional for Non-IT candidates" />

                    {/* Action Buttons Grid */}
                    <div className="rb-actions" style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '1.5rem' }}>
                        <button type="button" className="cool-action-btn cool-save-db" onClick={handleSave} disabled={saving}>
                            {saving ? "Saving..." : " Save Resume (Sync to Dashboard & DB)"}
                        </button>
                        <button type="button" className="cool-action-btn cool-save-pdf" onClick={handlePrintPDF}>
                             Save PDF
                        </button>
                        <button type="button" className="cool-action-btn cool-save-word" onClick={handleDownloadWord}>
                             Save Word (.doc)
                        </button>
                    </div>

                    {savedMessage && <p className="rb-save-message" style={{ marginTop: '15px', textAlign: 'center', color: '#38bdf8', fontWeight: 'bold' }}>{savedMessage}</p>}
                </form>

                {/* Right side: Symmetrical Preview Paper */}
                <section className="rb-preview" aria-label="Resume preview" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    
                    {/* 🎨 TEMPLATE SWITCHER + QUICK DOWNLOAD BAR (Hidden in Print) */}
                    <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', background: '#1e293b', padding: '12px 15px', borderRadius: '12px', border: '1px solid #334155', flexWrap: 'wrap' }}>
                        
                        {/* Template Switcher Buttons */}
                        <div className="template-switcher-bar">
                            <button
                                type="button"
                                className={`tpl-btn ${selectedTemplate === "corporate" ? "active" : ""}`}
                                onClick={() => setSelectedTemplate("corporate")}
                            >
                                 Corporate / IT
                            </button>
                            <button
                                type="button"
                                className={`tpl-btn ${selectedTemplate === "nonit" ? "active" : ""}`}
                                onClick={() => setSelectedTemplate("nonit")}
                            >
                                 Non-IT / Executive
                            </button>
                            <button
                                type="button"
                                className={`tpl-btn ${selectedTemplate === "student" ? "active" : ""}`}
                                onClick={() => setSelectedTemplate("student")}
                            >
                                 Student / Fresher
                            </button>
                        </div>
                        {/* Quick Save Buttons */}
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <button 
                                type="button" 
                                onClick={handleSave} 
                                style={{ backgroundColor: '#0ea5e9', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '8px 13px', fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer' }}
                            >
                                 Save
                            </button>
                            <button 
                                type="button" 
                                onClick={handlePrintPDF} 
                                style={{ backgroundColor: '#ef4444', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '8px 13px', fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer' }}
                            >
                                 PDF
                            </button>
                            <button 
                                type="button" 
                                onClick={handleDownloadWord} 
                                style={{ backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '8px 13px', fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer' }}
                            >
                                 Word
                            </button>
                        </div>
                    </div>

                    {/* A4 PAPER CONTAINER */}
                    <article
                        className="rb-paper"
                        ref={resumePaperRef}
                        style={
                            selectedTemplate === "nonit"
                                ? { padding: "0", overflow: "hidden" }
                                : undefined
                        }
                    >
                        {/* =========================================================
                            TEMPLATE 1: 💼 CORPORATE / IT (CLASSIC SERIF ATS)
                        ========================================================= */}
                        {selectedTemplate === "corporate" && (
                            <div>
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
                                                            {line.replace(/^[•-]\s\*/, '')}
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
                                                            {line.replace(/^[•-]\s\*/, '')}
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
                                {/* 7. Certifications */}
                                {resume.certfications && resume.certfications.trim() && (
                                    <section className="resume-pdf-section">
                                        <h3 className="section-title">CERTIFICATIONS</h3>
                                        <ul style={{ margin: '0', paddingLeft: '16px', color: '#111111' }}>
                                            {resume.certfications.split('\n').filter(line => line.trim() !== '').map((certLine, idx) => (
                                                <li key={idx} style={{ fontSize: '11px', marginBottom: '3px', lineHeight: '1.35', color: '#111111' }}>
                                                    {certLine.replace(/^[•-]\s\*/, '')}
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                                {/* 8. Leadership */}
                                {resume.leadership && resume.leadership.trim() && (
                                    <section className="resume-pdf-section">
                                        <h3 className="section-title">LEADERSHIP & ACHIEVEMENTS</h3>
                                        <ul style={{ margin: '0', paddingLeft: '16px', color: '#111111' }}>
                                            {resume.leadership.split('\n').filter(line => line.trim() !== '').map((leadLine, idx) => (
                                                <li key={idx} style={{ fontSize: '11px', marginBottom: '3px', lineHeight: '1.35', color: '#111111' }}>
                                                    {leadLine.replace(/^[•-]\s\*/, '')}
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        )}

                        {/* =========================================================
                            TEMPLATE 2: 🎨 NON-IT / EXECUTIVE (MODERN 2-COLUMN)
                        ========================================================= */}
                        {selectedTemplate === "nonit" && (
                            <div style={{ display: 'flex', minHeight: '297mm', fontFamily: "'Inter', 'Calibri', sans-serif", color: '#1e293b' }}>
                                
                                {/* LEFT SIDEBAR (Dark Slate / Navy Executive Column) */}
                                <div style={{ width: '34%', background: '#1e293b', color: '#f8fafc', padding: '28px 20px', boxSizing: 'border-box' }}>
                                    
                                    {/* 📸 Profile Picture Circle (Shows uploaded pic OR Initials if empty) */}
                                    <div style={{ width: '70px', height: '70px', borderRadius: '50%', overflow: 'hidden', background: '#38bdf8', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', fontWeight: '900', marginBottom: '14px', border: '2px solid #38bdf8' }}>
                                        {resume.profilePic ? (
                                            <img src={resume.profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        ) : (
                                            resume.name ? resume.name.charAt(0).toUpperCase() : "N"
                                        )}
                                    </div>

                                    <h1 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 4px 0', color: '#ffffff', lineHeight: '1.2', textTransform: 'uppercase' }}>
                                        {resume.name || "YOUR NAME"}
                                    </h1>
                                    <p style={{ fontSize: '11px', color: '#38bdf8', fontWeight: '700', margin: '0 0 20px 0', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                                        {resume.title || "PROFESSIONAL TITLE"}
                                    </p>

                                    {/* Contact Info */}
                                    <div style={{ marginBottom: '22px' }}>
                                        <h4 style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#94a3b8', borderBottom: '1px solid #334155', paddingBottom: '4px', marginBottom: '8px' }}>
                                            Contact Details
                                        </h4>
                                        <div style={{ fontSize: '10px', lineHeight: '1.6', color: '#e2e8f0', wordBreak: 'break-word' }}>
                                            {resume.phone && <div> {resume.phone}</div>}
                                            {resume.email && <div> {resume.email}</div>}
                                            {resume.location && <div> {resume.location}</div>}
                                            {resume.linkedin && <div> {resume.linkedin}</div>}
                                            {resume.github && <div> {resume.github}</div>}
                                        </div>
                                    </div>
                                    {/* Core Competencies / Skills */}
                                    {parsedSkillsList.length > 0 && (
                                        <div style={{ marginBottom: '22px' }}>
                                            <h4 style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#94a3b8', borderBottom: '1px solid #334155', paddingBottom: '4px', marginBottom: '10px' }}>
                                                Core Competencies
                                            </h4>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                {parsedSkillsList.map((skill, idx) => (
                                                    <div key={idx} style={{ fontSize: '10px', background: 'rgba(255,255,255,0.08)', padding: '5px 9px', borderRadius: '4px', color: '#f1f5f9', fontWeight: '500' }}>
                                                        • {skill}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {/* Education in Sidebar */}
                                    {((resume.gradDegree && resume.gradDegree.trim()) ||
                                      (resume.class12Degree && resume.class12Degree.trim()) ||
                                      (resume.class10Degree && resume.class10Degree.trim())) && (
                                        <div>
                                            <h4 style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#94a3b8', borderBottom: '1px solid #334155', paddingBottom: '4px', marginBottom: '10px' }}>
                                                Education
                                            </h4>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '10px' }}>
                                                {resume.gradDegree && (
                                                    <div>
                                                        <strong style={{ color: '#ffffff', display: 'block' }}>{resume.gradDegree}</strong>
                                                        <span style={{ color: '#cbd5e1', display: 'block' }}>{resume.gradInstitution}</span>
                                                        <span style={{ color: '#38bdf8', fontSize: '9.5px' }}>
                                                            {[resume.gradScore, resume.gradDuration].filter(Boolean).join(" | ")}
                                                        </span>
                                                    </div>
                                                )}
                                                {resume.class12Degree && (
                                                    <div style={{ marginTop: "4px" }}>
                                                        <strong style={{ color: '#ffffff', display: 'block' }}>{resume.class12Degree}</strong>
                                                        <span style={{ color: '#cbd5e1', display: 'block' }}>{resume.class12Institution}</span>
                                                        <span style={{ color: '#38bdf8', fontSize: '9.5px' }}>
                                                            {[resume.class12Score, resume.class12Duration].filter(Boolean).join(" | ")}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {/* RIGHT MAIN COLUMN */}
                                <div style={{ width: '66%', padding: '28px 24px', boxSizing: 'border-box', background: '#ffffff' }}>
                                    {/* Executive Summary */}
                                    {resume.summary && resume.summary.trim() && (
                                        <div style={{ marginBottom: '18px' }}>
                                            <h3 style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', color: '#0f172a', borderBottom: '2px solid #0ea5e9', paddingBottom: '4px', margin: '0 0 8px 0', letterSpacing: '0.8px' }}>
                                                Executive Summary
                                            </h3>
                                            <p style={{ fontSize: '10.8px', lineHeight: '1.5', color: '#334155', margin: 0 }}>
                                                {resume.summary}
                                            </p>
                                        </div>
                                    )}
                                    {/* Professional Experience */}
                                    {resume.experience && resume.experience.trim() && (
                                        <div style={{ marginBottom: '18px' }}>
                                            <h3 style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', color: '#0f172a', borderBottom: '2px solid #0ea5e9', paddingBottom: '4px', margin: '0 0 8px 0', letterSpacing: '0.8px' }}>
                                                Work History
                                            </h3>
                                            <div style={{ fontSize: '10.8px', color: '#334155', whiteSpace: 'pre-line', lineHeight: '1.5' }}>
                                                {resume.experience}
                                            </div>
                                        </div>
                                    )}
                                    {/* Projects & Campaigns */}
                                    {resume.projects && resume.projects.trim() && (
                                        <div style={{ marginBottom: '18px' }}>
                                            <h3 style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', color: '#0f172a', borderBottom: '2px solid #0ea5e9', paddingBottom: '4px', margin: '0 0 8px 0', letterSpacing: '0.8px' }}>
                                                Projects & Key Campaigns
                                            </h3>
                                            <div style={{ fontSize: '10.8px', color: '#334155', whiteSpace: 'pre-line', lineHeight: '1.5' }}>
                                                {resume.projects}
                                            </div>
                                            {resume.projectlink && (
                                                <p style={{ fontSize: '10px', marginTop: '6px', color: '#4f46e5', fontWeight: '700' }}>
                                                     Live Link: {resume.projectlink}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                    {/* Certifications & Extra leadership details */}
                                    {resume.certfications && resume.certfications.trim() && (
                                        <div style={{ marginBottom: '18px' }}>
                                            <h3 style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', color: '#0f172a', borderBottom: '2px solid #0ea5e9', paddingBottom: '4px', margin: '0 0 8px 0', letterSpacing: '0.8px' }}>
                                                Credentials & Courses
                                            </h3>
                                            <ul style={{ margin: '0', paddingLeft: '16px', fontSize: '10.5px', color: '#334155' }}>
                                                {resume.certfications.split('\n').map((line, idx) => (
                                                    <li key={idx} style={{ marginBottom: '3px' }}>{line.replace(/^[•-]\s\*/, '')}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {resume.leadership && resume.leadership.trim() && (
                                        <div>
                                            <h3 style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', color: '#0f172a', borderBottom: '2px solid #0ea5e9', paddingBottom: '4px', margin: '0 0 8px 0', letterSpacing: '0.8px' }}>
                                                Leadership & Honors
                                            </h3>
                                            <ul style={{ margin: '0', paddingLeft: '16px', fontSize: '10.5px', color: '#334155' }}>
                                                {resume.leadership.split('\n').map((line, idx) => (
                                                    <li key={idx} style={{ marginBottom: '3px' }}>{line.replace(/^[•-]\s\*/, '')}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* =========================================================
                            TEMPLATE 3: 🎓 STUDENT / FRESHER (ACADEMIC MINIMALIST)
                        ========================================================= */}
                        {selectedTemplate === "student" && (
                            <div style={{ fontFamily: "'Inter', sans-serif", color: '#1e293b', textAlign: 'left' }}>
                                {/* Clean Academic Header */}
                                <div style={{ borderBottom: '3px solid #6366f1', paddingBottom: '12px', marginBottom: '18px' }}>
                                    <h1 style={{ fontSize: '26px', fontWeight: '900', color: '#0f172a', margin: '0 0 4px 0', textTransform: 'uppercase' }}>
                                        {resume.name || "YOUR NAME"}
                                    </h1>
                                    <p style={{ fontSize: '13px', fontWeight: '700', color: '#6366f1', margin: '0 0 8px 0', textTransform: 'uppercase' }}>
                                        {resume.title || "STUDENT / FRESHER"}
                                    </p>
                                    <div style={{ fontSize: '10px', color: '#475569', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                                        {resume.phone && <span> {resume.phone}</span>}
                                        {resume.email && <span> {resume.email}</span>}
                                        {resume.location && <span> {resume.location}</span>}
                                        {resume.linkedin && <span> LinkedIn</span>}
                                        {resume.github && <span> GitHub</span>}
                                    </div>
                                </div>
                                {/* Objective */}
                                {resume.summary && (
                                    <div style={{ marginBottom: '18px' }}>
                                        <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#6366f1', borderBottom: '1px solid #e2e8f0', paddingBottom: '3px', margin: '0 0 6px 0', textTransform: 'uppercase' }}>Objective</h3>
                                        <p style={{ fontSize: '10.5px', lineHeight: '1.5', margin: 0 }}>{resume.summary}</p>
                                    </div>
                                )}
                                {/* Education Detail List (Academic Highlighted) */}
                                <div style={{ marginBottom: '18px' }}>
                                    <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#6366f1', borderBottom: '1px solid #e2e8f0', paddingBottom: '3px', margin: '0 0 8px 0', textTransform: 'uppercase' }}>Academic Profile</h3>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10px' }}>
                                        <thead>
                                            <tr style={{ background: '#f8fafc', textAlign: 'left', fontWeight: 'bold' }}>
                                                <th style={{ padding: '6px', border: '1px solid #e2e8f0' }}>Degree / Course</th>
                                                <th style={{ padding: '6px', border: '1px solid #e2e8f0' }}>Institution / Board</th>
                                                <th style={{ padding: '6px', border: '1px solid #e2e8f0' }}>Score / Score %</th>
                                                <th style={{ padding: '6px', border: '1px solid #e2e8f0' }}>Year</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {resume.gradDegree && (
                                                <tr>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0', fontWeight: 'bold' }}>{resume.gradDegree}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.gradInstitution}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0', color: '#6366f1', fontWeight: 'bold' }}>{resume.gradScore}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.gradDuration}</td>
                                                </tr>
                                            )}
                                            {resume.class12Degree && (
                                                <tr>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0', fontWeight: 'bold' }}>{resume.class12Degree}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.class12Institution}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.class12Score}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.class12Duration}</td>
                                                </tr>
                                            )}
                                            {resume.class10Degree && (
                                                <tr>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0', fontWeight: 'bold' }}>{resume.class10Degree}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.class10Institution}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.class10Score}</td>
                                                    <td style={{ padding: '6px', border: '1px solid #e2e8f0' }}>{resume.class10Duration}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                {/* Skills */}
                                {parsedSkillsList.length > 0 && (
                                    <div style={{ marginBottom: '18px' }}>
                                        <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#6366f1', borderBottom: '1px solid #e2e8f0', paddingBottom: '3px', margin: '0 0 6px 0', textTransform: 'uppercase' }}>Key Skills & Competencies</h3>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                            {parsedSkillsList.map((skill, idx) => (
                                                <span key={idx} style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '3px 8px', borderRadius: '4px', fontSize: '9.5px', fontWeight: '600', color: '#1e293b' }}>
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {/* Projects & Case Studies */}
                                {resume.projects && (
                                    <div style={{ marginBottom: '18px' }}>
                                        <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#6366f1', borderBottom: '1px solid #e2e8f0', paddingBottom: '3px', margin: '0 0 6px 0', textTransform: 'uppercase' }}>Key Academic Projects</h3>
                                        <div style={{ fontSize: '10.5px', whiteSpace: 'pre-line', lineHeight: '1.4' }}>{resume.projects}</div>
                                        {resume.projectlink && <div style={{ fontSize: '9.5px', color: '#6366f1', marginTop: '4px' }}>🔗 Project Reference: {resume.projectlink}</div>}
                                    </div>
                                )}
                                {/* Certifications */}
                                {resume.certfications && (
                                    <div style={{ marginBottom: '18px' }}>
                                        <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#6366f1', borderBottom: '1px solid #e2e8f0', paddingBottom: '3px', margin: '0 0 6px 0', textTransform: 'uppercase' }}>Certifications & Extracurricular Courses</h3>
                                        <ul style={{ margin: '0', paddingLeft: '15px', fontSize: '10.5px' }}>
                                            {resume.certfications.split('\n').filter(Boolean).map((line, idx) => (
                                                <li key={idx}>{line.replace(/^[•-]\s\*/, '')}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {/* Leadership / Extracurriculars */}
                                {resume.leadership && (
                                    <div>
                                        <h3 style={{ fontSize: '11px', fontWeight: '800', color: '#6366f1', borderBottom: '1px solid #e2e8f0', paddingBottom: '3px', margin: '0 0 6px 0', textTransform: 'uppercase' }}>Extra-Curricular Achievements & Leadership Positions</h3>
                                        <ul style={{ margin: '0', paddingLeft: '15px', fontSize: '10.5px' }}>
                                            {resume.leadership.split('\n').filter(Boolean).map((line, idx) => (
                                                <li key={idx}>{line.replace(/^[•-]\s\*/, '')}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </article>
                </section>
            </div>
        </main>
    );
}

export default ResumeBuilder;
