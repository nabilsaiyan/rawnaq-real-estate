import Image from "next/image";

import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { ButtonLink } from "@/components/ui/ArrowLink";
import { Reveal, RevealClip, MaskedLines } from "@/components/ui/Reveal";
import { siteImages } from "@/data/siteImages";

/**
 * The cover.
 *
 * Composition: a full-height asymmetric split — type block on the reading-start
 * side, image slab bleeding off the reading-end edge and running to the fold,
 * with the track record pinned along the bottom. Every offset is a logical
 * property, so the whole thing mirrors in Arabic.
 *
 * Motion, in order of appearance: the rule draws, each headline line rises out
 * of its own mask on a 70ms stagger, the image is uncovered by a clip-path
 * wipe, then the lead and buttons settle. The image drifts on a scroll-driven
 * timeline — no scroll listener, so it stays smooth while the page is still
 * fetching. All of it collapses to a plain cross-fade under reduced motion.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hero = dict.home.hero;

  return (
    <section className="relative flex flex-col">
      <div className="grid gap-12 ps-6 lg:min-h-svh lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:ps-12">
        {/* Type block */}
        <div className="flex flex-col justify-center pt-32 pb-14 pe-6 lg:col-span-7 lg:pt-28 lg:pb-24 lg:pe-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-clay" />
              <span className="eyebrow text-stone">{hero.eyebrow}</span>
            </div>
          </Reveal>

          <MaskedLines
            as="h1"
            delay={120}
            stagger={70}
            className="mt-8 font-display text-display-1 font-medium text-ink"
            lines={[
              { text: hero.titleLead },
              {
                text: hero.titleEmphasis,
                className: "text-clay ltr:italic rtl:not-italic",
              },
              { text: hero.titleTrail },
            ]}
          />

          <Reveal delay={420}>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink-soft">
              {hero.lead}
            </p>
          </Reveal>

          <Reveal delay={500}>
            <div className="mt-11 flex flex-wrap items-center gap-4">
              <ButtonLink href={localePath(locale, "/contact")}>
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink
                href={localePath(locale, "/portfolio")}
                variant="outline"
              >
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Image slab — bleeds to the reading-end edge, stops clear of the header */}
        <div className="relative lg:col-span-5">
          <RevealClip
            delay={90}
            duration={620}
            className="relative aspect-4/5 w-full overflow-hidden bg-limestone sm:aspect-3/2 lg:absolute lg:inset-x-0 lg:top-28 lg:bottom-0 lg:aspect-auto"
          >
            <Image
              src={siteImages.hero.src}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              /* The slab is squarer than the 2:3 frame, so cover crops the
                 vertical. Biasing the position upward keeps the crown of the
                 tower and the sky above it, and gives up the empty forecourt. */
              className="parallax object-cover object-[50%_34%]"
            />
          </RevealClip>
          <span className="absolute bottom-0 start-0 z-10 h-[3px] w-24 bg-clay" />
        </div>
      </div>

      {/* Track record */}
      <div className="border-t border-ink/15 px-6 lg:px-12">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {hero.stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 60}
              className={`border-ink/12 py-8 lg:py-10 ${
                i % 2 === 1 ? "border-s ps-6" : ""
              } ${i > 0 ? "lg:border-s lg:ps-8" : "lg:ps-0"}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="tnum block font-display text-3xl leading-none text-ink lg:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-3 block max-w-60 text-xs leading-relaxed tracking-[0.08em] uppercase text-stone">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
