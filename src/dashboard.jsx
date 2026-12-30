import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./style.css";
import "./styles/dashboard.css";

// 🌐 Live Render Backend API URL
const API_BASE_URL = window.location.hostname === "localhost"
  ? "http://localhost:5000"
  : "https://portfolio-builder-backend-jdhz.onrender.com";

// 💼 Master Job List for Live Dashboard Matching
const DASHBOARD_JOBS_LIST = [
  {
    title: "Frontend Developer",
    skills: ["html", "css", "javascript", "react"],
    description: "Build responsive websites and user interfaces.",
  },
  {
    title: "Data Analyst",
    skills: ["python", "excel", "sql", "power bi", "statistics"],
    description: "Analyze data and create reports and dashboards.",
  },
  {
    title: "Python Developer",
    skills: ["python", "django", "flask", "api"],
    description: "Develop applications and backend services using Python.",
  },
  {
    title: "Full Stack Developer",
    skills: ["html", "css", "javascript", "react", "node", "mongodb"],
    description: "Work on frontend and backend development.",
  },
  {
    title: "UI/UX Designer",
    skills: ["figma", "design", "wireframing", "prototyping"],
    description: "Design user-friendly digital experiences.",
  },
  {
    title: "SQL Developer",
    skills: ["sql", "database", "mysql", "postgresql"],
    description: "Manage databases and write SQL queries.",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);

  // 🍔 Mobile Menu State
  const [menuOpen, setMenuOpen] = useState(false);

  // 🛡️ 1. Fetch Logged-in User Session Dynamic Data
  const [user, setUser] = useState(null);

  // Profile information state
  const [profile, setProfile] = useState({
    name: "",
    image: "",
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Dynamic Hover state for Logout Button
  const [logoutHover, setLogoutHover] = useState(false);

  // ☁️ Real-time portfolio data fetched from MongoDB Atlas or local backup
  const [portfolios, setPortfolios] = useState([]);

  // 📄 Real-time Saved Resume State & Preview Modal State
  const [savedResume, setSavedResume] = useState(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  // 🎯 NEW: Live Matched Jobs State for Dashboard
  const [matchedJobs, setMatchedJobs] = useState([]);

  // 🧠 Helper to calculate matched jobs from user's Portfolio/Resume skills
  const computeMatchedJobs = (skillsData) => {
    if (!skillsData) return [];
    const rawString = Array.isArray(skillsData)
      ? skillsData.join(", ")
      : String(skillsData);

    const userSkills = rawString
      .toLowerCase()
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (userSkills.length === 0) return [];

    return DASHBOARD_JOBS_LIST.map((job) => {
      const matchedSkills = job.skills.filter((skill) =>
        userSkills.some(
          (userSkill) =>
            userSkill === skill ||
            userSkill.includes(skill) ||
            skill.includes(userSkill)
        )
      );

      return {
        ...job,
        matchedSkills,
        score: Math.round((matchedSkills.length / job.skills.length) * 100),
      };
    })
      .filter((job) => job.score > 0)
      .sort((a, b) => b.score - a.score);
  };

  // 🛡️ 2. Route Guard, Session Handler, & Real-Time Data Fetch Hook
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    // Agar token ya user credentials missing hain, toh login page par bhej do
    if (!token || !storedUser) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("dashboardProfile");
      navigate("/login", { replace: true });
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      // Load specific dynamic profile or fallback to actual logged-in user name
      const savedProfile = JSON.parse(localStorage.getItem("dashboardProfile"));
      setProfile({
        name: savedProfile?.name || parsedUser.fullName || "User",
        image: savedProfile?.image || "",
      });

      let detectedSkills = "";

      // 📥 FETCH REAL-TIME PORTFOLIOS FROM DATABASE
      const fetchRealTimePortfolios = async () => {
        let loadedPortfolios = [];

        // FALLBACK 1: Instantly load from localStorage if draft exists
        const savedDraft = localStorage.getItem("portfolioDraft");
        if (savedDraft) {
          try {
            const draft = JSON.parse(savedDraft);
            if (draft.skills) detectedSkills = draft.skills;
            loadedPortfolios.push({
              id: 1,
              title: draft.title || `${draft.name || "My"}'s Premium Portfolio`,
              status: "Published",
              lastUpdated: "Recently",
              completion: draft.skills ? 95 : 60,
            });
          } catch (e) {
            console.error("Local draft read error:", e);
          }
        }

        setPortfolios(loadedPortfolios);

        // SYNC 2: Sync with cloud backend in the background
        try {
          const response = await fetch(`${API_BASE_URL}/api/portfolio`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (response.ok) {
            const data = await response.json();
            if (data.success && data.portfolio) {
              if (data.portfolio.skills) detectedSkills = data.portfolio.skills;
              const completionRate = data.portfolio.skills ? 95 : 60;
              setPortfolios([
                {
                  id: data.portfolio._id || 1,
                  title:
                    data.portfolio.title ||
                    `${data.portfolio.name || "My"}'s Premium Portfolio`,
                  status: "Published",
                  lastUpdated: data.portfolio.updatedAt
                    ? new Date(data.portfolio.updatedAt).toLocaleDateString()
                    : "Recently",
                  completion: completionRate,
                },
              ]);
            }
          }
        } catch (error) {
          // Silent fallback to localStorage
        }
      };

      // 📄 FETCH SAVED RESUME FROM LOCALSTORAGE OR MONGODB
      const fetchSavedResume = async () => {
        // 1. Check LocalStorage first (instant load)
        const localResume =
          localStorage.getItem("resumeDraft") ||
          localStorage.getItem("resumeData") ||
          localStorage.getItem("savedResume");

        if (localResume) {
          try {
            const parsed = JSON.parse(localResume);
            if (
              parsed &&
              (parsed.name || parsed.fullName || parsed.email || parsed.skills)
            ) {
              setSavedResume(parsed);
              if (!detectedSkills && parsed.skills) {
                detectedSkills = parsed.skills;
              }
            }
          } catch (e) {
            console.error("Local resume parse error:", e);
          }
        }

        // 2. Try fetching from MongoDB backend
        try {
          const res = await fetch(`${API_BASE_URL}/api/resume`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (res.ok) {
            const data = await res.json();
            const resumeObj =
              data.resume || data.data || (data.name ? data : null);
            if (resumeObj) {
              setSavedResume(resumeObj);
              localStorage.setItem("resumeDraft", JSON.stringify(resumeObj));
              if (!detectedSkills && resumeObj.skills) {
                detectedSkills = resumeObj.skills;
              }
            }
          }
        } catch (err) {
          // Silent fallback to localStorage
        }

        // 🎯 Compute live job matches once skills are loaded
        setMatchedJobs(computeMatchedJobs(detectedSkills));
      };

      fetchRealTimePortfolios().then(() => fetchSavedResume());
    } catch (e) {
      console.error("Session parse error:", e);
      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Save updated profile changes in browser cache dynamically
  useEffect(() => {
    if (!loading && profile.name) {
      try {
        localStorage.setItem("dashboardProfile", JSON.stringify(profile));
      } catch {
        console.error("Unable to save profile changes.");
      }
    }
  }, [profile, loading]);

  const displayName = profile.name?.trim() || user?.fullName || "User";

  // LOGOUT FUNCTION
  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (!confirmed) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("dashboardProfile");

    navigate("/login", { replace: true });
  };

  // Upload profile picture
  const handleProfileImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfile((previous) => ({
        ...previous,
        image: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  // Update profile name
  const handleProfileName = (event) => {
    setProfile((previous) => ({
      ...previous,
      name: event.target.value,
    }));
  };

  // Remove profile picture
  const removeProfileImage = () => {
    setProfile((previous) => ({
      ...previous,
      image: "",
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Delete portfolio
  const deletePortfolio = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this portfolio?"
    );
    if (!confirmed) return;

    localStorage.removeItem("portfolioDraft");
    setPortfolios([]);
  };

  // Edit portfolio
  const editPortfolio = (id) => {
    navigate(`/create`);
  };

  // Delete Resume
  const deleteResume = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved resume?"
    );
    if (!confirmed) return;

    localStorage.removeItem("resumeDraft");
    localStorage.removeItem("resumeData");
    localStorage.removeItem("savedResume");
    setSavedResume(null);
  };

  // Statistics
  const publishedCount = portfolios.filter(
    (portfolio) => portfolio.status === "Published"
  ).length;

  const averageScore =
    portfolios.length > 0
      ? Math.round(
          portfolios.reduce(
            (total, portfolio) => total + portfolio.completion,
            0
          ) / portfolios.length
        )
      : 0;

  // Loader render state when verifying session
  if (loading) {
    return (
      <div
        style={{
          color: "#fff",
          textAlign: "center",
          marginTop: "15%",
          fontFamily: "inherit",
        }}
      >
        <h2>Verifying secure session...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* 📱 Custom CSS Sheet to fix Mobile Header Toggle & Sidebar design instantly */}
      <style>{`
        .mobile-hamburger {
          display: none;
          background: none;
          border: none;
          color: #ffffff;
          font-size: 1.8rem;
          cursor: pointer;
          z-index: 200;
        }

        @media (max-width: 768px) {
          .mobile-hamburger {
            display: block !important;
          }
          .navbar {
            position: relative;
            padding: 1.25rem 5% !important;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .nav-links {
            display: ${menuOpen ? "flex !important" : "none !important"};
            flex-direction: column !important;
            position: absolute !important;
            top: 100% !important;
            left: 0 !important;
            width: 100% !important;
            background: #090e1a !important;
            padding: 1.5rem !important;
            gap: 1.25rem !important;
            box-sizing: border-box;
            border-bottom: 2px solid #1e293b;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            align-items: center !important;
            z-index: 150 !important;
          }
          .dashboard-profile {
            flex-direction: row !important;
            gap: 10px !important;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <header className="navbar">
        <Link to="/" className="logo">
          Portfolio <span>Builder</span>
        </Link>

        {/* Hamburger Icon for Mobile */}
        <button
          className="mobile-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className="nav-links">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/templates" onClick={() => setMenuOpen(false)}>
            Templates
          </Link>
          <Link to="/job-matcher" onClick={() => setMenuOpen(false)}>
            Job Matcher
          </Link>

          {/* PROFILE ICON */}
          <div
            className="dashboard-profile"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <button
              type="button"
              className="dashboard-avatar"
              onClick={() => {
                setIsEditingProfile((previous) => !previous);
                setMenuOpen(false);
              }}
              title="Edit profile"
              aria-label="Edit profile"
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                border: "2px solid #38bdf8",
                background: "rgba(56, 189, 248, 0.1)",
                cursor: "pointer",
                padding: "0",
                overflow: "hidden",
              }}
            >
              {profile.image ? (
                <img
                  src={profile.image}
                  alt="Profile"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <span
                  style={{
                    fontSize: "1rem",
                    fontWeight: "bold",
                    color: "#38bdf8",
                  }}
                >
                  {displayName.charAt(0).toUpperCase()}
                </span>
              )}
            </button>

            <span className="dashboard-profile-name">{displayName}</span>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={() => {
              handleLogout();
              setMenuOpen(false);
            }}
            onMouseEnter={() => setLogoutHover(true)}
            onMouseLeave={() => setLogoutHover(false)}
            style={{
              border: "1.5px solid #f43f5e",
              background: logoutHover ? "#f43f5e" : "rgba(244, 63, 94, 0.08)",
              color: logoutHover ? "#ffffff" : "#f43f5e",
              cursor: "pointer",
              fontFamily: "inherit",
              padding: "7px 18px",
              borderRadius: "50px",
              fontWeight: "700",
              fontSize: "0.85rem",
              letterSpacing: "0.5px",
              transition: "all 0.25s ease",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "auto",
              minWidth: "90px",
              height: "36px",
              boxShadow: logoutHover
                ? "0 4px 15px rgba(244, 63, 94, 0.45)"
                : "none",
              transform: logoutHover ? "translateY(-1.5px)" : "none",
            }}
          >
            Log Out
          </button>
        </nav>
      </header>

      <main className="dashboard-main">
        {/* WELCOME HERO */}
        <section className="dashboard-welcome">
          <h1>
            Welcome, <span>{displayName}</span>!
          </h1>
          <p>
            Manage your portfolios, improve your profile, and build your
            professional identity.
          </p>
        </section>

        {/* PROFILE EDITOR */}
        {isEditingProfile && (
          <section className="dashboard-profile-editor">
            <h2>Edit Profile</h2>
            <div className="profile-editor-avatar">
              {profile.image ? (
                <img src={profile.image} alt="Your profile" />
              ) : (
                <span>{displayName.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <label htmlFor="profile-name">Your Name</label>
            <input
              id="profile-name"
              type="text"
              value={profile.name}
              onChange={handleProfileName}
              maxLength={60}
              placeholder="Enter your name"
            />

            <label htmlFor="profile-image">Profile Picture</label>
            <input
              id="profile-image"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleProfileImage}
            />

            <div className="profile-editor-actions">
              <button type="button" onClick={removeProfileImage}>
                Remove Photo
              </button>
              <button type="button" onClick={() => setIsEditingProfile(false)}>
                Done
              </button>
            </div>
          </section>
        )}

        {/* STATISTICS */}
        <section className="dashboard-stats">
          <div className="dashboard-stat-card">
            <p>Total Portfolios</p>
            <h2>{portfolios.length}</h2>
          </div>

          <div className="dashboard-stat-card">
            <p>Published Portfolios</p>
            <h2>{publishedCount}</h2>
          </div>

          <div className="dashboard-stat-card">
            <p>Average Completion</p>
            <h2>{averageScore}%</h2>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="dashboard-tools">
          <h2>
            Quick <span>Actions</span>
          </h2>
          <div className="dashboard-tools-grid">
            <Link to="/create" className="dashboard-tool-card">
              <div className="tool-icon">✦</div>
              <h3>Create Portfolio</h3>
              <p>Build a new professional portfolio.</p>
            </Link>

            <Link to="/templates" className="dashboard-tool-card">
              <div className="tool-icon">▦</div>
              <h3>Explore Templates</h3>
              <p>Choose a design for your portfolio.</p>
            </Link>

            <Link to="/resume-builder" className="dashboard-tool-card">
              <div className="tool-icon">▤</div>
              <h3>Resume Builder</h3>
              <p>Create and preview your resume.</p>
            </Link>

            <Link
              to="/job-matcher"
              className="dashboard-tool-card"
              style={{ position: "relative" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="tool-icon">⌕</div>
                <span
                  style={{
                    background:
                      matchedJobs.length > 0
                        ? "rgba(16, 185, 129, 0.15)"
                        : "rgba(56, 189, 248, 0.15)",
                    color: matchedJobs.length > 0 ? "#10b981" : "#38bdf8",
                    border: `1px solid ${
                      matchedJobs.length > 0
                        ? "rgba(16, 185, 129, 0.35)"
                        : "rgba(56, 189, 248, 0.35)"
                    }`,
                    fontSize: "0.72rem",
                    fontWeight: "800",
                    padding: "4px 10px",
                    borderRadius: "50px",
                  }}
                >
                  {matchedJobs.length > 0
                    ? `🔥 ${matchedJobs.length} Jobs Matched`
                    : "⚡ Check Matches"}
                </span>
              </div>
              <h3>Job Matcher</h3>
              <p>Find jobs that match your skills.</p>
            </Link>
          </div>
        </section>

        {/* MY PORTFOLIOS */}
        <section className="dashboard-portfolios">
          <div className="dashboard-section-heading">
            <div>
              <h2>
                My <span>Portfolios</span>
              </h2>
              <p>Manage and track your portfolio progress.</p>
            </div>
            <Link to="/create" className="hero-btn-primary">
              + Create Portfolio
            </Link>
          </div>

          {portfolios.length === 0 ? (
            <div className="dashboard-empty">
              <h3>No portfolios yet</h3>
              <p>
                Start building your professional identity by creating your first
                portfolio.
              </p>
              <Link to="/create" className="hero-btn-primary">
                Create Your First Portfolio
              </Link>
            </div>
          ) : (
            <div className="dashboard-portfolio-grid">
              {portfolios.map((portfolio) => (
                <article className="dashboard-portfolio-card" key={portfolio.id}>
                  <div className="portfolio-card-top">
                    <div className="portfolio-card-icon">▤</div>
                    <span
                      className={`portfolio-status ${
                        portfolio.status === "Published" ? "published" : "draft"
                      }`}
                    >
                      {portfolio.status}
                    </span>
                  </div>

                  <h3>{portfolio.title}</h3>
                  <p className="portfolio-updated">
                    Last updated: {portfolio.lastUpdated}
                  </p>

                  <div className="portfolio-progress-heading">
                    <span>Portfolio Completion</span>
                    <span>{portfolio.completion}%</span>
                  </div>

                  <div className="portfolio-progress-track">
                    <div
                      className="portfolio-progress-fill"
                      style={{
                        width: `${portfolio.completion}%`,
                      }}
                    />
                  </div>

                  <div
                    className="portfolio-card-actions"
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "1rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <Link
                      to="/myportfolio"
                      className="portfolio-edit-btn"
                      style={{
                        background:
                          "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
                        color: "#fff",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        fontSize: "0.85rem",
                        padding: "8px 12px",
                      }}
                    >
                      View Portfolio
                    </Link>
                    <button
                      type="button"
                      className="portfolio-edit-btn"
                      onClick={() => editPortfolio(portfolio.id)}
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        color: "#fff",
                      }}
                    >
                      Edit Form
                    </button>
                    <Link
                      to="/job-matcher"
                      className="portfolio-edit-btn"
                      style={{
                        background: "rgba(16, 185, 129, 0.12)",
                        color: "#10b981",
                        border: "1px solid rgba(16, 185, 129, 0.3)",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        fontSize: "0.85rem",
                        padding: "8px 12px",
                      }}
                    >
                      🎯 Match Jobs
                    </Link>
                    <button
                      type="button"
                      className="portfolio-delete-btn"
                      onClick={() => deletePortfolio(portfolio.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 📄 SECTION: MY SAVED RESUMES */}
        <section
          className="dashboard-portfolios"
          style={{ marginTop: "3.5rem" }}
        >
          <div className="dashboard-section-heading">
            <div>
              <h2>
                My <span>Resumes</span>
              </h2>
              <p>View, print, or update your saved professional resume.</p>
            </div>
            <Link to="/resume-builder" className="hero-btn-primary">
              + Build / Update Resume
            </Link>
          </div>

          {!savedResume ? (
            <div className="dashboard-empty">
              <h3>No saved resume found</h3>
              <p>
                Build your ATS-friendly resume in Resume Builder and save it to
                view it anytime here.
              </p>
              <Link to="/resume-builder" className="hero-btn-primary">
                Create Your Resume
              </Link>
            </div>
          ) : (
            <div className="dashboard-portfolio-grid">
              <article className="dashboard-portfolio-card">
                <div className="portfolio-card-top">
                  <div
                    className="portfolio-card-icon"
                    style={{ color: "#a855f7" }}
                  >
                    📄
                  </div>
                  <span className="portfolio-status published">Saved in DB</span>
                </div>

                <h3>
                  {savedResume.name || savedResume.fullName || displayName}'s
                  Resume
                </h3>
                <p className="portfolio-updated">
                  Role: {savedResume.title || savedResume.role || "Professional"}
                </p>

                <div className="portfolio-progress-heading">
                  <span>ATS Readiness</span>
                  <span>100%</span>
                </div>

                <div className="portfolio-progress-track">
                  <div
                    className="portfolio-progress-fill"
                    style={{ width: "100%" }}
                  />
                </div>

                <div
                  className="portfolio-card-actions"
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    className="portfolio-edit-btn"
                    onClick={() => setShowResumeModal(true)}
                    style={{
                      background:
                        "linear-gradient(135deg, #a855f7 0%, #6366f1 100%)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      fontWeight: "bold",
                      fontSize: "0.85rem",
                      padding: "8px 14px",
                      cursor: "pointer",
                    }}
                  >
                    👁️ View Resume
                  </button>

                  <Link
                    to="/resume-builder"
                    className="portfolio-edit-btn"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      color: "#fff",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "6px",
                      fontSize: "0.85rem",
                      padding: "8px 12px",
                    }}
                  >
                    Edit Resume
                  </Link>

                  <Link
                    to="/job-matcher"
                    className="portfolio-edit-btn"
                    style={{
                      background: "rgba(16, 185, 129, 0.12)",
                      color: "#10b981",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "6px",
                      fontWeight: "bold",
                      fontSize: "0.85rem",
                      padding: "8px 12px",
                    }}
                  >
                    🎯 Match Jobs
                  </Link>

                  <button
                    type="button"
                    className="portfolio-delete-btn"
                    onClick={deleteResume}
                  >
                    Delete
                  </button>
                </div>
              </article>
            </div>
          )}
        </section>

        {/* 🎯 NEW SECTION: LIVE RECOMMENDED JOBS PREVIEW ON DASHBOARD */}
        <section
          className="dashboard-portfolios"
          style={{ marginTop: "3.5rem" }}
        >
          <div className="dashboard-section-heading">
            <div>
              <h2>
                Recommended <span>Jobs For You</span>
              </h2>
              <p>
                Automatically matched based on your Portfolio & Resume skills.
              </p>
            </div>
            <Link to="/job-matcher" className="hero-btn-primary">
              Open Full Job Matcher →
            </Link>
          </div>

          {matchedJobs.length === 0 ? (
            <div className="dashboard-empty">
              <h3>No skill matches detected yet</h3>
              <p>
                Add skills like React, Python, SQL, Excel, or Figma in your
                Portfolio or Resume to see instant job recommendations here!
              </p>
              <Link to="/job-matcher" className="hero-btn-primary">
                Try AI Job Matcher
              </Link>
            </div>
          ) : (
            <div className="dashboard-portfolio-grid">
              {matchedJobs.slice(0, 3).map((job) => (
                <article className="dashboard-portfolio-card" key={job.title}>
                  <div className="portfolio-card-top">
                    <div
                      className="portfolio-card-icon"
                      style={{ color: "#38bdf8" }}
                    >
                      💼
                    </div>
                    <span className="portfolio-status published">
                      {job.score}% Match
                    </span>
                  </div>

                  <h3>{job.title}</h3>
                  <p className="portfolio-updated">{job.description}</p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                      margin: "12px 0",
                    }}
                  >
                    {job.matchedSkills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          background: "rgba(16, 185, 129, 0.12)",
                          color: "#10b981",
                          border: "1px solid rgba(16, 185, 129, 0.3)",
                          padding: "3px 8px",
                          borderRadius: "6px",
                          fontSize: "0.75rem",
                          fontWeight: "600",
                          textTransform: "capitalize",
                        }}
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>

                  <div
                    className="portfolio-card-actions"
                    style={{ marginTop: "1rem" }}
                  >
                    <Link
                      to="/job-matcher"
                      className="portfolio-edit-btn"
                      style={{
                        background:
                          "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
                        color: "#020304",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        fontSize: "0.85rem",
                        padding: "8px 14px",
                        width: "100%",
                      }}
                    >
                      View Details & Apply →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* QUALITY TIP */}
        <section className="dashboard-tip">
          <div>
            <h3>Improve Your Portfolio</h3>
            <p>
              Keep your skills, projects, and professional details updated to
              make your profile more useful to recruiters.
            </p>
          </div>
          <Link to="/qualityscore" className="hero-btn-primary">
            Check Portfolio Quality
          </Link>
        </section>
      </main>

      {/* 👁️ INSTANT RESUME PREVIEW MODAL */}
      {showResumeModal && savedResume && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "1.5rem",
            boxSizing: "border-box",
          }}
          onClick={() => setShowResumeModal(false)}
        >
          <div
            style={{
              background: "#ffffff",
              color: "#0f172a",
              width: "100%",
              maxWidth: "780px",
              maxHeight: "90vh",
              overflowY: "auto",
              borderRadius: "14px",
              padding: "2.5rem",
              boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
              position: "relative",
              fontFamily: "'Inter', sans-serif",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar inside Modal */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: "1rem",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <span
                style={{
                  fontWeight: "800",
                  color: "#6366f1",
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
              >
                📄 Saved Resume Preview
              </span>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => navigate("/resume-builder")}
                  style={{
                    background: "#0ea5e9",
                    color: "#fff",
                    border: "none",
                    padding: "7px 14px",
                    borderRadius: "6px",
                    fontWeight: "700",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                  }}
                >
                  Open in Builder / Print PDF
                </button>
                <button
                  onClick={() => setShowResumeModal(false)}
                  style={{
                    background: "#f43f5e",
                    color: "#fff",
                    border: "none",
                    padding: "7px 12px",
                    borderRadius: "6px",
                    fontWeight: "700",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                  }}
                >
                  ✕ Close
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div style={{ textAlign: "left", lineHeight: "1.6" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "1rem",
                }}
              >
                {savedResume.profilePic && (
                  <img
                    src={savedResume.profilePic}
                    alt="Profile"
                    style={{
                      width: "68px",
                      height: "68px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #4f46e5",
                    }}
                  />
                )}
                <div>
                  <h1
                    style={{
                      fontSize: "2rem",
                      fontWeight: "900",
                      margin: "0 0 4px 0",
                      color: "#0f172a",
                    }}
                  >
                    {savedResume.name || savedResume.fullName || displayName}
                  </h1>
                  <p
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: "600",
                      color: "#4f46e5",
                      margin: 0,
                    }}
                  >
                    {savedResume.title || savedResume.role || ""}
                  </p>
                </div>
              </div>

              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#475569",
                  marginBottom: "1.5rem",
                }}
              >
                {[
                  savedResume.email,
                  savedResume.phone,
                  savedResume.location,
                  savedResume.linkedin,
                ]
                  .filter(Boolean)
                  .join(" • ")}
              </p>

              {savedResume.summary && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Professional Summary
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#334155",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {savedResume.summary}
                  </p>
                </div>
              )}

              {savedResume.skills && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Skills
                  </h3>
                  <p style={{ fontSize: "0.95rem", color: "#334155" }}>
                    {Array.isArray(savedResume.skills)
                      ? savedResume.skills.join(", ")
                      : savedResume.skills}
                  </p>
                </div>
              )}

              {savedResume.experience && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Work Experience
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#334155",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {savedResume.experience}
                  </p>
                </div>
              )}

              {savedResume.projects && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Projects
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#334155",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {savedResume.projects}
                  </p>
                </div>
              )}

              {savedResume.education && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Education
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#334155",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {savedResume.education}
                  </p>
                </div>
              )}

              {savedResume.certifications && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Certifications
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#334155",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {savedResume.certifications}
                  </p>
                </div>
              )}

              {savedResume.leadership && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      borderBottom: "2px solid #e2e8f0",
                      paddingBottom: "4px",
                      color: "#1e293b",
                    }}
                  >
                    Leadership & Achievements
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "#334155",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {savedResume.leadership}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="dashboard-footer">
        <p>
          &copy; {new Date().getFullYear()} Portfolio Builder. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
