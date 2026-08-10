import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale, isLocale, type Locale } from "@/i18n/config";

export const LOCALE_COOKIE = "rawnaq_locale";

/**
 * Countries served Arabic first — the Arab League, where Arabic is an official
 * language. Everything else falls through to the visitor's Accept-Language and
 * then to English.
 */
const ARABIC_FIRST = new Set([
  "SA", "AE", "QA", "KW", "BH", "OM", // GCC
  "JO", "LB", "SY", "IQ", "PS", "YE", // Levant & Arabian Peninsula
  "EG", "LY", "TN", "DZ", "MA", "MR", "SD", "SO", "DJ", "KM", // North & Horn of Africa
]);

/** Countries served English first even if their browser asks for something else. */
const ENGLISH_FIRST = new Set([
  "US", "CA", "AU", "NZ", "GB", "IE", "ZA", "IN", "SG", "PH", "NG", "KE",
]);

function fromAcceptLanguage(request: NextRequest): Locale | null {
  const header = request.headers.get("accept-language");
  if (!header) return null;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if ((locales as readonly string[]).includes(base)) return base as Locale;
  }
  return null;
}

/**
 * Locale resolution, in priority order:
 *
 *  1. An explicit choice the visitor already made (cookie set by the switcher).
 *     Geography must never override someone who has picked a language.
 *  2. Country, from the edge geo header — a visitor in Riyadh gets Arabic, one
 *     in Toronto gets English, regardless of browser configuration.
 *  3. Accept-Language, for countries in neither list.
 *  4. English.
 */
function resolveLocale(request: NextRequest): Locale {
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  if (chosen && isLocale(chosen)) return chosen;

  // `x-vercel-ip-country` on Vercel; the others cover Cloudflare and common
  // proxies so the behaviour is testable off-platform.
  const country = (
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    request.headers.get("x-country-code") ??
    ""
  ).toUpperCase();

  if (country) {
    if (ARABIC_FIRST.has(country)) return "ar";
    if (ENGLISH_FIRST.has(country)) return "en";
  }

  return fromAcceptLanguage(request) ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const locale = resolveLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  // The redirect varies by country and browser language, so it must never be
  // served from a shared cache to the next visitor.
  response.headers.set("Vary", "Accept-Language, X-Vercel-IP-Country");
  return response;
}

export const config = {
  /**
   * Skip anything with a file extension rather than naming files one by one.
   * The allow-list version silently redirected `/icon.svg` to `/en/icon.svg`,
   * which 404s — and would do the same to every static file added later.
   * Locale routes and asset slugs never contain a dot.
   */
  matcher: ["/((?!api|_next|.*\\.).*)"],
};
