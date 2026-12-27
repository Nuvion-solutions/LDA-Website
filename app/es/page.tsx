import type { Metadata } from "next";

// Spanish home. Renders the same component as the English home ("/"); the
// language is resolved from the URL, so at "/es" everything renders in Spanish.
export { default } from "../page";

export const metadata: Metadata = {
  title: "Trámites de Desalojo en California — Propietarios e Inquilinos",
  description:
    "Preparación de documentos de desalojo (unlawful detainer) en California para propietarios e inquilinos. LDA #87, Condado de Sonoma. Llame al (707) 318-7031.",
  alternates: {
    canonical: "/es",
    languages: { en: "/", es: "/es", "x-default": "/" },
  },
  openGraph: {
    title: "Trámites de Desalojo en California | Propietarios e Inquilinos",
    description:
      "Preparación de documentos de desalojo para propietarios e inquilinos en California. LDA #87, Condado de Sonoma. Consulta gratuita.",
    url: "/es",
    type: "website",
    locale: "es_US",
  },
};
