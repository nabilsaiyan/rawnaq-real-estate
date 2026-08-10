import type { Locale } from "@/i18n/config";

/**
 * Gulf corporate documents set figures in Latin digits even in Arabic copy,
 * so the Arabic locale is pinned to the `latn` numbering system rather than
 * defaulting to Arabic-Indic numerals.
 */
const numberLocale: Record<Locale, string> = {
  en: "en-US",
  ar: "ar-SA-u-nu-latn",
};

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(numberLocale[locale], {
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatArea(value: number, locale: Locale) {
  return `${formatNumber(value, locale)} ${locale === "ar" ? "م²" : "m²"}`;
}

const currencyLabel = {
  SAR: { en: "SAR", ar: "ريال" },
  AED: { en: "AED", ar: "درهم" },
} as const;

/**
 * Compact guide pricing: institutional listings quote "SAR 486M", never the
 * full figure. Returns null so callers can fall back to "price on application".
 */
export function formatGuidePrice(
  value: number | null,
  currency: "SAR" | "AED",
  locale: Locale,
) {
  if (value === null) return null;
  const label = currencyLabel[currency][locale];
  const millions = value / 1_000_000;
  const billions = value / 1_000_000_000;

  if (billions >= 1) {
    const n = new Intl.NumberFormat(numberLocale[locale], {
      maximumFractionDigits: 2,
    }).format(billions);
    return locale === "ar" ? `${n} مليار ${label}` : `${label} ${n}B`;
  }

  const n = new Intl.NumberFormat(numberLocale[locale], {
    maximumFractionDigits: 0,
  }).format(millions);
  return locale === "ar" ? `${n} مليون ${label}` : `${label} ${n}M`;
}
