import Image from "next/image";

import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ArrowLink";
import { Reveal, RevealClip } from "@/components/ui/Reveal";
import { siteImages } from "@/data/siteImages";

export function CallToAction({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const cta = dict.home.cta;

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-36">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <RevealClip className="relative aspect-4/5 overflow-hidden bg-limestone">
            <Image
              src={siteImages.ctaConsultation.src}
              alt={cta.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover"
            />
            <span className="absolute bottom-0 start-0 z-10 h-[3px] w-24 bg-clay" />
          </RevealClip>
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-clay" />
            <span className="eyebrow text-stone">{cta.eyebrow}</span>
          </div>

          <h2 className="mt-8 font-display text-display-2 text-ink text-balance">
            {cta.title}
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
            {cta.lead}
          </p>

          <div className="mt-11 flex flex-wrap items-center gap-6">
            <ButtonLink href={localePath(locale, "/contact")}>
              {cta.button}
            </ButtonLink>
            <p className="text-sm text-stone">
              {cta.alt}{" "}
              <a
                href={`mailto:${site.email}`}
                dir="ltr"
                className="text-clay transition-colors hover:text-clay-deep"
              >
                <span className="link-rule pb-0.5">{cta.email}</span>
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
