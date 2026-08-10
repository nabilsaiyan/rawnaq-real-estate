import Image from "next/image";
import Link from "next/link";

import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealClip } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";
import { siteImages } from "@/data/siteImages";

/* Read from the image manifest rather than written out here: a hardcoded copy
   of these paths silently kept pointing at .png through the WebP migration and
   404'd four frames on the home page. */
const categoryImages = [
  siteImages.categoryOffice.src,
  siteImages.categoryMixed.src,
  siteImages.categoryIndustrial.src,
  siteImages.categoryRetail.src,
];

/** Column spans alternate 7/5 · 5/7 so no two rows read the same width. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const offsets = ["", "lg:mt-20", "", "lg:mt-20"];

export function Categories({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const section = dict.home.categories;

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
      <SectionHeading
        index={section.index}
        eyebrow={section.eyebrow}
        title={section.title}
        emphasis={section.titleEmphasis}
        lead={section.lead}
      />

      <div className="mt-16 grid gap-x-8 gap-y-14 lg:mt-24 lg:grid-cols-12">
        {section.items.map((item, i) => (
          <Reveal
            key={item.index}
            delay={(i % 2) * 90}
            className={`${spans[i]} ${offsets[i]}`}
          >
            <Link
              href={localePath(locale, "/portfolio")}
              className="group block"
            >
              <RevealClip className="relative aspect-16/10 overflow-hidden bg-limestone">
                <Image
                  src={categoryImages[i]}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="hover-zoom object-cover"
                />
                <div className="absolute inset-0 bg-pine/10 transition-colors duration-200 ease-out group-hover:bg-pine/0" />
                <span className="tnum absolute top-5 start-5 font-display text-3xl leading-none text-paper [text-shadow:0_1px_12px_rgba(13,30,20,0.55)]">
                  {item.index}
                </span>
              </RevealClip>

              <div className="mt-6 flex items-start justify-between gap-6 border-t border-ink/15 pt-5">
                <div>
                  <h3 className="font-display text-display-3 text-ink transition-colors group-hover:text-clay">
                    {item.name}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-4">
                  <span className="tnum text-xs tracking-[0.12em] uppercase text-stone">
                    {item.count}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-colors group-hover:border-clay group-hover:bg-clay group-hover:text-paper">
                    <ArrowIcon className="mirror-rtl h-3 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
