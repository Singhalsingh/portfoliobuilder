import React from 'react';

const ProfessionalCorporate = ({ data }) => {
  return (
    <div style={{ backgroundColor: '#f4f6f9', color: '#333333', padding: '4rem', minHeight: '100vh' }}>
      <header style={{ borderBottom: '2px solid #0056b3', paddingBottom: '1rem' }}>
        <h1 style={{ color: '#0056b3', margin: 0 }}>{data.fullName}</h1>
        <p style={{ fontStyle: 'italic', margin: '5px 0 0 0' }}>{data.title}</p>
      </header>
      {/* Dynamic Projects, Experience etc. */}
    </div>
  );
};

export default ProfessionalCorporate;
