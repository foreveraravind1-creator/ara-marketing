import { track } from "@vercel/analytics";

export interface AnalyticsEventMap {
  cta_click: {
    location: "nav" | "hero" | "pricing";
    tier: string;
  };
  worklist_hitl_interact: {
    action: "approve" | "reject";
  };
  video_play_click: Record<string, never>;
  lead_submitted: {
    tier: string;
    role: string;
  };
}

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
}

const UTM_STORAGE_KEY = "first_dollar_attribution";

/**
 * Fires a typed analytics event via Vercel Analytics.
 * Structured as a single choke point so GA4 (`window.gtag`) can be added later without touching UI components.
 */
export function trackEvent<K extends keyof AnalyticsEventMap>(
  name: K,
  properties?: AnalyticsEventMap[K]
): void {
  if (typeof window === "undefined") return;

  try {
    const cleanProps =
      properties && Object.keys(properties).length > 0 ? properties : undefined;
    track(name, cleanProps);

    // Optional GA4 hook (enable after adding NEXT_PUBLIC_GA_MEASUREMENT_ID & gtag script):
    // const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    // if (typeof gtag === "function") {
    //   gtag("event", name, cleanProps ?? {});
    // }
  } catch {
    // Analytics must never interrupt user interactions.
  }
}

/**
 * Captures UTM parameters and referrer on initial page load into sessionStorage.
 * Existing non-empty UTM keys in the current session are preserved unless overwritten by new URL params.
 */
export function captureUtms(): void {
  if (typeof window === "undefined") return;

  try {
    const existing = getStoredUtms();
    const params = new URLSearchParams(window.location.search);

    const next: UtmAttribution = {
      utm_source: params.get("utm_source")?.trim() || existing.utm_source,
      utm_medium: params.get("utm_medium")?.trim() || existing.utm_medium,
      utm_campaign: params.get("utm_campaign")?.trim() || existing.utm_campaign,
      referrer: existing.referrer || document.referrer || undefined,
    };

    const compact: UtmAttribution = {};
    if (next.utm_source) compact.utm_source = next.utm_source;
    if (next.utm_medium) compact.utm_medium = next.utm_medium;
    if (next.utm_campaign) compact.utm_campaign = next.utm_campaign;
    if (next.referrer) compact.referrer = next.referrer;

    if (Object.keys(compact).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(compact));
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

/**
 * Reads persisted UTM parameters and referrer from sessionStorage.
 */
export function getStoredUtms(): UtmAttribution {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UtmAttribution;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
