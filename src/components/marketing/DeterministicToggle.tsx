'use client';

import React, { useState } from 'react';

export default function DeterministicToggle() {
  const [showReconciled, setShowReconciled] = useState(true);

  return (
    <div className="overflow-hidden rounded-xl border border-[#334155] bg-[#0B1120]">
      <div className="flex border-b border-[#334155] bg-[#1E293B]">
        <button
          type="button"
          onClick={() => setShowReconciled(false)}
          className={`flex-1 px-4 py-2.5 text-xs font-semibold transition-colors duration-150 ${
            !showReconciled
              ? 'border-b-2 border-[#3B82F6] bg-[#0B1120] text-[#F8FAFC]'
              : 'text-slate-400 hover:text-[#F8FAFC]'
          }`}
        >
          Raw Adjustment Lines
        </button>
        <button
          type="button"
          onClick={() => setShowReconciled(true)}
          className={`flex-1 px-4 py-2.5 text-xs font-semibold transition-colors duration-150 ${
            showReconciled
              ? 'border-b-2 border-[#3B82F6] bg-[#0B1120] text-[#60A5FA]'
              : 'text-slate-400 hover:text-[#F8FAFC]'
          }`}
        >
          Deterministic Python Output
        </button>
      </div>
      <div className="min-h-[124px] bg-[#0B1120] p-4 font-mono text-xs leading-6 tabular-nums">
        {!showReconciled ? (
          <div className="text-slate-300">
            <div>&quot;billed_cents&quot;: 145000,</div>
            <div>&quot;paid_cents&quot;: 0,</div>
            <div>&quot;cas_codes&quot;: [&quot;CO-45: 32000&quot;, &quot;CO-16: 113000&quot;],</div>
            <div>&quot;patient_resp_cents&quot;: 0</div>
          </div>
        ) : (
          <div className="text-[#60A5FA]">
            <div>&quot;primary_carc&quot;: &quot;CO-16&quot; (work code &gt; CO-45),</div>
            <div>&quot;math_check&quot;: &quot;PASS (1450.00 = 0 + 1450.00 + 0)&quot;,</div>
            <div>&quot;co45_threshold&quot;: &quot;$1,000.00 default&quot;,</div>
            <div>&quot;hitl_status&quot;: &quot;PRESERVED_ON_REUPLOAD&quot;</div>
          </div>
        )}
      </div>
    </div>
  );
}
