export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { dir: "ltr" | "rtl"; label: string; shortLabel: string; htmlLang: string }
> = {
  en: { dir: "ltr", label: "English", shortLabel: "EN", htmlLang: "en" },
  ar: { dir: "rtl", label: "العربية", shortLabel: "ع", htmlLang: "ar" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale) {
  return localeMeta[locale].dir;
}

/** Build a locale-prefixed href: ("ar", "/portfolio") -> "/ar/portfolio" */
export function localePath(locale: Locale, path = "/") {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Swap the locale segment of the current pathname, keeping the rest intact. */
export function switchLocalePath(pathname: string, next: Locale) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return `/${next}`;
  if (isLocale(segments[0])) {
    segments[0] = next;
    return `/${segments.join("/")}`;
  }
  return `/${next}/${segments.join("/")}`;
}
