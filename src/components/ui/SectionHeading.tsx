import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * The editorial section head: a hairline rule, an index numeral and eyebrow in
 * a narrow start column, the display title in the wide column. Asymmetric by
 * construction — never centred.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  emphasis,
  lead,
  tone = "ink",
  aside,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  emphasis?: string;
  lead?: string;
  tone?: "ink" | "paper";
  aside?: ReactNode;
}) {
  const isPaper = tone === "paper";

  return (
    <div
      className={`border-t ${isPaper ? "border-paper/20" : "border-ink/15"} pt-6`}
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-3">
          <div className="flex items-baseline gap-4">
            {index && (
              <span
                className={`tnum font-display text-2xl leading-none ${
                  isPaper ? "text-sage" : "text-clay"
                }`}
              >
                {index}
              </span>
            )}
            <span
              className={`eyebrow ${isPaper ? "text-sage" : "text-stone"}`}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>

        <Reveal delay={80} className="md:col-span-9">
          <h2
            className={`font-display text-display-2 ${
              isPaper ? "text-paper" : "text-ink"
            } text-balance`}
          >
            {title}
            {emphasis && (
              <>
                {" "}
                <em className="text-clay ltr:italic rtl:not-italic">
                  {emphasis}
                </em>
              </>
            )}
          </h2>
          {lead && (
            <p
              className={`mt-7 max-w-2xl text-lg leading-relaxed ${
                isPaper ? "text-limestone/80" : "text-ink-soft"
              }`}
            >
              {lead}
            </p>
          )}
          {aside}
        </Reveal>
      </div>
    </div>
  );
}
