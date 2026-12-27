"use client";

import { BadgeCheck, Users, Globe, Languages, Clock } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

// Credibility band shown directly under the hero. Mirrors the competitor's
// "credential front-and-center" approach, but goes further — it foregrounds the
// two edges a landlord-only, English-only competitor can't match (we serve BOTH
// sides, and we're bilingual), plus the registered/bonded credential, statewide
// reach, and 48-hour turnaround. Compliant: no representation claims.
export function TrustBar() {
  const { lang } = useLanguage();
  const es = lang === "es";

  const items = [
    {
      Icon: BadgeCheck,
      label: es ? "Registrado y Afianzado" : "Registered & Bonded",
      sub: es
        ? "LDA #87 · verificable con el Condado de Sonoma"
        : "LDA #87 · publicly verifiable, Sonoma County",
    },
    {
      Icon: Users,
      label: es ? "Propietarios e Inquilinos" : "Landlords & Tenants",
      sub: es
        ? "Ayudamos a ambos lados — la mayoría no lo hace"
        : "We help both sides — most services won't",
    },
    {
      Icon: Globe,
      label: es ? "Todo California" : "All of California",
      sub: es
        ? "North Bay en persona · remoto en todo el estado"
        : "North Bay in person · statewide remote",
    },
    {
      Icon: Languages,
      label: es ? "Se Habla Español" : "Se Habla Español",
      sub: es ? "Servicio totalmente bilingüe" : "Full bilingual service",
    },
    {
      Icon: Clock,
      label: es ? "Listos en 48 Horas" : "Court-Ready in 48 Hours",
      sub: es ? "Rápido, preciso, tarifa fija" : "Fast, accurate, flat fee",
    },
  ];

  return (
    <section className="bg-[var(--color-offwhite)] border-b border-[var(--color-border-light)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 md:py-9">
        <ul className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-6">
          {items.map(({ Icon, label, sub }) => (
            <li key={label} className="flex flex-col items-start gap-2">
              <Icon
                className="h-6 w-6 text-[var(--color-gold)] shrink-0"
                aria-hidden
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm font-semibold text-[var(--color-navy)] leading-snug">
                  {label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-body-dark)] opacity-75 leading-snug">
                  {sub}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
