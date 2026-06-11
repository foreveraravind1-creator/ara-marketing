import React, { useState } from 'react';
import MockDashboard from './MockDashboard';

export default function Hero() {
  const [showModal, setShowModal] = useState(false);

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
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url(/ar_hero_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.6,
        zIndex: -1,
      }} />
      
      {/* Overlay Darken */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(to bottom, rgba(3, 7, 18, 0.4), rgba(3, 7, 18, 0.9))',
        zIndex: -1,
      }} />

      <div className="mkt-container">
        <div style={{ maxWidth: '900px' }}>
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
            <h1 className="mkt-h1" style={{ marginBottom: '2.5rem' }}>
              Recover 20% of Lost Revenue <br/>
              100% Autonomously
            </h1>
          </div>
          
          <p className="mkt-p mkt-animate-up delay-100" style={{ opacity: 0, maxWidth: '750px', fontSize: '1.4rem', fontWeight: 400, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
            Scale your medical billing operations without expanding your workforce. We eliminate hold times, bypass IVR mazes, and negotiate claim denials 24/7—driving immediate EBITDA expansion and unprecedented A/R velocity.
          </p>
          
          <div className="mkt-animate-up delay-200" style={{ display: 'flex', gap: '2rem', opacity: 0, alignItems: 'center', marginTop: '3rem' }}>
            <a href="#contact" className="mkt-btn mkt-btn-secondary" style={{ padding: '1.2rem 2.5rem' }}>
              Partner With Us
            </a>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button 
                onClick={() => setShowModal(true)}
                className="mkt-btn mkt-btn-primary" 
                style={{ padding: '1.1rem 2.5rem', boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' }}
              >
                Run Live Simulation
              </button>
              <span style={{ color: 'var(--mkt-accent)', fontSize: '0.75rem', textAlign: 'center', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Interactive Risk Mitigation Environment
              </span>
            </div>
          </div>

          {/* ... Contact Info ... */}
        </div>
      </div>

      {/* Interactive Dashboard Simulation Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.92)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          backdropFilter: 'blur(8px)'
        }}>
          <div style={{ 
            position: 'relative', 
            width: '95vw', 
            height: '92vh', 
            maxWidth: '1600px',
            animation: 'fadeIn 0.4s ease-out'
          }}>
            <button 
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute',
                top: '-45px',
                right: '0',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'white',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.4)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            >
              <i className="ph-bold ph-x"></i>
            </button>
            <MockDashboard onExit={() => setShowModal(false)} />
          </div>
        </div>
      )}
    </section>
  );
}
