import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  isLocale,
  locales,
  localeMeta,
  localePath,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site } from "@/lib/site";
import {
  assetClasses,
  getProperty,
  markets,
  properties,
  relatedProperties,
  statuses,
  t,
} from "@/data/properties";
import { formatArea, formatGuidePrice, formatNumber } from "@/lib/format";
import { Gallery } from "@/components/property/Gallery";
import { InquiryForm } from "@/components/property/InquiryForm";
import { PropertyCard } from "@/components/portfolio/PropertyCard";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    properties.map((property) => ({ locale, slug: property.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const property = getProperty(slug);
  if (!property) return {};

  const dict = getDictionary(locale);
  const name = t(property.name, locale);
  const summary = t(property.summary, locale);

  return {
    title: `${name} — ${t(property.district, locale)}`,
    description: summary,
    alternates: {
      canonical: `/${locale}/portfolio/${slug}`,
      languages: {
        en: `/en/portfolio/${slug}`,
        ar: `/ar/portfolio/${slug}`,
      },
    },
    openGraph: {
      title: `${name} | ${dict.brand.name}`,
      description: summary,
      images: [{ url: property.images[0].src }],
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const property = getProperty(slug);
  if (!property) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const { dir } = localeMeta[typedLocale];
  const fields = dict.property.fields;

  const assetClass = assetClasses.find((c) => c.id === property.assetClass)!;
  const market = markets.find((m) => m.id === property.market)!;
  const status = statuses.find((s) => s.id === property.status)!;
  const price = formatGuidePrice(
    property.price,
    property.currency,
    typedLocale,
  );

  const details: { label: string; value: string }[] = [
    { label: fields.assetClass, value: t(assetClass.long, typedLocale) },
    { label: fields.market, value: t(market.label, typedLocale) },
    { label: fields.district, value: t(property.district, typedLocale) },
    { label: fields.gla, value: formatArea(property.gla, typedLocale) },
    ...(property.landArea
      ? [{ label: fields.landArea, value: formatArea(property.landArea, typedLocale) }]
      : []),
    ...(property.floors
      ? [{ label: fields.floors, value: formatNumber(property.floors, typedLocale) }]
      : []),
    { label: fields.completed, value: t(property.completed, typedLocale) },
    ...(property.yieldPct
      ? [{ label: fields.yield, value: property.yieldPct }]
      : []),
    ...(property.occupancy
      ? [{ label: fields.occupancy, value: property.occupancy }]
      : []),
    ...(property.wault
      ? [{ label: fields.wault, value: t(property.wault, typedLocale) }]
      : []),
    { label: fields.tenure, value: t(property.tenure, typedLocale) },
    ...(property.parking
      ? [{ label: fields.parking, value: formatNumber(property.parking, typedLocale) }]
      : []),
    ...(property.serviceCharge
      ? [{ label: fields.serviceCharge, value: t(property.serviceCharge, typedLocale) }]
      : []),
    ...(property.certification
      ? [{ label: fields.certification, value: t(property.certification, typedLocale) }]
      : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: t(property.name, typedLocale),
    description: t(property.summary, typedLocale),
    url: `${site.url}/${locale}/portfolio/${property.slug}`,
    image: property.images.map((image) => `${site.url}${image.src}`),
    address: {
      "@type": "PostalAddress",
      addressLocality: t(market.label, typedLocale),
      streetAddress: t(property.district, typedLocale),
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: fields.gla,
        value: `${property.gla} m2`,
      },
      {
        "@type": "PropertyValue",
        name: fields.status,
        value: t(status.label, typedLocale),
      },
    ],
  };

  const related = relatedProperties(property, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mx-auto max-w-[1600px] px-6 pt-36 lg:px-12 lg:pt-44">
        <Link
          href={localePath(typedLocale, "/portfolio")}
          className="group inline-flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-stone transition-colors hover:text-ink"
        >
          <span className="nudge-back">
            {/* Points back toward the reading start in both scripts */}
            <ArrowIcon className="mirror-rtl h-3 w-4 rotate-180" />
          </span>
          {dict.property.backToPortfolio}
        </Link>

        <div className="mt-10 grid gap-8 border-b border-ink/15 pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="border border-ink/20 px-3 py-1.5 text-[0.65rem] tracking-[0.14em] uppercase text-ink-soft">
                {t(status.label, typedLocale)}
              </span>
              <span className="text-[0.65rem] tracking-[0.14em] uppercase text-stone">
                {t(assetClass.long, typedLocale)}
              </span>
              <span className="tnum text-[0.65rem] tracking-[0.14em] uppercase text-stone">
                {dict.property.reference} {property.ref}
              </span>
            </div>

            <h1 className="mt-7 font-display text-display-1 text-ink">
              {t(property.name, typedLocale)}
            </h1>
            <p className="mt-5 text-lg text-stone">
              {t(property.district, typedLocale)} ·{" "}
              {t(market.label, typedLocale)}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-end">
            <span className="eyebrow text-stone">{fields.guidePrice}</span>
            <p className="tnum mt-3 font-display text-display-3 text-clay">
              {price ?? dict.common.onApplication}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-6 py-14 lg:px-12 lg:py-20">
        <Gallery
          images={property.images}
          locale={typedLocale}
          dict={dict}
          dir={dir}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 pb-24 lg:px-12 lg:pb-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Narrative column */}
          <div className="lg:col-span-7">
            <Section title={dict.property.overview}>
              <div className="space-y-6">
                {property.description.map((paragraph, i) => (
                  <p key={i} className="text-lg leading-relaxed text-ink-soft">
                    {t(paragraph, typedLocale)}
                  </p>
                ))}
              </div>
            </Section>

            <Section title={dict.property.specification}>
              <dl className="border-t border-ink/15">
                {property.specification.map((row) => (
                  <div
                    key={row.label.en}
                    className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/12 py-4"
                  >
                    <dt className="text-sm text-stone">
                      {t(row.label, typedLocale)}
                    </dt>
                    <dd className="text-sm text-ink">
                      {t(row.value, typedLocale)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title={dict.property.location}>
              <ul className="space-y-4">
                {property.connectivity.map((item, i) => (
                  <li key={i} className="flex gap-4 text-base text-ink-soft">
                    <span className="tnum mt-1 shrink-0 text-xs text-clay">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">
                      {t(item, typedLocale)}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={dict.property.documentation}>
              <ul className="space-y-4 border-s-2 border-clay ps-6">
                {property.documentation.map((item, i) => (
                  <li key={i} className="text-base leading-relaxed text-ink-soft">
                    {t(item, typedLocale)}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border border-ink/15 bg-paper p-5 text-sm text-ink-soft">
                <span className="text-stone">{fields.ejar}: </span>
                {t(property.ejar, typedLocale)}
              </p>
            </Section>
          </div>

          {/* Key details + inquiry */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="border border-ink/15 bg-paper p-7 lg:p-9">
                <h2 className="eyebrow text-stone">{dict.property.keyDetails}</h2>
                <dl className="mt-7">
                  {details.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/12 py-3.5 last:border-b-0"
                    >
                      <dt className="text-sm text-stone">{row.label}</dt>
                      <dd className="tnum text-sm text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 border border-ink/15 p-7 lg:p-9">
                <h2 className="font-display text-display-3 text-ink">
                  {dict.property.inquiry.title}
                </h2>
                <p className="mt-4 mb-8 text-sm leading-relaxed text-stone">
                  {dict.property.inquiry.lead}
                </p>
                <InquiryForm dict={dict} reference={property.ref} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="border-t border-ink/15 bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="eyebrow text-stone">{dict.property.related}</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 80}>
                <PropertyCard
                  property={item}
                  locale={typedLocale}
                  dict={dict}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-14 lg:mb-20">
      <h2 className="eyebrow mb-7 text-stone">{title}</h2>
      {children}
    </section>
  );
}
