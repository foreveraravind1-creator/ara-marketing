import React from 'react';
import { ShieldCheck } from 'lucide-react';

const CONTROLS = [
  'TLS-Encrypted Transport',
  'Practice-Level Isolation',
  'Encrypted Audit Logging',
  'Fail-Closed Prod Config',
  'Pure-Python Routing (No LLMs)',
];

export default function TrustBadges() {
  return (
    <section
      aria-label="Operational safeguards"
      className="border-y border-[#E2E8F0] bg-[#F5F7FA] py-4"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
            Production Architecture
          </span>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {CONTROLS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs font-medium text-[#0F172A] sm:text-[13px]"
              >
                <ShieldCheck size={15} className="shrink-0 text-[#1E3A8A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
