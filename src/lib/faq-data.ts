export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Which remittance file formats does 1st-Dollar (SKU A) support?",
    answer:
      "1st-Dollar (SKU A) ingests X12 835 EDI files, Kareo-style CSV/XLSX/XLS unpaid spreadsheets with per-practice column mapping, and native text-layer PDF remittances from Optum/UMR/UHC/AARP, Gateway, eCW, eRemittance, and ERA-print layouts. All supported files collapse into one standardized 20-column biller Excel worklist. Scanned image-only PDFs are intentionally out of scope."
  },
  {
    question: "How does the configurable CO-45 threshold work during denial triage?",
    answer:
      "During pure-Python triage, primary CARC selection always prioritizes actionable work codes over contractual adjustments (CO-45). When CO-45 is the only code, a per-practice dollar threshold—defaulting to $1,000—filters routine low-dollar write-offs while surfacing high-dollar contractual adjustments for supervisor review, keeping biller queues focused on collectible balances."
  },
  {
    question: "How does exact-cent MATH reconciliation validate remittance lines?",
    answer:
      "Every parsed claim and service line runs through deterministic exact-cent Python arithmetic verifying that billed equals paid plus CAS adjustments plus patient responsibility (billed = paid + CAS + patient_resp). Lines with even a one-cent discrepancy are flagged before export so supervisors can inspect source anomalies without LLM guesswork."
  },
  {
    question: "How does supervisor human-in-the-loop (HITL) review work across re-uploads?",
    answer:
      "Supervisors review triaged denial rows inside a practice-isolated workspace and mark items approved or rejected before exporting the 20-column biller Excel file. Those approve and reject decisions persist at the practice level and carry forward automatically across file re-uploads, ensuring supervisors never repeat completed review work."
  },
  {
    question: "How do the Free Sample Run, 60-Day Pilot, and Founding Partner pricing work?",
    answer:
      "Start with a $0 Free De-Identified Sample Run on 5–10 de-identified files to inspect the 20-column Excel worklist. Next, run a flat $1,500 60-Day Pilot for one practice/pod with supervisor HITL and baseline tracking. Post-pilot, Founding Partner locks in $650/month flat per practice/pod with zero per-claim fees, zero % of collections, and zero AI token tax."
  }
];
