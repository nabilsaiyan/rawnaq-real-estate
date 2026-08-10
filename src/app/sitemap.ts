import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { properties } from "@/data/properties";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/portfolio", "/about", "/contact"];
  const entries: MetadataRoute.Sitemap = [];

  const alternates = (path: string) => ({
    languages: Object.fromEntries(
      locales.map((locale) => [locale, `${site.url}/${locale}${path}`]),
    ),
  });

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates: alternates(path),
      });
    }

    for (const property of properties) {
      const path = `/portfolio/${property.slug}`;
      entries.push({
        url: `${site.url}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: alternates(path),
      });
    }
  }

  return entries;
}
