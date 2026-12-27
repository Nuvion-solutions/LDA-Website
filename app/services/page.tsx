import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { ArrowRight } from "lucide-react";
import {
  SERVICES,
  localized,
  ADDITIONAL_SERVICE_CATEGORIES,
  localizedCategory,
} from "@/lib/services";
import { CTABanner } from "@/components/sections/CTABanner";
import { QuickConsultForm } from "@/components/forms/QuickConsultForm";
import { translations } from "@/lib/translations";
import { getServerLocale } from "@/lib/server-locale";

// A-to-Z items that have a dedicated service page, keyed by the ENGLISH item
// text (the EN/ES arrays are parallel, so the index maps localized items back
// to these keys). Internal links here pass topical relevance to the pages.
const ITEM_LINKS: Record<string, string> = {
  // Landlord-side forms → the landlord eviction page
  "3-Day Notice to Pay or Quit": "landlord-eviction",
  "3-Day Notice to Cure or Quit": "landlord-eviction",
  "30-Day & 60-Day Notices": "landlord-eviction",
  "Unlawful Detainer Complaint (UD-100)": "landlord-eviction",
  "Summons — Unlawful Detainer (UD-105)": "landlord-eviction",
  "Proof of Service": "landlord-eviction",
  "Request for Entry of Default": "landlord-eviction",
  "Writ of Possession": "landlord-eviction",
  // Tenant-side forms → the tenant eviction page
  "Answer — Unlawful Detainer (UD-105)": "tenant-eviction",
  "Request to Waive Court Fees (FW-001)": "tenant-eviction",
  "Request to Set Aside Default": "tenant-eviction",
  "Prejudgment Claim of Right to Possession response": "tenant-eviction",
  "Proof of Service of the response": "tenant-eviction",
  "Stipulation / move-out agreement paperwork": "tenant-eviction",
};

export const metadata: Metadata = {
  title: "Eviction Document Preparation",
  description:
    "California eviction (unlawful detainer) document preparation for landlords and tenants — 3-day notices, UD-100, UD-105 answers, fee waivers & more. LDA #87.",
  alternates: {
    canonical: "/services",
    languages: { en: "/services", es: "/es/services", "x-default": "/services" },
  },
  openGraph: {
    title: "Eviction Document Preparation | California Legal Document Excellence",
    description:
      "Eviction & unlawful detainer paperwork for California landlords and tenants. Registered LDA #87, Sonoma County, serving all of California.",
    url: "/services",
    type: "website",
  },
};

export default async function ServicesPage() {
  const lang = await getServerLocale();
  const dict = translations[lang];

  return (
    <>
      {/* Hero — content on the left, a quick-consult form card on the right so
          visitors (including ad clicks) can start a lead without leaving. */}
      <section className="bg-[var(--color-navy)] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
            <div className="order-2 lg:order-1">
              <p className="text-[var(--color-gold)] text-xs tracking-[0.22em] uppercase mb-5">
                {dict.services_page_eyebrow}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl leading-tight">
                {dict.services_page_h1}
              </h1>
              <p className="mt-6 text-[var(--color-body-light)] text-base md:text-lg leading-relaxed">
                {dict.services_page_sub}
              </p>
              <p className="mt-4 text-xs text-[var(--color-muted-light)] max-w-2xl">
                {dict.short_disclaimer}
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <QuickConsultForm />
            </div>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-20">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const title = localized(service, "title", lang);
            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-24"
              >
                <div className="flex items-start gap-5 mb-6">
                  <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-sm bg-[var(--color-navy)]">
                    <Icon
                      className="h-7 w-7 text-[var(--color-gold)]"
                      aria-hidden
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl md:text-4xl text-[var(--color-navy)] leading-tight">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-[var(--color-gold)] transition-colors"
                      >
                        {title}
                      </Link>
                    </h2>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 md:gap-10">
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-2">
                      {dict.services_page_what_it_is}
                    </h3>
                    <p className="text-[var(--color-body-dark)] leading-relaxed">
                      {localized(service, "what", lang)}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-2">
                      {dict.services_page_documents}
                    </h3>
                    <p className="text-[var(--color-body-dark)] leading-relaxed">
                      {localized(service, "documents", lang)}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-60 mb-2">
                      {dict.services_page_who_for}
                    </h3>
                    <p className="text-[var(--color-body-dark)] leading-relaxed">
                      {localized(service, "who", lang)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-l-2 border-[var(--color-gold)] bg-[var(--color-offwhite)] px-5 py-4 text-sm text-[var(--color-body-dark)]">
                  <strong className="text-[var(--color-navy)]">
                    {dict.services_page_note_label}
                  </strong>{" "}
                  {dict.services_page_note_body}
                </div>

                <Link
                  href="/intake"
                  className="mt-6 inline-flex items-center gap-2 text-[var(--color-navy)] hover:text-[var(--color-gold)] font-medium border-b border-[var(--color-gold)] pb-1 transition-colors"
                >
                  {dict.services_page_get_help} {title.split(" ")[0]}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Broader breadth — full range of document types, grouped by area */}
      <section className="bg-[var(--color-offwhite)] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.22em] uppercase mb-4">
            {dict.services_more_eyebrow}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-navy)] leading-tight max-w-2xl">
            {dict.services_more_h2}
          </h2>
          <p className="mt-4 text-[var(--color-body-dark)] leading-relaxed max-w-2xl">
            {dict.services_more_sub}
          </p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {ADDITIONAL_SERVICE_CATEGORIES.map((cat) => {
              const c = localizedCategory(cat, lang);
              return (
                <div
                  key={cat.title}
                  className="bg-white border border-[var(--color-border-light)] rounded-sm p-6"
                >
                  <h3 className="font-serif text-lg text-[var(--color-navy)] mb-3">
                    {c.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[var(--color-body-dark)]">
                    {/* EN/ES item arrays are parallel, so the English item at
                        the same index keys the link lookup while the localized
                        text is displayed. */}
                    {c.items.map((item, i) => {
                      const slug = ITEM_LINKS[cat.items[i]];
                      return (
                        <li key={item} className="leading-snug">
                          {slug ? (
                            <Link
                              href={`/services/${slug}`}
                              className="hover:text-[var(--color-gold)] underline decoration-[var(--color-border-light)] underline-offset-2 transition-colors"
                            >
                              {item}
                            </Link>
                          ) : (
                            item
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="mt-10 text-[var(--color-body-dark)]">
            {dict.services_more_foot}{" "}
            <Link
              href="/intake"
              className="font-medium text-[var(--color-navy)] hover:text-[var(--color-gold)] border-b border-[var(--color-gold)] pb-0.5 transition-colors"
            >
              {dict.services_more_foot_link}
            </Link>
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
