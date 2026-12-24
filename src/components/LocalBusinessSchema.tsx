import { company } from "@/content/company";
import { cities, otherAreas } from "@/content/cities";
import { services } from "@/content/services";

/**
 * LocalBusiness schema. The NAP strings come from content/company.ts so they
 * match every visible instance on the site and the Google Business Profile
 * exactly — inconsistent NAP is the usual reason local listings underperform.
 */
export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${company.url}/#business`,
    name: company.name,
    url: company.url,
    telephone: company.phone.e164,
    email: company.email,
    sameAs: Object.values(company.profiles),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.zip,
      addressCountry: company.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.address.lat,
      longitude: company.address.lng,
    },
    areaServed: [...cities, ...otherAreas].map((c) => ({
      "@type": "City",
      name: c.name,
      containedInPlace: { "@type": "AdministrativeArea", name: c.county },
    })),
    knowsAbout: services.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Excavation and demolition services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.blurb,
          url: `${company.url}/services/${s.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
