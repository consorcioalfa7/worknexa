import { company } from "@/config/company";
import { site } from "@/config/site";

/**
 * Organisation + WebSite structured data for SEO.
 * Rendered once in root layout. Per-page SoftwareApplication schema
 * is added on individual product pages.
 */
export function StructuredData() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    alternateName: company.brand,
    url: site.url,
    description: company.longDescription,
    telephone: company.telephone,
    foundingDate: "2025",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.registeredOffice.line1}, ${company.registeredOffice.line2}`,
      addressLocality: company.registeredOffice.city,
      postalCode: company.registeredOffice.postcode,
      addressCountry: "GB",
    },
    identifier: company.companyNumber,
    knowsAbout: [
      "Business automation software",
      "Workflow automation",
      "B2B SaaS",
      "Business software",
      "Cloud software",
      "AI-assisted productivity",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.brand,
    url: site.url,
    description: company.shortDescription,
    inLanguage: "en-GB",
    publisher: { "@type": "Organization", name: company.legalName },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
