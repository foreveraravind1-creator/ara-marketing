import React, { useState, useEffect } from 'react';

const MOCK_CLAIMS = [
  {
    id: 'CL-8821',
    patient: 'Johnathan Abernathy',
    payer: 'UnitedHealthcare',
    billed: '$4,250.00',
    status: 'Ready to Dispatch',
    action: 'Coordination of Benefits',
    ai_script: "ALEX: I am calling from Access Healthcare regarding claim CL-8821 for patient Johnathan Abernathy.\n\nOBJECTIVE: Verify primary vs secondary coverage status for DOS 01/15/2026.\n\nREASONING: Database indicates COB update was processed 3 days ago. Expecting immediate approval.\n\nSTRATEGY:\n1. Verify member ID: UHC-9921\n2. Request automated eligibility check\n3. Confirm coordination priority\n4. Request claim reprocessing.",
    risk: { score: 0.12, confidence: 98, flags: [] }
  },
  {
    id: 'CL-4402',
    patient: 'Sarah Miller',
    payer: 'BlueCross BlueShield',
    billed: '$12,800.00',
    status: 'High Risk Detect',
    action: 'Prior Authorization Dispute',
    ai_script: "ALEX: Access Healthcare calling for BCBS claim CL-4402.\n\nOBJECTIVE: Challenge denial for missing prior authorization code.\n\nREASONING: Clear discrepancy found. Payer portal says Auth was approved on 12/28/2025, but claim was denied for no auth on 01/05/2026.\n\nRISK SURFACE: Rep may argue authorization was invalid for the specific surgical code used.",
    risk: { 
      score: 0.65, 
      confidence: 35, 
      flags: [
        { type: 'WARNING', label: 'Auth Code Mismatch', detail: 'Surgical code 43239 vs 43235 authorized.' },
        { type: 'DANGER', label: 'Likely Recoupment', detail: 'High probability of peer-to-peer requirement.' }
      ]
    }
  }
];

