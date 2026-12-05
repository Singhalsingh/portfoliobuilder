import React from "react";
import "../styles/TemplateCard.css";

// 🎨 Custom dynamic mockups based on template IDs to replace blank lines
const getRichMockupContent = (id, accentColor) => {
  switch (id) {
    case 'modern-developer':
      return (
        <div className="template-mockup-inner dev-mock">
          {/* Windows bar dots */}
          <div className="mock-header">
            <span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span>
            <span className="mock-tab">portfolio.jsx</span>
          </div>
          {/* Syntax Highlight Code Block */}
          <div className="mock-code">
            <p><span className="keyword">const</span> developer = &#123;</p>
            <p className="indent"><span className="property">name</span>: <span className="string">"Singhal Singh"</span>,</p>
            <p className="indent"><span className="property">stack</span>: [<span className="string">"React"</span>, <span className="string">"MERN"</span>]</p>
            <p>&#125;;</p>
          </div>
          {/* Glowing skill capsules */}
          <div className="mock-tags" style={{ display: 'flex', gap: '5px', marginTop: '6px' }}>
            <span className="tag-pill neon-blue">React.js</span>
            <span className="tag-pill neon-blue">Node.js</span>
          </div>
        </div>
      );

    case 'professional':
      return (
        <div className="template-mockup-inner corp-mock" style={{ padding: '10px 14px' }}>
          {/* Corporate executive header */}
          <div className="corp-header" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <div className="corp-avatar-placeholder" style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 'bold', fontSize: '11px' }}>S</div>
            <div className="corp-meta" style={{ textAlign: 'left' }}>
              <div className="line-bold" style={{ fontSize: '11px', fontWeight: 'bold', color: '#fff' }}>SINGHAL SINGH</div>
              <div className="line-sub" style={{ fontSize: '8px', color: '#888' }}>Full-Stack Developer</div>
            </div>
          </div>
          {/* Business specs pills */}
          <div className="corp-details" style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
            <div className="detail-pill" style={{ fontSize: '8px', background: 'rgba(255,255,255,0.05)', color: '#fff', padding: '2px 5px', borderRadius: '4px' }}>💼 Bareilly, UP</div>
            <div className="detail-pill" style={{ fontSize: '8px', background: 'rgba(255,255,255,0.05)', color: '#fff', padding: '2px 5px', borderRadius: '4px' }}>✉️ Contact</div>
          </div>
          {/* Minimal dynamic progress bar */}
          <div className="corp-progress-bar" style={{ width: '100%', height: '4px', background: '#1e293b', borderRadius: '2px' }}>
            <div className="progress-fill" style={{ height: '100%', background: accentColor, borderRadius: '2px', width: '85%' }}></div>
          </div>
        </div>
      );

    case 'data-analyst':
      return (
        <div className="template-mockup-inner analyst-mock" style={{ padding: '12px' }}>
          <div className="chart-header" style={{ fontSize: '10px', color: accentColor, fontWeight: 'bold', textAlign: 'left', marginBottom: '8px' }}>📈 Skills Analytics</div>
          <div className="charts-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Custom SVG Bar Chart */}
            <svg width="70" height="45" className="svg-chart">
              <rect x="5" y="20" width="10" height="25" fill={accentColor} rx="2" />
              <rect x="20" y="10" width="10" height="35" fill={accentColor} rx="2" />
              <rect x="35" y="0" width="10" height="45" fill={accentColor} rx="2" />
              <rect x="50" y="15" width="10" height="30" fill={accentColor} rx="2" />
            </svg>
            {/* Custom SVG Pie Chart */}
            <svg width="45" height="45" viewBox="0 0 36 36" className="svg-donut">
              <circle cx="18" cy="18" r="15.91" fill="none" stroke="#1f2937" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.91" fill="none" stroke={accentColor} strokeWidth="3.5" 
                      strokeDasharray="70 30" strokeDashoffset="25" />
            </svg>
          </div>
          <div className="analyst-metrics" style={{ textAlign: 'left', fontSize: '8px', color: '#64748b', marginTop: '6px', fontWeight: 'bold' }}>
            MongoDB Atlas connected • Active
          </div>
        </div>
      );

    case 'creative':
      return (
        <div className="template-mockup-inner creative-mock" style={{ padding: '6px' }}>
          <div className="art-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', width: '100%', height: '100%' }}>
            <div className="art-box box-1" style={{ background: `linear-gradient(135deg, ${accentColor}, #fb7185)`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', color: '#fff', fontSize: '8px', fontWeight: 'bold' }}>🎨 Design</div>
            <div className="art-box box-2" style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', color: '#fff', fontSize: '8px', fontWeight: 'bold' }}>🚀 Dev</div>
            <div className="art-box box-3" style={{ background: 'linear-gradient(135deg, #e11d48, #fda4af)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', color: '#fff', fontSize: '8px', fontWeight: 'bold' }}>⚡ MERN</div>
            <div className="art-box box-4" style={{ background: 'linear-gradient(135deg, #10b981, #34d399)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', color: '#fff', fontSize: '8px', fontWeight: 'bold' }}>📸 Art</div>
          </div>
        </div>
      );

    case 'student':
      return (
        <div className="template-mockup-inner student-mock" style={{ padding: '12px' }}>
          {/* Education themed illustration badge */}
          <div className="edu-badge-header" style={{ display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left', marginBottom: '8px' }}>
            <span className="cap-icon" style={{ fontSize: '16px' }}>🎓</span>
            <div>
              <strong style={{ fontSize: '10.5px', color: '#fff', display: 'block' }}>Invertis University</strong>
              <span style={{ fontSize: '8.5px', color: accentColor, display: 'block', fontWeight: 'bold' }}>BCA Degree Candidate</span>
            </div>
          </div>
          {/* Timeline points representation */}
          <div className="edu-timeline" style={{ borderLeft: `1.5px solid ${accentColor}`, paddingLeft: '8px', marginLeft: '4px', textAlign: 'left' }}>
            <div className="timeline-node" style={{ fontSize: '8px', color: '#94a3b8', marginBottom: '3px' }}>Class XII CBSE Bareilly • 2023</div>
            <div className="timeline-node" style={{ fontSize: '8px', color: '#94a3b8' }}>MERN Skillbridge Project • 2026</div>
          </div>
        </div>
      );

    case 'minimal':
      return (
        <div className="template-mockup-inner minimal-mock" style={{ textAlign: 'left', padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Ultra Clean Bold Header */}
          <div style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '0.8px', borderBottom: `1.5px solid ${accentColor}`, paddingBottom: '3px', marginBottom: '6px', color: '#fff' }}>
            SINGHAL SINGH
          </div>
          <p style={{ margin: 0, fontSize: '8.5px', color: '#94a3b8', lineHeight: '1.4' }}>
            BCA student at Invertis University. focused on constructing high-quality minimal user experiences and full-stack websites using Node.js & React.
          </p>
        </div>
      );

    default:
      return (
        <div className="template-preview-content">
          <span className="template-preview-title" style={{ backgroundColor: accentColor }}></span>
          <span className="template-preview-line"></span>
        </div>
      );
  }
};

function TemplateCard({ template, onSelect }) {
  const {
    id,
    name,
    category,
    description,
    accentColor = "#38bdf8",
    popular = false,
  } = template;

  return (
    <article 
      className="template-card" 
      key={id}
      style={{
        "--template-accent": accentColor,
        "--template-accent-glow": `${accentColor}18`, /* Glow Shadow */
        border: `1px solid ${accentColor}25`,        /* Subtle color border matching cards */
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      }}
    >
      {/* 📸 1. Dynamic Beautiful Visual Preview Section */}
      <div
        className="template-preview"
        style={{ 
          "--template-accent": accentColor,
          padding: '12px',
          background: '#040713',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '175px',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Render actual gorgeous vector illustrations based on card type */}
        {getRichMockupContent(id, accentColor)}

        {/* Popular Badge */}
        {popular && (
          <span 
            className="template-popular-badge"
            style={{ 
              background: `linear-gradient(135deg, ${accentColor}, rgba(255,255,255,0.15))`,
              color: "#000",
              fontWeight: "700"
            }}
          >
            🔥 Popular
          </span>
        )}
      </div>

      {/* 📝 2. Details & Selection Elements */}
      <div className="template-card-content">
        <div className="template-card-heading">
          <h3 style={{ transition: "color 0.2s" }}>{name}</h3>

          <span 
            className="template-category"
            style={{ 
              backgroundColor: `${accentColor}15`, 
              color: accentColor,
              border: `1px solid ${accentColor}30`
            }}
          >
            {category}
          </span>
        </div>

        <p>{description}</p>

        {/* Select Template Button */}
        <button
          type="button"
          className="template-select-btn"
          onClick={() => onSelect(template)}
          style={{
            "--btn-accent": accentColor,
            transition: "all 0.2s ease"
          }}
        >
          Use Template <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

export default TemplateCard;
