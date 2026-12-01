import "server-only";
import { demoProvider } from "./demo-provider";
import { ghlProvider } from "./ghl-provider";
import { BookingError, type BookingInput, type BookingProvider, type BookingResult } from "./types";

/**
 * Chooses the booking provider. Demonstration and production are strictly separated:
 * - BOOKING_PROVIDER=ghl  -> live GoHighLevel calendar (requires credentials).
 * - otherwise             -> demo provider, but ONLY when SITE_ENV is not "production".
 * A production site without a live provider has online booking disabled
 * (the UI falls back to phone and email) instead of silently simulating.
 */
export function getProvider(): BookingProvider | null {
  if (process.env.BOOKING_PROVIDER === "ghl") return ghlProvider;
  if (process.env.SITE_ENV === "production") return null;
  return demoProvider;
}

// Idempotency: concurrent or repeated submissions with the same key share one
// in-flight request and its result (prevents double bookings from double clicks
// and network retries). Failed attempts are forgotten so the visitor can retry.
type Store = Map<string, { at: number; promise: Promise<BookingResult> }>;
const seen: Store = ((globalThis as { __ffIdem?: Store }).__ffIdem ??= new Map());

export function bookOnce(provider: BookingProvider, input: BookingInput) {
  const hit = seen.get(input.idempotencyKey);
  if (hit) return hit.promise;
  const promise = provider.book(input);
  seen.set(input.idempotencyKey, { at: Date.now(), promise });
  promise.catch(() => seen.delete(input.idempotencyKey));
  if (seen.size > 2000) {
    const cutoff = Date.now() - 24 * 3600_000;
    for (const [k, v] of seen) if (v.at < cutoff) seen.delete(k);
  }
  return promise;
}

export { BookingError };