export default function MockDashboard({ onExit }: { onExit: () => void }) {
  const [activeTab, setActiveTab] = useState('gatekeeper');
  const [selectedClaimId, setSelectedClaimId] = useState('CL-8821');
  const [tourStep, setTourStep] = useState(0);
  const [isTourActive, setIsTourActive] = useState(true);

  const selectedClaim = MOCK_CLAIMS.find(c => c.id === selectedClaimId) || MOCK_CLAIMS[0];

  const TOUR_STEPS = [
    {
      title: "Welcome to the Simulation",
      text: "This is a high-fidelity replica of the AR-Automator operational hub. Investors and managers use this to audit AI reasoning.",
      target: null
    },
    {
      title: "Denial Triage Router",
      text: "Every AI-generated call strategy is 'Held' here for human verification. This ensures 100% compliance and zero hallucinations.",
      target: "sidebar-gatekeeper"
    },
    {
      title: "AI Strategy Rendering",
      text: "On the left, you see the exact logic Alex will use. No black boxes—full transparency into how the AI will negotiate.",
      target: "audit-strategy"
    },
    {
      title: "Decision Risk Surface",
      text: "The AI performs a real-time risk assessment, identifying potential 'blockers' before we ever spend a dollar on the call.",
      target: "audit-risk"
    }
  ];

  const nextStep = () => {
    if (tourStep < TOUR_STEPS.length - 1) {
      setTourStep(s => s + 1);
    } else {
      setIsTourActive(false);
    }
  };

  return (
    <div className="mkt-glass-panel" style={{ 
      width: '100%', 
      height: '100%', 
      background: 'rgba(15, 23, 42, 0.95)', 
      display: 'flex',
      fontSize: '14px',
      color: 'var(--mkt-text)',
      position: 'relative',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid var(--mkt-glass-border)'
    }}>
      {/* Sidebar Simulation */}
      <aside style={{ 
        width: '260px', 
        background: 'rgba(3, 7, 18, 0.6)', 
        borderRight: '1px solid var(--mkt-glass-border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', padding: '0 8px' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--mkt-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
            <i className="ph-bold ph-robot" style={{ color: 'white', fontSize: '18px' }}></i>
          </div>
          <span style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '-0.02em', color: 'var(--mkt-text)' }}>AR Automator <span style={{ color: 'var(--mkt-primary)' }}>Ext</span></span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'dashboard', icon: 'ph-squares-four', label: 'Core Operations Hub' },
            { id: 'gatekeeper', icon: 'ph-hand-tap', label: 'Denial Triage Router', badge: '2' },
            { id: 'analytics', icon: 'ph-chart-bar', label: 'QA Call Auditor' },
            { id: 'ivr', icon: 'ph-phone-forwarded', label: 'IVR Pathing Engine' },
            { id: 'reports', icon: 'ph-files', label: 'EDI Auto-Healer' },
          ].map(item => (
            <div 
              id={`sidebar-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: activeTab === item.id ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                color: activeTab === item.id ? 'var(--mkt-primary)' : 'var(--mkt-text-muted)',
                border: activeTab === item.id ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <i className={`ph-bold ${item.icon}`} style={{ fontSize: '18px' }}></i>
                <span style={{ fontWeight: activeTab === item.id ? 600 : 400 }}>{item.label}</span>
              </div>
              {item.badge && (
                <span style={{ background: '#f59e0b', color: 'white', fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px' }}>{item.badge}</span>
              )}
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', padding: '16px 8px', borderTop: '1px solid var(--mkt-glass-border)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.6, color: 'var(--mkt-text)' }}>
             <i className="ph ph-gear" style={{ fontSize: '18px' }}></i>
             <span>Settings</span>
           </div>
           <div onClick={onExit} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444', cursor: 'pointer' }}>
             <i className="ph-bold ph-sign-out" style={{ fontSize: '18px' }}></i>
             <span>Exit Showcase</span>
           </div>
        </div>
      </aside>

      {/* Main Content Simulation */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <header style={{ 
          height: '72px', 
          borderBottom: '1px solid var(--mkt-glass-border)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          padding: '0 32px',
          background: 'rgba(3, 7, 18, 0.3)'
        }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'white', background: 'none', WebkitTextFillColor: 'initial' }}>
               Welcome back, Manager 👋
            </h2>
            <p style={{ fontSize: '12px', color: 'var(--mkt-text-muted)' }}>BPO Access Healthcare - Billing Team Beta</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--mkt-glass-border)', color: 'var(--mkt-text-muted)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <i className="ph ph-magnifying-glass"></i>
              <span>Search claim...</span>
            </div>
            <div style={{ position: 'relative' }}>
              <i className="ph ph-bell" style={{ fontSize: '20px', color: 'var(--mkt-text-muted)' }}></i>
              <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', border: '2px solid rgba(15, 23, 42, 1)' }}></div>
            </div>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', overflow: 'hidden', border: '2px solid rgba(59, 130, 246, 0.3)' }}>
              <img src="https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff" alt="User" />
            </div>
          </div>
        </header>

        {activeTab === 'gatekeeper' && (
          <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px', overflow: 'hidden' }}>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'white', background: 'none', WebkitTextFillColor: 'initial' }}>Denial Triage Router</h3>
              <p style={{ color: 'var(--mkt-text-muted)', fontSize: '14px', marginTop: '4px' }}>Review AI dispatch strategies and risk surface analysis before execution.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', flex: 1, minHeight: 0 }}>
              {/* Claim Queue */}
              <div className="mkt-glass-panel" style={{ 
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
              }}>
                <div style={{ padding: '20px', borderBottom: '1px solid var(--mkt-glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '12px', color: 'var(--mkt-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Held Queue</span>
                  <span style={{ color: '#f59e0b', fontSize: '11px', fontWeight: 700 }}>{MOCK_CLAIMS.length} PENDING</span>
                </div>
                
                <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
                   {MOCK_CLAIMS.map(claim => (
                     <div 
                       key={claim.id}
                       onClick={() => setSelectedClaimId(claim.id)}
                       style={{
                         padding: '16px',
                         borderRadius: '12px',
                         cursor: 'pointer',
                         marginBottom: '12px',
                         transition: 'all 0.2s',
                         background: selectedClaimId === claim.id ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.02)',
                         border: `1px solid ${selectedClaimId === claim.id ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255,255,255,0.05)'}`,
                       }}
                     >
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                         <span style={{ fontWeight: 700, fontSize: '13px', color: 'var(--mkt-text)' }}>{claim.payer}</span>
                         <span style={{ fontSize: '11px', color: 'var(--mkt-text-muted)' }}>#{claim.id}</span>
                       </div>
                       <div style={{ fontSize: '14px', marginBottom: '10px', color: '#f1f5f9' }}>{claim.patient}</div>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <span style={{ color: '#4ade80', fontWeight: 700, fontSize: '13px' }}>{claim.billed}</span>
                         <span style={{ 
                           fontSize: '10px', 
                           padding: '2px 8px', 
                           borderRadius: '4px',
                           background: claim.status.includes('High') ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                           color: claim.status.includes('High') ? '#f87171' : '#f59e0b',
                           border: `1px solid ${claim.status.includes('High') ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
                         }}>
                           {claim.status}
                         </span>
                       </div>
                     </div>
                   ))}
                </div>
              </div>

              {/* Audit Workspace */}
              <div className="mkt-glass-panel" style={{ 
                display: 'flex',
                flexDirection: 'column',
                padding: '32px',
                overflowY: 'auto'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                  <div>
                     <h2 style={{ fontSize: '28px', color: 'white', background: 'none', WebkitTextFillColor: 'initial', marginBottom: '4px' }}>{selectedClaim.patient}</h2>
                     <p style={{ color: 'var(--mkt-primary)', fontWeight: 600 }}>{selectedClaim.payer} • Claim #{selectedClaim.id}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                     <button style={{ padding: '12px 20px', borderRadius: '10px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#f87171', fontWeight: 600, cursor: 'not-allowed' }}>
                        Hold for Manual
                     </button>
                     <button style={{ padding: '12px 32px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--mkt-primary), var(--mkt-accent))', border: 'none', color: 'white', fontWeight: 700, boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)', cursor: 'not-allowed' }}>
                        Approve & Dispatch AI
                     </button>
                  </div>
                </div>

                <div style={{ height: '1px', background: 'var(--mkt-glass-border)', marginBottom: '32px' }}></div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }}>
                  <section id="audit-strategy" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--mkt-text-muted)', fontSize: '13px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      <i className="ph-bold ph-brain" style={{ color: 'var(--mkt-primary)' }}></i>
                      AI Rendered Strategy
                    </div>
                    <div style={{ 
                      flex: 1, 
                      background: 'rgba(0,0,0,0.3)', 
                      borderRadius: '12px', 
                      padding: '24px', 
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: '13px',
                      lineHeight: 1.6,
                      color: 'rgba(248, 250, 252, 0.9)',
                      whiteSpace: 'pre-wrap',
                      border: '1px solid var(--mkt-glass-border)'
                    }}>
                      {selectedClaim.ai_script}
                    </div>
                  </section>

                  <section id="audit-risk" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--mkt-text-muted)', fontSize: '13px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
                      <i className="ph-bold ph-warning-diamond" style={{ color: '#f59e0b' }}></i>
                      Decision Risk Surface
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ 
                        background: 'rgba(255,255,255,0.03)', 
                        borderRadius: '12px', 
                        padding: '20px',
                        border: '1px solid var(--mkt-glass-border)'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--mkt-text-muted)' }}>STRATEGY CONFIDENCE</span>
                          <span style={{ 
                            fontSize: '11px', 
                            fontWeight: 700, 
                            color: selectedClaim.risk.score > 0.5 ? '#f87171' : '#4ade80',
                            background: selectedClaim.risk.score > 0.5 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                            padding: '2px 8px',
                            borderRadius: '4px'
                          }}>
                            {selectedClaim.risk.confidence}%
                          </span>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
                           <div style={{ 
                             position: 'absolute', top: 0, left: 0, height: '100%', 
                             width: `${selectedClaim.risk.confidence}%`, 
                             background: selectedClaim.risk.score > 0.5 ? '#f87171' : '#4ade80',
                             borderRadius: '3px'
                           }}></div>
                        </div>
                      </div>

                      {selectedClaim.risk.flags.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {selectedClaim.risk.flags.map((flag, idx) => (
                            <div key={idx} style={{ 
                              background: flag.type === 'DANGER' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(245, 158, 11, 0.05)', 
                              padding: '16px', 
                              borderRadius: '10px', 
                              border: `1px solid ${flag.type === 'DANGER' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`,
                              display: 'flex',
                              gap: '12px'
                            }}>
                              <i className={`ph-bold ${flag.type === 'DANGER' ? 'ph-warning-circle' : 'ph-warning'}`} style={{ color: flag.type === 'DANGER' ? '#f87171' : '#f59e0b', fontSize: '20px' }}></i>
                              <div>
                                <div style={{ fontSize: '13px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>{flag.label}</div>
                                <div style={{ fontSize: '12px', color: 'var(--mkt-text-muted)', lineHeight: 1.4 }}>{flag.detail}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div style={{ 
                        background: 'rgba(59, 130, 246, 0.05)', 
                        padding: '16px', 
                        borderRadius: '12px', 
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        display: 'flex',
                        gap: '12px'
                      }}>
                        <i className="ph-bold ph-shield-check" style={{ color: 'var(--mkt-primary)', fontSize: '20px' }}></i>
                        <p style={{ fontSize: '12px', color: 'var(--mkt-text-muted)', lineHeight: 1.5 }}>
                          Guardian AI has sanitized this strategy for HIPAA compliance and phonetic accuracy.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'white', background: 'none', WebkitTextFillColor: 'initial' }}>Core Operations Hub</h3>
                <p style={{ color: 'var(--mkt-text-muted)', fontSize: '14px', marginTop: '4px' }}>Real-time recovery velocity and agent performance metrics.</p>
              </div>
              <div style={{ padding: '8px 16px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: 'var(--mkt-primary)', fontSize: '12px', fontWeight: 600, border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                Live Simulation Active
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {[
                { label: 'Total Recovered', value: '$1,248,502', trend: '+12.4%', icon: 'ph-trend-up', color: '#4ade80' },
                { label: 'Active AI Agents', value: '14', trend: 'Full Capacity', icon: 'ph-cpu', color: 'var(--mkt-primary)' },
                { label: 'EBITDA Expansion', value: '+18.2%', trend: 'Target Met', icon: 'ph-chart-line-up', color: 'var(--mkt-accent)' },
                { label: 'Success Probability', value: '94.8%', trend: '+2.1%', icon: 'ph-shield-check', color: '#f59e0b' }
              ].map((m, i) => (
                <div key={i} className="mkt-glass-panel" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ width: '40px', height: '40px', background: `${m.color}15`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className={`ph-bold ${m.icon}`} style={{ color: m.color, fontSize: '20px' }}></i>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: m.color }}>{m.trend}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--mkt-text-muted)', marginBottom: '4px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>{m.label}</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: 'white' }}>{m.value}</div>
                </div>
              ))}
            </div>

            <div className="mkt-glass-panel" style={{ padding: '32px', flex: 1 }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#f1f5f9' }}>Recovery Volume Trends</h4>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--mkt-text-muted)' }}>● 2025 Prediction</span>
                    <span style={{ fontSize: '11px', color: 'var(--mkt-primary)' }}>● 2026 Actual</span>
                  </div>
               </div>
               <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid var(--mkt-glass-border)' }}>
                  {[40, 60, 45, 80, 55, 95, 70, 85, 90, 100, 80, 95].map((h, i) => (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', height: '100%', justifyContent: 'flex-end' }}>
                      <div style={{ height: `${h}%`, width: '100%', background: 'linear-gradient(to top, var(--mkt-primary), var(--mkt-accent))', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
                      <div style={{ fontSize: '9px', textAlign: 'center', color: 'var(--mkt-text-muted)' }}>{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'white', background: 'none', WebkitTextFillColor: 'initial' }}>QA Call Auditor</h3>
              <p style={{ color: 'var(--mkt-text-muted)', fontSize: '14px', marginTop: '4px' }}>Monitoring AI acoustic fidelity and persona stability across all active channels.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div className="mkt-glass-panel" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--mkt-text-muted)', marginBottom: '24px', textTransform: 'uppercase' }}>Acoustic Confidence Heatmap</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '4px' }}>
                  {Array.from({ length: 50 }).map((_, i) => (
                    <div key={i} style={{ height: '20px', background: i % 7 === 0 ? '#f59e0b' : 'var(--mkt-primary)', opacity: Math.random() * 0.5 + 0.3, borderRadius: '2px' }}></div>
                  ))}
                </div>
                <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--mkt-text-muted)', display: 'flex', gap: '16px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', background: 'var(--mkt-primary)', borderRadius: '1px' }}></div> High (99%+)</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', background: '#f59e0b', borderRadius: '1px' }}></div> Managed Variance</span>
                </div>
              </div>

              <div className="mkt-glass-panel" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--mkt-text-muted)', marginBottom: '24px', textTransform: 'uppercase' }}>Persona Stability Index</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: '8px solid rgba(59, 130, 246, 0.1)', borderTopColor: 'var(--mkt-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 700, color: 'var(--mkt-text)' }}>99.8%</div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ fontSize: '12px', color: 'var(--mkt-text-muted)' }}>Zero persona drift detected in last 1,000 calls. All clinical identities maintained within SOC2 compliance bounds.</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                       <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', fontSize: '10px', fontWeight: 700 }}>VERIFIED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '16px', border: '1px solid var(--mkt-glass-border)', padding: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--mkt-text-muted)', marginBottom: '16px' }}>LIVE SIMULATED EVENT STREAM</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontFamily: '"Geist Mono", monospace', fontSize: '12px' }}>
                 <div style={{ color: '#4ade80', display: 'flex', gap: '12px' }}><span style={{ opacity: 0.5 }}>[14:22:01]</span><span>Alex (ID:04) connected to BCBS IVR. Signal quality: 9.4/10.</span></div>
                 <div style={{ color: 'var(--mkt-primary)', display: 'flex', gap: '12px' }}><span style={{ opacity: 0.5 }}>[14:21:55]</span><span>Guardian Layer: Sanitized PII for CL-9921 before Vapi gateway.</span></div>
                 <div style={{ color: 'var(--mkt-text-muted)', display: 'flex', gap: '12px' }}><span style={{ opacity: 0.5 }}>[14:21:40]</span><span>Acoustic Monitor: Normalizing background noise (Payer side).</span></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ivr' && (
          <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'white', background: 'none', WebkitTextFillColor: 'initial' }}>
                   IVR Pathing Engine
                </h3>
                <p style={{ color: 'var(--mkt-text-muted)', fontSize: '14px', marginTop: '4px' }}>Real-time acoustic navigation and payer phone-tree bypassing.</p>
              </div>
            </div>

            <div className="mkt-glass-panel" style={{ overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                 <thead>
                   <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--mkt-text-muted)' }}>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>PAYER ENDPOINT</th>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>DTMF SEQUENCE</th>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>AVG WAIT SAVED</th>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>PATHING STATUS</th>
                   </tr>
                 </thead>
                 <tbody style={{ color: 'var(--mkt-text-muted)' }}>
                    {[
                      { endpoint: 'UHC Provider Services', sequence: '1, 3, [TaxID], 2', saved: '14m 20s', status: 'Mapped' },
                      { endpoint: 'Aetna Claims Appeal', sequence: '2, 1, 1, [NPI]', saved: '22m 10s', status: 'Mapped' },
                      { endpoint: 'BCBS Pre-Auth', sequence: 'Voice: "Representative"', saved: '18m 05s', status: 'Mapped' },
                      { endpoint: 'Cigna Status Check', sequence: '4, 2, [MemberID]', saved: '11m 45s', status: 'Dynamic' },
                      { endpoint: 'Humana Escalation', sequence: '0, 0, 0', saved: '28m 30s', status: 'Mapped' }
                    ].map((row, i) => (
                      <tr key={i} style={{ borderTop: '1px solid var(--mkt-glass-border)' }}>
                        <td style={{ padding: '16px 24px', color: 'white', fontWeight: 600 }}>{row.endpoint}</td>
                        <td style={{ padding: '16px 24px', fontFamily: 'monospace' }}>{row.sequence}</td>
                        <td style={{ padding: '16px 24px', color: '#4ade80' }}>{row.saved}</td>
                        <td style={{ padding: '16px 24px' }}>
                           <span style={{ padding: '2px 8px', borderRadius: '4px', background: row.status === 'Mapped' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: row.status === 'Mapped' ? 'var(--mkt-primary)' : '#f59e0b', fontSize: '10px', fontWeight: 700 }}>{row.status}</span>
                        </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'white', background: 'none', WebkitTextFillColor: 'initial' }}>
                   EDI Auto-Healer
                </h3>
                <p style={{ color: 'var(--mkt-text-muted)', fontSize: '14px', marginTop: '4px' }}>Autonomous 835/837 reconciliation and payload correction.</p>
              </div>
              <button style={{ padding: '10px 20px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="ph ph-arrows-clockwise"></i> Force Sync
              </button>
            </div>

            <div className="mkt-glass-panel" style={{ overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                 <thead>
                   <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--mkt-text-muted)' }}>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>TIMESTAMP</th>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>BATCH ID</th>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>INTERVENTION</th>
                     <th style={{ padding: '16px 24px', fontWeight: 600 }}>STATUS</th>
                   </tr>
                 </thead>
                 <tbody style={{ color: 'var(--mkt-text-muted)' }}>
                    {[
                      { ts: 'Today, 14:10', batch: 'EDI-9921', action: 'Fixed Missing NPI Modifier', status: 'Healed' },
                      { ts: 'Today, 12:45', batch: 'EDI-9920', action: 'Corrected ICD-10 Truncation', status: 'Healed' },
                      { ts: 'Yesterday, 17:30', batch: 'EDI-9919', action: 'Appended Auth Number', status: 'Healed' },
                      { ts: 'Yesterday, 09:12', batch: 'EDI-9918', action: 'Scrubbed Invalid Characters', status: 'Healed' },
                      { ts: '04/07/2026', batch: 'EDI-9917', action: 'Re-routed to Secondary Payer', status: 'Healed' }
                    ].map((row, i) => (
                      <tr key={i} style={{ borderTop: '1px solid var(--mkt-glass-border)' }}>
                        <td style={{ padding: '16px 24px', color: 'white' }}>{row.ts}</td>
                        <td style={{ padding: '16px 24px', fontFamily: 'monospace' }}>{row.batch}</td>
                        <td style={{ padding: '16px 24px' }}>{row.action}</td>
                        <td style={{ padding: '16px 24px' }}>
                           <span style={{ padding: '2px 8px', borderRadius: '4px', background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', fontSize: '10px', fontWeight: 700 }}>{row.status}</span>
                        </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Guided Tour Overlay */}
      {isTourActive && (
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)'
        }}>
          <div className="mkt-glass-panel" style={{ 
            width: '400px', 
            background: 'rgba(15, 23, 42, 0.98)', 
            padding: '32px', 
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <span style={{ color: 'var(--mkt-primary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.1em' }}>Phase {tourStep + 1} of {TOUR_STEPS.length}</span>
              <button onClick={() => setIsTourActive(false)} style={{ background: 'none', border: 'none', color: 'var(--mkt-text-muted)', cursor: 'pointer' }}>Skip</button>
            </div>
            
            <h3 style={{ fontSize: '24px', color: 'white', background: 'none', WebkitTextFillColor: 'initial', marginBottom: '12px' }}>{TOUR_STEPS[tourStep].title}</h3>
            <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6, marginBottom: '32px' }}>{TOUR_STEPS[tourStep].text}</p>
            
            <button 
              onClick={nextStep}
              className="mkt-btn mkt-btn-primary"
              style={{ 
                width: '100%', 
                padding: '14px', 
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {tourStep < TOUR_STEPS.length - 1 ? 'Continue Walkthrough' : 'Begin Free Exploration'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
