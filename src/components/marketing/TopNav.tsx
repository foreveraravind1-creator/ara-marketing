"use client";

import React from 'react';
import Link from 'next/link';

export default function TopNav() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(3, 7, 18, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--mkt-glass-border)' }}>
      <div className="mkt-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '5rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>AR Automator</Link>
        </div>
        <nav style={{ display: 'flex', gap: '2rem' }}>
          <Link href="/#platform" style={{ color: 'var(--mkt-text-muted)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--mkt-text-muted)'}>Platform</Link>
          <Link href="/#simulations" style={{ color: 'var(--mkt-text-muted)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--mkt-text-muted)'}>Simulations</Link>
          <Link href="/#pricing" style={{ color: 'var(--mkt-text-muted)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--mkt-text-muted)'}>Pricing</Link>
          <Link href="/knowledge-base" style={{ color: 'var(--mkt-text-muted)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--mkt-text-muted)'}>Trust Center</Link>
        </nav>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <a href="http://127.0.0.1:8000/docs" target="_blank" rel="noopener noreferrer" className="mkt-btn mkt-btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>API Docs</a>
          <Link href="/#demo" className="mkt-btn mkt-btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Book a Demo</Link>
        </div>
      </div>
    </header>
  );
}
