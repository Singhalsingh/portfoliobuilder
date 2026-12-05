import React from "react";
import "../styles/QualityScore.css";

function QualityScore({ portfolio = {} }) {
  const checks = [
    {
      label: "Full Name",
      completed: Boolean(portfolio.name?.trim()),
      points: 15,
    },
    {
      label: "Professional Title",
      completed: Boolean(portfolio.title?.trim()),
      points: 15,
    },
    {
      label: "About Me",
      completed: Boolean(portfolio.about?.trim()),
      points: 15,
    },
    {
      label: "Skills",
      completed: Array.isArray(portfolio.skills)
        ? portfolio.skills.length > 0
        : Boolean(portfolio.skills?.trim()),
      points: 20,
    },
    {
      label: "Projects",
      completed: Array.isArray(portfolio.projects)
        ? portfolio.projects.length > 0
        : Boolean(portfolio.projects),
      points: 20,
    },
    {
      label: "Contact Email",
      completed: Boolean(portfolio.email?.trim()),
      points: 15,
    },
  ];

  const score = checks.reduce(
    (total, check) => total + (check.completed ? check.points : 0),
    0
  );

  const completedCount = checks.filter((check) => check.completed).length;

  const getMessage = () => {
    if (score >= 85) return "Excellent! Your portfolio looks ready.";
    if (score >= 60) return "Good progress! Complete the remaining sections.";
    if (score >= 30) return "Keep going! Add more details to your portfolio.";
    return "Let's get started! Complete your basic profile first.";
  };

  return (
    <section className="quality-score-card">
      <div className="quality-score-header">
        <div>
          <h2>Portfolio Quality Score</h2>
          <p>Improve your portfolio by completing each section.</p>
        </div>

        <div className="quality-score-circle">
          <span>{score}</span>
          <small>/100</small>
        </div>
      </div>

      <div
        className="quality-score-progress"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Portfolio quality score"
      >
        <div
          className="quality-score-progress-fill"
          style={{ width: `${score}%` }}
        />
      </div>

      <p className="quality-score-message">{getMessage()}</p>

      <div className="quality-score-checklist">
        {checks.map((check) => (
          <div className="quality-score-item" key={check.label}>
            <span
              className={
                check.completed
                  ? "quality-score-status completed"
                  : "quality-score-status pending"
              }
            >
              {check.completed ? "✓" : "○"}
            </span>

            <span>{check.label}</span>

            <span className="quality-score-points">
              {check.completed ? `+${check.points}` : `${check.points} pts`}
            </span>
          </div>
        ))}
      </div>

      <p className="quality-score-count">
        {completedCount} of {checks.length} sections completed
      </p>
    </section>
  );
}

export default QualityScore;