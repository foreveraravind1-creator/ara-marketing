import React, { useState } from 'react';

export default function MockDashboard({ onExit }: { onExit: () => void }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="mkt-glass-panel" style={{ 
      width: '100%', 
      height: '100%', 
      background: '#030712', // Dark navy background to match screenshots
      display: 'flex',
      fontSize: '14px',
      color: 'var(--mkt-text)',
      position: 'relative',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid var(--mkt-glass-border)'
    }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '260px', 
        background: '#0B1121', // Slightly lighter navy for sidebar
        borderRight: '1px solid var(--mkt-glass-border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', padding: '0 8px' }}>
          <div style={{ width: '32px', height: '32px', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Minimalist icon placeholder to match screenshot */}
            <div style={{ width: '16px', height: '16px', borderTop: '2px solid white', borderRight: '2px solid white', transform: 'rotate(45deg)' }}></div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '18px', color: 'white' }}>AR-Automator</div>
            <div style={{ fontSize: '11px', color: 'var(--mkt-text-muted)' }}>v2.0 Enterprise</div>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {[
            { id: 'dashboard', icon: 'ph-house', label: 'Dashboard' },
            { id: 'claims', icon: 'ph-folder-notch', label: 'Denial Triage Router' },
            { id: 'ivr', icon: 'ph-brain', label: 'IVR Pathing Engine' },
            { id: 'edi', icon: 'ph-wrench', label: 'EDI Auto-Healer' },
            { id: 'qa', icon: 'ph-shield-check', label: 'QA Call Auditor', badge: '8' },
            { id: 'sandbox', icon: 'ph-flask', label: 'Safe-Fail Sandbox' },
            { id: 'analytics', icon: 'ph-chart-line-up', label: 'Analytics' },
            { id: 'settings', icon: 'ph-gear', label: 'Settings' },
          ].map(item => (
            <div 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: activeTab === item.id ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                color: activeTab === item.id ? '#38bdf8' : '#cbd5e1',
                border: activeTab === item.id ? '1px solid rgba(56, 189, 248, 0.2)' : '1px solid transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <i className={`ph-fill ${item.icon}`} style={{ fontSize: '18px', color: item.icon.includes('house') ? '#f87171' : item.icon.includes('folder') ? '#fbbf24' : item.icon.includes('brain') ? '#f472b6' : item.icon.includes('shield') ? '#60a5fa' : item.icon.includes('flask') ? '#4ade80' : 'inherit' }}></i>
                <span style={{ fontWeight: activeTab === item.id ? 600 : 500, fontSize: '13px' }}>{item.label}</span>
              </div>
              {item.badge && (
                <span style={{ background: '#ca8a04', color: 'white', fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '12px' }}>{item.badge}</span>
              )}
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', padding: '16px 8px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--mkt-text-muted)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }}></div>
             SYSTEM STATUS
           </div>
           <div onClick={onExit} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
             <i className="ph-bold ph-sign-out" style={{ fontSize: '18px' }}></i>
             <span>Exit Simulation</span>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflowY: 'auto' }}>
        
        {/* DASHBOARD TAB (Executive Overview) */}
        {activeTab === 'dashboard' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>Executive Overview</h2>
                <p style={{ color: '#94a3b8', fontSize: '15px' }}>Welcome back, Chief Auditor. Here is the latest system health.</p>
              </div>
              <div style={{ padding: '6px 12px', background: 'rgba(52, 211, 153, 0.1)', color: '#34d399', borderRadius: '20px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(52, 211, 153, 0.2)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34d399' }}></div> API: ACTIVE
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {[
                { label: 'Total Claims', value: '245', trend: '+12%', icon: 'ph-file-text', color: '#38bdf8' },
                { label: 'Avg. Accuracy', value: '98.4%', trend: '+0.4%', icon: 'ph-target', color: '#f472b6' },
                { label: 'Blocked Hallucinations', value: '12', trend: '+2', icon: 'ph-shield', color: '#60a5fa' },
                { label: 'System Savings', value: '$5,000', trend: '+$1,200', icon: 'ph-currency-dollar', color: '#fbbf24' }
              ].map((m, i) => (
                <div key={i} style={{ background: '#0F172A', padding: '24px', borderRadius: '12px', border: '1px solid #1E293B', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                    <i className={`ph-fill ${m.icon}`} style={{ color: m.color, fontSize: '24px' }}></i>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#4ade80', background: 'rgba(74, 222, 128, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>{m.trend}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px' }}>{m.label}</div>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: 'white' }}>{m.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px' }}>
              {/* Active Claims Table */}
              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid #1E293B', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Active Claims</h3>
                  <button style={{ background: '#38bdf8', color: '#030712', border: 'none', padding: '8px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>Run Simulation (2)</button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      <th style={{ padding: '16px 24px' }}>Claim ID</th>
                      <th style={{ padding: '16px 24px' }}>Patient</th>
                      <th style={{ padding: '16px 24px' }}>Payer</th>
                      <th style={{ padding: '16px 24px' }}>Status</th>
                      <th style={{ padding: '16px 24px' }}>Guardian Integrity</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'white', fontWeight: 500 }}>
                    {[
                      { id: 'TRANSCRIPT-ALTURA-001', pat: 'Nabat Juan', pay: 'AETNA', stat: 'DENIED', guard: 'VERIFIED', checked: true },
                      { id: 'TRANSCRIPT-ALTURA-002', pat: 'Joyce Zimmerman', pay: 'AETNA', stat: 'PAID', guard: 'VERIFIED', checked: true },
                      { id: 'TRANSCRIPT-ALTURA-003', pat: 'Lois Guden', pay: 'AETNA', stat: 'PAID', guard: 'VERIFIED', checked: false }
                    ].map((row, i) => (
                      <tr key={i} style={{ borderTop: '1px solid #1E293B', background: row.checked ? 'rgba(56, 189, 248, 0.05)' : 'transparent' }}>
                        <td style={{ padding: '16px 24px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <input type="checkbox" checked={row.checked} readOnly style={{ accentColor: '#38bdf8' }} />
                          {row.id}
                        </td>
                        <td style={{ padding: '16px 24px', fontWeight: 400 }}>{row.pat}</td>
                        <td style={{ padding: '16px 24px', fontWeight: 600 }}>{row.pay}</td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ padding: '4px 10px', borderRadius: '12px', background: row.stat === 'DENIED' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(74, 222, 128, 0.15)', color: row.stat === 'DENIED' ? '#f87171' : '#4ade80', fontSize: '11px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: row.stat === 'DENIED' ? '#f87171' : '#4ade80' }}></div> {row.stat}
                          </span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ padding: '4px 10px', borderRadius: '12px', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', fontSize: '11px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }}></div> {row.guard}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Rule Reviewer */}
              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Rule Reviewer</h3>
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>13 Suggestions</span>
                </div>

                <div style={{ border: '1px solid #4ade80', borderRadius: '8px', padding: '16px', marginBottom: '16px', background: 'rgba(74, 222, 128, 0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '11px', color: '#94a3b8' }}>
                    <span style={{ color: 'white', fontWeight: 600 }}>PAYER: UHC</span>
                    <span>Claim: BHC-SIM-UHC001</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#e2e8f0', fontStyle: 'italic', marginBottom: '16px', lineHeight: 1.5 }}>
                    "Before asking for status, provide the claim number and denial reason, e.g., 'Claim ID BHC-SIM-UHC001 was denied due to [reason]. Can you look into this?'"
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ flex: 1, padding: '8px', background: 'rgba(74, 222, 128, 0.1)', color: '#4ade80', border: '1px solid #4ade80', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Approve</button>
                    <button style={{ flex: 1, padding: '8px', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid #f87171', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>Reject</button>
                  </div>
                </div>

                <div style={{ border: '1px solid #1E293B', borderRadius: '8px', padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '11px', color: '#94a3b8' }}>
                    <span style={{ color: 'white', fontWeight: 600 }}>PAYER: UHC</span>
                    <span>Claim: BHC-SIM-UHC001</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#e2e8f0', fontStyle: 'italic', lineHeight: 1.5 }}>
                    "Request the Tax ID number immediately after verifying member information to expedite..."
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QA TAB (Intelligence Gatekeeper) */}
        {activeTab === 'qa' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>Intelligence Gatekeeper</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>BPO Operational Hub: Review and approve AI dispatch strategies.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', flex: 1, alignItems: 'start' }}>
              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B' }}>
                <div style={{ padding: '20px', borderBottom: '1px solid #1E293B', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Pending Review</h3>
                  <span style={{ padding: '2px 8px', background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', fontSize: '10px', fontWeight: 700, borderRadius: '4px' }}>8 HELD</span>
                </div>
                <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '16px', background: 'rgba(56, 189, 248, 0.05)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontWeight: 600, fontSize: '13px', marginBottom: '16px' }}>
                      <span>UMR Wausau</span>
                      <span style={{ color: '#94a3b8', fontWeight: 400 }}>PORTAL-TEST-202</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#38bdf8', fontSize: '12px' }}>
                      <i className="ph-bold ph-currency-dollar"></i>
                      <span>submit_portal_appeal</span>
                    </div>
                  </div>
                  <div style={{ padding: '16px', background: '#0B1121', border: '1px solid #1E293B', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontWeight: 600, fontSize: '13px', marginBottom: '4px' }}>
                      <span>Unknown</span>
                      <span style={{ color: '#94a3b8', fontWeight: 400 }}>AUDIT-AI-2</span>
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '16px' }}>Audit Patient</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#38bdf8', fontSize: '12px' }}>
                      <i className="ph-bold ph-currency-dollar"></i>
                      <span>draft_appeal</span>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#38bdf8' }}>
                    UMR Wausau • Claim #PORTAL-TEST-202
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ padding: '10px 20px', background: 'rgba(239, 68, 68, 0.05)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', fontSize: '13px', fontWeight: 600 }}>Hold & Manual Review</button>
                    <button style={{ padding: '10px 24px', background: 'linear-gradient(to right, #60a5fa, #818cf8)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, boxShadow: '0 4px 12px rgba(96, 165, 250, 0.4)' }}>Approve & Dispatch AI</button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                      <div style={{ width: '4px', height: '16px', background: '#38bdf8' }}></div>
                      <span style={{ color: 'white', fontWeight: 600 }}>AI Strategy (Background Rendered)</span>
                    </div>
                    <div style={{ background: '#0B1121', border: '1px solid #1E293B', padding: '24px', borderRadius: '8px', color: '#e2e8f0', fontFamily: 'monospace', fontSize: '13px', minHeight: '150px' }}>
                      No strategy rendered. AI is awaiting initialization.
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                      <div style={{ width: '4px', height: '16px', background: '#fbbf24' }}></div>
                      <span style={{ color: 'white', fontWeight: 600 }}>Risk Surface Analysis</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ background: '#0B1121', border: '1px solid #1E293B', padding: '16px 20px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'white', fontWeight: 600, fontSize: '13px' }}>STRATEGY RISK</span>
                        <span style={{ color: '#fbbf24', border: '1px solid #fbbf24', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>SCORE: 0</span>
                      </div>
                      <div style={{ background: '#0B1121', border: '1px solid #1E293B', padding: '16px 20px', borderRadius: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ color: 'white', fontWeight: 600, fontSize: '13px' }}>DISPATCH RISK</span>
                          <span style={{ color: '#fbbf24', border: '1px solid #fbbf24', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>SCORE: 0</span>
                        </div>
                        <div style={{ color: '#94a3b8', fontSize: '12px' }}>Payer: UMR Wausau | Latency: 240ms | Queue: 8</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CLAIMS TAB (Claims Ledger) */}
        {activeTab === 'claims' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>Claims Ledger</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>Complete historical index of Bristol Healthcare insurance claims.</p>
            </div>
            
            <div style={{ background: '#0F172A', border: '1px solid #1E293B', borderRadius: '8px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <i className="ph ph-magnifying-glass" style={{ color: '#94a3b8', fontSize: '20px' }}></i>
              <input type="text" placeholder="Search by Claim ID, Patient Name, Payer, or Status..." style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none', fontSize: '14px' }} readOnly />
            </div>

            <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid #1E293B', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Claims Registry</h3>
                <span style={{ padding: '6px 16px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>245 CLAIMS LISTED</span>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <th style={{ padding: '16px 24px' }}>Claim ID</th>
                    <th style={{ padding: '16px 24px' }}>Patient Name</th>
                    <th style={{ padding: '16px 24px' }}>Payer Carrier</th>
                    <th style={{ padding: '16px 24px' }}>Payer Status</th>
                    <th style={{ padding: '16px 24px' }}>Guardian Integrity</th>
                  </tr>
                </thead>
                <tbody style={{ color: 'white', fontWeight: 500 }}>
                  {[
                    { id: 'TRANSCRIPT-ALTURA-001', pat: 'Nabat Juan', pay: 'AETNA', stat: 'DENIED' },
                    { id: 'TRANSCRIPT-ALTURA-002', pat: 'Joyce Zimmerman', pay: 'AETNA', stat: 'PAID' },
                    { id: 'TRANSCRIPT-ALTURA-003', pat: 'Lois Guden', pay: 'AETNA', stat: 'PAID' },
                    { id: 'TRANSCRIPT-ALTURA-004', pat: 'Dale Weaver', pay: 'AETNA', stat: 'DENIED' },
                    { id: 'TRANSCRIPT-ALTURA-005', pat: 'Roberto Vega Descarino', pay: 'AETNA', stat: 'PAID' }
                  ].map((row, i) => (
                    <tr key={i} style={{ borderTop: '1px solid #1E293B' }}>
                      <td style={{ padding: '16px 24px', fontWeight: 700 }}>{row.id}</td>
                      <td style={{ padding: '16px 24px', fontWeight: 400 }}>{row.pat}</td>
                      <td style={{ padding: '16px 24px', fontWeight: 600 }}>{row.pay}</td>
                      <td style={{ padding: '16px 24px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: row.stat === 'DENIED' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(74, 222, 128, 0.15)', color: row.stat === 'DENIED' ? '#f87171' : '#4ade80', fontSize: '11px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: row.stat === 'DENIED' ? '#f87171' : '#4ade80' }}></div> {row.stat}
                        </span>
                      </td>
                      <td style={{ padding: '16px 24px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', fontSize: '11px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }}></div> VERIFIED
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SANDBOX TAB (Rule Manager) */}
        {activeTab === 'sandbox' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>Rule Manager</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>Configure carrier-specific logic and review AI-learned billing strategies.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#94a3b8' }}></div>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Active Production Rules</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ borderBottom: '1px solid #1E293B', paddingBottom: '24px' }}>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>CO-4 — Modifier Missing/Invalid</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: 1.5 }}>Ask which specific modifier is missing or invalid for the billed CPT code, and if a corrected claim is required.</div>
                  </div>
                  <div style={{ borderBottom: '1px solid #1E293B', paddingBottom: '24px' }}>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>CO-11 — Diagnosis Inconsistent with Procedure</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: 1.5 }}>Verify which diagnosis code is deemed inconsistent with the CPT code and ask if they accept medical records to appeal.</div>
                  </div>
                  <div style={{ borderBottom: '1px solid #1E293B', paddingBottom: '24px' }}>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>CO-16 — Missing Information</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: 1.5 }}>Identify exactly which document is missing (e.g., EOB, Medical Records, W-9, or operative report) and where to fax/upload it.</div>
                  </div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>CO-18 — Duplicate Claim</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px', lineHeight: 1.5 }}>Confirm the processing date and payment status of the original claim that this is purportedly duplicating. Ask for the Check/EFT number of the original.</div>
                  </div>
                </div>
              </div>

              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white', marginBottom: '8px' }}>AI Insights (Pending)</h3>
                <p style={{ color: '#38bdf8', fontSize: '13px', marginBottom: '24px' }}>These patterns were extracted from recent successful simulations and transcripts.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ background: '#0B1121', border: '1px solid #1E293B', borderRadius: '8px', padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <span style={{ color: 'white', fontWeight: 600, fontSize: '13px' }}>uhc</span>
                      <span style={{ color: '#4ade80', fontSize: '11px', fontWeight: 700 }}>CONFIDENCE: 100%</span>
                    </div>
                    <div style={{ color: '#e2e8f0', fontSize: '13px', fontStyle: 'italic', marginBottom: '24px', lineHeight: 1.5 }}>"Before asking for status, provide the claim number and denial reason, e.g., 'Claim ID BHC-SIM-UHC001 was denied due to [reason]. Can you look into this?'"</div>
                    <button style={{ width: '100%', background: '#38bdf8', color: '#030712', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '13px', fontWeight: 700 }}>Promote to Production</button>
                  </div>
                  <div style={{ background: '#0B1121', border: '1px solid #1E293B', borderRadius: '8px', padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <span style={{ color: 'white', fontWeight: 600, fontSize: '13px' }}>uhc</span>
                      <span style={{ color: '#4ade80', fontSize: '11px', fontWeight: 700 }}>CONFIDENCE: 100%</span>
                    </div>
                    <div style={{ color: '#e2e8f0', fontSize: '13px', fontStyle: 'italic', marginBottom: '24px', lineHeight: 1.5 }}>"Request the Tax ID number immediately after verifying member information to expedite claim lookup and avoid unnecessary delays."</div>
                    <button style={{ width: '100%', background: '#38bdf8', color: '#030712', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '13px', fontWeight: 700 }}>Promote to Production</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>System Settings</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>Configure the underlying AI billing engine and safety protocols.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '800px' }}>
              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white', marginBottom: '24px' }}>Intelligence & Safety</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1E293B', paddingBottom: '24px' }}>
                    <div>
                      <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>Autonomous Rule Learning</div>
                      <div style={{ color: '#94a3b8', fontSize: '13px' }}>Allows the system to suggest new billing strategies based on call outcomes.</div>
                    </div>
                    <div style={{ background: '#1E293B', color: '#94a3b8', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>OFF</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1E293B', paddingBottom: '24px' }}>
                    <div>
                      <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>Guardian: Identity Lockdown</div>
                      <div style={{ color: '#60a5fa', fontSize: '13px' }}>Strictly prevents AI from confusing patient and representative identifiers.</div>
                    </div>
                    <div style={{ background: '#38bdf8', color: '#030712', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>ON</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ color: 'white', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>Guardian: Post-Call Fact Check</div>
                      <div style={{ color: '#60a5fa', fontSize: '13px' }}>Audits every AI-generated summary against the real call transcript.</div>
                    </div>
                    <div style={{ background: '#38bdf8', color: '#030712', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>ON</div>
                  </div>
                </div>
              </div>

              <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white', marginBottom: '24px' }}>Model Configuration</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div>
                    <label style={{ display: 'block', color: '#94a3b8', fontSize: '11px', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>Internal Brain (Local)</label>
                    <select disabled style={{ width: '100%', background: '#0B1121', border: '1px solid #1E293B', color: 'white', padding: '12px', borderRadius: '8px', fontSize: '14px', appearance: 'none' }}>
                      <option>Llama 3.1 8B (Default)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', color: '#94a3b8', fontSize: '11px', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>VAPI LLM Provider</label>
                    <select disabled style={{ width: '100%', background: '#0B1121', border: '1px solid #1E293B', color: 'white', padding: '12px', borderRadius: '8px', fontSize: '14px', appearance: 'none' }}>
                      <option>Groq (Ultra Low Latency)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* IVR TAB */}
        {activeTab === 'ivr' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>IVR Pathing Engine</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>Real-time acoustic navigation and payer phone-tree bypassing.</p>
            </div>
            <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <th style={{ padding: '16px 24px' }}>Payer Endpoint</th>
                    <th style={{ padding: '16px 24px' }}>DTMF Sequence</th>
                    <th style={{ padding: '16px 24px' }}>Avg Wait Saved</th>
                    <th style={{ padding: '16px 24px' }}>Pathing Status</th>
                  </tr>
                </thead>
                <tbody style={{ color: 'white', fontWeight: 500 }}>
                  {[
                    { ep: 'UHC Provider Services', seq: '1, 3, [TaxID], 2', saved: '14m 20s', stat: 'Mapped' },
                    { ep: 'Aetna Claims Appeal', seq: '2, 1, 1, [NPI]', saved: '22m 10s', stat: 'Mapped' },
                    { ep: 'BCBS Pre-Auth', seq: 'Voice: "Representative"', saved: '18m 05s', stat: 'Mapped' },
                    { ep: 'Cigna Status Check', seq: '4, 2, [MemberID]', saved: '11m 45s', stat: 'Dynamic' }
                  ].map((row, i) => (
                    <tr key={i} style={{ borderTop: '1px solid #1E293B' }}>
                      <td style={{ padding: '16px 24px', fontWeight: 600 }}>{row.ep}</td>
                      <td style={{ padding: '16px 24px', fontFamily: 'monospace', color: '#38bdf8' }}>{row.seq}</td>
                      <td style={{ padding: '16px 24px', color: '#4ade80' }}>{row.saved}</td>
                      <td style={{ padding: '16px 24px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: row.stat === 'Mapped' ? 'rgba(56, 189, 248, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: row.stat === 'Mapped' ? '#38bdf8' : '#fbbf24', fontSize: '11px', fontWeight: 700 }}>{row.stat}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* EDI TAB */}
        {activeTab === 'edi' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>EDI Auto-Healer</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>Autonomous 835/837 reconciliation and payload correction.</p>
            </div>
            <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <th style={{ padding: '16px 24px' }}>Timestamp</th>
                    <th style={{ padding: '16px 24px' }}>Batch ID</th>
                    <th style={{ padding: '16px 24px' }}>Intervention</th>
                    <th style={{ padding: '16px 24px' }}>Status</th>
                  </tr>
                </thead>
                <tbody style={{ color: 'white', fontWeight: 500 }}>
                  {[
                    { ts: 'Today, 14:10', batch: 'EDI-9921', action: 'Fixed Missing NPI Modifier', stat: 'Healed' },
                    { ts: 'Today, 12:45', batch: 'EDI-9920', action: 'Corrected ICD-10 Truncation', stat: 'Healed' },
                    { ts: 'Yesterday, 17:30', batch: 'EDI-9919', action: 'Appended Auth Number', stat: 'Healed' },
                    { ts: 'Yesterday, 09:12', batch: 'EDI-9918', action: 'Scrubbed Invalid Characters', stat: 'Healed' }
                  ].map((row, i) => (
                    <tr key={i} style={{ borderTop: '1px solid #1E293B' }}>
                      <td style={{ padding: '16px 24px' }}>{row.ts}</td>
                      <td style={{ padding: '16px 24px', fontFamily: 'monospace', color: '#94a3b8' }}>{row.batch}</td>
                      <td style={{ padding: '16px 24px' }}>{row.action}</td>
                      <td style={{ padding: '16px 24px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', fontSize: '11px', fontWeight: 700 }}>{row.stat}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>Performance Analytics</h2>
              <p style={{ color: '#94a3b8', fontSize: '15px' }}>Recovery velocity and conversion trends across all payers.</p>
            </div>
            <div style={{ background: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B', padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Recovery Volume Trends</h4>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#1E293B' }}></div> 2025</span>
                  <span style={{ fontSize: '11px', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8' }}></div> 2026</span>
                </div>
              </div>
              <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid #1E293B' }}>
                {[40, 60, 45, 80, 55, 95, 70, 85, 90, 100, 80, 95].map((h, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ height: `${h}%`, width: '100%', background: 'linear-gradient(to top, #38bdf8, #818cf8)', borderRadius: '4px 4px 0 0', opacity: 0.9 }}></div>
                    <div style={{ fontSize: '10px', textAlign: 'center', color: '#64748b', fontWeight: 600 }}>{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
