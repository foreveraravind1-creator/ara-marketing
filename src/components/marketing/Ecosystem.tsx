import React from 'react';
import { ShieldCheck, Route, AudioWaveform, Map } from 'lucide-react';

export default function Ecosystem() {
  return (
    <section id="satellites" style={{ padding: '8rem 0' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <h2 className="mkt-h2">Plug-and-Play Satellite APIs</h2>
          <p className="mkt-p" style={{ margin: '0 auto', maxWidth: '800px' }}>
            Already have a core billing system but need modular AI capabilities? Our suite of standalone, stateless satellite microservices executes instantly in-memory, allowing external systems to call individual features independently.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }} className="mkt-animate-up delay-100">
          
          <div className="mkt-glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '16px' }}>
                <ShieldCheck size={32} color="#8b5cf6" />
              </div>
              <code style={{ fontSize: '0.8rem', background: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd', padding: '0.4rem 0.8rem', borderRadius: '8px', boxShadow: '0 0 10px rgba(139, 92, 246, 0.4)' }}>
                POST /api/v2/satellite/edi-heal
              </code>
            </div>
            <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>EDI Auto-Healer</h4>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Automatically patches clerical errors and malformed identifiers in raw claim JSON payloads before they hit your primary database.
            </p>
            <a href="#" style={{ color: '#8b5cf6', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Interactive API Docs →
            </a>
          </div>

          <div className="mkt-glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
                <AudioWaveform size={32} color="#10b981" />
              </div>
              <code style={{ fontSize: '0.8rem', background: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', padding: '0.4rem 0.8rem', borderRadius: '8px', boxShadow: '0 0 10px rgba(16, 185, 129, 0.4)' }}>
                POST /api/v2/satellite/qa
              </code>
            </div>
            <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>QA Call Auditor</h4>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Pass a raw audio transcript from any telephony platform to receive an instant, objective quality score across 7 distinct compliance metrics.
            </p>
            <a href="#" style={{ color: '#10b981', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Interactive API Docs →
            </a>
          </div>

          <div className="mkt-glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '16px' }}>
                <Route size={32} color="#f59e0b" />
              </div>
              <code style={{ fontSize: '0.8rem', background: 'rgba(245, 158, 11, 0.2)', color: '#fcd34d', padding: '0.4rem 0.8rem', borderRadius: '8px', boxShadow: '0 0 10px rgba(245, 158, 11, 0.4)' }}>
                POST /api/v2/satellite/denial-triage
              </code>
            </div>
            <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>Denial Triage Router</h4>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Send any standard X12 CARC/RARC code string and instantly receive a deterministic operational action recommendation.
            </p>
            <a href="#" style={{ color: '#f59e0b', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Interactive API Docs →
            </a>
          </div>

          <div className="mkt-glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '16px' }}>
                <Map size={32} color="#3b82f6" />
              </div>
              <code style={{ fontSize: '0.8rem', background: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd', padding: '0.4rem 0.8rem', borderRadius: '8px', boxShadow: '0 0 10px rgba(59, 130, 246, 0.4)' }}>
                GET /api/v2/satellite/ivr-path
              </code>
            </div>
            <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1rem' }}>Dynamic IVR Pathing Engine</h4>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Input an insurance payer name and target goal to extract the fastest keypad sequences and wait times.
            </p>
            <a href="#" style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Interactive API Docs →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
