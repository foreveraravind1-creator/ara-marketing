import React from 'react';
import { ArrowRight } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Upload 835 / CSV / Text PDF',
    desc: 'Drop mixed US remittance batches per practice using saved column mappings for spreadsheets and native text-layer EOB parsers.',
    tag: 'Practice-Isolated Ingestion',
  },
  {
    step: '02',
    title: 'Pure-Python Triage & Exact-Cent Math',
    desc: 'Apply primary CARC routing (work codes over CO-45), $1,000 default CO-45 thresholding, exact-cent reconciliation, and timely filing flags.',
    tag: 'billed = paid + CAS + patient_resp',
  },
  {
    step: '03',
    title: 'Supervisor HITL & 20-Col Excel',
    desc: 'Review flagged rows with approve/reject states preserved across re-uploads, then export a clean 20-column biller Excel worklist.',
    tag: 'Ready for Pod Execution',
  },
];

const SUPPORTED_FORMATS = [
  {
    format: 'X12 835 EDI',
    scope: 'Standard ERA',
    detail:
      'Parses claim-level and service-line CAS segments, CARC/RARC codes, billed, paid, and patient responsibility directly into exact-cent integer math.',
  },
  {
    format: 'Kareo-Style Spreadsheets (CSV / XLSX / XLS)',
    scope: 'Per-Practice Column Mapping',
    detail:
      'Maps practice-specific unpaid claim and denial spreadsheet headers once per practice so heterogeneous exports normalize into one SOP worklist.',
  },
  {
    format: 'Text-Layer PDF Remittances',
    scope: 'Native Text-Layer Only',
    detail:
      'Extracts structured remittance lines from Optum / UMR / UHC / AARP, Gateway, eCW, eRemittance, and ERA-print PDFs with embedded text layers.',
  },
];

export default function Features() {
  return (
    <div className="bg-white">
      {/* Part A: Horizontal 3-Step Workflow Ledger */}
      <section id="workflow" aria-labelledby="workflow-heading" className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
              SOP Execution Flow
            </p>
            <h2
              id="workflow-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
            >
              Three Deterministic Steps From Mixed Files to Biller Worklist
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {WORKFLOW_STEPS.map((item, idx) => (
              <div key={item.step} className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                      STEP {item.step}
                    </span>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        size={16}
                        className="hidden text-slate-400 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-3.5">
                  <code className="font-mono text-xs text-slate-600">{item.tag}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part B: Supported Formats Asymmetric Specification Ledger */}
      <section
        id="formats"
        aria-labelledby="formats-heading"
        className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-16"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
                Supported Formats
              </p>
              <h2
                id="formats-heading"
                className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
              >
                Built for the Files US Practices Actually Send
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                India-based RCM pods rarely receive uniform 835 feeds. SKU A collapses all three supported remittance inputs into one standardized 20-column Excel worklist.
              </p>
              <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Explicit Scope Boundary
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Only native text-layer PDF remittances are supported. Image-only scanned PDFs are intentionally out of scope in SKU A.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                {SUPPORTED_FORMATS.map((item) => (
                  <div
                    key={item.format}
                    className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="sm:col-span-5">
                      <h3 className="text-base font-semibold text-[#0F172A]">{item.format}</h3>
                      <span className="mt-1.5 inline-block rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1E3A8A]">
                        {item.scope}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
