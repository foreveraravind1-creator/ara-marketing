import React from 'react';

const painPoints = [
  { title: "Excessive Labor Costs", desc: "Human A/R specialists represent a massive, linear scaling cost center that cannot quickly adapt to volume spikes." },
  { title: "Compliance Vulnerabilities", desc: "Manual data entry naturally creates HIPAA surface area risks and unpredictable PHI leaks." },
  { title: "Stale Decision Logic", desc: "Legacy rule-engines lack the dynamic reasoning to out-maneuver continuously shifting payer denial tactics." }
];

export default function Features() {
  return (
    <section style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="mkt-h2">The Cost of Legacy Architecture</h2>
          <p className="mkt-p" style={{ margin: '0 auto' }}>
            Traditional healthcare RCM depends on massive offshore teams and primitive rule-engines. This model no longer scales.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {painPoints.map((point, index) => (
            <div key={index} className="mkt-glass-panel mkt-animate-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                fontSize: '1.5rem'
              }}>
                ✕
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{point.title}</h3>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.5 }}>
                {point.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
