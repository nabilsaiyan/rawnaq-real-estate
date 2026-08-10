import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { properties } from "@/data/properties";
import { PortfolioBrowser } from "@/components/portfolio/PortfolioBrowser";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.metadata.portfolio.title,
    description: dict.metadata.portfolio.description,
    alternates: {
      canonical: `/${locale}/portfolio`,
      languages: { en: "/en/portfolio", ar: "/ar/portfolio" },
    },
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <>
      <header className="mx-auto max-w-[1600px] px-6 pt-40 pb-16 lg:px-12 lg:pt-52 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-clay" />
              <span className="eyebrow text-stone">{dict.portfolio.eyebrow}</span>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8">
            <h1 className="font-display text-display-1 text-ink">
              {dict.portfolio.title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {dict.portfolio.lead}
            </p>
          </Reveal>
        </div>
      </header>

      <PortfolioBrowser
        properties={properties}
        locale={typedLocale}
        dict={dict}
      />
    </>
  );
}
