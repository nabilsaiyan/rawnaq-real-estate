/**
 * Capability ticker.
 *
 * Two things make this seamless in both scripts, and it was broken in Arabic
 * without either:
 *
 *  1. **The track keeps LTR geometry** (`dir="ltr"`), whatever the page
 *     direction. Under `dir="rtl"` the `w-max` track anchors its right edge to
 *     the container and overflows leftward, so translating it exposes empty
 *     space instead of the duplicate. Pinning the geometry means only the
 *     *motion* flips — handled by `animation-direction: reverse` in globals.css
 *     so the ticker still travels with the reading direction. Each label is its
 *     own bidi run, so Arabic words still render correctly inside it.
 *
 *  2. **Each half is wider than any viewport.** The loop translates by -50%, so
 *     one half has to cover the container on its own. The Arabic labels are far
 *     shorter than the English ones — a single pass measured ~1290px against a
 *     1600px viewport, which left a visible gap on wide screens. Repeating the
 *     list three times per half clears even a 2560px display in both languages.
 */
const REPEATS_PER_HALF = 3;

export function Marquee({ items }: { items: readonly string[] }) {
  const half = Array.from({ length: REPEATS_PER_HALF }, () => items).flat();
  const sequence = [...half, ...half];

  return (
    <div className="overflow-hidden border-y border-ink/12 bg-bone py-5">
      <div dir="ltr" className="marquee-track animate-marquee flex w-max">
        {sequence.map((item, i) => (
          <div key={i} className="flex items-center whitespace-nowrap">
            <span className="px-8 text-sm font-medium tracking-[0.18em] uppercase text-ink-soft">
              {item}
            </span>
            <span aria-hidden="true" className="text-clay">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
