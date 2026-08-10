import type { Dictionary } from "@/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Compliance & documentation — the section that carries the market-specific
 * credibility: Ejar, Watheeq, Wafi, FAL, Taqeem, Ejari/DLD, ZATCA Fatoora.
 */
export function Trust({ dict }: { dict: Dictionary }) {
  const section = dict.home.trust;

  return (
    <section className="relative grain overflow-hidden bg-pine text-paper">
      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-36">
        <SectionHeading
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          emphasis={section.titleEmphasis}
          lead={section.lead}
          tone="paper"
        />

        <div className="mt-16 grid gap-px border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {section.items.map((item, i) => (
            <Reveal
              key={item.index}
              delay={(i % 3) * 80}
              className="group bg-pine p-8 transition-colors duration-200 ease-out hover:bg-pine-light lg:p-10"
            >
              <span className="tnum block font-display text-3xl leading-none text-clay-soft">
                {item.index}
              </span>
              <h3 className="mt-6 text-lg font-medium text-paper">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-limestone/70">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
