import React from 'react';
import { Check } from 'lucide-react';
import LeadCtaButton from './LeadCtaButton';

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-y border-[#E2E8F0] bg-[#F5F7FA] py-16"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
            Transparent Flat Pricing
          </p>
          <h2
            id="pricing-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
          >
            Zero Per-Claim Fees. Zero % of Collections.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Start with a free de-identified sample run, validate in a flat 60-day pilot, and lock in predictable per-pod pricing with zero AI token tax.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Free De-Identified Sample Run */}
          <div className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <h3 className="text-lg font-semibold text-[#0F172A]">
              Free De-Identified Sample Run
            </h3>
            <p className="mt-3 font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#0F172A]">
              $0
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Send 5–10 de-identified text-layer PDFs, 835s, or unpaid spreadsheets and inspect the 20-column Excel output. Zero IT or procurement friction to evaluate.
            </p>

            <ul className="my-6 flex flex-1 flex-col gap-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                <span>5–10 de-identified text-layer PDFs, 835s, or spreadsheets</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                <span>Pure-Python primary CARC &amp; exact-cent math reconciliation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                <span>Deliverable: 20-column biller Excel worklist</span>
              </li>
            </ul>

            <LeadCtaButton
              tier="Free De-Identified Sample Run ($0)"
              location="pricing"
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F5F7FA]"
            >
              Request Free Sample Run
            </LeadCtaButton>
          </div>

          {/* Card 2: 60-Day Pilot (Highlighted) */}
          <div className="flex flex-col overflow-hidden rounded-xl border-2 border-[#1E3A8A] bg-white shadow-md">
            <div className="h-1.5 w-full bg-[#1E3A8A]" aria-hidden="true" />
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#0F172A]">60-Day Pilot</h3>
                <span className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1E3A8A]">
                  60 Days
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#0F172A]">
                  $1,500
                </span>
                <span className="font-mono text-xs font-medium text-slate-500">flat</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                1 practice/pod, supported 835 + spreadsheet + text-layer PDF formats, supervisor HITL, baseline tracking, and zero AI token or per-claim surcharges.
              </p>

              <ul className="my-6 flex flex-1 flex-col gap-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                  <span>1 practice / pod with per-practice column mapping</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                  <span>Supported X12 835, spreadsheet &amp; text-layer PDF workflows</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                  <span>Supervisor HITL preserved across re-uploads + baseline tracking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                  <span>Zero AI token or per-claim surcharges</span>
                </li>
              </ul>

              <LeadCtaButton
                tier="60-Day Pilot ($1,500)"
                location="pricing"
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#1E3A8A] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                Start 60-Day Pilot
              </LeadCtaButton>
            </div>
          </div>

          {/* Card 3: Founding Partner */}
          <div className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <h3 className="text-lg font-semibold text-[#0F172A]">Founding Partner</h3>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[#0F172A]">
                $650
              </span>
              <span className="font-mono text-sm font-medium text-slate-500">/ month</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Locked-in flat monthly rate per practice/pod after the 60-day pilot. Cloud-hosted SaaS with zero AI tax (private/on-prem deployment available for enterprise pods).
            </p>

            <ul className="my-6 flex flex-1 flex-col gap-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                <span>Locked-in flat rate per practice / pod post-pilot</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                <span>Cloud-hosted SaaS with zero AI token tax</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-[#1E3A8A]" />
                <span>Private / on-prem deployment available for enterprise pods</span>
              </li>
            </ul>

            <LeadCtaButton
              tier="Founding Partner ($650/mo)"
              location="pricing"
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F5F7FA]"
            >
              Lock Founding Partner Rate
            </LeadCtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
