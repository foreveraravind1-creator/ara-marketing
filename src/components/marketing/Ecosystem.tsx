import React from 'react';

const PIPELINE_RULES = [
  {
    code: 'CARC_PRIORITY',
    title: 'Primary CARC Selection (Work Codes Over CO-45)',
    detail:
      'When a claim carries multiple adjustment codes, deterministic Python rules prioritize actionable work codes (such as CO-16 or CO-29) ahead of routine CO-45 contractual write-offs.',
  },
  {
    code: 'CO45_CAP=$1,000',
    title: 'Configurable CO-45 Threshold ($1,000 Default)',
    detail:
      'Pure CO-45 contractual adjustments below the per-practice threshold ($1,000 default) are held as SKIP, while high-dollar CO-45 items surface to supervisors for verification.',
  },
  {
    code: 'CENT_RECON',
    title: 'Exact-Cent MATH Reconciliation',
    detail:
      'Validates penny-exact integer accounting on every claim and service line: billed = paid + CAS + patient_resp. Any mismatch is flagged explicitly before biller export.',
  },
  {
    code: 'TIMELY_FILING',
    title: 'Timely Filing Checks',
    detail:
      'Evaluates service dates against payer filing windows during triage so pods surface urgent rework claims before appeal or resubmission deadlines expire.',
  },
  {
    code: 'HITL_PERSIST',
    title: 'Supervisor HITL Preserved Across Re-Uploads',
    detail:
      'Supervisors approve or reject triaged claims inside the worklist, and those decisions remain preserved at the practice level when updated remittance files are re-uploaded.',
  },
];

export default function Ecosystem() {
  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="border-t border-[#E2E8F0] bg-white py-16"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
              Pure-Python Triage Pipeline
            </p>
            <h2
              id="pipeline-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
            >
              Deterministic SOP Routing &amp; Exact-Cent Math
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every routing decision, dollar threshold, and balance check executes in pure Python. No generative model ever alters CARC classification or financial arithmetic.
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Accounting Invariant
              </div>
              <code className="mt-2 block font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                billed = paid + CAS + patient_resp
              </code>
              <div className="mt-3 border-t border-slate-100 pt-2.5 font-mono text-[11px] tabular-nums text-slate-600">
                Default CO-45 Threshold: $1,000.00
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              {PIPELINE_RULES.map((rule, index) => (
                <div
                  key={rule.code}
                  className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:items-start"
                >
                  <div className="sm:col-span-5">
                    <div className="font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A]">
                      0{index + 1} • {rule.code}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[#0F172A]">{rule.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
