import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./styles/Analytics.css";

function Analytics() {
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    const savedPortfolio = localStorage.getItem("portfolioDraft");

    if (savedPortfolio) {
      try {
        setPortfolio(JSON.parse(savedPortfolio));
      } catch (error) {
        console.error("Failed to load portfolio:", error);
      }
    }
  }, []);

  const skills = Array.isArray(portfolio?.skills)
    ? portfolio.skills
    : [];

  const projects = Array.isArray(portfolio?.projects)
    ? portfolio.projects
    : [];

  const completedFields = portfolio
    ? [
        portfolio.name,
        portfolio.title,
        portfolio.email,
        portfolio.about,
        skills.length > 0,
        projects.length > 0,
        portfolio.github,
        portfolio.linkedin,
      ].filter(Boolean).length
    : 0;

  const completion = Math.round((completedFields / 8) * 100);

  const stats = [
    {
      title: "Portfolio Completion",
      value: `${completion}%`,
      description: "Profile details completed",
      icon: "📊",
    },
    {
      title: "Total Skills",
      value: skills.length,
      description: "Skills added to portfolio",
      icon: "⚡",
    },
    {
      title: "Total Projects",
      value: projects.length,
      description: "Projects showcased",
      icon: "💻",
    },
    {
      title: "Social Profiles",
      value:
        Number(Boolean(portfolio?.github)) +
        Number(Boolean(portfolio?.linkedin)),
      description: "GitHub and LinkedIn links",
      icon: "🔗",
    },
  ];

  const recommendations = [];

  if (!portfolio) {
    recommendations.push("Create your portfolio to start tracking progress.");
  } else {
    if (!portfolio.about) {
      recommendations.push("Add a professional About Me introduction.");
    }

    if (skills.length < 3) {
      recommendations.push("Add at least 3 relevant technical skills.");
    }

    if (projects.length < 2) {
      recommendations.push("Showcase at least 2 projects.");
    }

    if (!portfolio.github) {
      recommendations.push("Add your GitHub profile link.");
    }

    if (!portfolio.linkedin) {
      recommendations.push("Add your LinkedIn profile link.");
    }

    if (completion === 100) {
      recommendations.push(
        "Great work! All portfolio sections are completed."
      );
    }
  }

  return (
    <main className="analytics-page">
      <div className="analytics-container">
        <header className="analytics-header">
          <div>
            <span className="analytics-eyebrow">
              PORTFOBUILD INSIGHTS
            </span>

            <h1>
              Portfolio <span>Analytics</span>
            </h1>

            <p>
              Track your portfolio progress and discover areas to improve.
            </p>
          </div>

          <Link to="/templates" className="analytics-primary-btn">
            + Build Portfolio
          </Link>
        </header>

        {!portfolio && (
          <section className="analytics-notice">
            <h2>No portfolio data found</h2>
            <p>
              Create your portfolio first. Your saved details will appear
              here automatically.
            </p>

            <Link to="/templates" className="analytics-primary-btn">
              Choose a Template
            </Link>
          </section>
        )}

        <section className="analytics-stats-grid">
          {stats.map((stat) => (
            <article className="analytics-stat-card" key={stat.title}>
              <div className="analytics-stat-top">
                <span className="analytics-stat-icon">
                  {stat.icon}
                </span>

                <span className="analytics-stat-label">
                  PORTFOLIO
                </span>
              </div>

              <h2>{stat.value}</h2>
              <h3>{stat.title}</h3>
              <p>{stat.description}</p>
            </article>
          ))}
        </section>

        <section className="analytics-content-grid">
          <article className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <h2>Completion Overview</h2>
                <p>Your portfolio profile progress</p>
              </div>

              <span className="analytics-percentage">
                {completion}%
              </span>
            </div>

            <div
              className="analytics-progress-track"
              role="progressbar"
              aria-label="Portfolio completion"
              aria-valuenow={completion}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="analytics-progress-fill"
                style={{ width: `${completion}%` }}
              />
            </div>

            <div className="analytics-progress-footer">
              <span>{completedFields} of 8 sections completed</span>
              <span>
                {completion === 100 ? "Completed" : "In progress"}
              </span>
            </div>

            <div className="analytics-checklist">
              {[
                ["Full Name", Boolean(portfolio?.name)],
                ["Professional Title", Boolean(portfolio?.title)],
                ["Email Address", Boolean(portfolio?.email)],
                ["About Me", Boolean(portfolio?.about)],
                ["Skills", skills.length > 0],
                ["Projects", projects.length > 0],
                ["GitHub Profile", Boolean(portfolio?.github)],
                ["LinkedIn Profile", Boolean(portfolio?.linkedin)],
              ].map(([label, complete]) => (
                <div className="analytics-check-item" key={label}>
                  <span
                    className={
                      complete
                        ? "analytics-check-icon completed"
                        : "analytics-check-icon"
                    }
                  >
                    {complete ? "✓" : "○"}
                  </span>

                  <span>{label}</span>

                  <span className="analytics-check-status">
                    {complete ? "Complete" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <h2>Improvement Suggestions</h2>
                <p>Recommended next steps</p>
              </div>

              <span className="analytics-suggestion-icon">✦</span>
            </div>

            {recommendations.length > 0 ? (
              <div className="analytics-recommendations">
                {recommendations.map((recommendation, index) => (
                  <div
                    className="analytics-recommendation"
                    key={recommendation}
                  >
                    <span className="analytics-recommendation-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p>{recommendation}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="analytics-empty-message">
                Your portfolio looks complete. Keep your information updated.
              </p>
            )}

            <Link to="/editor" className="analytics-secondary-btn">
              Improve Portfolio →
            </Link>
          </article>
        </section>

        <section className="analytics-panel analytics-profile-panel">
          <div>
            <span className="analytics-eyebrow">YOUR PROFILE</span>

            <h2>{portfolio?.name || "Your Portfolio"}</h2>

            <p>
              {portfolio?.title ||
                "Create a professional profile to showcase your work."}
            </p>
          </div>

          <div className="analytics-profile-actions">
            <Link to="/form" className="analytics-secondary-btn">
              Edit Details
            </Link>

            <Link to="/qualityscore" className="analytics-primary-btn">
              Check Quality Score →
            </Link>
          </div>
        </section>

        <footer className="analytics-footer">
          <p>
            PortfoBuild Analytics · Based on your saved portfolio information
          </p>
        </footer>
      </div>
    </main>
  );
}

export default Analytics;