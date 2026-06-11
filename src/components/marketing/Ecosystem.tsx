import React from 'react';
import { ShieldCheck, Route, PhoneForwarded, AudioWaveform } from 'lucide-react';

export default function Ecosystem() {
  return (
    <section id="platform" style={{ padding: '8rem 0' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <h2 className="mkt-h2">A Modular Arsenal Against Claim Denials</h2>
          <p className="mkt-p" style={{ margin: '0 auto' }}>
            Extend your core routing with four purpose-built satellite APIs. Integrate the exact capabilities you need to eliminate manual touchpoints.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="mkt-glass-panel mkt-animate-up delay-100" style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <h3 style={{ fontSize: '2rem', color: '#fff', marginBottom: '1rem' }}>The Core: Workstation Hub</h3>
            <p style={{ color: 'var(--mkt-text-muted)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
              The central command center for autonomous A/R. Orchestrate your automated workforce, monitor claim velocity, and manage underlying infrastructure.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }} className="mkt-animate-up delay-200">
            <div className="mkt-glass-panel" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '16px' }}>
                <Route size={32} color="#06b6d4" />
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>Denial Triage Router</h4>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6 }}>
                Stop manually deciphering 835s. Instantly ingest denial codes, apply mathematical heuristics, and autonomously decide resolution paths.
              </p>
            </div>

            <div className="mkt-glass-panel" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '16px' }}>
                <PhoneForwarded size={32} color="#3b82f6" />
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>IVR Pathing Engine</h4>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6 }}>
                Bypass the maze. Dynamically extract and map the exact DTMF sequences required to route our AI directly to a live payer representative.
              </p>
            </div>

            <div className="mkt-glass-panel" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '16px' }}>
                <ShieldCheck size={32} color="#8b5cf6" />
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>EDI Auto-Healer</h4>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6 }}>
                Fix errors before they become denials. Intercept EDI payloads to scrub and patch clerical errors before submission.
              </p>
            </div>

            <div className="mkt-glass-panel" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
                <AudioWaveform size={32} color="#10b981" />
              </div>
              <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>QA Call Auditor</h4>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6 }}>
                Absolute QA at infinite scale. Every autonomous call is recorded, transcribed, and rigorously scored against a 7-point HIPAA rubric.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
