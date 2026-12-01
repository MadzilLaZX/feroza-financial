/**
 * Privacy-conscious analytics helper.
 *
 * Only whitelisted, non-personal parameters are ever sent. Names, emails,
 * phone numbers, messages and free text are never passed to analytics.
 * If NEXT_PUBLIC_GA_ID is not configured, every call is a no-op.
 */

export type AnalyticsEvent =
  | "appointment_cta_click"
  | "service_selected"
  | "booking_started"
  | "booking_step_viewed"
  | "booking_completed"
  | "booking_abandoned"
  | "phone_click"
  | "email_click"
  | "directions_click";

type SafeParams = {
  location?: string; // UI location of the click, e.g. "hero", "header"
  service_id?: string; // internal slug only, e.g. "personal-tax"
  service_category?: string;
  step?: number;
  mode?: "demo" | "live";
};

const ALLOWED_KEYS = new Set(["location", "service_id", "service_category", "step", "mode"]);
const SLUG = /^[a-z0-9-]{1,48}$/;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, params: SafeParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const clean: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_KEYS.has(key)) continue;
    if (typeof value === "number" && Number.isFinite(value)) clean[key] = value;
    else if (typeof value === "string" && SLUG.test(value)) clean[key] = value;
  }
  window.gtag("event", event, clean);
}
