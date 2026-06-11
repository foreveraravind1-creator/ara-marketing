"use client";

import React, { useState } from 'react';

const badges = [
  {
    name: 'HIPAA Compliant',
    detail: 'All Patient Identifiable Information (PII) is aggressively redacted before hitting the core LLM engines. Agent transcripts never persist PHI outside the hardened database.'
  },
  {
    name: 'SOC 2 Type II',
    detail: 'Our infrastructure continuously monitors access controls. Every outbound AI API call is authenticated, strictly audited, and securely stored in controlled environments.'
  },
  {
    name: 'AES-256 Encryption',
    detail: 'All databases, N8N webhook payloads, and sensitive system variables (including Vapi routing keys) are secured with military-grade AES-256 encryption at rest.'
  },
  {
    name: 'EHR Integrated',
    detail: 'AR Automator directly pushes call summaries, denial resolutions, and financial analytics back into Epic and Cerner via compliant HL7/FHIR tunnels.'
  }
];

export default function TrustBadges() {
  const [activeBadge, setActiveBadge] = useState<number | null>(null);

  return (
    <section style={{ padding: '6rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
      <div className="mkt-container" style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--mkt-text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2rem' }}>
          Built For Healthcare Compliance
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '3rem',
          flexWrap: 'wrap',
          opacity: 0.9
        }}>
          {badges.map((badge, index) => (
            <div 
              key={index} 
              onClick={() => setActiveBadge(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '1.25rem',
                fontWeight: 600,
                color: '#fff',
                cursor: 'pointer',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
                border: '1px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                e.currentTarget.style.border = '1px solid rgba(59, 130, 246, 0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.border = '1px solid transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span style={{ color: 'var(--mkt-primary)' }}>🛡️</span> {badge.name}
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Information Modal */}
      {activeBadge !== null && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(3, 7, 18, 0.8)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            animation: 'fadeUp 0.3s ease forwards'
          }}
          onClick={() => setActiveBadge(null)}
        >
          <div 
            className="mkt-glass-panel"
            style={{ 
               maxWidth: '550px', 
               cursor: 'default', 
               background: 'rgba(15, 23, 42, 0.95)',
               boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: '#fff' }}>
                <span style={{ color: 'var(--mkt-primary)', marginRight: '10px' }}>🛡️</span>
                {badges[activeBadge].name}
              </h3>
              <button 
                onClick={() => setActiveBadge(null)}
                style={{ 
                   background: 'transparent', 
                   border: 'none', 
                   color: 'var(--mkt-text-muted)', 
                   fontSize: '2rem', 
                   cursor: 'pointer',
                   lineHeight: 1,
                   padding: 0
                }}
              >
                ×
              </button>
            </div>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.7, fontSize: '1.1rem', margin: 0 }}>
              {badges[activeBadge].detail}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
