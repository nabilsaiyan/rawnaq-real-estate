import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Fraunces,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
  Reem_Kufi,
} from "next/font/google";

import "../globals.css";
import { locales, isLocale, localeMeta, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site } from "@/lib/site";
import { siteImages } from "@/data/siteImages";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

/* --- Latin ---------------------------------------------------------------- */
/* Fraunces over a conventional Didone: it is a variable face with an optical
   size axis, so the display cuts are genuinely drawn for display rather than
   being an enlarged text face, and its SOFT/WONK axes give the oversized
   headlines a character that a stock serif cannot. */
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

/* --- Arabic --------------------------------------------------------------- */
/* Arabic gets its own display face rather than borrowing the Latin serif —
   Reem Kufi carries the same editorial authority in a script that has no
   serif tradition. Body copy runs in IBM Plex Sans Arabic, the sibling of the
   Latin body face, so the two locales share a voice without sharing outlines. */
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

const reemKufi = Reem_Kufi({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-reem-kufi",
  display: "swap",
});

const fontVariables = [
  fraunces.variable,
  plexSans.variable,
  plexArabic.variable,
  reemKufi.variable,
].join(" ");

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.metadata.home.title,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.metadata.home.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: dict.brand.name,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      title: dict.metadata.home.title,
      description: dict.metadata.home.description,
      url: `/${locale}`,
      images: [
        {
          url: siteImages.ogDefault.src,
          width: 1536,
          height: 1024,
          alt: dict.contact.offices.mapAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.home.title,
      description: dict.metadata.home.description,
      images: [siteImages.ogDefault.src],
    },
    /* Declared explicitly rather than via the file convention: with the root
       layout living under [locale], an icon.svg in app/ resolves to
       /en/icon.svg and 404s. */
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const { dir } = localeMeta[typedLocale];

  return (
    <html lang={typedLocale} dir={dir} className={fontVariables}>
      <body className="bg-bone text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:bg-pine focus:px-5 focus:py-3 focus:text-paper"
        >
          {dict.nav.skipToContent}
        </a>
        <Header locale={typedLocale} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={typedLocale} dict={dict} />
      </body>
    </html>
  );
}
