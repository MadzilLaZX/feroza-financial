/**
 * Minimal in-memory sliding-window rate limiter.
 *
 * Suitable for a single server instance and for the demonstration. On a
 * multi-instance or serverless production host, replace with a shared store
 * (e.g. Upstash Redis or Vercel KV) so limits apply across instances.
 */
type Bucket = number[];
const store: Map<string, Bucket> = ((globalThis as { __ffRate?: Map<string, Bucket> }).__ffRate ??= new Map());

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const hits = (store.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    store.set(key, hits);
    const retryAfter = Math.ceil((windowMs - (now - hits[0])) / 1000);
    return { ok: false as const, retryAfter };
  }
  hits.push(now);
  store.set(key, hits);
  if (store.size > 5000) {
    for (const [k, v] of store) if (!v.some((t) => now - t < windowMs)) store.delete(k);
  }
  return { ok: true as const };
}

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}
