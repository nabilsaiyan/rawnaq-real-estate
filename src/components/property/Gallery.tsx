"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { t, type PropertyImage } from "@/data/properties";
import { ChevronIcon } from "@/components/ui/icons";

/**
 * Horizontal gallery.
 *
 * Direction handling is deliberate: navigation uses `scrollIntoView` with the
 * logical `inline: "start"` rather than arithmetic on `scrollLeft`, whose sign
 * flips between engines under RTL. The active slide is tracked with an
 * IntersectionObserver rooted on the scroller, so it is direction-agnostic too.
 * Physical arrow keys still map to physical directions, which is what a reader
 * expects from a keyboard regardless of script.
 */
export function Gallery({
  images,
  locale,
  dict,
  dir,
}: {
  images: PropertyImage[];
  locale: Locale;
  dict: Dictionary;
  dir: "ltr" | "rtl";
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, slideRefs.current.length - 1));
    slideRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // Two slides can both clear a fixed threshold, so the most-visible one
    // wins rather than whichever entry happened to fire last.
    const ratios = new Map<number, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number((entry.target as HTMLElement).dataset.index ?? 0);
          ratios.set(index, entry.intersectionRatio);
        });

        let best = 0;
        let bestRatio = -1;
        ratios.forEach((ratio, index) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = index;
          }
        });
        setActive(best);
      },
      { root: scroller, threshold: [0.25, 0.5, 0.75, 0.95] },
    );

    slideRefs.current.forEach((slide) => slide && observer.observe(slide));
    return () => observer.disconnect();
  }, [images.length]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    // Physical keys keep physical meaning; the logical step is inverted in RTL.
    const forward = dir === "rtl" ? -1 : 1;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + forward);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - forward);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={dict.property.gallery}
      className="relative"
    >
      <div
        ref={scrollerRef}
        onKeyDown={onKeyDown}
        tabIndex={0}
        className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto focus-visible:outline-2 focus-visible:outline-clay"
      >
        {images.map((image, i) => (
          <div
            key={image.src}
            data-index={i}
            ref={(node) => {
              slideRefs.current[i] = node;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${images.length}`}
            className="relative aspect-[16/10] w-[88vw] shrink-0 snap-start overflow-hidden bg-limestone sm:w-[72vw] lg:w-[58vw]"
          >
            <Image
              src={image.src}
              alt={t(image.alt, locale)}
              fill
              priority={i === 0}
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 72vw, 58vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={dict.property.previousImage}
            className="pressable flex h-11 w-11 items-center justify-center border border-ink/25 text-ink transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            {/* Rotated 180° so the glyph points to the reading start in both scripts */}
            <ChevronIcon className="mirror-rtl h-4 w-2.5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === images.length - 1}
            aria-label={dict.property.nextImage}
            className="pressable flex h-11 w-11 items-center justify-center border border-ink/25 text-ink transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            <ChevronIcon className="mirror-rtl h-4 w-2.5" />
          </button>
        </div>

        <div className="flex flex-1 items-center gap-3">
          <div className="relative h-px flex-1 bg-ink/15">
            {/* scaleX rather than width: width relayouts on every frame, and a
                progress indicator should not ease — it reports position. */}
            <span
              className="progress-fill absolute inset-0 bg-clay transition-transform duration-300 ease-linear"
              style={{
                transform: `scaleX(${(active + 1) / images.length})`,
              }}
            />
          </div>
          {/* dir="ltr" pins the counter: bidi would otherwise reorder
              "02 / 03" into "03 / 02" around the neutral slash in RTL. */}
          <span
            dir="ltr"
            className="tnum shrink-0 text-xs tracking-[0.14em] text-stone"
          >
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
