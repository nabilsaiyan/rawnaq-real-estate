/**
 * Capability ticker.
 *
 * Three things are needed to make this seamless in both scripts, and it was
 * broken in Arabic without all three. Each was measured, not assumed:
 *
 *  1. **The wrapper keeps LTR geometry.** A block-level track wider than its
 *     container is positioned by the *parent's* direction: under `dir="rtl"`
 *     its right edge pins to the container's right edge and it overflows
 *     leftward, so translating it opened a gap on the right. Measured at 1600px:
 *     the right edge sat flush and the gap grew to 3440px across the cycle.
 *     Forcing the wrapper to LTR makes the geometry identical in both locales.
 *
 *  2. **The travel direction is chosen explicitly, not by `animation-direction`.**
 *     The `animate-*` utility emits the `animation` shorthand, which resets
 *     `animation-direction` to `normal` — and it lands in Tailwind's utilities
 *     layer, so it overrode the components-layer rule that tried to reverse it.
 *     The reverse never applied. Two keyframes, picked here, cannot be defeated
 *     by cascade order.
 *
 *  3. **Each half is wider than any viewport.** The loop translates by -50%, so
 *     one half must cover the container alone. Arabic labels are far shorter
 *     than English ones — a single pass measured ~1290px against a 1600px
 *     viewport. Three repeats per half clears a 2560px display in both.
 *
 * Each label is its own bidi run, so Arabic words still render right-to-left
 * inside the LTR track.
 */
const REPEATS_PER_HALF = 3;

export function Marquee({
  items,
  dir,
}: {
  items: readonly string[];
  dir: "ltr" | "rtl";
}) {
  const half = Array.from({ length: REPEATS_PER_HALF }, () => items).flat();
  const sequence = [...half, ...half];

  return (
    <div
      dir="ltr"
      className="overflow-hidden border-y border-ink/12 bg-bone py-5"
    >
      <div
        className={`marquee-track flex w-max ${
          dir === "rtl" ? "animate-marquee-rtl" : "animate-marquee"
        }`}
      >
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
