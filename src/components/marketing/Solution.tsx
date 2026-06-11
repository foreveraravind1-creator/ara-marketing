import React from 'react';

export default function Solution() {
  return (
    <section id="solution" style={{ padding: '8rem 0', background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="mkt-container">
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '4rem',
          flexWrap: 'wrap' 
        }}>
          
          <div style={{ flex: '1 1 500px' }}>
            <h2 className="mkt-h2">The Autonomous RCM Architecture</h2>
            <p className="mkt-p" style={{ marginBottom: '1.5rem' }}>
              We deploy advanced Large Language Models tied to a deterministic Risk Engine. AR Automator directly connects with Epic and major clearinghouses to ingest denial 835s, dials the payer, navigates the IVR, and converses with human agents to resolve the claim—zero human intervention required.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0' }}>
              {[
                "100% Autonomous Voice Negotiations", 
                "Deterministic Hallucination Hard-Gates", 
                "Deep Integration with Epic & Clearinghouses",
                "Automated Financial Write-Backs"
              ].map((item, i) => (
                <li key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  marginBottom: '1rem',
                  fontSize: '1.1rem',
                  color: 'var(--mkt-text)'
                }}>
                  <span style={{ color: 'var(--mkt-accent)' }}>✓</span> {item}
                </li>
              ))}
            </ul>
            <a href="/dashboard" className="mkt-btn mkt-btn-primary">
              View Executive Dashboard
            </a>
          </div>

          <div style={{ flex: '1 1 500px' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src="/ar_dashboard_illustration.png" 
                alt="AR Automator Dashboard" 
                className="mkt-dashboard-img"
              />
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '105%',
                height: '105%',
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3))',
                borderRadius: '24px',
                filter: 'blur(30px)',
                zIndex: -1
              }} />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
