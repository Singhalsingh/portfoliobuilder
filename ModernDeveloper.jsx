import React from 'react';

const ModernDeveloper = ({ data }) => {
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#ffffff', padding: '4rem', minHeight: '100vh' }}>
      <header>
        <h1 style={{ color: '#58a6ff' }}>{data.fullName}</h1>
        <p>{data.title}</p>
      </header>
      <section style={{ marginTop: '2rem' }}>
        <h3>Skills</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          {data.skills.map((skill, index) => (
            <span key={index} style={{ background: '#21262d', padding: '5px 10px', borderRadius: '4px' }}>{skill}</span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ModernDeveloper;
