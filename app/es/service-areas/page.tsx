import type { Metadata } from "next";

export { default } from "../../service-areas/page";

export const metadata: Metadata = {
  title: "Áreas de Servicio — Desalojo en el North Bay",
  description:
    "LDA #87 registrado preparando documentos de desalojo (unlawful detainer) en el North Bay — condados de Sonoma, Marin, Napa y Solano — para propietarios e inquilinos.",
  alternates: {
    canonical: "/es/service-areas",
    languages: {
      en: "/service-areas",
      es: "/es/service-areas",
      "x-default": "/service-areas",
    },
  },
  openGraph: {
    title: "Áreas de Servicio | California Legal Document Excellence",
    description:
      "Preparación de documentos de desalojo en los condados de Sonoma, Marin, Napa y Solano y todo California. LDA #87 registrado.",
    url: "/es/service-areas",
    type: "website",
    locale: "es_US",
  },
};
