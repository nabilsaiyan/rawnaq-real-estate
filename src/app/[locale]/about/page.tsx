import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Reveal, RevealClip } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ArrowLink";
import { siteImages } from "@/data/siteImages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.metadata.about.title,
    description: dict.metadata.about.description,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { en: "/en/about", ar: "/ar/about" },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const about = dict.about;

  return (
    <>
      {/* Masthead */}
      <header className="mx-auto max-w-[1600px] px-6 pt-40 lg:px-12 lg:pt-52">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-clay" />
              <span className="eyebrow text-stone">{about.eyebrow}</span>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-8">
            <h1 className="font-display text-display-1 text-ink text-balance">
              {about.title}{" "}
              <em className="text-clay ltr:italic rtl:not-italic">
                {about.titleEmphasis}
              </em>
            </h1>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {about.lead}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="mt-16 lg:mt-24">
        <RevealClip className="relative aspect-16/9 w-full overflow-hidden bg-limestone lg:aspect-21/9">
          <Image
            src={siteImages.aboutPartners.src}
            alt={about.imageAlt}
            fill
            priority
            sizes="100vw"
            className="parallax object-cover"
          />
        </RevealClip>
      </div>

      {/* Origin */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
        <SectionHeading
          index={about.story.index}
          eyebrow={about.story.title}
          title={about.story.paragraphs[0]}
        />
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3" />
          <div className="grid gap-8 md:col-span-9 lg:grid-cols-2">
            {about.story.paragraphs.slice(1).map((paragraph, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="text-base leading-relaxed text-ink-soft">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
          <SectionHeading
            index={about.principles.index}
            eyebrow={about.principles.title}
            title={about.principles.headline}
          />
          <div className="mt-16 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2">
            {about.principles.items.map((item, i) => (
              <Reveal
                key={item.index}
                delay={(i % 2) * 80}
                className="bg-paper p-8 lg:p-12"
              >
                <span className="tnum font-display text-3xl leading-none text-clay">
                  {item.index}
                </span>
                <h3 className="mt-6 font-display text-display-3 text-ink">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
        <SectionHeading
          index={about.timeline.index}
          eyebrow={about.timeline.title}
          title={about.timeline.headline}
        />
        <ol className="mt-16 border-t border-ink/15">
          {about.timeline.items.map((item, i) => (
            <Reveal key={item.year} delay={i * 50} as="li">
              <div className="group grid gap-4 border-b border-ink/12 py-8 transition-colors hover:bg-paper md:grid-cols-12 md:gap-8 md:py-10">
                <span className="tnum font-display text-3xl leading-none text-clay md:col-span-2">
                  {item.year}
                </span>
                <h3 className="text-lg font-medium text-ink md:col-span-4">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed text-ink-soft md:col-span-6">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Partners */}
      <section className="relative grain overflow-hidden bg-pine text-paper">
        <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
          <SectionHeading
            index={about.leadership.index}
            eyebrow={about.leadership.title}
            title={about.leadership.headline}
            lead={about.leadership.lead}
            tone="paper"
          />
          <div className="mt-16 grid gap-px border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {about.leadership.items.map((person, i) => (
              <Reveal
                key={person.name}
                delay={i * 70}
                className="bg-pine p-8 lg:p-9"
              >
                <span className="tnum text-xs text-sage">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-2xl text-paper">
                  {person.name}
                </h3>
                <p className="mt-2 text-xs tracking-[0.12em] uppercase text-clay-soft">
                  {person.role}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-limestone/70">
                  {person.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
        <h2 className="eyebrow text-stone">{about.numbers.title}</h2>
        <dl className="mt-12 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 lg:grid-cols-4">
          {about.numbers.items.map((item, i) => (
            <Reveal key={item.label} delay={i * 60} className="bg-bone p-8 lg:p-10">
              <dd className="tnum font-display text-5xl leading-none text-ink">
                {item.value}
              </dd>
              <dt className="mt-4 text-xs leading-relaxed tracking-[0.1em] uppercase text-stone">
                {item.label}
              </dt>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={120}>
          <div className="mt-20 flex flex-col items-start gap-8 border-t border-ink/15 pt-14 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="max-w-2xl font-display text-display-2 text-ink text-balance">
              {about.cta.title}
            </h2>
            <ButtonLink href={localePath(typedLocale, "/contact")}>
              {about.cta.button}
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
