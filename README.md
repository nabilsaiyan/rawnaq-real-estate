# Rawnaq — Institutional Real Estate Partners

A fully bilingual (English LTR / Arabic RTL) B2B real estate agency site, built as a
portfolio demonstration. **Rawnaq is a fictional agency**; every property, figure,
licence number and person is invented.

**Live:** [rawnaq-real-estate.vercel.app](https://rawnaq-real-estate.vercel.app) — [English](https://rawnaq-real-estate.vercel.app/en) · [العربية](https://rawnaq-real-estate.vercel.app/ar)

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · zero runtime dependencies
beyond the framework.

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en or /ar
npm run build
```

---

## Design direction

The brief was explicitly *not* to produce another Gulf real estate template. Three
decisions carry the identity:

**Palette — "Najdi Earth."** Deep pine green, burnt clay, bone limestone and sage.
Deliberately not navy + gold, which every institutional site in the region defaults
to. The clay is used once at full strength per page as a bleed band, and otherwise
only as a hairline, an index numeral or a link rule.

| Token | Value | Role |
|---|---|---|
| `bone` | `#F1EDE4` | page ground |
| `paper` | `#FAF8F2` | alternating sections, cards |
| `ink` | `#111611` | body text |
| `pine` | `#17301F` | dark surfaces (compliance band, footer) |
| `clay` | `#C0562F` | the single accent |
| `limestone` | `#E0D8C8` | hairlines, image placeholders |
| `sage` | `#8FA087` | secondary text on dark |

**Typography — two scripts, four faces.**

| | Latin | Arabic |
|---|---|---|
| Display | **Fraunces** (variable: `opsz`, `SOFT`, `WONK`) | **Reem Kufi** |
| Body | IBM Plex Sans | **IBM Plex Sans Arabic** |

Fraunces over a stock Didone because it carries a real optical-size axis — the display
cuts are drawn for display rather than being an enlarged text face — and its `WONK`
axis gives the oversized headlines a character a default serif cannot.

Tracking is treated as size-specific, never one value for everything: display sizes
take negative tracking (letters read too far apart as they grow), body copy sits near
zero. Leading runs inversely — tight on the display, loose on body.

Arabic does not borrow the Latin serif. It gets a face drawn for the script, and its
own metrics: larger optical size, looser leading, and letter-spacing forced to zero
(tracking pulls apart glyphs that are meant to join — and negative tracking would
break the joins outright). Font stacks swap wholesale off `[dir="rtl"]`.

**Composition — editorial, asymmetric.** No centred hero. Column spans alternate
7/5 · 5/7, grid children take deliberate vertical offsets, sections are numbered
`01`–`04` with hairline rules, and the hero image bleeds off the reading-end edge of
the viewport.

---

## True RTL, not `direction: rtl`

This is the part most bilingual sites get wrong. What was done here:

- **Logical properties throughout.** `ps-*`/`pe-*`, `ms-*`/`me-*`, `start-*`/`end-*`,
  `border-s`, `text-start`/`text-end`. There is no hard-coded `left`/`right` in the
  layout.
- **Directional glyphs physically mirror.** Arrows and chevrons are drawn pointing
  LTR-forward once, then flipped by the `.mirror-rtl` utility. Hover translations
  invert via `ltr:`/`rtl:` variants so an arrow always travels toward the reading end.
- **The gallery navigates logically.** It uses `scrollIntoView({ inline: "start" })`
  rather than arithmetic on `scrollLeft`, whose sign under RTL differs between
  engines. The active slide is tracked with an IntersectionObserver rooted on the
  scroller — direction-agnostic. Physical arrow keys keep physical meaning.
- **The marquee reverses.** `animation-direction: reverse` under `[dir="rtl"]`, so
  the ticker travels with the reading direction.
- **Bidi hazards handled.** The gallery counter is pinned `dir="ltr"` (bidi would
  reorder `02 / 03` into `03 / 02` around the neutral slash). Email, phone and
  reference values are `dir="ltr"` but aligned to the reading start.
- **Arabic script corrections.** Every `tracking-*` utility is neutralised in RTL,
  `uppercase` becomes a no-op (Arabic has no letter case), and the type scale gets
  its own sizes and line-heights.
- **Numerals stay Latin.** `Intl.NumberFormat("ar-SA-u-nu-latn")` — Gulf corporate
  and legal documents use Latin digits, not Arabic-Indic.

Switching language preserves the current path, including deep links to an asset.

---

## Motion

Built against [Emil Kowalski's animation standards](https://github.com/emilkowalski/skills)
and Apple's *Designing Fluid Interfaces*, not by taste alone.

- **Custom curves, not the browser's.** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  and `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` override Tailwind's defaults, so
  every `ease-out` in the codebase inherits the strong curve. There is no `ease-in`
  anywhere: it delays the exact moment the user is watching.
- **`transform`, `opacity` and `clip-path` only.** Nothing animates a layout property.
  The gallery progress bar uses `scaleX` with a direction-aware `transform-origin`
  rather than `width`.
- **Press feedback on everything pressable** — `scale(0.97)` at 160ms, so the interface
  visibly hears the user.
- **Hover motion is gated** behind `@media (hover: hover) and (pointer: fine)`; touch
  devices fire `:hover` on tap.
- **Durations are budgeted.** Hover and colour changes 200ms, UI transitions under
  300ms; only the marketing scroll reveals run longer.
- **Reveals fire once** and are staggered 60–70ms. Display headlines rise out of their
  own mask; imagery is uncovered by a clip-path wipe rather than faded up.
- **The hero drifts on a scroll-driven timeline** (`animation-timeline: view()`), so
  there is no scroll listener and it stays smooth while the page is still fetching.
  Browsers without support get a static frame.
- **Reduced motion is gentler, not zero** — opacity survives, travel and parallax do
  not. Verified to settle fully visible in both states.

Two traps worth recording:

- **`clip-path` on an observed element deadlocks `IntersectionObserver`.** A target that
  starts at `inset(0 0 100% 0)` reports itself as not intersecting, so it can never
  trigger the reveal that would uncover it. `RevealClip` observes an unclipped wrapper
  and clips an inner layer.
- **The locale proxy must skip anything with a file extension.** An allow-list matcher
  (`?!api|_next|images|favicon.ico|…`) silently redirected `/icon.svg` to
  `/en/icon.svg`, which 404s — and would do the same to every static file added later.
  The matcher now excludes any path containing a dot.

---

## Market credibility

The content is written for institutional readers in Saudi Arabia and the UAE and
references the systems a real counterparty would ask about:

**Saudi Arabia** — Ejar (rental contract registration), Watheeq (digital sale
contracts), the Wafi off-plan programme, REGA supervision, the FAL brokerage licence,
Taqeem-accredited valuation to RICS Red Book standard, ZATCA Fatoora Phase 2
e-invoicing, MODON industrial allocations, industrial *usufruct* tenure.

**UAE** — Ejari and Tawtheeq registration, Oqood, the Dubai Land Department, RERA,
DIFC freehold and jurisdiction, Estidama Pearl ratings.

Asset records carry the metrics an institutional buyer actually underwrites: WAULT,
net initial yield, occupancy, tenure type, service charge basis, escrow status.

---

## Structure

```
src/
  app/
    [locale]/                 # the root layout — sets lang + dir per locale
      page.tsx                # home
      portfolio/page.tsx      # filterable grid
      portfolio/[slug]/       # asset detail: gallery, key details, enquiry
      about/  contact/
      not-found.tsx
    api/inquiry/route.ts      # demo endpoint — validates, stores nothing
    sitemap.ts  robots.ts
  components/                 # site chrome, ui primitives, page sections
  data/properties.ts          # 12 bilingual assets + taxonomy + image prompts
  data/siteImages.ts          # non-property image slots
  i18n/                       # config, dictionaries (en / ar), helpers
  lib/                        # site constants, locale-aware formatting
  proxy.ts                    # locale redirect (Next 16 replacement for middleware)
```

All copy lives in `src/i18n/dictionaries/`. `ar.ts` is typed as `Dictionary`
(`typeof en`), so a missing or renamed Arabic key is a compile error, not a silent
English fallback.

---

## Images

45 slots. Each one's generation prompt lives beside the data it illustrates
(`properties.ts`, `siteImages.ts`) — the brief sits next to the thing it fills.

```bash
npm run placeholders     # palette-drawn placeholder PNGs (pure Node, zlib only)
npm run image-prompts    # human-readable brief: IMAGE_PROMPTS.md + image-queue.json

npm run images:queue     # build images/prompts.json for the chatgpt-images skill
npm run images:generate  # run the queue → images/generated/
npm run images:adopt     # review, then -- --apply to overwrite public/images
```

**Placeholders first.** Before any real photography existed, every slot held a
generated PNG at the correct aspect ratio, drawn from the site palette. Layout,
weight and proportion were validated against those.

**Generation stages, then adopts.** The queue writes to `images/generated/`, never
straight over `public/images`. A bad frame gets deleted and re-queued; the
placeholder survives until you approve. Filenames and extensions already match the
final assets, so adopting changes no application code.

One conversation per property, deliberately: the three frames of a building are
generated in a single thread so they come back looking like the same building.
Every prompt carries a strict house-style block — warm earth palette, explicit
`NO navy / NO gold / NO brass`, no text, no people — plus per-slot framing.

---

## SEO & performance

- Static generation for all 38 pages; `generateStaticParams` over locale × slug.
- Per-locale metadata with `alternates.languages` and `x-default`, plus
  `hreflang`-correct sitemap entries.
- JSON-LD: `RealEstateAgent` on the home page, `Place` on each asset.
- `next/image` throughout with explicit `sizes`, `priority` on above-fold frames.
- Semantic landmarks, skip link, visible focus rings, `aria-current` on the active
  nav item, labelled form fields with inline error messaging.
- All motion is CSS and disabled wholesale under `prefers-reduced-motion`.

---

## Deploying to Vercel

Import the repository — no configuration needed beyond one variable:

```
NEXT_PUBLIC_SITE_URL = https://your-domain.example
```

It makes canonical URLs, the sitemap and the Open Graph card resolve absolutely
instead of falling back to the placeholder origin.

Locale detection reads `x-vercel-ip-country`, which Vercel injects at the edge and
which cannot be spoofed by a client — so the geography branch is inert locally and
only takes effect once deployed.
