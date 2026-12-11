import React from "react";
import "./styles/Analytics.css";

function Analytics() {
  const analyticsData = [
    {
      title: "Total Portfolios",
      value: "0",
      description: "Portfolios created",
      icon: "📁",
    },
    {
      title: "Published Portfolios",
      value: "0",
      description: "Publicly available",
      icon: "🌐",
    },
    {
      title: "Profile Views",
      value: "0",
      description: "Total portfolio views",
      icon: "👁️",
    },
    {
      title: "Average Quality Score",
      value: "0%",
      description: "Portfolio completeness",
      icon: "⭐",
    },
  ];

  return (
    <main className="analytics-page">
      <header className="analytics-header">
        <span className="analytics-eyebrow">PORTFOLIO INSIGHTS</span>
        <h1>
          Your <span>Analytics</span>
        </h1>
        <p>Track your portfolio performance and progress.</p>
      </header>

      <section className="analytics-grid">
        {analyticsData.map((item) => (
          <article className="analytics-card" key={item.title}>
            <div className="analytics-card-top">
              <span className="analytics-icon">{item.icon}</span>
              <span className="analytics-indicator">Overview</span>
            </div>

            <h2>{item.value}</h2>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <section className="analytics-info">
        <h2>Portfolio Performance</h2>
        <p>
          Your portfolio statistics will appear here as you create and publish
          portfolios.
        </p>
        <div className="analytics-empty-state">
          <span>📊</span>
          <h3>No analytics data yet</h3>
          <p>Create your portfolio to start tracking your progress.</p>
        </div>
      </section>
    </main>
  );
}

export default Analytics;