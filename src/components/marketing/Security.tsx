'use client';
import React, { useState } from 'react';
import { Lock, FileKey2, Globe, ShieldCheck } from 'lucide-react';

export default function Security() {
  const [showMasked, setShowMasked] = useState(true);

  return (
    <section id="security" style={{ padding: '8rem 0', background: 'rgba(3, 7, 18, 0.8)' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <span style={{ 
            display: 'inline-block',
            padding: '6px 16px', 
            borderRadius: '20px', 
            background: 'rgba(16, 185, 129, 0.15)',
            color: '#10b981',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '1rem',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            textTransform: 'uppercase'
          }}>
            Enterprise Security & Guardrails
          </span>
          <h2 className="mkt-h2">Ironclad Data Security Built for Strict Healthcare Compliance</h2>
          <p className="mkt-p" style={{ margin: '0 auto', maxWidth: '800px' }}>
            Trust is our baseline. AR-Automator operates under strict HIPAA and SOC 2 guidelines, ensuring Protected Health Information (PHI) is isolated, masked, and fully encrypted at rest and in transit.
          </p>
        </div>

        {/* ASCII Flow Diagram */}
        <div className="mkt-glass-panel mkt-animate-up delay-100" style={{ padding: '2rem', marginBottom: '4rem', display: 'flex', justifyContent: 'center', overflowX: 'auto' }}>
          <pre style={{ 
            color: 'var(--mkt-text-muted)', 
            fontFamily: 'monospace', 
            fontSize: '0.9rem', 
            lineHeight: 1.5,
            textAlign: 'left'
          }}>
<span style={{ color: '#fff' }}>       [ Raw Claim Data Ingestion ]</span>{'\n'}
                    │{'\n'}
                    ▼{'\n'}
   ┌─────────────────────────────────┐{'\n'}
   │    <span style={{ color: '#10b981', fontWeight: 'bold' }}>Local Compliance Layer</span>       │  ◄─── 100% Data Masking & Scrambling{'\n'}
   │  (scramble_phi.py Execution)    │       (Executes Milliseconds Pre-Dial){'\n'}
   └─────────────────────────────────┘{'\n'}
                    │{'\n'}
                    ▼{'\n'}
       <span style={{ color: '#60a5fa' }}>[ Anonymized External API ]</span>{'\n'}
          </pre>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          {/* Pillar 1 */}
          <div className="mkt-glass-panel mkt-animate-up" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
              <Lock size={32} color="#10b981" />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>🛡️ Pre-Dial Deterministic PHI Masking</h3>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
              <strong>The Guardrail:</strong> Before a single byte of data reaches an external Voice API or LLM provider, it must clear our local safety layer (<code>scramble_phi.py</code> and <code>hallucination_checker.py</code>).
            </p>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
              <strong>How it protects you:</strong> Patient names and dates of birth are deterministically scrambled and anonymized. Only verified, public business identifiers (NPI, Tax ID, and Member ID) are passed to external networks, eliminating public PHI exposure.
            </p>
            
            {/* Interactive Toggle */}
            <div style={{ background: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <button 
                  onClick={() => setShowMasked(false)}
                  style={{ flex: 1, padding: '0.75rem', background: !showMasked ? 'rgba(255,255,255,0.05)' : 'transparent', color: !showMasked ? '#fff' : '#64748b', border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.85rem', fontWeight: 600 }}
                >
                  Raw Claim Payload
                </button>
                <button 
                  onClick={() => setShowMasked(true)}
                  style={{ flex: 1, padding: '0.75rem', background: showMasked ? 'rgba(16, 185, 129, 0.1)' : 'transparent', color: showMasked ? '#10b981' : '#64748b', border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.85rem', fontWeight: 600 }}
                >
                  Masked Output
                </button>
              </div>
              <div style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0', minHeight: '120px' }}>
                {!showMasked ? (
                  <div style={{ color: '#ef4444' }}>
                    <div>"patient_name": "John Doe",</div>
                    <div>"dob": "1980-05-14",</div>
                    <div>"ssn": "XXX-XX-1234",</div>
                    <div>"policy_id": "UHC987654321"</div>
                  </div>
                ) : (
                  <div style={{ color: '#10b981' }}>
                    <div>"patient_name": "[MASKED_PID_892]",</div>
                    <div>"dob": "[MASKED_DOB_892]",</div>
                    <div>"ssn": "[MASKED_SSN_892]",</div>
                    <div>"policy_id": "[MASKED_POL_892]"</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Pillar 2 */}
            <div className="mkt-glass-panel mkt-animate-up delay-100" style={{ padding: '2.5rem', flex: 1 }}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '16px' }}>
                <FileKey2 size={32} color="#3b82f6" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>🔐 Symmetric At-Rest Cryptography</h3>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                <strong>The Guardrail:</strong> All transactional events, financial changes, and operational access records are committed to an immutable, append-only system audit table.
              </p>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6 }}>
                <strong>How it protects you:</strong> The details payload within our <code>system_audit_log</code> uses advanced symmetric Fernet encryption tied to isolated secret environments. Even if a raw database file is compromised, your underlying patient audit logs remain entirely unreadable to unauthorized eyes.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="mkt-glass-panel mkt-animate-up delay-200" style={{ padding: '2.5rem', flex: 1 }}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '16px' }}>
                <Globe size={32} color="#8b5cf6" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>🌐 Perimeter Network & Access Defense</h3>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                <strong>The Guardrail:</strong> Rigid, multi-tiered protection mechanisms guarding every endpoint.
              </p>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                <strong>How it protects you:</strong>
              </p>
              <ul style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, paddingLeft: '1.5rem' }}>
                <li style={{ marginBottom: '0.5rem' }}><strong>HTTP Role-Based Access Control (RBAC):</strong> Restricts standard agents from viewing sensitive, aggregate financial reporting layouts or altering system settings.</li>
                <li style={{ marginBottom: '0.5rem' }}><strong>Strict Transport Security (HSTS):</strong> Enforced natively via custom security middleware to block connection hijacking or downgrade maneuvers.</li>
                <li><strong>Locked Inbound CORS Policies:</strong> Restricts API communication exclusively to your authorized Chrome Extension and pre-verified internal domains.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
