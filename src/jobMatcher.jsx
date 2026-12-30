import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles/Jobmatcher.css";

// 💼 Common Tech & Non-Tech Skills for Smart Matching on Real Jobs
const KNOWN_SKILLS_POOL = [
  "html", "css", "javascript", "react", "node", "nodejs", "mongodb", "express",
  "python", "django", "flask", "sql", "mysql", "postgresql", "excel", "power bi",
  "tableau", "statistics", "figma", "ui/ux", "design", "wireframing", "prototyping",
  "java", "c++", "aws", "docker", "git", "typescript", "next.js", "tailwind",
  "communication", "project management", "marketing", "finance", "sales", "Python Backend Developer", 
  "Data Analyst", "Frontend React Developer", "Full Stack Web Developer", "UI/UX Product Designer", 
  "SQL Database Engineer", "backend", "frontend", "backend", "fullstack", "devops", "cloud", 
  "machine learning", "artificial intelligence", "ai", "deep learning", "nlp", "natural language processing", 
  "cybersecurity", "blockchain", "mobile development", "android development", "ios development", "flutter", 
  "react native", "kotlin", "swift", "unity", "game development", "augmented reality", "virtual reality", 
  "vr", "ar", "data science", "big data", "hadoop", "spark", "etl", "data engineering", "data visualization", 
  "business intelligence", "digital marketing", "social media manager"
];

