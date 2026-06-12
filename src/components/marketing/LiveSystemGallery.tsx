"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const SCREENSHOTS = [
  { file: "dashboard.png", title: "Executive Overview", desc: "Real-time system health, EBITDA savings, and active claim monitoring." },
  { file: "claims.png", title: "Claims Ledger", desc: "Complete historical index of processed and processing insurance claims." },
  { file: "rules.png", title: "Rule Manager", desc: "Configure carrier-specific logic and review AI-learned billing strategies." },
  { file: "gatekeeper.png", title: "Intelligence Gatekeeper", desc: "BPO Operational Hub to review and manually approve AI dispatch strategies." },
  { file: "simulations.png", title: "Simulation Audits", desc: "Review AI performance against mock payers and carrier-specific logic." },
  { file: "settings.png", title: "System Settings", desc: "Configure local LLMs (Llama 3.1) and strict Guardian safety protocols." }
];

export default function LiveSystemGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section id="demo" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <span style={{ 
              display: 'inline-block',
              padding: '6px 16px', 
              borderRadius: '20px', 
              background: 'rgba(59, 130, 246, 0.15)',
              color: '#60a5fa',
              fontSize: '0.85rem',
              fontWeight: 700,
              marginBottom: '1rem',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}>
              Live Enterprise Dashboard
          </span>
          <h2 className="mkt-h2">See The Platform in Action</h2>
          <p className="mkt-p" style={{ margin: '0 auto' }}>
            Real screenshots from our local, air-gapped deployment environment.
          </p>
        </div>

        <div className="mkt-glass-panel mkt-animate-up delay-200" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Main Image Viewer */}
          <div style={{ 
            width: '100%', 
            aspectRatio: '16/9', 
            position: 'relative', 
            borderRadius: '16px', 
            overflow: 'hidden',
            border: '1px solid var(--mkt-glass-border)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            marginBottom: '1.5rem',
            background: '#030712'
          }}>
            <Image 
              src={`/screenshots/${SCREENSHOTS[currentIndex].file}`}
              alt={SCREENSHOTS[currentIndex].title}
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
            {/* Caption Overlay */}
            <div style={{
              position: 'absolute',
              bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(to top, rgba(3,7,18,0.95), transparent)',
              padding: '2rem',
              paddingTop: '4rem',
              pointerEvents: 'none'
            }}>
              <h3 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                {SCREENSHOTS[currentIndex].title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', margin: 0 }}>
                {SCREENSHOTS[currentIndex].desc}
              </p>
            </div>
          </div>

          {/* Thumbnails */}
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', width: '100%' }}>
            {SCREENSHOTS.map((item, idx) => (
              <div 
                key={item.file}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  minWidth: '180px',
                  height: '100px',
                  position: 'relative',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: currentIndex === idx ? '2px solid var(--mkt-primary)' : '1px solid transparent',
                  opacity: currentIndex === idx ? 1 : 0.4,
                  transition: 'all 0.2s ease-in-out',
                  background: '#030712'
                }}
                onMouseEnter={(e) => {
                  if (currentIndex !== idx) e.currentTarget.style.opacity = '0.8';
                }}
                onMouseLeave={(e) => {
                  if (currentIndex !== idx) e.currentTarget.style.opacity = '0.4';
                }}
              >
                <Image 
                  src={`/screenshots/${item.file}`}
                  alt={item.title}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
