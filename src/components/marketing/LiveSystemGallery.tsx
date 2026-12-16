import React from 'react';
import DemoPlayButton from './DemoPlayButton';

const CHAPTERS = [
  {
    time: '0:00',
    title: 'Mixed Remittance Upload',
    desc: 'Drop 835 EDI, Kareo CSV/XLSX/XLS, and text-layer EOB PDFs into a practice workspace.',
  },
  {
    time: '0:20',
    title: 'CARC + Exact-Cent Triage',
    desc: 'Pure-Python routing applies primary CARC priority, CO-45 threshold, and MATH check.',
  },
  {
    time: '0:40',
    title: 'Supervisor HITL & 20-Col Excel',
    desc: 'Approve or reject items (preserved across re-uploads) and export the biller spreadsheet.',
  },
];

export default function LiveSystemGallery() {
  return (
    <section id="demo" aria-labelledby="demo-heading" className="bg-white py-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#1E3A8A]">
            60-Second Walkthrough
          </p>
          <h2
            id="demo-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] sm:text-3xl"
          >
            See 1st-Dollar (SKU A) in Action
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Watch mixed 835 EDI, unpaid spreadsheets, and text-layer EOB PDFs turn into a supervisor-reviewed 20-column biller Excel worklist.
          </p>
        </div>

        {/* Compact Dark-Framed Video Preview Card */}
        <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_16px_40px_-14px_rgba(15,23,42,0.12)]">
          <div className="relative flex min-h-[260px] w-full flex-col justify-between overflow-hidden bg-[#0F172A] p-4 sm:aspect-video sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            {/* Top Meta Bar (Flex Flow - Never Overlaps Center Play Button) */}
            <div className="relative flex items-center justify-between gap-2">
              <span className="rounded border border-slate-700 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300">
                Synthetic Walkthrough • SKU A
              </span>
              <span className="rounded border border-slate-700 bg-slate-900/90 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#F8FAFC]">
                0:60
              </span>
            </div>

            {/* Centered Play Button & Placeholder Label */}
            <div className="relative my-auto flex flex-col items-center justify-center gap-3 py-5 text-center">
              <DemoPlayButton />

              <p className="font-mono text-xs font-semibold text-[#F8FAFC] sm:text-base">
                [Embed 60-Second Synthetic Demo Video / SKU-A Screenshot]
              </p>
              <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                Drop in your 16:9 synthetic walkthrough recording or SKU-A worklist screenshot here.
              </p>
            </div>

            <div className="relative h-2" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] bg-[#F5F7FA] md:grid-cols-3 md:divide-x md:divide-y-0">
            {CHAPTERS.map((chapter) => (
              <div key={chapter.time} className="p-4 sm:px-5 sm:py-4">
                <div className="font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                  {chapter.time}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0F172A]">{chapter.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{chapter.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
