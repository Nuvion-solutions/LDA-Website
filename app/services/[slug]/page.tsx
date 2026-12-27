import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, Check, Globe } from "lucide-react";
import { SERVICES, localized } from "@/lib/services";
import { getGuide, localizedGuide } from "@/lib/guides";
import {
  SERVICE_CHECKLISTS,
  checklistTitle,
  checklistIntro,
  checklistItems,
  checklistNote,
} from "@/lib/checklists";
import { BUSINESS } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";
import { CTABanner } from "@/components/sections/CTABanner";
import { OfferGuarantees } from "@/components/sections/OfferGuarantees";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { QuickConsultForm } from "@/components/forms/QuickConsultForm";
import { translations } from "@/lib/translations";
import { getServerLocale } from "@/lib/server-locale";

// One indexable page per service so we can rank for long-tail local searches
// like "Sonoma County eviction paperwork" — each carries its own title,
// description, canonical, and Service JSON-LD.

// Map a service to its document checklist (checklist keys differ slightly from
// service titles, so this bridges the two).
const CHECKLIST_KEYS: Record<string, string> = {
  "eviction-landlord": "Landlord Eviction (Unlawful Detainer) Paperwork",
  "eviction-tenant": "Tenant Eviction Response Paperwork",
};

// Pre-select the quick-consult form to the side the visitor landed on, so an
// ad click arrives at a form already about their need. Keyed by service.id;
// values must match the QuickConsultForm SERVICES options.
const QUICK_FORM_SERVICE: Record<string, string> = {
  "eviction-landlord": "Landlord Eviction",
  "eviction-tenant": "Tenant Eviction",
};

const SERVICE_AREA = [
  "California",
  "Sonoma County, California",
  "Napa County, California",
  "Marin County, California",
  "Alameda County, California",
  "Contra Costa County, California",
  "San Francisco County, California",
  "Sacramento County, California",
];

// Topical clusters for the "Related services" section — internal links that
// cross-link the landlord and tenant eviction pages, so a visitor who landed on
// the wrong side has a next step instead of a dead end.
const RELATED_SERVICES: Record<string, string[]> = {
  "eviction-landlord": ["eviction-tenant"],
  "eviction-tenant": ["eviction-landlord"],
};

