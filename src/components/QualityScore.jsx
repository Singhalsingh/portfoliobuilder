import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/QualityScore.css";

function QualityScore({ portfolio: propPortfolio }) {
  const [activePortfolio, setActivePortfolio] = useState({});

  // 🔄 Local Storage se automatic portfolio details fetch karne ka logic
  useEffect(() => {
    if (propPortfolio && Object.keys(propPortfolio).length > 0) {
      setActivePortfolio(propPortfolio);
    } else {
      try {
        const localDraft = localStorage.getItem("portfolioDraft");
        if (localDraft) {
          setActivePortfolio(JSON.parse(localDraft));
        }
      } catch (e) {
        console.error("Failed to parse local portfolio for score calculation:", e);
      }
    }
  }, [propPortfolio]);

  const checks = [
    {
      label: "Full Name",
      completed: Boolean(activePortfolio.name?.trim()),
      points: 15,
    },
    {
      label: "Professional Title",
      completed: Boolean(activePortfolio.title?.trim()),
      points: 15,
    },
    {
      label: "About Me / Summary",
      completed: Boolean(activePortfolio.about?.trim() || activePortfolio.summary?.trim()),
      points: 15,
    },
    {
      label: "Skills",
      completed: Array.isArray(activePortfolio.skills)
        ? activePortfolio.skills.length > 0
        : Boolean(activePortfolio.skills?.trim()),
      points: 20,
    },
    {
      label: "Projects",
      completed: Array.isArray(activePortfolio.projects)
        ? activePortfolio.projects.length > 0
        : Boolean(activePortfolio.projects?.trim() || activePortfolio.projects),
      points: 20,
    },
    {
      label: "Contact Email",
      completed: Boolean(activePortfolio.email?.trim()),
      points: 15,
    },
  ];

  const score = checks.reduce(
    (total, check) => total + (check.completed ? check.points : 0),
    0
  );

  const completedCount = checks.filter((check) => check.completed).length;

  const getMessage = () => {
    if (score >= 85) return "Excellent! Your portfolio looks absolutely ready for recruiters. 🚀";
    if (score >= 60) return "Good progress! Complete the remaining sections to boost visibility. 👍";
    if (score >= 30) return "Keep going! Add more details to stand out from the crowd. 💡";
    return "Let's get started! Fill in your basic details to build your brand. ✨";
  };

  return (
    <main style={{ background: '#020617', minHeight: '100vh', padding: '40px 20px', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Sleek Custom Style Updates */}
      <style>{`
        .quality-score-card {
          background: #0f172a !important;
          border: 1px solid #1e293b !important;
          border-radius: 16px !important;
          padding: 30px !important;
          box-shadow: 0 15px 35px rgba(0,0,0,0.4) !important;
          max-width: 750px;
          margin: 0 auto;
        }
        .back-dashboard-btn {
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
        .back-dashboard-btn:hover {
          background: rgba(56, 189, 248, 0.2);
          transform: translateX(-3px);
        }
        .quality-score-status.completed {
          color: #10b981 !important;
        }
        .quality-score-status.pending {
          color: #ef4444 !important;
        }
        .quality-score-progress {
          background: #1e293b !important;
          border-radius: 10px !important;
        }
        .quality-score-progress-fill {
          background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%) !important;
        }
      `}</style>

      {/* Back Link */}
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <Link to="/dashboard" className="back-dashboard-btn">
          ← Back to Dashboard
        </Link>
      </div>

      <section className="quality-score-card">
        <div className="quality-score-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#fff', margin: '0 0 6px 0' }}>Portfolio Quality Score</h2>
            <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>Improve your portfolio visibility by completing each checklist section.</p>
          </div>

          {/* Interactive Glow Meter */}
          <div className="quality-score-circle" style={{ position: 'relative', width: '90px', height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', zIndex: 1 }}>
              <span style={{ fontSize: '20px', fontWeight: '950', color: score >= 85 ? '#10b981' : '#38bdf8' }}>{score}</span>
              <small style={{ display: 'block', fontSize: '9px', color: '#64748b', fontWeight: 'bold' }}>/100</small>
            </div>
            <svg style={{ position: 'absolute', width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="45" cy="45" r="38" stroke="#1e293b" strokeWidth="6" fill="transparent" />
              <circle 
                cx="45" 
                cy="45" 
                r="38" 
                stroke={score >= 85 ? '#10b981' : '#38bdf8'} 
                strokeWidth="6" 
                fill="transparent" 
                strokeDasharray={2 * Math.PI * 38}
                strokeDashoffset={2 * Math.PI * 38 * (1 - score / 100)}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease' }}
              />
            </svg>
          </div>
        </div>

        {/* Horizontal Progress Bar */}
        <div
          className="quality-score-progress"
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Portfolio quality score"
          style={{ height: '10px', borderRadius: '50px', overflow: 'hidden', marginBottom: '15px' }}
        >
          <div
            className="quality-score-progress-fill"
            style={{ width: `${score}%`, height: '100%', transition: 'width 0.8s ease' }}
          />
        </div>

        <p className="quality-score-message" style={{ color: '#cbd5e1', fontWeight: '600', fontSize: '15px', marginBottom: '25px' }}>{getMessage()}</p>

        {/* Interactive Checklist list */}
        <div className="quality-score-checklist" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {checks.map((check) => (
            <div 
              className="quality-score-item" 
              key={check.label} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '12px 16px', 
                borderRadius: '8px', 
                background: 'rgba(255,255,255,0.02)', 
                border: `1px solid ${check.completed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)'}` 
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  className={check.completed ? "quality-score-status completed" : "quality-score-status pending"}
                  style={{ fontSize: '16px', fontWeight: 'bold' }}
                >
                  {check.completed ? "✓" : "○"}
                </span>
                <span style={{ color: check.completed ? '#f8fafc' : '#64748b', fontSize: '14px', fontWeight: '500' }}>
                  {check.label}
                </span>
              </div>

              <span 
                className="quality-score-points" 
                style={{ 
                  fontSize: '13px', 
                  fontWeight: 'bold', 
                  color: check.completed ? '#10b981' : '#64748b',
                  background: check.completed ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                  padding: check.completed ? '2px 8px' : '0',
                  borderRadius: '4px'
                }}
              >
                {check.completed ? `+${check.points}` : `${check.points} pts`}
              </span>
            </div>
          ))}
        </div>

        <p className="quality-score-count" style={{ textAlign: 'center', color: '#64748b', fontSize: '12px', marginTop: '20px', margin: 0, fontWeight: '600' }}>
          {completedCount} of {checks.length} sections completed
        </p>
      </section>
    </main>
  );
}

export default QualityScore;
