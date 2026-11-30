import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, Unbounded } from "next/font/google";
import { SiteProvider } from "@/components/site-provider";
import { jsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "swap",
  weight: ["500", "700"],
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const title = "Flaqman Futbol Klubu | Uşaq Futbol Akademiyası Bakı";
const description =
  "Flaqman Futbol Klubu — Bakıda uşaq futbol akademiyası. Müasir təlim metodları, UEFA lisenziyalı məşqçilər və AFFA turnirlərində rəsmi iştirak. Özbəkistan küçəsi 1. Sınaq məşqi: +994 55 100 90 00.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Flaqman Futbol Klubu",
  keywords: [
    "Flaqman Futbol Klubu",
    "Flaqman FK",
    "uşaq futbol akademiyası",
    "Bakı",
    "AFFA",
    "U-11",
    "UEFA",
    "sınaq məşqi",
    "Özbəkistan küçəsi",
  ],
  alternates: {
    languages: {
      "az-AZ": SITE_URL,
      "ru-RU": SITE_URL,
      "en-US": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Flaqman Futbol Klubu",
    title,
    description,
    locale: "az_AZ",
    alternateLocale: ["ru_RU", "en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ededed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az" className={`${unbounded.variable} ${manrope.variable}`}>
      <head>
        <link rel="canonical" href="https://flaqmanfk.az" />
      </head>
      <body className="min-h-screen bg-navy font-sans text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
