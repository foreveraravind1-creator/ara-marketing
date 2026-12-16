import { trackEvent } from "./analytics";

export const LEAD_TIERS = [
  "Free De-Identified Sample Run ($0)",
  "60-Day Pilot ($1,500)",
  "Founding Partner ($650/mo)",
] as const;

export type LeadTier = (typeof LEAD_TIERS)[number];

export const LEAD_ROLES = [
  "Founder / Director / VP",
  "AR / RCM Operations Manager",
  "Billing Lead / Supervisor",
  "Other",
] as const;

export type LeadRole = (typeof LEAD_ROLES)[number];

export const FILE_MIX_OPTIONS = [
  "X12 835 EDI",
  "Unpaid / Denial Spreadsheets",
  "Text-Layer EOB PDFs",
] as const;

export type FileMixOption = (typeof FILE_MIX_OPTIONS)[number];

export const OPEN_LEAD_MODAL_EVENT = "open-lead-modal";

export function openLeadModal(
  tier: LeadTier,
  location: "nav" | "hero" | "pricing"
): void {
  trackEvent("cta_click", { location, tier });
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<{ tier: LeadTier }>(OPEN_LEAD_MODAL_EVENT, {
        detail: { tier },
      })
    );
  }
}
