"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeMeta, switchLocalePath, type Locale } from "@/i18n/config";

/**
 * Record the choice for a year. The proxy reads this before it looks at country
 * or Accept-Language: someone who has deliberately switched must not be
 * redirected back by their IP on the next visit.
 *
 * Module scope on purpose — writing to `document` inside a component body trips
 * the compiler's immutability rule, and this only ever runs from a click.
 */
function rememberLocale(code: Locale) {
  document.cookie = `rawnaq_locale=${code}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Both languages are always visible — a single "AR/EN" toggle hides which
 * language you are about to get, which matters when the label itself is in a
 * script the reader may not know.
 */
export function LanguageSwitcher({
  locale,
  tone = "ink",
  label,
}: {
  locale: Locale;
  tone?: "ink" | "paper";
  label: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const isPaper = tone === "paper";

  return (
    <div
      className={`flex items-center gap-1 border ${
        isPaper ? "border-paper/25" : "border-ink/20"
      }`}
      role="group"
      aria-label={label}
    >
      {locales.map((code) => {
        const active = code === locale;
        const meta = localeMeta[code];
        return (
          <Link
            key={code}
            href={switchLocalePath(pathname, code)}
            hrefLang={code}
            lang={code}
            aria-current={active ? "true" : undefined}
            onClick={() => rememberLocale(code)}
            className={`px-3 py-2 text-[0.7rem] font-medium tracking-[0.12em] uppercase transition-colors ${
              active
                ? isPaper
                  ? "bg-paper text-pine"
                  : "bg-ink text-paper"
                : isPaper
                  ? "text-paper/60 hover:text-paper"
                  : "text-stone hover:text-ink"
            }`}
          >
            {meta.shortLabel}
          </Link>
        );
      })}
    </div>
  );
}
