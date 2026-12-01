# Client verification checklist

Everything here must be confirmed by Feroza Financial before the site goes live on a public domain. Edit answers into `src/content/site.ts`.

## Business details
- [ ] Ottawa address: **Unit A, 1673 Cyrville Road, Ottawa, ON K1B 3W5** (the existing site says "Gloucester": which locality should appear?)
- [ ] Primary phone **613-255-0472**
- [ ] Secondary phone **613-255-0478**: still active? (hidden until confirmed)
- [ ] Email **ferozaottawa@gmail.com**: OK to publish? Consider a branded address (e.g. ottawa@ferozafinancial.com)
- [ ] **Ottawa office hours** (none published; the site says "call to confirm")
- [ ] Map coordinates and parking / entrance notes
- [ ] Neighbourhoods served (currently: Gloucester, Cyrville, Ottawa East)
- [ ] Official social media profiles (none found; the existing sites link to "#")

## Claims and copy
- [ ] "Established in Canada in 2010", founded in Saskatoon
- [ ] Free initial consultations apply to the **Ottawa** branch
- [ ] About text ("clear, approachable and within reach…")
- [ ] FAQ answers, especially newcomers, Super Visa, cost and documents to bring
- [ ] "What to bring" list in the tax section

## Services offered in Ottawa
- [ ] Personal, self-employed and corporate tax; tax filing assistance
- [ ] Accounting, bookkeeping, payroll, GST/HST, corporate registration
- [ ] Life, Super Visa, visitor, travel, health and international student insurance
- [ ] Not published unless confirmed: late returns, CRA review support, **notary / commissioner of oaths**, group / disability / critical illness insurance

## Professional and regulatory
- [ ] Any CPA designations held (name, CPA Ontario directory listing). None are claimed now.
- [ ] Ontario insurance licence: licensee name, FSRA licence number, sponsoring MGA or insurer(s). Fills `site.insuranceLicence`.
- [ ] Insurers or plans that may be named publicly
- [ ] Privacy contact person; data retention periods; service providers (host, CRM)
- [ ] Cancellation and rescheduling policy for the Terms
- [ ] Legal review of the draft Privacy Policy and Terms of Use

## Assets
- [ ] High-resolution logo (SVG preferred). Current version is recoloured from the website PNG.
- [ ] Authorized photos of the Ottawa office and team (with consent)
- [ ] Verified testimonials: text, client name or initials, Ottawa or national, source, written permission

## Integrations
- [ ] GoHighLevel: Private Integration token (scopes `calendars.readonly`, `calendars/events.write`, `contacts.write`), location ID, and the Ottawa calendar ID and service durations
- [ ] GA4 measurement ID (client-owned property) and whether a cookie banner is wanted
- [ ] Google Search Console access; Google Business Profile ownership
- [ ] Production domain or subdomain and DNS owner (**do not** change DNS without written approval)
