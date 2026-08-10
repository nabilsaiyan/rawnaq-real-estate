"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import {
  assetClasses,
  markets,
  statuses,
  bandOf,
  t,
  type Property,
  type AssetClassId,
  type MarketId,
  type StatusId,
  type PriceBandId,
} from "@/data/properties";
import { PropertyCard } from "./PropertyCard";
import { formatNumber } from "@/lib/format";

type Filters = {
  assetClass: AssetClassId | "all";
  market: MarketId | "all";
  band: PriceBandId | "all";
  status: StatusId | "all";
};

const initial: Filters = {
  assetClass: "all",
  market: "all",
  band: "all",
  status: "all",
};

export function PortfolioBrowser({
  properties,
  locale,
  dict,
}: {
  properties: Property[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [filters, setFilters] = useState<Filters>(initial);

  const results = useMemo(
    () =>
      properties.filter((property) => {
        if (
          filters.assetClass !== "all" &&
          property.assetClass !== filters.assetClass
        )
          return false;
        if (filters.market !== "all" && property.market !== filters.market)
          return false;
        if (filters.status !== "all" && property.status !== filters.status)
          return false;
        if (filters.band !== "all" && bandOf(property.priceSar) !== filters.band)
          return false;
        return true;
      }),
    [properties, filters],
  );

  const dirty = JSON.stringify(filters) !== JSON.stringify(initial);

  return (
    <div>
      <div className="border-y border-ink/15 bg-paper/60">
        <div className="mx-auto max-w-[1600px] px-6 py-8 lg:px-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="eyebrow text-stone">{dict.portfolio.filters.title}</h2>
            <p className="tnum text-sm text-ink-soft">
              <span className="text-stone">{dict.portfolio.filters.showing} </span>
              <span className="font-medium text-clay">
                {formatNumber(results.length, locale)}
              </span>{" "}
              {results.length === 1
                ? dict.portfolio.filters.resultsSingular
                : dict.portfolio.filters.results}
            </p>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-4">
            <FacetGroup
              label={dict.portfolio.filters.assetClass}
              allLabel={dict.portfolio.filters.all}
              active={filters.assetClass}
              onSelect={(value) =>
                setFilters((f) => ({
                  ...f,
                  assetClass: value as Filters["assetClass"],
                }))
              }
              options={assetClasses.map((c) => ({
                id: c.id,
                label: t(c.label, locale),
              }))}
            />
            <FacetGroup
              label={dict.portfolio.filters.market}
              allLabel={dict.portfolio.filters.all}
              active={filters.market}
              onSelect={(value) =>
                setFilters((f) => ({ ...f, market: value as Filters["market"] }))
              }
              options={markets.map((m) => ({
                id: m.id,
                label: t(m.label, locale),
              }))}
            />
            <FacetGroup
              label={dict.portfolio.filters.priceBand}
              allLabel={dict.portfolio.filters.all}
              active={filters.band}
              onSelect={(value) =>
                setFilters((f) => ({ ...f, band: value as Filters["band"] }))
              }
              options={dict.portfolio.priceBands.map((b) => ({
                id: b.id,
                label: b.label,
              }))}
            />
            <FacetGroup
              label={dict.portfolio.filters.availability}
              allLabel={dict.portfolio.filters.all}
              active={filters.status}
              onSelect={(value) =>
                setFilters((f) => ({ ...f, status: value as Filters["status"] }))
              }
              options={statuses.map((s) => ({
                id: s.id,
                label: t(s.label, locale),
              }))}
            />
          </div>

          <div className="mt-7 h-6">
            {dirty && (
              <button
                type="button"
                onClick={() => setFilters(initial)}
                className="text-xs tracking-[0.14em] uppercase text-clay transition-colors hover:text-clay-deep"
              >
                <span className="link-rule pb-0.5">
                  {dict.portfolio.filters.clear}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-12 lg:py-24">
        {results.length > 0 ? (
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 xl:grid-cols-3 xl:[&>*:nth-child(3n+2)]:mt-20">
            {results.map((property, i) => (
              <PropertyCard
                key={property.slug}
                property={property}
                locale={locale}
                dict={dict}
                index={i}
                priority={i < 3}
              />
            ))}
          </div>
        ) : (
          <div className="border border-ink/15 px-8 py-20 text-center">
            <p className="font-display text-display-3 text-ink">
              {dict.portfolio.filters.empty}
            </p>
            <p className="mx-auto mt-4 max-w-md text-ink-soft">
              {dict.portfolio.filters.emptyHint}
            </p>
            <Link
              href={localePath(locale, "/contact")}
              className="pressable mt-8 inline-flex items-center gap-3 bg-pine px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-paper transition-colors hover:bg-clay"
            >
              {dict.portfolio.filters.emptyCta}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function FacetGroup({
  label,
  allLabel,
  options,
  active,
  onSelect,
}: {
  label: string;
  allLabel: string;
  options: { id: string; label: string }[];
  active: string;
  onSelect: (value: string) => void;
}) {
  return (
    /* min-w-0 is load-bearing: a grid item will not shrink below its content's
       min-content width, so without it the chip row pushed the whole page wider
       than the viewport on mobile instead of scrolling inside its own track. */
    <fieldset className="min-w-0">
      <legend className="mb-3 text-[0.7rem] tracking-[0.16em] uppercase text-stone">
        {label}
      </legend>
      <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
        {[{ id: "all", label: allLabel }, ...options].map((option) => {
          const selected = active === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              aria-pressed={selected}
              className={`shrink-0 border px-3.5 py-2 text-xs whitespace-nowrap pressable transition-[background-color,border-color,color] duration-200 ease-out ${
                selected
                  ? "border-pine bg-pine text-paper"
                  : "border-ink/20 text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
