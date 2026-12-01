# Implementation plan and status

Internal document.

## Stack
- Next.js 16.4 (App Router), React 19.3, TypeScript, Tailwind CSS 4.3 (via `@tailwindcss/postcss`), lucide-react.
- Motion for React was **not** added: CSS scroll-driven animation covers the needs with zero JavaScript.
- No database. Server state for the demo booking lives in memory.

## Structure
```
src/
  app/                 page.tsx (landing), book/, privacy/, terms/, api/booking/, robots.ts, sitemap.ts
  components/          site-header, site-footer, ui, analytics, legal-page
  components/sections/ one file per landing section
  components/booking/  booking-flow.tsx (client)
  content/site.ts      ALL business facts, services, FAQ. Edit here only.
  content/images.ts    image registry and alt text
  lib/booking/         time (America/Toronto), validation, demo + GoHighLevel providers
  lib/                 analytics (PII-safe), rate-limit, structured-data
```

## Booking architecture
- `GET /api/booking/availability?service=&from=&days=` returns days and slots in America/Toronto, DST-safe through Intl.
- `POST /api/booking` checks same-origin, rate-limits (6 per 10 min per IP), caps body size, checks a honeypot, validates on the server (including rejecting SIN-like numbers in the message), then books with an idempotency key.
- **Provider selection:**
  - `BOOKING_PROVIDER=ghl` uses the live GoHighLevel calendar.
  - Otherwise the demo provider is used, **only** when `SITE_ENV` is not `production`.
  - A production build without credentials disables online booking and shows phone and email instead.
- **Duplicate prevention:**
  - Client: the submit button locks during submission.
  - Server: the idempotency key shares one in-flight request; a slot conflict returns 409 and the visitor is sent back to choose a new time.

## Status

| Item | Status |
|---|---|
| Landing page (14 sections; reviews hidden until verified reviews exist) | Done |
| Booking flow (5 steps, a11y, loading/error states) | Done: demo mode |
| GoHighLevel integration | Code complete; **untested** (no credentials) |
| Privacy / Terms | Drafts, clearly marked |
| SEO infra (metadata, OG, sitemap, robots, JSON-LD) | Done |
| GA4 + Search Console | Wired; inactive until the client supplies IDs |
| Lighthouse audit | **Not yet run.** Run against the Vercel preview |
| Real Feroza photography | Missing client asset |

## Known limitations
- Rate limiting and demo bookings are per server instance, in memory. On Vercel serverless, use a shared store (Upstash or Vercel KV) for production rate limits. The GoHighLevel calendar is the source of truth for slot conflicts.
- Turbopack builds failed on the development Windows machine with a resource error (os error 1450). `npm run build:webpack` works. Vercel's Linux builders are expected to be fine with the default `npm run build`.
- The GoHighLevel appointment `description` field and the exact error codes need confirming against the client's sub-account.

## Next phase (not in scope)
Individual service pages, a French version (if services are offered in French), real team and office photography, verified testimonials, and the GBP and citation work in SEO-STRATEGY.md.
