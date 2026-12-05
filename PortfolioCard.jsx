import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PortfolioCard.css";

function PortfolioCard({ portfolio, onDelete }) {
  const navigate = useNavigate();

  const {
    id,
    title,
    status,
    lastUpdated,
    completion = 0,
  } = portfolio;

  const handleEdit = () => {
    navigate(`/form?id=${id}`);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${title}"?`)) {
      onDelete(id);
    }
  };

  const handleView = () => {
    const username = portfolio.username;

    if (username) {
      navigate(`/portfolio/${username}`);
    } else {
      alert("Publish your portfolio to enable public viewing.");
    }
  };

  return (
    <article className="dashboard-portfolio-card">
      <div className="portfolio-card-top">
        <span className="portfolio-card-icon">✦</span>

        <span
          className={`portfolio-status ${
            status === "Published" ? "published" : "draft"
          }`}
        >
          {status}
        </span>
      </div>

      <h3>{title}</h3>

      <p className="portfolio-updated">
        Last updated: {lastUpdated || "Not available"}
      </p>

      <div className="portfolio-progress-heading">
        <span>Portfolio completeness</span>
        <span>{completion}%</span>
      </div>

      <div
        className="portfolio-progress-track"
        role="progressbar"
        aria-valuenow={completion}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="portfolio-progress-fill"
          style={{
            width: `${Math.min(100, Math.max(0, completion))}%`,
          }}
        />
      </div>

      <div className="portfolio-card-actions">
        {status === "Published" && (
          <button
            type="button"
            className="portfolio-edit-btn"
            onClick={handleView}
          >
            View
          </button>
        )}

        <button
          type="button"
          className="portfolio-edit-btn"
          onClick={handleEdit}
        >
          Edit
        </button>

        <button
          type="button"
          className="portfolio-delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default PortfolioCard;