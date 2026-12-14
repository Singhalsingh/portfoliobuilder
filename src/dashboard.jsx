import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./style.css";
import "./styles/dashboard.css";

// 🌐 Live Render Backend API URL
const API_BASE_URL = window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : 'https://portfolio-builder-backend-jdhz.onrender.com';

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

      // 📥 FETCH REAL-TIME PORTFOLIOS FROM DATABASE
      const fetchRealTimePortfolios = async () => {
        let loadedPortfolios = [];

        // FALLBACK 1: Instantly load from localStorage if draft exists to avoid "No Portfolio" delay
        const savedDraft = localStorage.getItem("portfolioDraft");
        if (savedDraft) {
          try {
            const draft = JSON.parse(savedDraft);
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
              "Authorization": `Bearer ${token}`
            }
          });
          const data = await response.json();

          if (response.ok && data.success && data.portfolio) {
            const completionRate = data.portfolio.skills ? 95 : 60;
            setPortfolios([
              {
                id: data.portfolio._id || 1,
                title: data.portfolio.title || `${data.portfolio.name || "My"}'s Premium Portfolio`,
                status: "Published",
                lastUpdated: data.portfolio.updatedAt 
                  ? new Date(data.portfolio.updatedAt).toLocaleDateString()
                  : "Recently",
                completion: completionRate,
              }
            ]);
          }
        } catch (error) {
          console.error("Error fetching real-time portfolios:", error);
        }
      };

      fetchRealTimePortfolios();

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
    const confirmed = window.confirm("Are you sure you want to delete this portfolio?");
    if (!confirmed) return;

    localStorage.removeItem("portfolioDraft");
    setPortfolios([]);
  };

  // Edit portfolio
  const editPortfolio = (id) => {
    navigate(`/create`); // Dynamic redirect to form/create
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
      <div style={{ color: "#fff", textAlign: "center", marginTop: "15%", fontFamily: "inherit" }}>
        <h2>Verifying secure session...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* 📱 Custom CSS Sheet to fix Mobile Header Toggle & Sidebar design instantly */}
      <style>{`
        /* Hamburger menu button */
        .mobile-hamburger {
          display: none;
          background: none;
          border: none;
          color: #ffffff;
          font-size: 1.8rem;
          cursor: pointer;
          z-index: 200;
        }

        /* Mobile specific media query updates */
        @media (max-width: 768px) {
          .mobile-hamburger {
            display: block !important; /* Show Hamburger only on Mobile screens */
          }
          .navbar {
            position: relative;
            padding: 1.25rem 5% !important;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .nav-links {
            display: ${menuOpen ? "flex !important" : "none !important"}; /* Collapsible menu */
            flex-direction: column !important;
            position: absolute !important;
            top: 100% !important;
            left: 0 !important;
            width: 100% !important;
            background: #090e1a !important; /* Premium dark background */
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
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/templates" onClick={() => setMenuOpen(false)}>Templates</Link>

          {/* PROFILE ICON */}
          <div className="dashboard-profile" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
                flexShrink: 0,                  // Prevents squeezing/flattening on mobile screens
                border: "2px solid #38bdf8",
                background: "rgba(56, 189, 248, 0.1)",
                cursor: "pointer",
                padding: "0",
                overflow: "hidden"
              }}
            >
              {profile.image ? (
                <img src={profile.image} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <span style={{ fontSize: "1rem", fontWeight: "bold", color: "#38bdf8" }}>
                  {displayName.charAt(0).toUpperCase()}
                </span>
              )}
            </button>

            <span className="dashboard-profile-name">
              {displayName}
            </span>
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
              boxShadow: logoutHover ? "0 4px 15px rgba(244, 63, 94, 0.45)" : "none",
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
                <span>
                  {displayName.charAt(0).toUpperCase()}
                </span>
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

        {/* STATISTICS (Now fully real-time & aligned) */}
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

            <Link to="/job-matcher" className="dashboard-tool-card">
              <div className="tool-icon">⌕</div>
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
                Start building your professional identity by creating your first portfolio.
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

                  <div className="portfolio-card-actions" style={{ display: "flex", gap: "10px", marginTop: "1rem" }}>
                    <Link
                      to="/myportfolio"
                      className="portfolio-edit-btn"
                      style={{ 
                        background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)", 
                        color: "#fff", 
                        textDecoration: "none", 
                        display: "inline-flex", 
                        alignItems: "center", 
                        justifyContent: "center",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        fontSize: "0.85rem",
                        padding: "8px 12px"
                      }}
                    >
                      View Portfolio
                    </Link>
                    <button
                      type="button"
                      className="portfolio-edit-btn"
                      onClick={() => editPortfolio(portfolio.id)}
                      style={{ background: "rgba(255,255,255,0.08)", color: "#fff" }}
                    >
                      Edit Form
                    </button>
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

        {/* QUALITY TIP */}
        <section className="dashboard-tip">
          <div>
            <h3>Improve Your Portfolio</h3>
            <p>
              Keep your skills, projects, and professional details updated to make your profile more useful to recruiters.
            </p>
          </div>
          <Link to="/qualityscore" className="hero-btn-primary">
            Check Portfolio Quality
          </Link>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="dashboard-footer">
        <p>
          &copy; {new Date().getFullYear()} Portfolio Builder. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
