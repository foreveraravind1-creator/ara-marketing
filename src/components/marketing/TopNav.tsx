import React from 'react';
import Link from 'next/link';
import LeadCtaButton from './LeadCtaButton';

export default function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-[#0F172A] no-underline"
          >
            1st-Dollar
          </Link>
          <span className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1E3A8A]">
            SKU A
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 whitespace-nowrap text-sm font-medium text-slate-600 lg:flex"
        >
          <Link href="/#workflow" className="transition-colors duration-150 hover:text-[#0F172A]">
            Workflow
          </Link>
          <Link href="/#formats" className="transition-colors duration-150 hover:text-[#0F172A]">
            Formats
          </Link>
          <Link href="/#pipeline" className="transition-colors duration-150 hover:text-[#0F172A]">
            Pipeline
          </Link>
          <Link href="/#security" className="transition-colors duration-150 hover:text-[#0F172A]">
            Control &amp; Audit
          </Link>
          <Link href="/#pricing" className="transition-colors duration-150 hover:text-[#0F172A]">
            Pricing
          </Link>
          <Link href="/#faq" className="transition-colors duration-150 hover:text-[#0F172A]">
            FAQ
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <LeadCtaButton
            tier="Free De-Identified Sample Run ($0)"
            location="nav"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8]"
          >
            Free Sample Run
          </LeadCtaButton>
        </div>
      </div>
    </header>
  );
}
