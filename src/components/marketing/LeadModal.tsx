"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Mail, X } from "lucide-react";
import { getStoredUtms, trackEvent } from "@/lib/analytics";
import {
  FILE_MIX_OPTIONS,
  LEAD_ROLES,
  LEAD_TIERS,
  OPEN_LEAD_MODAL_EVENT,
  type FileMixOption,
  type LeadRole,
  type LeadTier,
} from "@/lib/lead-tiers";

interface LeadApiResponse {
  ok: boolean;
  mode?: "resend" | "mailto_fallback" | "accepted";
  mailtoUrl?: string;
  error?: string;
}

export default function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<LeadRole>(LEAD_ROLES[1]);
  const [fileMix, setFileMix] = useState<FileMixOption[]>(["X12 835 EDI"]);
  const [tier, setTier] = useState<LeadTier>(LEAD_TIERS[0]);
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    mode: "resend" | "mailto_fallback" | "accepted";
    mailtoUrl?: string;
  } | null>(null);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ tier?: LeadTier }>;
      if (customEvent.detail?.tier && LEAD_TIERS.includes(customEvent.detail.tier)) {
        setTier(customEvent.detail.tier);
      }
      setErrorMsg(null);
      setSubmittedState(null);
      setIsOpen(true);
    };

    window.addEventListener(OPEN_LEAD_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_LEAD_MODAL_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleFileMix = (option: FileMixOption) => {
    setFileMix((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid work email address.");
      return;
    }

    if (fileMix.length === 0) {
      setErrorMsg("Select at least one remittance file format.");
      return;
    }

    setIsSubmitting(true);
    try {
      const utms = getStoredUtms();
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          role,
          fileMix,
          tier,
          website: honeypot,
          ...utms,
        }),
      });

      const data = (await response.json()) as LeadApiResponse;
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to submit request. Please try again.");
        return;
      }

      trackEvent("lead_submitted", { tier, role });
      setSubmittedState({
        mode: data.mode || "mailto_fallback",
        mailtoUrl: data.mailtoUrl,
      });
    } catch {
      setErrorMsg("Network error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-[#1E3A8A]" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1E3A8A]">
              1st-Dollar (SKU A)
            </p>
            <h3
              id="lead-modal-title"
              className="mt-1 text-lg font-semibold text-[#0F172A]"
            >
              Request Evaluation or Pilot Scope
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={() => setIsOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-slate-500 transition-colors hover:bg-[#F5F7FA] hover:text-[#0F172A]"
          >
            <X size={16} />
          </button>
        </div>

        {submittedState ? (
          <div className="p-6">
            <div className="flex items-start gap-3 rounded-lg border border-[#A7F3D0] bg-[#D1FAE5]/60 p-4">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#047857]" />
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">
                  Request logged for {tier}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {submittedState.mode === "resend"
                    ? `Confirmation sent for ${email.trim()}. We will reply with de-identified sample upload instructions.`
                    : `Your request details for ${email.trim()} are ready. Open the pre-filled email draft below if you want to send sample files immediately.`}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              {submittedState.mode === "mailto_fallback" && submittedState.mailtoUrl && (
                <a
                  href={submittedState.mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Mail size={15} />
                  Open pre-filled email draft
                </a>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F5F7FA]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
            {/* Anti-spam honeypot field */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="sr-only"
            />

            {/* Field 1: Work Email */}
            <div>
              <label
                htmlFor="lead-work-email"
                className="block text-xs font-semibold text-[#0F172A]"
              >
                Work Email <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="lead-work-email"
                name="email"
                type="email"
                required
                autoFocus
                placeholder="ops-lead@your-rcm-pod.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>

            {/* Field 2: Role */}
            <div>
              <label
                htmlFor="lead-role"
                className="block text-xs font-semibold text-[#0F172A]"
              >
                Role
              </label>
              <select
                id="lead-role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value as LeadRole)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none"
              >
                {LEAD_ROLES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Field 3: Primary File Mix */}
            <fieldset>
              <legend className="block text-xs font-semibold text-[#0F172A]">
                Primary File Mix
              </legend>
              <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {FILE_MIX_OPTIONS.map((option) => {
                  const checked = fileMix.includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                        checked
                          ? "border-[#1E3A8A] bg-[#EFF6FF] text-[#1E3A8A]"
                          : "border-[#E2E8F0] bg-[#F5F7FA] text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFileMix(option)}
                        className="h-3.5 w-3.5 accent-[#1E3A8A]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Field 4: Selected Tier */}
            <div>
              <label
                htmlFor="lead-tier"
                className="block text-xs font-semibold text-[#0F172A]"
              >
                Selected Tier
              </label>
              <select
                id="lead-tier"
                name="tier"
                value={tier}
                onChange={(e) => setTier(e.target.value as LeadTier)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none"
              >
                {LEAD_TIERS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#FECACA] bg-[#FEE2E2] px-3 py-2 text-xs font-medium text-[#B91C1C]"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
              <span className="text-[11px] text-slate-500">
                De-identified sample files only for $0 evaluation.
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
