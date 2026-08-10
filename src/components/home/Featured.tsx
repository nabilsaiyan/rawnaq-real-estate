import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { featuredProperties } from "@/data/properties";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PropertyCard } from "@/components/portfolio/PropertyCard";

export function Featured({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const section = dict.home.featured;

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
        <SectionHeading
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          lead={section.lead}
          aside={
            <div className="mt-8">
              <ArrowLink href={localePath(locale, "/portfolio")}>
                {section.cta}
              </ArrowLink>
            </div>
          }
        />

        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:[&>*:nth-child(2)]:mt-20">
          {featuredProperties.slice(0, 3).map((property, i) => (
            <Reveal key={property.slug} delay={i * 90}>
              <PropertyCard
                property={property}
                locale={locale}
                dict={dict}
                index={i}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
