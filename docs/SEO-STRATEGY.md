# SEO strategy: Feroza Financial Ottawa

Internal document.

## Keyword validation status
No keyword tool (Keyword Planner, Ahrefs or Semrush) was available in this phase, so **no search volumes or difficulty scores are claimed**. The clusters below are based on search intent. Validate them in Google Keyword Planner and Search Console once the client grants access.

| Cluster | Target phrases | Intent | Page / section |
|---|---|---|---|
| Core | tax accountant Ottawa, tax preparation Ottawa, accounting services Ottawa | Commercial, local | Home (title, H1 context, #tax) |
| Personal | personal tax return Ottawa, newcomer tax filing Ottawa, international student tax return Ottawa | Commercial | #tax, Who we help, FAQ |
| Self-employed | self-employed tax accountant Ottawa | Commercial | #tax, Who we help |
| Business | bookkeeping services Ottawa, small business accountant Ottawa, payroll services Ottawa, GST/HST filing Ottawa, corporate registration Ottawa, corporate tax accountant Ottawa | Commercial, recurring | #business |
| Insurance | Super Visa insurance Ottawa, visitor insurance Ottawa, life insurance Ottawa | Commercial | #insurance |
| Geo modifiers | Gloucester, Ottawa East, Cyrville | Local | Location section, schema `areaServed` |

Keywords appear in natural copy only. There are no hidden text, keyword lists or doorway pages.

## On-page (implemented)
- **Title:** `Feroza Financial Ottawa | Tax, Accounting & Insurance`
- **Description:** "Tax preparation, accounting, bookkeeping, payroll and insurance for individuals, families and businesses in Ottawa. Book a consultation at our Cyrville Road office."
- **Headings:** one H1 per page. The home H1 is the brand line; Ottawa and the services sit in the lede, the eyebrow and every H2 section. H2/H3 follow a semantic order.
- **Rendering:** every page is statically prerendered; content is in the HTML.
- **Metadata:** canonical URLs from `NEXT_PUBLIC_SITE_URL`; Open Graph and Twitter card with `/og-image.jpg` (1200×630).
- **Crawling:** `sitemap.xml` and `robots.txt` are generated. Non-production builds get disallow-all, a `noindex` meta tag and an `X-Robots-Tag` header.
- **Images:** descriptive alt text; the decorative final-CTA image has empty alt.
- **Structured data:** JSON-LD `Organization` + `AccountingService`/`LocalBusiness`, with address, phone, email, areaServed and an offer catalog.
  - No ratings, review markup or `openingHours` (unverified).
  - No `geo` until coordinates are confirmed.
  - No FAQPage markup: Google limits FAQ rich results to authoritative government and health sites, so it would add nothing.

## Local search
1. Claim or verify the Google Business Profile for the Ottawa branch. Use the same NAP as the website: "Feroza Financial", "Unit A, 1673 Cyrville Road, Ottawa, ON K1B 3W5", "613-255-0472". Pick a primary category (e.g. Tax preparation service) and add hours once they are confirmed.
2. Put the website URL with UTM tags on the profile: `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
3. Make listings consistent across Yelp, YellowPages.ca, BBB, Apple Business Connect and Bing Places.
4. Ask real Ottawa clients for Google reviews, without incentives, and reply to every one.
5. Create no fake locations or city landing pages. If Feroza can genuinely serve clients in French, add a French version under `/fr` with hreflang.

## Production deployment and migration
- **Recommended structure:** `ottawa.ferozafinancial.com` or `ferozafinancial.com/ottawa`, so the national and Saskatchewan content keeps its search equity. Do not replace the national homepage without a redirect plan.
- **If URLs change:** crawl the existing indexed URLs (Search Console coverage plus `site:` queries), map 301s, keep the old privacy and terms URLs alive or redirect them, and resubmit the sitemap.
- **Launch:** set `SITE_ENV=production` only on the approved domain. Verify Search Console with `NEXT_PUBLIC_GSC_VERIFICATION`.

## Future content architecture (not built)
Service pages would follow the pattern `/services/{category}/{service}`, all sourced from `src/content/site.ts`, e.g. `/services/insurance/super-visa`. Build them only with unique, client-verified content.
