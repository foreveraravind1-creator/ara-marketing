"use client";

import React, { useState, useEffect } from 'react';
import { ShieldAlert, TestTube2, ActivitySquare } from 'lucide-react';

const mockPayload = {
  "simulation_id": "sim_998234_abc",
  "status": "SUCCESS",
  "hallucinations_detected": 0,
  "guardrail_blocks": 0,
  "duration_ms": 1420,
  "claim_data": {
    "id": "CLM-88217",
    "payer": "Cigna",
    "denial_code": "CO-16",
    "synthetic": true
  },
  "transcript": [
    {"agent": "AI", "text": "Hello, calling regarding claim CLM-88217 for missing information."},
    {"agent": "Payer", "text": "Please provide the patient's DOB."},
    {"agent": "AI", "text": "11/04/1982. The claim was denied for missing modifier 25."},
    {"agent": "System", "text": "HIPAA CHECK: PASSED. NO PHI LEAK."}
  ]
};

const terminalLines = [
  "$ ar-automator simulate --batch 1000 --env isolated",
  "[SUCCESS] Loaded 1,000 synthetic 835 payloads.",
  "[INFO] Firing IVR routing simulation...",
  "[INFO] Stress testing Guardrail compliance gates...",
  "[SUCCESS] Simulation Complete. 0 Hallucinations Detected.",
  "$ ready for production deployment."
];

export default function SafeFailSandbox() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    if (visibleLines < terminalLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  return (
    <section id="simulations" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="mkt-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="mkt-animate-up delay-100">
          <div>
            <div style={{ 
              display: 'inline-block', background: 'rgba(139, 92, 246, 0.15)', color: '#c4b5fd', 
              padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600, 
              letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1.5rem', 
              border: '1px solid rgba(139, 92, 246, 0.3)' 
            }}>
              Risk Mitigation
            </div>
            <h2 className="mkt-h2">The Safe-Fail Sandbox</h2>
            <p className="mkt-p">
              In healthcare, fear of AI hallucination is the single biggest barrier to adoption. We designed the Safe-Fail Sandbox to completely eliminate deployment risk.
            </p>
            <p className="mkt-p">
              Before deploying the AI to a live payer IVR, your QA squad can run thousands of synthetic claims through the pipeline, stress-testing edge cases and validating the rules engine in total isolation. <strong>Verify the AI yourself.</strong>
            </p>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '2.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#e2e8f0', fontSize: '1.05rem' }}>
                <TestTube2 style={{ color: 'var(--mkt-secondary)' }} size={24} />
                <span>Run 500+ synthetic claims without touching live patient data.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#e2e8f0', fontSize: '1.05rem' }}>
                <ShieldAlert style={{ color: 'var(--mkt-secondary)' }} size={24} />
                <span>Simulate edge-case payer denials to test rule logic.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#e2e8f0', fontSize: '1.05rem' }}>
                <ActivitySquare style={{ color: 'var(--mkt-secondary)' }} size={24} />
                <span>Review step-by-step transcript previews before go-live.</span>
              </li>
            </ul>

            <button 
              className="mkt-btn mkt-btn-secondary"
              style={{ marginTop: '2.5rem' }}
              onClick={() => setIsModalOpen(true)}
            >
              Run Live Simulation
            </button>
          </div>
          
          <div className="mkt-glass-panel" style={{ padding: 0 }}>
            <div style={{ background: '#1e293b', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--mkt-glass-border)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#f87171' }}></span>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#facc15' }}></span>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#4ade80' }}></span>
              <span style={{ marginLeft: '1rem', color: '#94a3b8', fontSize: '0.8rem', fontFamily: 'monospace' }}>sandbox-runner.sh</span>
            </div>
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontFamily: '"Geist Mono", monospace', fontSize: '0.9rem', color: '#cbd5e1' }}>
              {terminalLines.map((line, index) => (
                <code 
                  key={index} 
                  style={{ 
                    display: 'block',
                    opacity: index < visibleLines ? 1 : 0, 
                    color: line.includes('SUCCESS') ? '#4ade80' : line.includes('ready') ? '#06b6d4' : '#cbd5e1',
                    transition: 'opacity 0.2s ease-in'
                  }}
                >
                  {line}
                </code>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '2rem'
          }} 
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="mkt-glass-panel mkt-animate-up" 
            style={{ maxWidth: '600px', width: '100%', maxHeight: '80vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem', background: 'rgba(15, 23, 42, 0.95)' }} 
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'white', margin: 0, fontWeight: 700 }}>Simulation Audit Payload</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '1.5rem', cursor: 'pointer', padding: '0.2rem 0.5rem' }}
              >
                &times;
              </button>
            </div>
            <pre style={{ background: 'rgba(0,0,0,0.5)', padding: '1.25rem', borderRadius: '8px', fontFamily: '"Geist Mono", monospace', fontSize: '0.8rem', color: '#34d399', overflowX: 'auto', whiteSpace: 'pre-wrap', maxHeight: '50vh', border: '1px solid rgba(255,255,255,0.05)', margin: 0 }}>
              {JSON.stringify(mockPayload, null, 2)}
            </pre>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button onClick={() => setIsModalOpen(false)} className="mkt-btn mkt-btn-primary">
                Close Sandbox
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
