# Feroza Financial: Ottawa website concept

A demonstration website prepared by **Velor Digital** for Feroza Financial's Ottawa branch. It has a landing page, an appointment booking flow, and draft privacy and terms pages.

> **Demonstration build.** Booking runs in a clearly labelled demo mode, nothing is sent to the client, and the site is noindexed. Several business details still need client confirmation: see [docs/CLIENT-VERIFICATION.md](docs/CLIENT-VERIFICATION.md).

## Run locally
```bash
npm install
cp .env.example .env.local   # defaults to demo mode
npm run dev                  # http://localhost:3000
```
On Windows, if `npm run build` fails with `os error 1450` (a Turbopack resource error), use `npm run build:webpack`.

## Deploy to Vercel
1. Import this repository in Vercel. The Next.js preset is detected automatically.
2. Set the environment variables:
   - `NEXT_PUBLIC_SITE_URL`: the deployment URL, e.g. `https://feroza-demo.vercel.app`
   - `SITE_ENV`: `demo`. Keep the demo noindexed.
   - `BOOKING_PROVIDER`: `demo`
3. Deploy.

**Going live** (client approval required first):
- Set `SITE_ENV=production` on the approved domain.
- Set `BOOKING_PROVIDER=ghl` plus `GHL_API_TOKEN`, `GHL_LOCATION_ID` and `GHL_CALENDAR_ID`.
- Optionally set `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_GSC_VERIFICATION`.
- Production without a live booking provider disables online booking instead of simulating it.

## Editing content
All business facts, services and FAQs live in [`src/content/site.ts`](src/content/site.ts). Image paths and alt text are in [`src/content/images.ts`](src/content/images.ts).

## Documentation
- [Research](docs/RESEARCH.md): sources, discrepancies, image credits
- [SEO strategy](docs/SEO-STRATEGY.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Implementation plan and status](docs/IMPLEMENTATION-PLAN.md)
- [Client verification checklist](docs/CLIENT-VERIFICATION.md)

Photography: Unsplash License stock images (credits in the research doc). The people shown are not Feroza staff or clients.
