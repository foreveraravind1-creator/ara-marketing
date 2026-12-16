import React from 'react';
import DeterministicToggle from './DeterministicToggle';

const SAFEGUARDS = [
  {
    name: 'TLS-Encrypted Transport',
    detail: 'All remittance uploads, supervisor HITL actions, and 20-column Excel downloads travel over TLS-encrypted connections.',
  },
  {
    name: 'Practice-Level Isolation',
    detail: 'Each US practice operates in an isolated scope with dedicated column mappings, CO-45 thresholds, and review history.',
  },
  {
    name: 'Encrypted Audit Logging',
    detail: 'Uploads, deterministic triage runs, and supervisor approve/reject decisions are written to encrypted audit logs.',
  },
  {
    name: 'Fail-Closed Production Configuration',
    detail: 'Startup checks validate required production configuration and fail closed rather than running in a degraded state.',
  },
];

export default function Security() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="border-y border-slate-800 bg-[#0F172A] py-16 text-[#F8FAFC]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#60A5FA]">
            Operational Control &amp; Auditability
          </p>
          <h2
            id="security-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F8FAFC] sm:text-3xl"
          >
            Built for Operational Control &amp; Auditability
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Every safeguard listed below reflects what runs in production today: TLS transport, practice isolation, encrypted audit logging, fail-closed startup configuration, and pure-Python deterministic routing with zero LLM decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: 4-Row Factual Safeguard Ledger */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-[#334155] overflow-hidden rounded-xl border border-[#334155] bg-[#1E293B]">
              {SAFEGUARDS.map((item, idx) => (
                <div key={item.name} className="p-5 sm:px-6">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#60A5FA]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-[#F8FAFC] sm:text-base">
                      {item.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Pure-Python Determinism + Interactive Inspector */}
          <div className="rounded-xl border border-[#334155] bg-[#1E293B] p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#F8FAFC]">
                Pure-Python Deterministic Routing &amp; Math
              </h3>
              <span className="rounded border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#60A5FA]">
                No LLM Decisions
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Primary CARC selection, CO-45 threshold filtering, timely filing checks, and exact-cent accounting execute deterministically in Python. Re-running the same input always yields the exact same worklist output.
            </p>
            <div className="mt-5">
              <DeterministicToggle />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
