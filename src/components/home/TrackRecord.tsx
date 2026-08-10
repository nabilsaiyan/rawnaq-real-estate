import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { formatNumber } from "@/lib/format";

export function TrackRecord({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const section = dict.home.track;
  const quote = dict.home.quote;

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-12 lg:py-32">
        <SectionHeading
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          lead={section.lead}
        />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Figures */}
          <div className="lg:col-span-7">
            <dl className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2">
              {section.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 70}
                  className="bg-bone p-8 lg:p-10"
                >
                  <dd className="tnum font-display text-5xl leading-none text-ink">
                    {stat.value}
                  </dd>
                  <dt className="mt-4 text-xs leading-relaxed tracking-[0.1em] uppercase text-stone">
                    {stat.label}
                  </dt>
                </Reveal>
              ))}
            </dl>
          </div>

          {/* Mandates by market — bars grow from the reading start */}
          <div className="lg:col-span-5">
            <h3 className="eyebrow text-stone">{section.marketsTitle}</h3>
            <ul className="mt-8 space-y-6">
              {section.markets.map((market, i) => (
                <Reveal key={market.name} delay={i * 60} as="li">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-base text-ink">{market.name}</span>
                    <span className="tnum text-sm text-stone">
                      {formatNumber(market.share, locale)}%
                    </span>
                  </div>
                  <div className="mt-3 h-px w-full bg-ink/15">
                    <div
                      className="h-px bg-clay"
                      style={{ width: `${market.share}%` }}
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Full-bleed clay band — the one loud colour moment on the page */}
      <section className="relative grain overflow-hidden bg-clay text-paper">
        <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-2">
              <span
                aria-hidden="true"
                className="font-display text-6xl leading-none text-paper/50"
              >
                &ldquo;
              </span>
            </div>
            <blockquote className="lg:col-span-9">
              <p className="font-display text-display-3 leading-tight text-paper text-balance">
                {quote.text}
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-paper/50" />
                <cite className="not-italic">
                  <span className="text-sm font-medium text-paper">
                    {quote.author}
                  </span>
                  <span className="mx-2 text-paper/50">·</span>
                  <span className="text-sm text-paper/75">{quote.role}</span>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}
