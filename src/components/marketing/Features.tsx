import React from 'react';
import { Eye, BrainCircuit, PhoneForwarded } from 'lucide-react';

const features = [
  { 
    title: "Zero-Integration Data Ingestion (\"The Eye\")", 
    desc: "Skip the endless, costly EHR integration queues. Our secure, lightweight Chrome Extension scraper seamlessly captures critical demographics, NPI, Tax ID, and denial data directly from your clearinghouse UI, posting it to our secure backend in milliseconds.",
    icon: <Eye size={32} color="#06b6d4" />,
    color: "rgba(6, 182, 212, 0.1)"
  },
  { 
    title: "Hybrid Triage & Self-Learning Memory (\"The Brain\")", 
    desc: "More than 80% of routine claims are instantly filtered and resolved via our deterministic X12 code engine without ever needing a phone call. For complex denials, our localized LLM interprets the text, cross-references an archive of past transcripts, and applies historical rules so the system never makes the same mistake twice.",
    icon: <BrainCircuit size={32} color="#3b82f6" />,
    color: "rgba(59, 130, 246, 0.1)"
  },
  { 
    title: "Conversational Telephony Orchestration (\"The Voice\")", 
    desc: "When a call is required, the system maps out the optimal IVR path and automatically inputs DTMF keypad sequences. It conducts professional, live negotiations with insurance representatives, logs post-call summaries, and automatically moves claims into actionable states like Paid - Confirmed or Appeal Required.",
    icon: <PhoneForwarded size={32} color="#8b5cf6" />,
    color: "rgba(139, 92, 246, 0.1)"
  }
];

export default function Features() {
  return (
    <section style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="mkt-h2">The Autonomous RCM Engine Built for Enterprise Scale</h2>
          <p className="mkt-p" style={{ margin: '0 auto', maxWidth: '800px' }}>
            Most billing platforms rely on rigid, legacy setups that break under real-world changes. AR-Automator uses a decoupled, event-driven architecture that separates fast web operations from long-running background execution.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {features.map((feat, index) => (
            <div key={index} className="mkt-glass-panel mkt-animate-up" style={{ animationDelay: `${index * 100}ms`, padding: '2.5rem' }}>
              <div style={{
                marginBottom: '1.5rem',
                display: 'inline-block',
                padding: '1rem',
                background: feat.color,
                borderRadius: '16px'
              }}>
                {feat.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{feat.title}</h3>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.6 }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
