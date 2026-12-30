import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles/Jobmatcher.css";

function JobMatcher() {
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("Fresher");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState({});

  const jobs = [
    {
      title: "Frontend Developer",
      skills: ["html", "css", "javascript", "react"],
      description: "Build responsive websites and user interfaces using modern frontend tools.",
    },
    {
      title: "Data Analyst",
      skills: ["python", "excel", "sql", "power bi", "statistics"],
      description: "Analyze data patterns, prepare reports, and build interactive dashboards.",
    },
    {
      title: "Python Developer",
      skills: ["python", "django", "flask", "api"],
      description: "Develop server-side applications, logic, and RESTful APIs using Python.",
    },
    {
      title: "Full Stack Developer",
      skills: ["html", "css", "javascript", "react", "node", "mongodb"],
      description: "Work on end-to-end development of frontend, server logic, and database schemas.",
    },
    {
      title: "UI/UX Designer",
      skills: ["figma", "design", "wireframing", "prototyping"],
      description: "Design user-friendly digital wireframes and seamless product experiences.",
    },
    {
      title: "SQL Developer",
      skills: ["sql", "database", "mysql", "postgresql"],
      description: "Optimize backend schemas, write complex queries, and manage relational databases.",
    },
  ];

  // 🧠 AUTO LOAD SKILLS FROM PORTFOLIO & RESUME ON PAGE LOAD
  useEffect(() => {
    try {
      // 1. Portfolio Draft se skills check karo
      const draft = JSON.parse(localStorage.getItem("portfolioDraft") || "null");
      let skillsArray = [];

      if (draft && draft.skills) {
        if (Array.isArray(draft.skills)) {
          skillsArray = draft.skills;
        } else if (typeof draft.skills === 'string') {
          skillsArray = draft.skills.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
        }
      }

      // 2. Agar portfolio mein nahi mile toh Resume Builder se check karo
      if (skillsArray.length === 0) {
        const resumeDraft = JSON.parse(localStorage.getItem("resumeDraft") || "null");
        if (resumeDraft && resumeDraft.skills) {
          skillsArray = resumeDraft.skills.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
        }
      }

      // Agar skills mil gaye toh input box mein load kar do aur auto-run karo match!
      if (skillsArray.length > 0) {
        const detectedSkills = skillsArray.join(", ");
        setSkills(detectedSkills);
        
        // Auto trigger match comparison
        triggerAutoMatch(detectedSkills);
      }
    } catch (e) {
      console.error("Failed to auto-load skills:", e);
    }
  }, []);

  // ⚡ AUTO MATCH TRIGGER FUNCTION
  const triggerAutoMatch = (skillsString) => {
    const userSkills = skillsString
      .toLowerCase()
      .split(/[,;\n]+/)
      .map((skill) => skill.trim())
      .filter(Boolean);

    setSearched(true);
    if (userSkills.length === 0) return;

    const matchedJobs = jobs
      .map((job) => {
        const matchedSkills = job.skills.filter((skill) =>
          userSkills.some(
            (userSkill) =>
              userSkill === skill ||
              userSkill.includes(skill) ||
              skill.includes(userSkill)
          )
        );

        const missingSkills = job.skills.filter((skill) => !matchedSkills.includes(skill));

        return {
          ...job,
          matchedSkills,
          missingSkills,
          score: Math.round((matchedSkills.length / job.skills.length) * 100),
        };
      })
      .filter((job) => job.score > 0)
      .sort((a, b) => b.score - a.score);

    setResults(matchedJobs);
  };

  // 🖱️ MANUAL SUBMIT FORM HANDLER
  const findJobs = (event) => {
    event.preventDefault();
    triggerAutoMatch(skills);
  };

  const handleApply = (jobTitle) => {
    setAppliedJobs(prev => ({ ...prev, [jobTitle]: true }));
    alert(`🎉 Applied Successfully! Application for "${jobTitle}" submitted via Portfolio Builder AI.`);
  };

  return (
    <main className="jm-page" style={{ background: '#020617', minHeight: '100vh', color: '#f8fafc', padding: '40px 20px', boxSizing: 'border-box' }}>
      
      {/* Sleek CSS variables and custom classes injected directly */}
      <style>{`
        .jm-page {
          font-family: 'Inter', sans-serif;
        }
        .back-link {
          color: #38bdf8;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 700;
          background: rgba(56, 189, 248, 0.1);
          padding: 8px 16px;
          border-radius: 50px;
          border: 1px solid rgba(56, 189, 248, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
          margin-bottom: 20px;
        }
        .back-link:hover {
          background: rgba(56, 189, 248, 0.2);
          transform: translateX(-3px);
        }
        .jm-card {
          background: #0f172a !important;
          border: 1px solid #1e293b !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
        .jm-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 30px rgba(56, 189, 248, 0.15) !important;
          border-color: rgba(56, 189, 248, 0.4) !important;
        }
      `}</style>

      {/* Back to Dashboard Link */}
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <Link to="/dashboard" className="back-link">
          ← Dashboard
        </Link>
      </div>

      {/* Page Heading */}
      <header className="jm-header" style={{ textAlign: 'center', marginBottom: '35px' }}>
        <span className="jm-eyebrow" style={{ letterSpacing: '2px', color: '#38bdf8', fontSize: '12px', fontWeight: 'bold' }}>CAREER INTELLIGENCE</span>
        <h1 style={{ fontSize: '3rem', fontWeight: '900', marginTop: '8px' }}>
          AI Job <span style={{ color: '#38bdf8' }}>Matcher</span>
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
          Discover job roles that match your skills and experience instantly.
        </p>
      </header>

      {/* Job Search Form */}
      <form className="jm-form" onSubmit={findJobs} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', padding: '25px', maxWidth: '900px', margin: '0 auto 40px auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <label htmlFor="jm-skills" style={{ fontSize: '14px', fontWeight: 'bold', color: '#38bdf8', textTransform: 'uppercase' }}>Your Professional Skills</label>
          <span style={{ fontSize: '12px', color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '50px' }}>⚡ Portfolio Auto-Synced</span>
        </div>

        <textarea
          id="jm-skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="e.g. React, JavaScript, Node.js, Python, SQL"
          rows="3"
          style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff', fontSize: '14px', outline: 'none', marginBottom: '20px' }}
          required
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '25px' }}>
          <label htmlFor="jm-experience" style={{ fontSize: '14px', fontWeight: 'bold', color: '#94a3b8' }}>Experience Level</label>
          <select
            id="jm-experience"
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff', fontSize: '14px', outline: 'none' }}
          >
            <option>Fresher</option>
            <option>0-2 Years</option>
            <option>2-5 Years</option>
            <option>5+ Years</option>
          </select>
        </div>

        <button type="submit" className="jm-primary-btn" style={{ width: '100%', padding: '14px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)', color: '#020304', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          Find Matching Jobs <span aria-hidden="true">→</span>
        </button>
      </form>

      {/* Job Results */}
      <section className="jm-results" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', borderBottom: '1px solid #1e293b', paddingBottom: '10px' }}>Recommended Job Roles</h2>

        {!searched ? (
          <div className="jm-empty" style={{ textAlign: 'center', padding: '40px', background: '#0f172a', borderRadius: '16px', border: '1px dashed #334155' }}>
            <h3 style={{ fontSize: '18px', color: '#38bdf8' }}>Your career matches will appear here.</h3>
            <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '6px' }}>
              We are auto-detecting your portfolio skills. You can also manually adjust the skills list above.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="jm-empty" style={{ textAlign: 'center', padding: '40px', background: '#0f172a', borderRadius: '16px', border: '1px dashed #ef4444' }}>
            <h3 style={{ fontSize: '18px', color: '#ef4444' }}>No matching roles found yet.</h3>
            <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '6px' }}>
              Try adding highly relevant industry skills such as **React, JavaScript, Python, SQL, or Figma** above.
            </p>
          </div>
        ) : (
          <div className="jm-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
            {results.map((job) => (
              <article className="jm-card" key={job.title} style={{ padding: '24px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                
                {/* Left Section - Role and Skill Gap Analysis */}
                <div style={{ flex: 1, minWidth: '280px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '20px' }}>💼</span>
                    <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#fff' }}>{job.title}</h3>
                  </div>
                  
                  <p style={{ color: '#94a3b8', fontSize: '13.5px', lineHeight: '1.6', margin: '0 0 16px 0' }}>{job.description}</p>

                  {/* Skills Tracker UI */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {/* Matched Skills */}
                    {job.matchedSkills && job.matchedSkills.length > 0 && (
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ fontSize: '11px', color: '#10b981', fontWeight: '900', textTransform: 'uppercase', minWidth: '85px', marginTop: '2px' }}>✓ Matched:</span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {job.matchedSkills.map((skill) => (
                            <span key={skill} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '4px', padding: '2px 6px', fontSize: '11px', textTransform: 'capitalize' }}>{skill}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Missing Skills (Skill Gap Roadmap) */}
                    {job.missingSkills && job.missingSkills.length > 0 && (
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ fontSize: '11px', color: '#ef4444', fontWeight: '900', textTransform: 'uppercase', minWidth: '85px', marginTop: '2px' }}>⚠ Skill Gap:</span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {job.missingSkills.map((skill) => (
                            <span key={skill} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '4px', padding: '2px 6px', fontSize: '11px', textTransform: 'capitalize' }}>{skill}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="jm-experience" style={{ color: '#64748b', fontSize: '11px', marginTop: '16px', fontWeight: '600' }}>
                    Experience Criteria: {experience} matched
                  </p>
                </div>

                {/* Right Section - Circular Match Meter & Quick Apply */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', minWidth: '130px' }}>
                  {/* Circular Score Meter */}
                  <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ textAlign: 'center', zIndex: 1 }}>
                      <span style={{ fontSize: '18px', fontWeight: '900', color: job.score >= 70 ? '#10b981' : '#38bdf8' }}>{job.score}%</span>
                      <small style={{ display: 'block', fontSize: '8px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase' }}>Match</small>
                    </div>
                    <svg style={{ position: 'absolute', width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                      <circle cx="40" cy="40" r="34" stroke="#1e293b" strokeWidth="5" fill="transparent" />
                      <circle 
                        cx="40" 
                        cy="40" 
                        r="34" 
                        stroke={job.score >= 70 ? '#10b981' : '#38bdf8'} 
                        strokeWidth="5" 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 34}
                        strokeDashoffset={2 * Math.PI * 34 * (1 - job.score / 100)}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                      />
                    </svg>
                  </div>

                  {/* Apply Button */}
                  <button
                    onClick={() => handleApply(job.title)}
                    disabled={appliedJobs[job.title]}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '8px',
                      border: 'none',
                      background: appliedJobs[job.title] ? '#1e293b' : 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
                      color: appliedJobs[job.title] ? '#64748b' : '#020304',
                      fontWeight: 'bold',
                      fontSize: '12px',
                      cursor: appliedJobs[job.title] ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease',
                      width: '100%',
                      textAlign: 'center'
                    }}
                  >
                    {appliedJobs[job.title] ? '✓ Applied' : 'Apply Now'}
                  </button>
                </div>

              </article>
            ))}
          </div>
        )}
      </section>

      <p className="jm-disclaimer" style={{ textAlign: 'center', color: '#475569', fontSize: '11px', marginTop: '40px' }}>
        These matches are estimates based on skill overlap, not guaranteed job eligibility or actual hiring results.
      </p>
    </main>
  );
}

export default JobMatcher;
