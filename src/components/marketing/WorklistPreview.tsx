'use client';

import React, { useState } from 'react';
import { Check, Download, Upload, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

type HitlDecision = 'approved' | 'rejected' | 'pending';
type ActionType = 'MANUAL_REVIEW' | 'SKIP';
type MathStatus = 'PASS' | 'WARN';

interface WorklistRow {
  claimId: string;
  source: string;
  payer: string;
  code: string;
  codeHint: string;
  billedCents: number;
  mathStatus: MathStatus;
  action: ActionType;
  timely: 'PASS';
  defaultDecision: HitlDecision;
}

const SYNTHETIC_ROWS: WorklistRow[] = [
  {
    claimId: 'CLM-40812',
    source: '835',
    payer: 'UHC / Optum',
    code: 'CO-16',
    codeHint: 'work > CO-45',
    billedCents: 145000,
    mathStatus: 'PASS',
    action: 'MANUAL_REVIEW',
    timely: 'PASS',
    defaultDecision: 'approved',
  },
  {
    claimId: 'CLM-40819',
    source: 'CSV',
    payer: 'Aetna',
    code: 'CO-45',
    codeHint: '< $1,000 cap',
    billedCents: 42000,
    mathStatus: 'PASS',
    action: 'SKIP',
    timely: 'PASS',
    defaultDecision: 'approved',
  },
  {
    claimId: 'CLM-40827',
    source: 'PDF',
    payer: 'BCBS',
    code: 'CO-29',
    codeHint: 'timely check',
    billedCents: 89000,
    mathStatus: 'WARN',
    action: 'MANUAL_REVIEW',
    timely: 'PASS',
    defaultDecision: 'pending',
  },
  {
    claimId: 'CLM-40834',
    source: '835',
    payer: 'Cigna',
    code: 'CO-45',
    codeHint: '> $1,000 cap',
    billedCents: 234000,
    mathStatus: 'PASS',
    action: 'MANUAL_REVIEW',
    timely: 'PASS',
    defaultDecision: 'pending',
  },
];

function formatUSD(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export default function WorklistPreview() {
  const [decisions, setDecisions] = useState<Record<string, HitlDecision>>(() =>
    Object.fromEntries(SYNTHETIC_ROWS.map((row) => [row.claimId, row.defaultDecision]))
  );
  const [feedbackLog, setFeedbackLog] = useState<string>(
    'Click Approve or Reject to log HITL (preserved across re-uploads).'
  );

  const handleDecision = (claimId: string, target: 'approved' | 'rejected') => {
    trackEvent('worklist_hitl_interact', {
      action: target === 'approved' ? 'approve' : 'reject',
    });
    const nextState: HitlDecision = decisions[claimId] === target ? 'pending' : target;
    setDecisions((prev) => ({
      ...prev,
      [claimId]: nextState,
    }));
    setFeedbackLog(
      `${claimId} → ${nextState.toUpperCase()} · saved to practice audit log (preserved across re-uploads)`
    );
  };

  const pendingRows = SYNTHETIC_ROWS.filter((row) => decisions[row.claimId] === 'pending');
  const pendingCount = pendingRows.length;
  const atRiskCents = pendingRows.reduce((sum, row) => sum + row.billedCents, 0);
  const mathPassCount = SYNTHETIC_ROWS.filter((row) => row.mathStatus === 'PASS').length;
  const mathWarnCount = SYNTHETIC_ROWS.filter((row) => row.mathStatus === 'WARN').length;

  return (
    <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.12)]">
      {/* Real App Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E2E8F0] bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-semibold text-[#0F172A]">1st-Dollar · SKU A worklist</span>
          <span className="rounded-md bg-[#1E3A8A] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
            PRACTICE: Demo
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setFeedbackLog(
                'Synthetic demo: Upload accepts 835 EDI, Kareo CSV/XLSX/XLS, and text-layer EOB PDFs.'
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8]"
          >
            <Upload size={12} />
            Upload file
          </button>
          <button
            type="button"
            onClick={() =>
              setFeedbackLog(
                `Synthetic demo: Exported 20-column .xlsx (${SYNTHETIC_ROWS.length - pendingCount} HITL decisions persisted).`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F5F7FA]"
          >
            <Download size={12} />
            Export worklist
          </button>
        </div>
      </div>

      {/* Compact KPI Strip */}
      <div className="grid grid-cols-3 gap-3 border-b border-[#E2E8F0] bg-[#F5F7FA] px-4 py-2.5">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            At-Risk Dollars
          </div>
          <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#0F172A]">
            {formatUSD(atRiskCents)}
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Pending HITL
          </div>
          <div
            className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${
              pendingCount > 0 ? 'text-[#B45309]' : 'text-[#047857]'
            }`}
          >
            {pendingCount} / {SYNTHETIC_ROWS.length}
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            MATH Check
          </div>
          <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums">
            <span className="text-[#047857]">{mathPassCount} PASS</span>
            <span className="text-slate-400"> · </span>
            <span className="text-[#B91C1C]">{mathWarnCount} WARN</span>
          </div>
        </div>
      </div>

      {/* Worklist Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[660px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F5F7FA]/60 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-3.5 py-2.5">CLAIM</th>
              <th className="px-2.5 py-2.5">PAYER</th>
              <th className="px-2.5 py-2.5">CODE</th>
              <th className="px-2.5 py-2.5">BILLED</th>
              <th className="px-2.5 py-2.5">ACTION</th>
              <th className="px-2.5 py-2.5">TIMELY</th>
              <th className="px-3.5 py-2.5 text-right">HITL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-xs">
            {SYNTHETIC_ROWS.map((row) => {
              const state = decisions[row.claimId];
              return (
                <tr
                  key={row.claimId}
                  className="transition-colors duration-150 hover:bg-[#F5F7FA]/70"
                >
                  <td className="px-3.5 py-3 align-middle whitespace-nowrap">
                    <div className="font-mono font-semibold tabular-nums text-[#0F172A]">
                      {row.claimId}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      {row.source}
                    </div>
                  </td>
                  <td className="px-2.5 py-3 align-middle font-medium text-slate-700">
                    {row.payer}
                  </td>
                  <td className="px-2.5 py-3 align-middle">
                    <div className="font-mono font-semibold tabular-nums text-[#0F172A]">
                      {row.code}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                      {row.codeHint}
                    </div>
                  </td>
                  <td className="px-2.5 py-3 align-middle font-mono tabular-nums">
                    <div className="font-semibold text-[#0F172A]">
                      {formatUSD(row.billedCents)}
                    </div>
                    <div
                      className={`mt-0.5 text-[10px] font-semibold ${
                        row.mathStatus === 'WARN' ? 'text-[#B91C1C]' : 'text-[#047857]'
                      }`}
                    >
                      MATH: {row.mathStatus}
                    </div>
                  </td>
                  <td className="px-2.5 py-3 align-middle">
                    <span
                      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        row.action === 'MANUAL_REVIEW'
                          ? 'bg-[#FEF3C7] text-[#B45309]'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {row.action}
                    </span>
                  </td>
                  <td className="px-2.5 py-3 align-middle">
                    <span className="inline-flex items-center rounded bg-[#D1FAE5] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#047857]">
                      {row.timely}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 align-middle text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          state === 'approved'
                            ? 'bg-[#D1FAE5] text-[#047857]'
                            : state === 'rejected'
                              ? 'bg-[#FEE2E2] text-[#B91C1C]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                        }`}
                      >
                        {state}
                      </span>
                      <button
                        type="button"
                        aria-label={`Approve ${row.claimId}`}
                        aria-pressed={state === 'approved'}
                        onClick={() => handleDecision(row.claimId, 'approved')}
                        className={`inline-flex h-6 w-6 items-center justify-center rounded border transition-colors duration-150 ${
                          state === 'approved'
                            ? 'border-[#047857] bg-[#047857] text-white'
                            : 'border-slate-300 bg-white text-slate-600 hover:border-[#047857] hover:bg-[#D1FAE5] hover:text-[#047857]'
                        }`}
                      >
                        <Check size={12} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Reject ${row.claimId}`}
                        aria-pressed={state === 'rejected'}
                        onClick={() => handleDecision(row.claimId, 'rejected')}
                        className={`inline-flex h-6 w-6 items-center justify-center rounded border transition-colors duration-150 ${
                          state === 'rejected'
                            ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                            : 'border-slate-300 bg-white text-slate-600 hover:border-[#B91C1C] hover:bg-[#FEE2E2] hover:text-[#B91C1C]'
                        }`}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Compact HITL FEEDBACK Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F5F7FA] px-4 py-2.5 text-[11px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="shrink-0 rounded border border-[#BFDBFE] bg-[#EFF6FF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1E3A8A]">
            HITL FEEDBACK
          </span>
          <span className="font-mono text-[11px] leading-snug text-slate-700">{feedbackLog}</span>
        </div>
        <span className="shrink-0 font-mono text-[10px] tabular-nums text-slate-500">
          billed = paid + CAS + patient_resp
        </span>
      </div>
    </div>
  );
}
