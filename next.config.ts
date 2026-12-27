import type { NextConfig } from "next";

// Service slugs retired when the site pivoted to eviction-only. Old indexed
// URLs and historical Google Ads landing pages should 301 to the eviction
// services index instead of 404ing.
const REMOVED_SERVICE_SLUGS = [
  "divorce-family-law",
  "living-trust",
  "power-of-attorney",
  "dmv-administrative",
  "tax-document-organization",
  "wills-health-care-directives",
  "probate-documents",
  "name-change",
  "small-claims",
  "guardianship",
  "deeds-property-transfers",
];

// Guides retired in the eviction-only pivot.
const REMOVED_GUIDE_SLUGS = [
  "how-to-file-uncontested-divorce-california",
  "living-trust-vs-will-california",
];

const nextConfig: NextConfig = {
  async redirects() {
    const removedServices = REMOVED_SERVICE_SLUGS.flatMap((slug) => [
      { source: `/services/${slug}`, destination: "/services", permanent: true },
      {
        source: `/es/services/${slug}`,
        destination: "/es/services",
        permanent: true,
      },
    ]);
    const removedGuides = REMOVED_GUIDE_SLUGS.flatMap((slug) => [
      { source: `/guides/${slug}`, destination: "/guides", permanent: true },
      { source: `/es/guides/${slug}`, destination: "/es/guides", permanent: true },
    ]);
    return [
      // Immigration document services were removed for compliance (California
      // immigration-consultant registration + bond required separately from
      // the LDA registration).
      {
        source: "/services/immigration-documents",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/es/services/immigration-documents",
        destination: "/es/services",
        permanent: true,
      },
      // The old single eviction slug was split into landlord/tenant pages.
      // Existing Google Ads landing URLs + sitelinks + any indexed links point
      // at the old slug, so send it to the landlord eviction page (the old
      // page was landlord-framed).
      {
        source: "/services/eviction-paperwork",
        destination: "/services/landlord-eviction",
        permanent: true,
      },
      {
        source: "/es/services/eviction-paperwork",
        destination: "/es/services/landlord-eviction",
        permanent: true,
      },
      // Pricing is temporarily hidden while the flat-fee numbers are being
      // revisited (permanent:false = 307, so search engines don't cache it).
      // To restore: delete these two entries + re-add the Pricing nav/footer
      // links, the service-page "Starting at" block, and /pricing in sitemap.ts.
      { source: "/pricing", destination: "/intake", permanent: false },
      { source: "/es/pricing", destination: "/es/intake", permanent: false },
      ...removedServices,
      ...removedGuides,
    ];
  },
};

export default nextConfig;
