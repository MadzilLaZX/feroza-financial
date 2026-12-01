import { getProvider, BookingError } from "@/lib/booking";
import { addDays, dateKey, parseDateKey, OTTAWA_TZ } from "@/lib/booking/time";
import { findService } from "@/content/site";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MAX_DAYS = 21;
const HORIZON_DAYS = 60;

export async function GET(request: Request) {
  const rl = rateLimit(`avail:${clientIp(request)}`, 40, 60_000);
  if (!rl.ok) {
    return Response.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }

  const provider = getProvider();
  if (!provider) {
    return Response.json({ error: "Online booking is not available yet. Please call or email the office." , code: "NOT_CONFIGURED" }, { status: 503 });
  }

  const url = new URL(request.url);
  const serviceId = url.searchParams.get("service") ?? "";
  if (!findService(serviceId)) return Response.json({ error: "Unknown service." }, { status: 400 });

  const today = dateKey(new Date());
  const fromParam = url.searchParams.get("from") ?? today;
  const from = parseDateKey(fromParam) && fromParam >= today ? fromParam : today;
  if (from > addDays(today, HORIZON_DAYS)) return Response.json({ error: "Date is too far ahead." }, { status: 400 });
  const days = Math.min(Math.max(Number(url.searchParams.get("days")) || 14, 1), MAX_DAYS);

  try {
    const availability = await provider.getAvailability(from, days, serviceId);
    return Response.json(
      { mode: provider.mode, timeZone: OTTAWA_TZ, from, days: availability },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    const e = err instanceof BookingError ? err : new BookingError("PROVIDER_ERROR", "Availability could not be loaded.", 502);
    return Response.json({ error: e.message, code: e.code }, { status: e.status });
  }
}
