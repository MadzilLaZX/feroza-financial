import { categories, publicServices, site } from "@/content/site";

/**
 * LocalBusiness (AccountingService) + Organization JSON-LD built from verified config.
 * Deliberately omits: ratings/reviews (none verified), opening hours (unverified),
 * geo coordinates (unverified), price range (Ottawa pricing unverified).
 */
export function localBusinessJsonLd() {
  const o = site.ottawa;
  const orgId = `${site.url}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/brand/logo-navy.png`,
        foundingDate: String(site.founded.year),
        foundingLocation: { "@type": "Place", name: `${site.founded.city}, ${site.founded.province}, Canada` },
      },
      {
        "@type": ["AccountingService", "LocalBusiness"],
        "@id": `${site.url}/#ottawa`,
        name: site.branchName,
        parentOrganization: { "@id": orgId },
        url: site.url,
        image: `${site.url}/og-image.jpg`,
        telephone: "+1-613-255-0472",
        email: o.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: o.street,
          addressLocality: o.locality,
          addressRegion: o.region,
          postalCode: o.postalCode,
          addressCountry: o.country,
        },
        ...(o.geo ? { geo: { "@type": "GeoCoordinates", latitude: o.geo.lat, longitude: o.geo.lng } } : {}),
        areaServed: [
          { "@type": "City", name: "Ottawa" },
          { "@type": "Place", name: "Gloucester, Ottawa" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tax, accounting and insurance services",
          itemListElement: categories.map((c) => ({
            "@type": "OfferCatalog",
            name: c.title,
            itemListElement: publicServices
              .filter((s) => s.category === c.id)
              .map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
          })),
        },
      },
    ],
  };
  // Escape "<" so the JSON can never close the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