// The in-depth guide that matches each service — a contextual internal link
// from the money page to the content hub (and keyword relevance both ways).
const GUIDE_FOR: Record<string, string> = {
  "eviction-landlord": "california-eviction-process-for-landlords",
  "eviction-tenant": "how-to-respond-to-an-eviction-california",
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

// Only the known service slugs are valid; anything else 404s.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  const title = `${service.title} — California`;
  const description = `${service.what} Registered LDA #87, California.`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/services/${slug}`,
      languages: {
        en: `/services/${slug}`,
        es: `/es/services/${slug}`,
        "x-default": `/services/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/services/${slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const lang = await getServerLocale();
  const dict = translations[lang];

  const title = localized(service, "title", lang);
  const Icon = service.icon;
  const checklist = SERVICE_CHECKLISTS[CHECKLIST_KEYS[service.id]];

  // Structured data must match the language of the page it's on, so on /es it
  // uses the localized names/descriptions and the /es URLs.
  const localePrefix = lang === "es" ? "/es" : "";
  const pageUrl = `${SITE_URL}${localePrefix}/services/${slug}`;

  // Per-service structured data, linked to the site-wide LegalService entity.
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: "Document Preparation",
    description: localized(service, "what", lang),
    url: pageUrl,
    areaServed: SERVICE_AREA.map((name) => ({ "@type": "Place", name })),
    provider: {
      "@type": "LegalService",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
    },
  };

  const related = (RELATED_SERVICES[service.id] ?? [])
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  // The matching in-depth guide (links the money page to the content hub).
  const guideSlug = GUIDE_FOR[service.id];
  const guide = guideSlug ? getGuide(guideSlug) : undefined;

  // Breadcrumb trail (Home → Services → this page) for search result display.
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dict.nav_home,
        item: `${SITE_URL}${localePrefix}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.nav_services,
        item: `${SITE_URL}${localePrefix}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: pageUrl,
      },
    ],
  };

  // FAQPage schema for services that carry FAQs. Google requires the marked-up
  // Q&As to be visible on the page — the section below renders the same data,
  // so on /es both the schema and the visible text use the Spanish fields.
  const faqLd =
    service.faqs && service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((f) => ({
            "@type": "Question",
            name: lang === "es" ? f.qEs : f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: lang === "es" ? f.aEs : f.a,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {/* Hero — content on the left, a quick-consult form card on the right so
          paid ad clicks (which land here) hit a form immediately. */}
      <section className="bg-[var(--color-navy)] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
            <div className="order-2 lg:order-1">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm text-[var(--color-muted-light)] hover:text-[var(--color-gold)] transition-colors mb-8"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                {dict.services_page_h1}
              </Link>
              <div className="flex items-start gap-5">
                <div className="shrink-0 hidden sm:flex items-center justify-center w-14 h-14 rounded-sm bg-[var(--color-navy-mid)] border border-[var(--color-gold)]/40">
                  <Icon
                    className="h-7 w-7 text-[var(--color-gold)]"
                    aria-hidden
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h1 className="font-serif text-3xl md:text-5xl leading-tight">
                    {title}
                  </h1>
                  <p className="mt-5 text-[var(--color-body-light)] text-base md:text-lg leading-relaxed">
                    {localized(service, "short", lang)}
                  </p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2 text-sm">
                    <span className="font-serif text-xl text-[var(--color-gold)]">
                      {lang === "es"
                        ? "Cotización gratis y a tarifa fija"
                        : "Free, flat-fee quote"}
                    </span>
                    <span className="text-[var(--color-muted-light)]">
                      · {lang === "es"
                        ? "precio exacto después de su consulta gratuita"
                        : "your exact price after a free consultation"}
                    </span>
                  </p>
                </div>
              </div>
              <p className="mt-6 flex items-start gap-2.5 text-sm md:text-base text-[var(--color-body-light)] max-w-2xl">
                <Globe
                  className="h-4 w-4 md:h-5 md:w-5 mt-0.5 text-[var(--color-gold)] shrink-0"
                  aria-hidden
                />
                {dict.remote_statewide}
              </p>
              <p className="mt-6 text-xs text-[var(--color-muted-light)] max-w-2xl">
                {dict.short_disclaimer}
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <QuickConsultForm defaultService={QUICK_FORM_SERVICE[service.id]} />
            </div>
          </div>
        </div>
      </section>

      {/* Our promise — the four guarantees that turn a paid ad click into a
          lead, right under the hero form. */}
      <OfferGuarantees lang={lang} />

      {/* Detail */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-2">
                {dict.services_page_what_it_is}
              </h2>
              <p className="text-[var(--color-body-dark)] leading-relaxed">
                {localized(service, "what", lang)}
              </p>
            </div>
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-2">
                {dict.services_page_documents}
              </h2>
              <p className="text-[var(--color-body-dark)] leading-relaxed">
                {localized(service, "documents", lang)}
              </p>
            </div>
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-2">
                {dict.services_page_who_for}
              </h2>
              <p className="text-[var(--color-body-dark)] leading-relaxed">
                {localized(service, "who", lang)}
              </p>
            </div>
          </div>

          <div className="mt-8 border-l-2 border-[var(--color-gold)] bg-[var(--color-offwhite)] px-5 py-4 text-sm text-[var(--color-body-dark)]">
            <strong className="text-[var(--color-navy)]">
              {dict.services_page_note_label}
            </strong>{" "}
            {dict.services_page_note_body}
          </div>

          {/* Documents-to-gather checklist (strong, useful, keyword-rich) */}
          {checklist && (
            <div className="mt-12 border border-[var(--color-border-light)] rounded-sm p-7 md:p-8">
              <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-navy)] mb-2">
                {checklistTitle(checklist, lang)}
              </h2>
              <p className="text-sm text-[var(--color-body-dark)] opacity-80 mb-5">
                {checklistIntro(checklist, lang)}
              </p>
              <ul className="space-y-2.5">
                {checklistItems(checklist, lang).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check
                      className="h-4 w-4 mt-0.5 text-[var(--color-gold)] shrink-0"
                      aria-hidden
                    />
                    <span className="text-[var(--color-body-dark)]">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-[var(--color-body-dark)] opacity-70 leading-relaxed">
                {checklistNote(checklist, lang)}
              </p>
            </div>
          )}

          {/* Per-service FAQs — visible twin of the FAQPage JSON-LD above. */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="mt-12">
              <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-navy)] mb-6">
                {lang === "es"
                  ? "Preguntas Frecuentes"
                  : "Frequently Asked Questions"}
              </h2>
              <div className="space-y-6">
                {service.faqs.map((f) => (
                  <div
                    key={f.q}
                    className="border-l-2 border-[var(--color-gold)] pl-5"
                  >
                    <h3 className="font-medium text-[var(--color-navy)] mb-1.5">
                      {lang === "es" ? f.qEs : f.q}
                    </h3>
                    <p className="text-sm text-[var(--color-body-dark)] leading-relaxed">
                      {lang === "es" ? f.aEs : f.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Link
            href="/intake"
            className="mt-10 inline-flex items-center gap-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] font-medium px-7 py-3.5 rounded-sm tracking-wide transition-colors"
          >
            {dict.services_page_get_help} {title.split(" ")[0]}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>

          {/* Helpful resources — contextual links to the matching guide and the
              local (by-county) pages, so this money page passes relevance to
              the content hub and the service-area pages (and vice-versa). */}
          <div className="mt-14 pt-10 border-t border-[var(--color-border-light)]">
            <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-5">
              {lang === "es" ? "Recursos útiles" : "Helpful resources"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {guide && (
                <Link
                  href={`/guides/${guide.slug}`}
                  className="group flex items-start gap-3 border border-[var(--color-border-light)] rounded-sm p-4 hover:border-[var(--color-gold)] transition-colors"
                >
                  <ArrowRight
                    className="h-5 w-5 mt-0.5 text-[var(--color-gold)] shrink-0"
                    aria-hidden
                    strokeWidth={1.5}
                  />
                  <span>
                    <span className="block text-sm font-medium text-[var(--color-navy)] group-hover:text-[var(--color-gold)] transition-colors">
                      {localizedGuide(guide, "title", lang)}
                    </span>
                    <span className="mt-1 block text-xs text-[var(--color-body-dark)] opacity-80 leading-snug">
                      {lang === "es" ? "Lea la guía" : "Read the guide"}
                    </span>
                  </span>
                </Link>
              )}
              <Link
                href="/service-areas"
                className="group flex items-start gap-3 border border-[var(--color-border-light)] rounded-sm p-4 hover:border-[var(--color-gold)] transition-colors"
              >
                <ArrowRight
                  className="h-5 w-5 mt-0.5 text-[var(--color-gold)] shrink-0"
                  aria-hidden
                  strokeWidth={1.5}
                />
                <span>
                  <span className="block text-sm font-medium text-[var(--color-navy)] group-hover:text-[var(--color-gold)] transition-colors">
                    {lang === "es"
                      ? "Ayuda con desalojo por condado"
                      : "Eviction help by county"}
                  </span>
                  <span className="mt-1 block text-xs text-[var(--color-body-dark)] opacity-80 leading-snug">
                    {lang === "es"
                      ? "Sonoma, Marin, Napa y Solano"
                      : "Sonoma, Marin, Napa & Solano"}
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Related services — topical internal links */}
          {related.length > 0 && (
            <div className="mt-14 pt-10 border-t border-[var(--color-border-light)]">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-5">
                {lang === "es" ? "Servicios relacionados" : "Related services"}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((r) => {
                  const RIcon = r.icon;
                  return (
                    <Link
                      key={r.slug}
                      href={`/services/${r.slug}`}
                      className="group flex items-start gap-3 border border-[var(--color-border-light)] rounded-sm p-4 hover:border-[var(--color-gold)] transition-colors"
                    >
                      <RIcon
                        className="h-5 w-5 mt-0.5 text-[var(--color-gold)] shrink-0"
                        aria-hidden
                        strokeWidth={1.5}
                      />
                      <span>
                        <span className="block text-sm font-medium text-[var(--color-navy)] group-hover:text-[var(--color-gold)] transition-colors">
                          {localized(r, "title", lang)}
                        </span>
                        <span className="mt-1 block text-xs text-[var(--color-body-dark)] opacity-80 leading-snug">
                          {localized(r, "short", lang)}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <ProcessSteps />

      <CTABanner />
    </>
  );
}
