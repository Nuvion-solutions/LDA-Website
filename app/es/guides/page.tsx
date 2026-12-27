import type { Metadata } from "next";

export { default } from "../../guides/page";

export const metadata: Metadata = {
  title: "Guías de Desalojo — Unlawful Detainer en California",
  description:
    "Guías claras del proceso de desalojo (unlawful detainer) en California — para propietarios que presentan un caso e inquilinos que deben responder a tiempo. De un LDA #87.",
  alternates: {
    canonical: "/es/guides",
    languages: { en: "/guides", es: "/es/guides", "x-default": "/guides" },
  },
  openGraph: {
    title: "Guías de Desalojo | California Legal Document Excellence",
    description:
      "Guías claras del proceso de desalojo en California, para propietarios e inquilinos. De un LDA #87 registrado.",
    url: "/es/guides",
    type: "website",
    locale: "es_US",
  },
};
