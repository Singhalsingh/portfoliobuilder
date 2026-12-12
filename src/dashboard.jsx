import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./style.css";
import "./styles/dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);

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

  // Demo portfolio data
  const [portfolios, setPortfolios] = useState([
    {
      id: 1,
      title: "My Awesome Portfolio",
      status: "Published",
      lastUpdated: "2026-09-11",
      completion: 85,
    },
    {
      id: 2,
      title: "Developer Sample",
      status: "Draft",
      lastUpdated: "2026-09-10",
      completion: 60,
    },
  ]);

  // 🛡️ 2. Route Guard & Session Handler Hook
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    // Agar token ya user credentials missing hain, toh login page par dhakel do
    if (!token || !storedUser) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("dashboardProfile"); // Clear old cache name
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
    localStorage.removeItem("dashboardProfile"); // Dynamic cache name clean up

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

    setPortfolios((previous) =>
      previous.filter((portfolio) => portfolio.id !== id)
    );
  };

  // Edit portfolio
  const editPortfolio = (id) => {
    navigate(`/form?id=${id}`);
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
      {/* NAVBAR */}
      <header className="navbar">
        <Link to="/" className="logo">
          Portfolio <span>Builder</span>
        </Link>

        <nav className="nav-links" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <Link to="/">Home</Link>
          <Link to="/templates">Templates</Link>

          {/* PROFILE ICON */}
          <div
            className="dashboard-profile"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <button
              type="button"
              className="dashboard-avatar"
              onClick={() => setIsEditingProfile((previous) => !previous)}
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

          <button
            type="button"
            onClick={handleLogout}
            onMouseEnter={() => setLogoutHover(true)}
            onMouseLeave={() => setLogoutHover(false)}
            style={{
              border: "1.5px solid #f43f5e",
              background: logoutHover
                ? "#f43f5e"
                : "rgba(244, 63, 94, 0.08)",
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

                  <div className="portfolio-card-actions">
                    <button
                      type="button"
                      className="portfolio-edit-btn"
                      onClick={() => editPortfolio(portfolio.id)}
                    >
                      Edit Portfolio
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
