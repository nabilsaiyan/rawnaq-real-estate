import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, localeMeta, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site } from "@/lib/site";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { Categories } from "@/components/home/Categories";
import { Featured } from "@/components/home/Featured";
import { Trust } from "@/components/home/Trust";
import { TrackRecord } from "@/components/home/TrackRecord";
import { CallToAction } from "@/components/home/CallToAction";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.metadata.home.title,
    description: dict.metadata.home.description,
    alternates: { canonical: `/${locale}` },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: dict.brand.name,
    description: dict.metadata.home.description,
    url: `${site.url}/${locale}`,
    email: site.email,
    telephone: site.phoneDisplay,
    areaServed: dict.contact.form.marketOptions.slice(0, 5),
    address: dict.contact.offices.items.map((office) => ({
      "@type": "PostalAddress",
      addressLocality: office.city,
      streetAddress: office.lines.join(", "),
    })),
    knowsLanguage: ["en", "ar"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero locale={typedLocale} dict={dict} />
      <Marquee items={dict.home.marquee} dir={localeMeta[typedLocale].dir} />
      <Categories locale={typedLocale} dict={dict} />
      <Featured locale={typedLocale} dict={dict} />
      <Trust dict={dict} />
      <TrackRecord locale={typedLocale} dict={dict} />
      <CallToAction locale={typedLocale} dict={dict} />
    </>
  );
}
