import { getProvider, bookOnce, BookingError } from "@/lib/booking";
import { validateBooking } from "@/lib/booking/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 8_000;

export async function POST(request: Request) {
  // Same-origin only: reject cross-site form posts.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "Forbidden." }, { status: 403 });
  }

  const rl = rateLimit(`book:${clientIp(request)}`, 6, 10 * 60_000);
  if (!rl.ok) {
    return Response.json(
      { error: "Too many booking attempts. Please wait a few minutes or call the office.", code: "RATE_LIMITED" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }

  const provider = getProvider();
  if (!provider) {
    return Response.json({ error: "Online booking is not available yet. Please call or email the office.", code: "NOT_CONFIGURED" }, { status: 503 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return Response.json({ error: "Request too large." }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field.
  if ((body as Record<string, unknown>)?.company) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = validateBooking(body);
  if (!parsed.ok) {
    return Response.json({ error: "Please check the highlighted fields.", code: "VALIDATION", fields: parsed.errors }, { status: 422 });
  }

  try {
    const result = await bookOnce(provider, parsed.value);
    return Response.json(result, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    const e = err instanceof BookingError ? err : new BookingError("PROVIDER_ERROR", "Something went wrong. Please try again or call the office.", 500);
    return Response.json({ error: e.message, code: e.code }, { status: e.status });
  }
}
