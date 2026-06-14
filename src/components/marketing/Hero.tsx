'use client';
import React, { useState } from 'react';
import AudioPlayerWidget from './AudioPlayerWidget';
import MockDashboard from './MockDashboard';

export default function Hero() {
  const [showRoiModal, setShowRoiModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [monthlyDenials, setMonthlyDenials] = useState<number | ''>('');

  const calculateRoi = () => {
    if (!monthlyDenials) return 0;
    const currentCost = monthlyDenials * 25;
    const newCost = monthlyDenials * 0.50;
    return currentCost - newCost;
  };

  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative',
      paddingTop: '80px',
      overflow: 'hidden'
    }}>
      {/* Background Image Setup */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'url(/ar_hero_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.6,
        zIndex: -1,
      }} />
      
      {/* Overlay Darken */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to bottom, rgba(3, 7, 18, 0.4), rgba(3, 7, 18, 0.9))',
        zIndex: -1,
      }} />

      <div className="mkt-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <div className="mkt-animate-up" style={{ opacity: 0 }}>
            <span style={{ 
              display: 'inline-block',
              padding: '6px 16px', 
              borderRadius: '20px', 
              background: 'rgba(59, 130, 246, 0.15)',
              color: '#60a5fa',
              fontSize: '0.85rem',
              fontWeight: 700,
              marginBottom: '2rem',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}>
              Enterprise AI Revenue Cycle Management
            </span>
            <h1 className="mkt-h1" style={{ marginBottom: '2.5rem', fontSize: '3.5rem' }}>
              Stop Spending $25 Per Medical Billing Follow-Up Call.
            </h1>
            
            <p className="mkt-p mkt-animate-up delay-100" style={{ opacity: 0, maxWidth: '750px', fontSize: '1.4rem', fontWeight: 400, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
              AR Automator autonomously resolves claims denials within 1 hour of posting—dropping resolution costs to under $0.50 per claim.
            </p>
            
            <div className="mkt-animate-up delay-200" style={{ display: 'flex', gap: '2rem', opacity: 0, alignItems: 'center', marginTop: '3rem' }}>
              <button 
                onClick={() => setShowRoiModal(true)}
                className="mkt-btn mkt-btn-primary" 
                style={{ padding: '1.2rem 2.5rem', boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' }}
              >
                Calculate Your Recovery ROI
              </button>
              <button 
                onClick={() => setShowDashboard(true)}
                className="mkt-btn mkt-btn-secondary" 
                style={{ padding: '1.2rem 2.5rem' }}
              >
                Run Live Simulation
              </button>
            </div>
          </div>

          <div className="mkt-animate-up delay-300" style={{ opacity: 0 }}>
            <AudioPlayerWidget audioSrc="" />
          </div>

        </div>
      </div>

      {/* ROI Modal */}
      {showRoiModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          backdropFilter: 'blur(8px)'
        }}>
          <div style={{ 
            background: 'rgba(15, 23, 42, 0.95)',
            border: '1px solid var(--mkt-glass-border)',
            padding: '3rem',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '600px',
            position: 'relative',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            <button 
              onClick={() => setShowRoiModal(false)}
              style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                background: 'transparent', border: 'none', color: '#64748b',
                cursor: 'pointer', fontSize: '1.5rem'
              }}
            >
              ✕
            </button>
            
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#fff' }}>ROI Calculator</h3>
            <p style={{ color: 'var(--mkt-text-muted)', marginBottom: '2rem' }}>
              See exactly how much revenue leakage you can stop today.
            </p>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1', fontWeight: 600 }}>
                Inbound Monthly Denials
              </label>
              <input 
                type="number" 
                className="roi-input"
                placeholder="e.g. 5000"
                value={monthlyDenials}
                onChange={(e) => setMonthlyDenials(e.target.value ? Number(e.target.value) : '')}
              />
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#94a3b8' }}>Current FTE Cost (at $25/claim)</span>
                <span style={{ color: '#ef4444', fontWeight: 600 }}>
                  ${monthlyDenials ? (monthlyDenials * 25).toLocaleString() : '0'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ color: '#94a3b8' }}>AR Automator Cost (at $0.50/claim)</span>
                <span style={{ color: '#10b981', fontWeight: 600 }}>
                  ${monthlyDenials ? (monthlyDenials * 0.5).toLocaleString() : '0'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem' }}>
                <span style={{ color: '#fff', fontWeight: 600 }}>Monthly Savings</span>
                <span style={{ color: '#3b82f6', fontWeight: 700 }}>
                  ${calculateRoi().toLocaleString()}
                </span>
              </div>
            </div>
            
          </div>
        </div>
      )}

      {/* Interactive Dashboard Modal */}
      {showDashboard && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.9)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(8px)'
        }}>
          <div style={{ 
            width: '100%', 
            maxWidth: '1200px', 
            height: '90vh', 
            overflow: 'auto',
            animation: 'fadeIn 0.3s ease-out',
            padding: '20px'
          }}>
            <MockDashboard onExit={() => setShowDashboard(false)} />
          </div>
        </div>
      )}
    </section>
  );
}
