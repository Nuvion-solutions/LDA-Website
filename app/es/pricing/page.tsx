import type { Metadata } from "next";

export { default } from "../../pricing/page";

export const metadata: Metadata = {
  title: "Precios de Desalojo",
  description:
    "Precios de tarifa fija para documentos de desalojo (unlawful detainer) en California — lado del propietario y del inquilino. Consulta gratis. LDA #87, Condado de Sonoma.",
  alternates: {
    canonical: "/es/pricing",
    languages: { en: "/pricing", es: "/es/pricing", "x-default": "/pricing" },
  },
  openGraph: {
    title: "Precios de Desalojo | California Legal Document Excellence",
    description:
      "Documentos de desalojo a tarifa fija — una fracción del costo de un abogado. Consulta gratis. LDA #87.",
    url: "/es/pricing",
    type: "website",
    locale: "es_US",
  },
};
