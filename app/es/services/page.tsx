import type { Metadata } from "next";

export { default } from "../../services/page";

export const metadata: Metadata = {
  title: "Preparación de Documentos de Desalojo",
  description:
    "Documentos de desalojo (unlawful detainer) en California para propietarios e inquilinos — avisos, demanda UD-100, respuesta UD-105 y exención de tarifas. LDA #87.",
  alternates: {
    canonical: "/es/services",
    languages: { en: "/services", es: "/es/services", "x-default": "/services" },
  },
  openGraph: {
    title:
      "Preparación de Documentos de Desalojo | California Legal Document Excellence",
    description:
      "Trámites de desalojo (unlawful detainer) para propietarios e inquilinos en California. LDA #87 registrado, Condado de Sonoma.",
    url: "/es/services",
    type: "website",
    locale: "es_US",
  },
};
