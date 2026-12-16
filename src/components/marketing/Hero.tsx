import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import WorklistPreview from './WorklistPreview';
import LeadCtaButton from './LeadCtaButton';

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-white pt-10 pb-14 lg:pt-12 lg:pb-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial Headline + CTA */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
              1st-Dollar (SKU A) • US Healthcare RCM
            </p>
            <h1
              id="hero-heading"
              className="mt-3 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.6rem]"
            >
              Turn Mixed US Remittances Into a Supervisor-Ready Denial Worklist.
            </h1>
            <p className="mt-4 text-[15px] leading-[1.6] text-slate-600 sm:text-base">
              Zero EHR integration. Zero AI token tax. Collapse 835s, unpaid spreadsheets, and text-layer EOB PDFs into a supervisor-approved 20-column Excel worklist with exact-cent math—live on your existing exports in minutes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LeadCtaButton
                tier="Free De-Identified Sample Run ($0)"
                location="hero"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                Request a Free De-Identified Sample Run
                <ArrowRight size={16} />
              </LeadCtaButton>
              <Link
                href="/#demo"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F5F7FA]"
              >
                <Play size={14} className="text-[#1E3A8A]" />
                Watch 60-Sec Walkthrough
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-5">
              <div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#0F172A] sm:text-base">
                  0 LLMs (No AI Tax)
                </div>
                <div className="mt-0.5 text-xs text-slate-600">Pure-Python math</div>
              </div>
              <div>
                <div className="font-mono text-sm font-semibold text-[#0F172A] sm:text-base">
                  Zero EHR Integration
                </div>
                <div className="mt-0.5 text-xs text-slate-600">Live on your exports</div>
              </div>
              <div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#0F172A] sm:text-base">
                  20-Col Excel Output
                </div>
                <div className="mt-0.5 text-xs text-slate-600">Supervisor HITL</div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Worklist Preview over Subtle Dot-Grid */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-2xl opacity-35"
              style={{
                backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                backgroundSize: '16px 16px',
                maskImage: 'radial-gradient(ellipse at center, black 62%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 62%, transparent 100%)',
              }}
            />
            <div className="relative">
              <WorklistPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
