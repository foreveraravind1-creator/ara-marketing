import React from 'react';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: '8rem 0' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <h2 className="mkt-h2">Scalable Economics. Pay Only for Claims Resolved.</h2>
          <p className="mkt-p" style={{ margin: '0 auto' }}>
            Transparent tiers designed to grow with your billing volume.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'center' }}>
          
          <div className="mkt-glass-panel mkt-animate-up delay-100" style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>Pilot</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>$999<span style={{ fontSize: '1.25rem', color: 'var(--mkt-text-muted)', fontWeight: 400 }}>/mo</span></p>
            <p style={{ color: 'var(--mkt-text-muted)', marginBottom: '2rem', minHeight: '48px' }}>Prove the ROI on a subset of your denials.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Up to 1,000 automated calls/mo</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Standard EHR integration</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Access to The Brain & Guardrail</li>
            </ul>
            <button className="mkt-btn mkt-btn-secondary" style={{ width: '100%' }}>Start Pilot</button>
          </div>

          <div className="mkt-glass-panel mkt-animate-up delay-200" style={{ padding: '4rem 2.5rem', border: '1px solid var(--mkt-primary)', background: 'rgba(59, 130, 246, 0.05)', display: 'flex', flexDirection: 'column', position: 'relative', boxShadow: '0 0 30px rgba(59, 130, 246, 0.15)' }}>
            <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--mkt-primary)', color: 'white', padding: '0.25rem 1rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600 }}>Most Popular</div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>Clinic</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>Custom</p>
            <p style={{ color: 'var(--mkt-text-muted)', marginBottom: '2rem', minHeight: '48px' }}>For mid-to-large billing agencies scaling operations.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Up to 10,000 automated calls/mo</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Omnichannel EHR Ingestion</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Priority Support</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Full IVR Navigation</li>
            </ul>
            <button className="mkt-btn mkt-btn-primary" style={{ width: '100%' }}>Contact Sales</button>
          </div>

          <div className="mkt-glass-panel mkt-animate-up delay-300" style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>Enterprise</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>Volume</p>
            <p style={{ color: 'var(--mkt-text-muted)', marginBottom: '2rem', minHeight: '48px' }}>Uncapped automation for national clearinghouses.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Unlimited volume</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Custom LLM fine-tuning</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Dedicated infrastructure</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e2e8f0' }}><Check size={20} color="var(--mkt-primary)" /> Dedicated Account Manager</li>
            </ul>
            <button className="mkt-btn mkt-btn-secondary" style={{ width: '100%' }}>Contact Sales</button>
          </div>

        </div>
      </div>
    </section>
  );
}
