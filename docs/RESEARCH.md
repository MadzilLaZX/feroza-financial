# Research: Feroza Financial Ottawa redesign

Internal document. Prepared by Velor Digital, December 2026. Not for the public website.

## 1. Company: what we verified

Sources were checked on 2026-12-01. The main site loaded without the human-verification challenge seen in earlier research.

| Fact | Value | Source | Status |
|---|---|---|---|
| Founded | 2010, Saskatoon, SK | ferozafinancial.com: "Proudly Serving Canada Since 2010" | Verified (public claim) |
| Ottawa address | Unit A, 1673 Cyrville Rd, Gloucester, ON K1B 3W5 | ferozafinancial.com branch list + Ottawa advertisement | Verified (two sources) |
| Ottawa phone | (613) 255-0472 | ferozafinancial.com + Ottawa ad | Verified (two sources) |
| Ottawa secondary phone | 613-255-0478 | Ottawa ad only | **Unverified**: hidden on site |
| Ottawa email | ferozaottawa@gmail.com | ferozafinancial.com page source + Ottawa ad | Verified |
| Other branches | Saskatoon West (15 Worobetz Pl Unit 14), Saskatoon East (3501 8 St E), Prince Albert (2995 2 Ave W Unit 110) | ferozafinancial.com, mail.ferozafinancial.com | Verified |
| Ottawa hours | None published | n/a | **Unknown**: site says "call to confirm" |
| Free consultations | Advertised company-wide and in the Ottawa ad | taxes/insurance subdomains, Ottawa ad | Advertised; confirm it applies in Ottawa |
| Social media | None. The mail subdomain links to `#` placeholders | mail.ferozafinancial.com | None to publish |
| Testimonials | Text testimonials are Lorem ipsum ("Jane Doe", "John Doe"). Reviews exist only as images ("600+ reviews nationally", "400+ reviews") | all subdomains | **Not usable**: reviews section omitted |
| Licences / designations | None stated anywhere | all subdomains | **Unknown**: no CPA or insurance licence claims made |

### Discrepancies found on existing sites
- Years in business are given as "13 years", "10+ years" and "15 years" on different pages. We use only "established 2010".
- The Prince Albert postal code appears as both S6V 5E7 and S6V 5V5.
- Hours differ between blocks: "Mon–Sat 10–7" versus "Mon–Fri 10–7". These cover Saskatchewan branches only.
- Prices ("from $20", "from $50", "from $500") are shown with unclear associations and are not Ottawa-specific, so we show no prices.
- Client counts ("350 businesses", "300+ business clients", "10,000+ personal clients") are inconsistent, so we use none.

### Services found company-wide

| Service | In client brief | Published on new Ottawa site |
|---|---|---|
| Personal, self-employed and corporate tax; tax filing help | Yes | Yes |
| Accounting, bookkeeping, payroll, GST/HST, corporate registration | Yes | Yes |
| Life, Super Visa, visitor, travel, health and international student insurance | Yes | Yes |
| Late and previous-year returns; CRA review and reassessment support | No | No (`scope: "company"` in `src/content/site.ts`) |
| Notary and commissioner of oaths | No | No: must be verified for Ottawa |
| Group, business, disability and critical illness insurance | No | No |

### Booking infrastructure
- All subdomains are LeadConnector (GoHighLevel) funnels. The location ID `MX2oterRGupsVoX0lETN` appears in the page source, and assets are served from `assets.cdn.filesafe.space`.
- No public calendar or booking widget was found. Existing conversion uses contact forms, tel: links and map links.
- **Conclusion:** an adapter for the GoHighLevel Calendars API v2 is in place (`src/lib/booking/ghl-provider.ts`). It needs a client-issued Private Integration token and a calendar ID. Until then, the site runs a clearly labelled demo provider.