function JobMatcher() {
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("Fresher");
  const [location, setLocation] = useState("All Locations");
  const [customLocation, setCustomLocation] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState({}); // Stores permanent applied job states
  const [loadingRealJobs, setLoadingRealJobs] = useState(false);
  const [isLiveSource, setIsLiveSource] = useState(false);
  const [candidateName, setCandidateName] = useState("User");

  // 🛡️ Fallback Local Database (Used only if API quota is exceeded or offline)
  const localJobs = [
    {
      title: "Frontend React Developer",
      company: "TechNova Solutions",
      skills: ["html", "css", "javascript", "react", "git"],
      location: "Bangalore",
      description: "Build responsive websites and modern user interfaces using React.js and modern CSS frameworks.",
    },
    {
      title: "Data Analyst",
      company: "Insight Metrics",
      skills: ["python", "excel", "sql", "power bi", "statistics"],
      location: "Delhi NCR",
      description: "Analyze business data patterns, prepare executive reports, and build interactive Power BI dashboards.",
    },
    {
      title: "Python Backend Developer",
      company: "QuantAI Systems",
      skills: ["python", "django", "flask", "sql", "git"],
      location: "Remote",
      description: "Develop scalable server-side applications, microservices, and RESTful APIs using Python.",
    },
    {
      title: "Full Stack Web Developer",
      company: "Velo Web Labs",
      skills: ["html", "css", "javascript", "react", "node", "mongodb"],
      location: "Noida",
      description: "Work on end-to-end development of frontend UI, Node.js server logic, and MongoDB database schemas.",
    },
    {
      title: "UI/UX Product Designer",
      company: "Creative Pixels",
      skills: ["figma", "design", "wireframing", "prototyping", "html"],
      location: "Mumbai",
      description: "Design user-friendly digital wireframes, interactive prototypes, and seamless product experiences.",
    },
    {
      title: "SQL Database Engineer",
      company: "DataCore India",
      skills: ["sql", "mysql", "postgresql", "python"],
      location: "Hyderabad",
      description: "Optimize backend database schemas, write complex SQL queries, and manage relational databases.",
    },
  ];

  // 🧠 AUTO LOAD SKILLS, NAME & APPLIED TRACKER ON PAGE LOAD
  useEffect(() => {
    try {
      // 1. Applied status history load kijiye localStorage se
      const savedApps = JSON.parse(localStorage.getItem("appliedJobsHistory") || "{}");
      setAppliedJobs(savedApps);

      // 2. Candidate name load kijiye sessions se
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setCandidateName(parsed.fullName || "Professional Candidate");
      }

      // 3. Portfolio Draft se skills load kijiye
      const draft = JSON.parse(localStorage.getItem("portfolioDraft") || "null");
      let skillsArray = [];

      if (draft && draft.skills) {
        if (Array.isArray(draft.skills)) {
          skillsArray = draft.skills;
        } else if (typeof draft.skills === "string") {
          skillsArray = draft.skills.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
        }
      }

      // 4. Fallback to Resume draft if portfolio empty
      if (skillsArray.length === 0) {
        const resumeDraft = JSON.parse(localStorage.getItem("resumeDraft") || "null");
        if (resumeDraft && resumeDraft.skills) {
          skillsArray = resumeDraft.skills.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
        }
      }

      if (skillsArray.length > 0) {
        const detectedSkills = skillsArray.join(", ");
        setSkills(detectedSkills);
        triggerAutoMatch(detectedSkills, "All Locations", experience);
      }
    } catch (e) {
      console.error("Failed to auto-load skills:", e);
    }
  }, []);

  // ⚡ REAL-TIME JOB MATCHING ENGINE (RapidAPI JSearch + Smart Fallback)
  const triggerAutoMatch = async (skillsString, selectedLoc, selectedExp) => {
    const userSkills = skillsString
      .toLowerCase()
      .split(/[,;\n]+/)
      .map((skill) => skill.trim())
      .filter(Boolean);

    setSearched(true);
    if (userSkills.length === 0) {
      setResults([]);
      return;
    }

    setLoadingRealJobs(true);

    // 🔑 ACTIVE RAPIDAPI KEY (Directly from JSearch verified playground)
    const RAPID_API_KEY = "4f3cf6e991mshadda728357fa919p1085d0jsn64fcfc59ba02";
    const useRealAPI = true;

    const finalLocation =
      selectedLoc === "Custom" && customLocation.trim()
        ? customLocation.trim()
        : selectedLoc;

    if (useRealAPI && RAPID_API_KEY) {
      try {
        const topSkillsQuery = userSkills.slice(0, 3).join(" ");
        const locQuery = finalLocation === "All Locations" ? "India" : finalLocation;
        const expKeyword = selectedExp === "Fresher" ? "entry level" : "";
        const fullSearchQuery = `${topSkillsQuery} ${expKeyword} jobs in ${locQuery}`.trim();

        const response = await fetch(
          `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(fullSearchQuery)}&page=1&num_pages=1&country=in`,
          {
            method: "GET",
            headers: {
              "x-rapidapi-key": RAPID_API_KEY,
              "x-rapidapi-host": "jsearch.p.rapidapi.com",
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          if (data && Array.isArray(data.data) && data.data.length > 0) {
            const apiJobs = data.data.map((apiJob, idx) => {
              const rawDesc = apiJob.job_description || "";
              const combinedText = `${apiJob.job_title || ""} ${rawDesc}`.toLowerCase();

              // Extract skills from live job description text
              const jobDetectedSkills = KNOWN_SKILLS_POOL.filter((sk) =>
                combinedText.includes(sk)
              );

              const userMatched = userSkills.filter((uSkill) =>
                combinedText.includes(uSkill)
              );

              const allMatched = Array.from(new Set([...userMatched, ...jobDetectedSkills.filter(sk => userSkills.some(u => u.includes(sk) || sk.includes(u)))]));
              const finalMatched = allMatched.length > 0 ? allMatched : [userSkills[0]];

              // Calculate missing skills gaps
              const missingSkills = jobDetectedSkills
                .filter((sk) => !userSkills.some((u) => u === sk || u.includes(sk) || sk.includes(u)))
                .slice(0, 4);

              const totalRelevant = finalMatched.length + missingSkills.length;
              const calculatedScore = totalRelevant > 0
                ? Math.min(98, Math.max(55, Math.round((finalMatched.length / totalRelevant) * 100)))
                : 75;

              const city = apiJob.job_city || "";
              const state = apiJob.job_state || "";
              const country = apiJob.job_country || "India";
              const displayLoc = apiJob.job_is_remote
                ? "Remote"
                : [city, state, country].filter(Boolean).join(", ");

              return {
                id: apiJob.job_id || `${apiJob.job_title}-${idx}`,
                title: apiJob.job_title || "Software Professional",
                company: apiJob.employer_name || "Top Hiring Partner",
                logo: apiJob.employer_logo || null,
                description:
                  rawDesc.length > 220
                    ? rawDesc.substring(0, 220).replace(/\s+/g, " ") + "..."
                    : rawDesc || "Exciting role matching your skill profile.",
                location: displayLoc,
                matchedSkills: finalMatched,
                missingSkills: missingSkills,
                score: calculatedScore,
                redirectUrl: apiJob.job_apply_link || apiJob.job_google_link || null,
              };
            });

            setIsLiveSource(true);
            setResults(apiJobs.sort((a, b) => b.score - a.score));
            setLoadingRealJobs(false);
            return;
          }
        }
      } catch (err) {
        console.warn("RapidAPI JSearch fallback triggered:", err);
      }
    }

    // 🕒 Local Fallback
    setIsLiveSource(false);
    const filteredJobs = localJobs.filter((job) => {
      if (finalLocation === "All Locations") return true;
      return job.location.toLowerCase().includes(finalLocation.toLowerCase());
    });

    const matchedJobs = (filteredJobs.length > 0 ? filteredJobs : localJobs)
      .map((job, idx) => {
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
          id: `${job.title}-${idx}`,
          matchedSkills,
          missingSkills,
          score: Math.round((matchedSkills.length / job.skills.length) * 100),
        };
      })
      .filter((job) => job.score > 0)
      .sort((a, b) => b.score - a.score);

    setResults(matchedJobs);
    setLoadingRealJobs(false);
  };

  const findJobs = (event) => {
    event.preventDefault();
    triggerAutoMatch(skills, location, experience);
  };

  // 📝 SAVE STATE TO LOCALSTORAGE WHEN USER APPLIES
  const markJobAsApplied = (jobId) => {
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
    
    const updatedHistory = {
      ...appliedJobs,
      [jobId]: `✓ Applied on ${today}`
    };

    setAppliedJobs(updatedHistory);
    localStorage.setItem("appliedJobsHistory", JSON.stringify(updatedHistory));
  };

  // ✉️ DIRECT HR COLD EMAIL GENERATION ENGINE
  const handleHREmailApply = (job) => {
    markJobAsApplied(job.id || job.title);

    const emailTo = `careers@${job.company.toLowerCase().replace(/\s+/g, "")}.com`;
    const emailSubject = encodeURIComponent(`Application for ${job.title} - ${candidateName}`);
    
    // Auto-generate high-impact Cover Letter template for HR email body
    const emailBody = encodeURIComponent(
      `Dear Hiring Team at ${job.company},\n\n` +
      `I am writing to express my strong interest in the ${job.title} opening at your company. ` +
      `Based on my technical and professional profile, my skills match ${job.score}% with the requirements of this role.\n\n` +
      `My Core Skills Include: ${skills}\n` +
      `Matching skills verified for this role: ${job.matchedSkills.join(", ")}\n\n` +
      `You can review my full interactive portfolio projects and my live credentials here:\n` +
      `${window.location.origin}/dashboard\n\n` +
      `I would love to discuss how my profile can add value to your team. Please find my resume attached in the portal.\n\n` +
      `Warm regards,\n` +
      `${candidateName}`
    );

    // Open native client using mailto:
    window.location.href = `mailto:${emailTo}?subject=${emailSubject}&body=${emailBody}`;
  };

  const handleApplyWeb = (job) => {
    const key = job.id || job.title;
    markJobAsApplied(key);
    
    if (job.redirectUrl) {
      window.open(job.redirectUrl, "_blank", "noopener,noreferrer");
    } else {
      alert(`🎉 Application for "${job.title}" at ${job.company} submitted via Portfolio Builder AI!`);
    }
  };

  return (
    <main
      className="jm-page"
      style={{
        background: "#020617",
        minHeight: "100vh",
        color: "#f8fafc",
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <style>{`
        .jm-page { font-family: 'Inter', sans-serif; }
        .back-link {
          color: #38bdf8; text-decoration: none; font-size: 0.95rem; font-weight: 700;
          background: rgba(56, 189, 248, 0.1); padding: 8px 16px; border-radius: 50px;
          border: 1px solid rgba(56, 189, 248, 0.3); display: inline-flex; align-items: center; gap: 6px;
          transition: all 0.2s; margin-bottom: 20px;
        }
        .back-link:hover { background: rgba(56, 189, 248, 0.2); transform: translateX(-3px); }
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
        .loading-pulse { animation: pulse 1.5s infinite ease-in-out; }
        @keyframes pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @media (max-width: 640px) {
          .jm-filter-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Top Navigation */}
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </div>

      {/* Header */}
      <header className="jm-header" style={{ textAlign: "center", marginBottom: "35px" }}>
        <span
          className="jm-eyebrow"
          style={{ letterSpacing: "2px", color: "#38bdf8", fontSize: "12px", fontWeight: "bold" }}
        >
          LIVE AI CAREER INTELLIGENCE
        </span>
        <h1 style={{ fontSize: "3rem", fontWeight: "900", marginTop: "8px", marginBottom: "8px" }}>
          AI Job <span style={{ color: "#38bdf8" }}>Matcher</span>
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "1.05rem" }}>
          Real-time jobs from LinkedIn, Indeed & Glassdoor matched with your skills, preferred city & active cold mails.
        </p>
      </header>

      {/* Search & Filter Form */}
      <form
        className="jm-form"
        onSubmit={findJobs}
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: "16px",
          padding: "25px",
          maxWidth: "900px",
          margin: "0 auto 40px auto",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
          <label
            htmlFor="jm-skills"
            style={{ fontSize: "14px", fontWeight: "bold", color: "#38bdf8", textTransform: "uppercase" }}
          >
            Your Professional Skills
          </label>
          <span
            style={{
              fontSize: "12px",
              color: "#10b981",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              padding: "3px 10px",
              borderRadius: "50px",
              fontWeight: "600"
            }}
          >
            ⚡ Portfolio & Resume Auto-Synced
          </span>
        </div>

        <textarea
          id="jm-skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="e.g. React, JavaScript, Node.js, Python, SQL, Figma"
          rows="3"
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "12px",
            borderRadius: "8px",
            background: "#020617",
            border: "1px solid #334155",
            color: "#fff",
            fontSize: "14px",
            outline: "none",
            marginBottom: "20px",
          }}
          required
        />

        {/* Experience + Location Grid */}
        <div
          className="jm-filter-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
            marginBottom: location === "Custom" ? "15px" : "25px",
          }}
        >
          {/* Experience Level */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label htmlFor="jm-experience" style={{ fontSize: "14px", fontWeight: "bold", color: "#94a3b8" }}>
              💼 Experience Level
            </label>
            <select
              id="jm-experience"
              value={experience}
              onChange={(event) => setExperience(event.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                background: "#020617",
                border: "1px solid #334155",
                color: "#fff",
                fontSize: "14px",
                outline: "none",
              }}
            >
              <option>Fresher</option>
              <option>0-2 Years</option>
              <option>2-5 Years</option>
              <option>5+ Years</option>
            </select>
          </div>

          {/* 📍 Preferred Location Dropdown */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label htmlFor="jm-location" style={{ fontSize: "14px", fontWeight: "bold", color: "#94a3b8" }}>
              📍 Preferred Location
            </label>
            <select
              id="jm-location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                background: "#020617",
                border: "1px solid #334155",
                color: "#fff",
                fontSize: "14px",
                outline: "none",
              }}
            >
              <option value="All Locations">All India (Any Location)</option>
              <option value="Remote">Remote (Work From Home)</option>
              <option value="Bangalore">Bangalore / Bengaluru</option>
              <option value="Noida">Noida / Greater Noida</option>
              <option value="Delhi NCR">Delhi / Gurugram (NCR)</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Chennai">Chennai</option>
              <option value="Custom">Other City (Type Manually...)</option>
            </select>
          </div>
        </div>

        {/* Custom City Input Box if user selects "Other City" */}
        {location === "Custom" && (
          <div style={{ marginBottom: "25px" }}>
            <label htmlFor="jm-custom-city" style={{ display: "block", fontSize: "13px", fontWeight: "bold", color: "#38bdf8", marginBottom: "6px" }}>
              Enter Your City / State Name:
            </label>
            <input
              id="jm-custom-city"
              type="text"
              value={customLocation}
              onChange={(e) => setCustomLocation(e.target.value)}
              placeholder="e.g. Lucknow, Jaipur, Indore, Chandigarh, Kolkata..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "12px",
                borderRadius: "8px",
                background: "#020617",
                border: "1px solid #38bdf8",
                color: "#fff",
                fontSize: "14px",
                outline: "none",
              }}
              required
            />
          </div>
        )}

        <button
          type="submit"
          className="jm-primary-btn"
          disabled={loadingRealJobs}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
            color: "#020304",
            fontWeight: "bold",
            fontSize: "15px",
            cursor: loadingRealJobs ? "wait" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          {loadingRealJobs ? "Searching Live Jobs..." : "Find Matching Jobs →"}
        </button>
      </form>

      {/* Job Results Section */}
      <section className="jm-results" style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1e293b", paddingBottom: "10px", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "800", margin: 0 }}>
            Recommended Job Roles
          </h2>
          {searched && !loadingRealJobs && results.length > 0 && (
            <span
              style={{
                fontSize: "12px",
                fontWeight: "700",
                padding: "4px 12px",
                borderRadius: "50px",
                background: isLiveSource ? "rgba(56, 189, 248, 0.12)" : "rgba(168, 85, 247, 0.12)",
                color: isLiveSource ? "#38bdf8" : "#a855f7",
                border: `1px solid ${isLiveSource ? "rgba(56,189,248,0.3)" : "rgba(168,85,247,0.3)"}`,
              }}
            >
              {isLiveSource ? "🌐 Live Jobs via JSearch API" : "⚡ Smart Curated Matches"}
            </span>
          )}
        </div>

        {loadingRealJobs ? (
          <div
            className="loading-pulse"
            style={{
              textAlign: "center",
              padding: "50px 20px",
              background: "#0f172a",
              borderRadius: "16px",
              border: "1px solid #1e293b",
            }}
          >
            <h3 style={{ color: "#38bdf8", fontSize: "20px", marginBottom: "8px" }}>
              🔍 Fetching Real-Time Jobs...
            </h3>
            <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0 }}>
              Scanning active openings on LinkedIn, Indeed & Glassdoor for your skills and location...
            </p>
          </div>
        ) : !searched ? (
          <div
            className="jm-empty"
            style={{
              textAlign: "center",
              padding: "40px",
              background: "#0f172a",
              borderRadius: "16px",
              border: "1px dashed #334155",
            }}
          >
            <h3 style={{ fontSize: "18px", color: "#38bdf8" }}>
              Your career matches will appear here.
            </h3>
            <p style={{ color: "#94a3b8", fontSize: "14px", marginTop: "6px" }}>
              Enter your skills, pick your preferred location, and click Find Matching Jobs.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div
            className="jm-empty"
            style={{
              textAlign: "center",
              padding: "40px",
              background: "#0f172a",
              borderRadius: "16px",
              border: "1px dashed #ef4444",
            }}
          >
            <h3 style={{ fontSize: "18px", color: "#ef4444" }}>
              No matching roles found for this filter.
            </h3>
            <p style={{ color: "#94a3b8", fontSize: "14px", marginTop: "6px" }}>
              Try changing location to "All India" or adding skills like React, Python, SQL, or JavaScript.
            </p>
          </div>
        ) : (
          <div className="jm-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
            {results.map((job) => {
              const jobKey = job.id || job.title;
              const appliedStatus = appliedJobs[jobKey];

              return (
                <article
                  className="jm-card"
                  key={jobKey}
                  style={{
                    padding: "24px",
                    borderRadius: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "20px",
                  }}
                >
                  <div style={{ flex: 1, minWidth: "280px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "20px" }}>💼</span>
                      <h3 style={{ margin: 0, fontSize: "19px", fontWeight: "800", color: "#fff" }}>
                        {job.title}
                      </h3>
                      {job.company && (
                        <span
                          style={{
                            color: "#38bdf8",
                            fontSize: "12.5px",
                            fontWeight: "700",
                            background: "rgba(56,189,248,0.12)",
                            border: "1px solid rgba(56,189,248,0.25)",
                            padding: "3px 10px",
                            borderRadius: "6px",
                          }}
                        >
                          🏢 {job.company}
                        </span>
                      )}
                    </div>

                    <p style={{ color: "#94a3b8", fontSize: "13.5px", lineHeight: "1.6", margin: "0 0 16px 0" }}>
                      {job.description}
                    </p>

                    {/* Matched & Missing Skills */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {job.matchedSkills && job.matchedSkills.length > 0 && (
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                          <span style={{ fontSize: "11px", color: "#10b981", fontWeight: "900", textTransform: "uppercase", minWidth: "85px", marginTop: "2px" }}>
                            ✓ Matched:
                          </span>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                            {job.matchedSkills.map((skill) => (
                              <span
                                key={skill}
                                style={{
                                  background: "rgba(16, 185, 129, 0.1)",
                                  color: "#10b981",
                                  border: "1px solid rgba(16,185,129,0.25)",
                                  padding: "2px 8px",
                                  borderRadius: "4px",
                                  fontSize: "11px",
                                  textTransform: "capitalize",
                                }}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {job.missingSkills && job.missingSkills.length > 0 && (
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                          <span style={{ fontSize: "11px", color: "#ef4444", fontWeight: "900", textTransform: "uppercase", minWidth: "85px", marginTop: "2px" }}>
                            ⚠ Skill Gap:
                          </span>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                            {job.missingSkills.map((skill) => (
                              <span
                                key={skill}
                                style={{
                                  background: "rgba(239, 68, 68, 0.1)",
                                  color: "#f87171",
                                  border: "1px solid rgba(239,68,68,0.25)",
                                  padding: "2px 8px",
                                  borderRadius: "4px",
                                  fontSize: "11px",
                                  textTransform: "capitalize",
                                }}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <p
                      className="jm-experience"
                      style={{ color: "#cbd5e1", fontSize: "12px", marginTop: "16px", fontWeight: "600" }}
                    >
                      📍 Location: <span style={{ color: "#38bdf8" }}>{job.location}</span> &nbsp;|&nbsp; 🎓 Level: {experience}
                    </p>
                  </div>

                  {/* Right Side: Circular Match Meter & Dynamic Apply Button Panels */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "15px", minWidth: "160px" }}>
                    {/* Circular Score Meter */}
                    <div style={{ position: "relative", width: "80px", height: "80px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ textAlign: "center", zIndex: 1 }}>
                        <span style={{ fontSize: "18px", fontWeight: "900", color: job.score >= 70 ? "#10b981" : "#38bdf8" }}>
                          {job.score}%
                        </span>
                        <small style={{ display: "block", fontSize: "8px", color: "#64748b", fontWeight: "bold", textTransform: "uppercase" }}>
                          Match
                        </small>
                      </div>
                      <svg style={{ position: "absolute", width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
                        <circle cx="40" cy="40" r="34" stroke="#1e293b" strokeWidth="5" fill="transparent" />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke={job.score >= 70 ? "#10b981" : "#38bdf8"}
                          strokeWidth="5"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 34}
                          strokeDashoffset={2 * Math.PI * 34 * (1 - job.score / 100)}
                          strokeLinecap="round"
                          style={{ transition: "stroke-dashoffset 0.8s ease" }}
                        />
                      </svg>
                    </div>

                    {/* TWO-CLICK DUAL APPLY SYSTEM (Web redirection + Direct HR cold mail) */}
                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                      
                      {/* Web Apply Button */}
                      <button
                        type="button"
                        onClick={() => handleApplyWeb(job)}
                        disabled={Boolean(appliedStatus)}
                        style={{
                          padding: "9px 16px",
                          borderRadius: "8px",
                          border: "none",
                          background: appliedStatus
                            ? "#1e293b"
                            : "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
                          color: appliedStatus ? "#10b981" : "#020304",
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          width: "100%",
                          textAlign: "center",
                        }}
                      >
                        {appliedStatus
                          ? appliedStatus
                          : job.redirectUrl
                          ? "Apply on Web ↗"
                          : "Apply Now"}
                      </button>

                      {/* Direct HR Cold-Mail Button */}
                      <button
                        type="button"
                        onClick={() => handleHREmailApply(job)}
                        disabled={Boolean(appliedStatus)}
                        style={{
                          padding: "9px 16px",
                          borderRadius: "8px",
                          border: appliedStatus ? "1px solid #1e293b" : "1px solid #38bdf8",
                          background: "transparent",
                          color: appliedStatus ? "#64748b" : "#38bdf8",
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          width: "100%",
                          textAlign: "center",
                        }}
                      >
                        ✉️ Direct HR Email
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <p
        className="jm-disclaimer"
        style={{ textAlign: "center", color: "#475569", fontSize: "11px", marginTop: "40px" }}
      >
        Live jobs are powered by JSearch API. Skill match scores are estimates based on your profile keywords.
      </p>
    </main>
  );
}

export default JobMatcher;
