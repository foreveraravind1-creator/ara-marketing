"use client";

import React from 'react';
import './marketing.css';

import TopNav from '@/components/marketing/TopNav';
import Hero from '@/components/marketing/Hero';
import TrustBadges from '@/components/marketing/TrustBadges';
import FinancialImpact from '@/components/marketing/FinancialImpact';
import Features from '@/components/marketing/Features';
import Security from '@/components/marketing/Security';
import Ecosystem from '@/components/marketing/Ecosystem';
import LiveSystemGallery from '@/components/marketing/LiveSystemGallery';
import SafeFailSandbox from '@/components/marketing/SafeFailSandbox';
import Pricing from '@/components/marketing/Pricing';
import FAQ from '@/components/marketing/FAQ';

export default function MarketingPage() {
  return (
    <main className="marketing-page">
      <TopNav />
      <Hero />
      <TrustBadges />
      <Features />
      <Security />
      <Ecosystem />
      <LiveSystemGallery />
      <SafeFailSandbox />
      <Pricing />
      <FAQ />
      
      {/* Footer */}
      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--mkt-glass-border)', textAlign: 'center' }}>
        <p style={{ color: 'var(--mkt-text-muted)' }}>
          © 2026 AR Automator Enterprise. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
