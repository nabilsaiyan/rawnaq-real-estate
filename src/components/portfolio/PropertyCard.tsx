import Image from "next/image";
import Link from "next/link";

import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import {
  assetClasses,
  statuses,
  t,
  type Property,
} from "@/data/properties";
import { formatArea, formatGuidePrice } from "@/lib/format";
import { ArrowIcon } from "@/components/ui/icons";

export function PropertyCard({
  property,
  locale,
  dict,
  index,
  priority = false,
}: {
  property: Property;
  locale: Locale;
  dict: Dictionary;
  index?: number;
  priority?: boolean;
}) {
  const assetClass = assetClasses.find((c) => c.id === property.assetClass)!;
  const status = statuses.find((s) => s.id === property.status)!;
  const price = formatGuidePrice(property.price, property.currency, locale);
  const cover = property.images[0];

  return (
    <article className="group relative flex flex-col">
      <Link
        href={localePath(locale, `/portfolio/${property.slug}`)}
        className="flex flex-1 flex-col"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-limestone">
          <Image
            src={cover.src}
            alt={t(cover.alt, locale)}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="hover-zoom object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-pine/55 via-transparent to-transparent opacity-70 transition-opacity duration-200 ease-out group-hover:opacity-90" />

          <span className="absolute top-4 start-4 bg-bone/95 px-3 py-1.5 text-[0.65rem] font-medium tracking-[0.12em] uppercase text-ink">
            {t(status.label, locale)}
          </span>

          {index !== undefined && (
            <span className="tnum absolute top-4 end-4 font-display text-2xl leading-none text-paper/85">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
            <span className="text-xs tracking-[0.14em] uppercase text-paper/85">
              {t(assetClass.label, locale)}
            </span>
            <span className="flex h-9 w-9 items-center justify-center border border-paper/40 text-paper opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
              <ArrowIcon className="mirror-rtl h-3 w-4" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <span className="tnum text-[0.7rem] tracking-[0.14em] uppercase text-stone">
              {property.ref}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl leading-tight text-ink transition-colors group-hover:text-clay">
            {t(property.name, locale)}
          </h3>

          <p className="mt-1.5 text-sm text-stone">
            {t(property.district, locale)}
          </p>

          <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-ink/12 pt-4 text-xs">
            <div>
              <dt className="text-stone">{dict.property.fields.gla}</dt>
              <dd className="tnum mt-1 text-ink">
                {formatArea(property.gla, locale)}
              </dd>
            </div>
            <div>
              <dt className="text-stone">{dict.property.fields.yield}</dt>
              <dd className="tnum mt-1 text-ink">{property.yieldPct ?? "—"}</dd>
            </div>
            <div className="text-end">
              <dt className="text-stone">{dict.property.fields.guidePrice}</dt>
              <dd className="tnum mt-1 text-clay">
                {price ?? dict.common.onApplication}
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
