import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { CallCaptureModal } from "@/components/forms/CallCaptureModal";
import { StructuredData } from "@/components/seo/StructuredData";
import { Analytics } from "@/components/analytics/Analytics";
import { GoogleAds } from "@/components/analytics/GoogleAds";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/site";
import { LanguageProvider } from "@/lib/language-context";
import { localeFromPathname } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "California Eviction Paperwork — Landlords & Tenants";
const DESCRIPTION =
  "Eviction & unlawful detainer document preparation for California landlords and tenants. Registered LDA #87, Sonoma County. Served? We prepare your response fast.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | California Legal Document Excellence",
  },
  description: DESCRIPTION,
  keywords: [
    "eviction paperwork California",
    "unlawful detainer forms California",
    "eviction help Sonoma County",
    "landlord eviction documents",
    "tenant eviction response",
    "answer unlawful detainer UD-105",
    "3-day notice to pay or quit",
    "how to respond to an eviction California",
    "eviction document preparation",
    "registered LDA California",
    "unlawful detainer document assistant",
    "North Bay eviction help",
  ],
  authors: [{ name: "California Legal Document Excellence, LLC" }],
  creator: "California Legal Document Excellence, LLC",
  publisher: "California Legal Document Excellence, LLC",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description:
      "Eviction & unlawful detainer paperwork for California landlords and tenants. Registered LDA #87, Sonoma County. Free consultation.",
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "California Legal Document Excellence, LLC",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Eviction & unlawful detainer paperwork for California landlords and tenants. Registered LDA #87, Sonoma County. Served with an eviction? We prepare your response fast.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Legal Services",
  verification: {
    // Paste the content value from Google Search Console's HTML tag method
    // into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION once the domain is verified.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D1B2A",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Language is derived from the URL (set by middleware via x-pathname): "/es"
  // routes render Spanish, everything else English. This is what makes the
  // Spanish content server-rendered and indexable.
  const hdrs = await headers();
  const initialLang = localeFromPathname(hdrs.get("x-pathname") ?? "/");

  return (
    <html
      lang={initialLang}
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[var(--color-body-dark)]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[var(--color-navy)] focus:px-4 focus:py-2 focus:text-white"
        >
          {initialLang === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <StructuredData />
        <LanguageProvider initialLang={initialLang}>
          <Nav />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          {/* Spacer so the fixed mobile bar never covers footer content. */}
          <div className="h-14 md:hidden" aria-hidden />
          <MobileCTABar />
          <CallCaptureModal />
        </LanguageProvider>
        <VercelAnalytics />
        <SpeedInsights />
        <MetaPixel />
        <GoogleAds />
      </body>
      <Analytics />
    </html>
  );
}