### Brand
- The logo is a navy (#001E67) globe mark with an "F" and a condensed sans-serif wordmark. The source PNG is 3713×415 on LeadConnector's CDN. It was recoloured to navy and white variants, and the mark was extracted.
- The existing sites use generic GHL blues (#188bf6, #2c3345) that aren't part of the brand.

## 2. Market context (supplied research, spot-checked)

| Indicator | Value | Check |
|---|---|---|
| Ottawa population, year-end 2025 | 1,116,170 | **Confirmed** at ottawa.ca |
| Ottawa households | 484,030 | **Confirmed** at ottawa.ca |
| Ottawa–Gatineau population, July 2025 | ~1.7M | Supplied (StatCan 17-10-0148); not re-checked |
| Ottawa–Gatineau employer business locations, June 2026 | 42,163 | Supplied (StatCan 33-10-1176); not re-checked |
| Accounting/tax/bookkeeping/payroll industry revenue, 2025 | $31.9B, +4.8% vs 2024; business clients 70.4% | Supplied (StatCan Daily 2026-11-09); not re-checked |
| CRA e-filing | >95% electronic submissions | Supplied (CRA commissioner transition page); not re-checked |
| AI adoption among local firms | OBJ, 2026-10-20: "smaller accounting firms best positioned to adopt AI" | **Confirmed** publication; body is paywalled |

**Takeaways:** business clients are most of the industry's revenue, which is why the business accounting section is given the most visual weight. Nearly all returns are filed electronically, so the brief to "book online and drop off" matches what clients now expect. The newcomer, student and Super Visa audience is a clear local niche that few accounting competitors serve alongside insurance.

These numbers are strategic inputs only. None appear on the website.

## 3. Competitor scan

| Site | Positioning | Conversion | What we take / avoid |
|---|---|---|---|
| zenbooks.ca | Advisory "fractional finance team" for $1M–$10M businesses; CPA-led | Calendly "complimentary consultation" + quiz | Take: one repeated, clear CTA. Avoid: unverifiable stat walls |
| ibtax.ca | Full-cycle SMB accounting; Glebe and East End offices | "Book Online" in the nav, "Free Consultation" | Avoid: typos, broken card links, identical card grid |
| inspiretax.ca | Generic "we help remarkable companies grow" | Contact form only, no booking | Avoid: no location and no scheduling |
| ottawataxservices.net | CPA principal, since 1998, DTC specialty | "Get Started" page, no online scheduler | Take: named credentials (only once Feroza verifies its own) |
| supervisashield.ca | Super Visa quote comparison; licensed advisor disclosed | Multi-step quote calculator | Take: licensing disclosure plus "policy wording prevails" |
| nourdan.com, sefraccounting.ca, libertytax.ca | Not fetched in this pass | | To review in phase 2 |

**Gap:** no local competitor combines tax, small-business accounting and newcomer insurance in one approachable brand with real online booking. That is Feroza's position.

## 4. Design references

Apple (scale, restraint), Stripe and Linear (typographic hierarchy, quiet confidence), Wealthsimple (warm finance, serif accents), Square and Ramp (operator-focused clarity). Used for principles only; no layouts were copied.

## 5. Regulatory notes (to verify with counsel and the client)

- **CPA Ontario:** "CPA" and "Chartered Professional Accountant" are protected titles, and public accounting (audit/review engagements) requires a licence. No CPA claim is made anywhere. Verify through CPA Ontario's directory before adding one. The page returned 403 to automated fetches, so this note comes from prior knowledge.
- **FSRA (Ontario):** selling life and accident/sickness insurance (including Super Visa, visitor and travel medical) requires an Ontario life agent licence, which can be verified in FSRA's public licence search. The site says "help you compare plans" and makes no broker or licence claim; `site.insuranceLicence` renders a disclosure once filled in. The FSRA page also returned 403.
- **CRA:** there is no "CRA-approved" status for tax preparers (EFILE registration is not an endorsement), so no such claim is made.
- **IRCC:** Super Visa insurance requirements are set by IRCC and change over time. The site points to IRCC instead of stating thresholds.
- **PIPEDA / OPC:** minimal data collection, purpose-specific consent, a privacy contact, cross-border processing notice. A draft privacy policy is at `/privacy`.

## 6. Image credits

All images are Unsplash License (free commercial use, no attribution required), credited here as good practice. They are stock photos; nobody pictured is Feroza staff or a client.

| File | Photographer | Unsplash ID |
|---|---|---|
| consultation-documents.jpg | Olena Kholina | MhqUBTxQ3Hw |
| ottawa-parliament-dusk.jpg | Robbie Palmer | Gf3bWrqiIGQ |
| ottawa-winter-river.jpg | Nathan Guan | s7jAYRH09JU |
| ottawa-parliament-centre-block.jpg | Benoit Debaix | ReUoz0CwfGo |
| ottawa-peace-tower.jpg (unused) | Kat | FbiqTljojKY |
| business-review-meeting.jpg | Vitaly Gariev | 8k5j5z6ZYT4 |
| business-partners-office.jpg | Vitaly Gariev | tOUH9V8V6IE |
| small-business-florist.jpg | Ellicia | 24HcJhf0u6M |
| family-grandmother-baking.jpg | Vitaly Gariev | 333AKmbzJnw |
| family-grandparent-kitchen.jpg | Land O'Lakes, Inc. | pazs-Hi5mf8 |
| family-living-room.jpg | Vitaly Gariev | tdkQ_CLYtCc |
| students-campus.jpg | Brelyn Bashrum | MUiv880yORo |
| self-employed-home-office.jpg | Vitaly Gariev | M9gGJqvAMGE |
| freelancer-living-room.jpg | Vitaly Gariev | OfuwkI80iPY |
| household-letter.jpg | Vitaly Gariev | MvxFhD6L-qo |
| laptop-desk-detail.jpg | Vitaly Gariev | tnikNZcsQjk |

Every image went through the same processing: resized to ≤2400px, saturation 0.88, contrast 1.04, and a slight warm shift.

## 7. Sources

- https://ferozafinancial.com/ · https://taxes.ferozafinancial.com/ · https://insurance.ferozafinancial.com/ · https://mail.ferozafinancial.com/
- https://ottawa.ca/en/city-hall/get-know-your-city/statistics-and-economic-profile/statistics/current-population-and-household-estimates
- https://obj.ca/smaller-accounting-firms-best-positions-adopt-ai/
- https://zenbooks.ca/ · https://www.ibtax.ca/ · https://inspiretax.ca/ · https://www.ottawataxservices.net/ · https://www.supervisashield.ca/
- https://www.fsrao.ca/industry/life-and-health-insurance (403) · https://www.cpaontario.ca/protecting-the-public/directories (403)
