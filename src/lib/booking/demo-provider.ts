/**
 * DEMONSTRATION booking provider.
 *
 * Generates simulated availability and "books" into server memory only.
 * Nothing is transmitted to Feroza Financial, no email is sent, and no
 * appointment exists. The hours below are placeholders, not office hours.
 */
import { addDays, dateKey, weekdayOf, zonedParts, zonedTimeToUtc, parseDateKey } from "./time";
import { BookingError, type BookingInput, type BookingProvider, type BookingResult, type DayAvailability } from "./types";

const SIMULATED_HOURS: Record<number, [number, number] | null> = {
  0: null, // Sunday
  1: [10, 18], 2: [10, 18], 3: [10, 18], 4: [10, 18], 5: [10, 18],
  6: [10, 15],
};
const SLOT_MINUTES = 60;
const LEAD_TIME_MS = 2 * 60 * 60 * 1000;

type Store = Map<string, { key: string; result: BookingResult }>;
const booked: Store = ((globalThis as { __ffDemoBookings?: Store }).__ffDemoBookings ??= new Map());

/** Deterministic pseudo-random so availability looks realistic and stays stable between requests. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  // Final avalanche (murmur3 fmix32) so near-identical keys ("…:10", "…:11") diverge.
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function daySlots(key: string, now: number) {
  const hours = SIMULATED_HOURS[weekdayOf(key)];
  if (!hours) return [];
  const p = parseDateKey(key)!;
  const slots = [];
  for (let h = hours[0]; h < hours[1]; h++) {
    const start = zonedTimeToUtc(p.year, p.month, p.day, h, 0);
    if (start.getTime() < now + LEAD_TIME_MS) continue;
    if (hash(`${key}:${h}`) < 0.32) continue; // simulate existing appointments
    const iso = start.toISOString();
    if (booked.has(iso)) continue;
    slots.push({ start: iso, end: new Date(start.getTime() + SLOT_MINUTES * 60000).toISOString() });
  }
  return slots;
}

export const demoProvider: BookingProvider = {
  mode: "demo",
  async getAvailability(fromDate, days) {
    await new Promise((r) => setTimeout(r, 350));
    const now = Date.now();
    const out: DayAvailability[] = [];
    for (let i = 0; i < days; i++) {
      const key = addDays(fromDate, i);
      out.push({ date: key, slots: daySlots(key, now) });
    }
    return out;
  },
  async book(input: BookingInput) {
    await new Promise((r) => setTimeout(r, 700));
    const existing = booked.get(input.start);
    if (existing) {
      if (existing.key === input.idempotencyKey) return existing.result; // safe retry / double submit
      throw new BookingError("SLOT_TAKEN", "That time was just taken. Please choose another time.", 409);
    }
    const key = dateKey(new Date(input.start));
    const valid = daySlots(key, Date.now()).some((s) => s.start === input.start);
    const p = zonedParts(new Date(input.start));
    if (!valid || p.minute !== 0) {
      throw new BookingError("SLOT_INVALID", "That time is no longer available. Please choose another time.", 409);
    }
    const result: BookingResult = {
      reference: `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      start: input.start,
      serviceId: input.serviceId,
      mode: "demo",
    };
    booked.set(input.start, { key: input.idempotencyKey, result });
    return result;
  },
};
