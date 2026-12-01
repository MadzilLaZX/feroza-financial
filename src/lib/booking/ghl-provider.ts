/**
 * GoHighLevel / LeadConnector calendar provider (API v2).
 *
 * The existing Feroza funnels run on LeadConnector (location MX2oterRGupsVoX0lETN
 * appears in their page source), but no public calendar was found. This adapter
 * is ready for a client-authorized Private Integration token and calendar ID.
 * STATUS: implemented against the public API docs; NOT yet tested against a live
 * account. Verify endpoints, versions and fields with the client's sub-account.
 *
 * Docs: https://highlevel.stoplight.io/docs/integrations
 */
import { findService } from "@/content/site";
import { addDays, parseDateKey, zonedTimeToUtc, OTTAWA_TZ } from "./time";
import { BookingError, type BookingInput, type BookingProvider, type DayAvailability } from "./types";

const BASE = "https://services.leadconnectorhq.com";

function env() {
  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  const calendarId = process.env.GHL_CALENDAR_ID;
  if (!token || !locationId || !calendarId) {
    throw new BookingError("NOT_CONFIGURED", "Online booking is not configured.", 503);
  }
  return { token, locationId, calendarId };
}

async function ghl<T>(path: string, init: RequestInit & { version: string }): Promise<T> {
  const { token } = env();
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Version: init.version,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 409 || res.status === 422) {
    throw new BookingError("SLOT_TAKEN", "That time is no longer available. Please choose another time.", 409);
  }
  if (!res.ok) {
    // Never log request bodies: they contain personal information.
    console.error(`[booking] GHL ${path.split("?")[0]} failed with ${res.status}`);
    throw new BookingError("PROVIDER_ERROR", "We could not reach the booking calendar. Please try again or call us.", 502);
  }
  return (await res.json()) as T;
}

export const ghlProvider: BookingProvider = {
  mode: "live",
  async getAvailability(fromDate, days) {
    const { calendarId } = env();
    const from = parseDateKey(fromDate)!;
    const to = parseDateKey(addDays(fromDate, days))!;
    const startMs = zonedTimeToUtc(from.year, from.month, from.day, 0, 0).getTime();
    const endMs = zonedTimeToUtc(to.year, to.month, to.day, 0, 0).getTime() - 1;
    const data = await ghl<Record<string, { slots?: string[] } | string>>(
      `/calendars/${encodeURIComponent(calendarId)}/free-slots?startDate=${startMs}&endDate=${endMs}&timezone=${encodeURIComponent(OTTAWA_TZ)}`,
      { method: "GET", version: "2021-04-15" },
    );
    const out: DayAvailability[] = [];
    for (let i = 0; i < days; i++) {
      const key = addDays(fromDate, i);
      const entry = data[key];
      const slots = typeof entry === "object" && entry?.slots ? entry.slots : [];
      out.push({
        date: key,
        slots: slots
          .map((s) => new Date(s))
          .filter((d) => !Number.isNaN(d.getTime()) && d.getTime() > Date.now())
          .map((d) => ({ start: d.toISOString() })),
      });
    }
    return out;
  },
  async book(input: BookingInput) {
    const { locationId, calendarId } = env();
    const service = findService(input.serviceId);
    const [firstName, ...rest] = input.name.split(/\s+/);
    const contact = await ghl<{ contact?: { id?: string } }>("/contacts/upsert", {
      method: "POST",
      version: "2021-07-28",
      body: JSON.stringify({
        locationId,
        firstName,
        lastName: rest.join(" ") || undefined,
        email: input.email,
        phone: input.phone,
        source: "Website booking (Ottawa)",
      }),
    });
    const contactId = contact.contact?.id;
    if (!contactId) throw new BookingError("PROVIDER_ERROR", "We could not complete your booking. Please call us.", 502);

    const appt = await ghl<{ id?: string }>("/calendars/events/appointments", {
      method: "POST",
      version: "2021-04-15",
      body: JSON.stringify({
        calendarId,
        locationId,
        contactId,
        startTime: input.start,
        title: `${service?.name ?? "Consultation"}: ${input.name}`,
        appointmentStatus: "new",
        toNotify: true,
        ...(input.message ? { description: input.message } : {}),
      }),
    });
    if (!appt.id) throw new BookingError("PROVIDER_ERROR", "We could not complete your booking. Please call us.", 502);
    return { reference: appt.id.slice(-8).toUpperCase(), start: input.start, serviceId: input.serviceId, mode: "live" };
  },
};
