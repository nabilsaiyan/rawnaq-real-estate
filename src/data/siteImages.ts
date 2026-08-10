/**
 * Non-property imagery. Paths are the single source of truth — components
 * import from here, so re-generating a frame means dropping a file with the
 * same name into public/images/site and changing nothing else.
 *
 * Each entry carries the generation prompt it was written for, so the brief
 * lives next to the slot it fills.
 */
export const siteImages = {
  hero: {
    src: "/images/site/hero-riyadh-tower.webp",
    prompt:
      "Editorial architectural photograph of a Grade A office tower in Riyadh at deep blue-hour dusk, composed for a TALL VERTICAL CROP. Low three-quarter angle looking up the corner of the tower so it rises through the frame; the full crown of the building is inside the frame with generous empty sky above it in the top third. Facade of bronze-tinted glazing between deep vertical limestone fins in warm bone tones, interior floors glowing warm amber. A low burnt-clay stone garden wall and lit date palms across the base. Deep pine-green sky graduating to warm clay at the horizon. Absolutely no navy and no gold. No people, no legible signage or branding. Calm, institutional, expensive. Ultra-sharp, tilt-shift corrected verticals, 24mm, high dynamic range."
  },
  aboutPartners: {
    src: "/images/site/about-partners-room.webp",
    prompt:
      "Editorial interior photograph, wide 21:9 crop, of a partners' meeting room in a premium institutional real estate firm. Long solid oak table, deep pine-green leather chairs, a monolithic bone limestone wall, one burnt-clay woven textile panel, tall windows with linen sheers diffusing strong daylight, a low shelf of bound documents. Empty of people. Architectural Digest quality, warm earth palette of bone, clay and deep green, no gold, no navy, no glass-and-chrome corporate cliché.",
  },
  contactAerial: {
    src: "/images/site/contact-riyadh-aerial.webp",
    prompt:
      "High aerial photograph, wide 21:9 crop, of the Riyadh business district along King Fahd Road at dusk. Dense towers in warm bone and sand tones, long shadows, ribbon of road with light trails, deep pine-green sky graduating to burnt clay at the horizon, faint desert haze. No text overlays, no logos. Restrained editorial colour grade in the same bone / clay / deep-green palette. Sharp, cinematic, calm.",
  },
  ctaConsultation: {
    src: "/images/site/cta-consultation.webp",
    prompt:
      "Editorial still-life photograph, vertical 4:5 crop, of an institutional portfolio review in progress: a bone limestone table edge, a fanned asset schedule and a lease summary printed on warm off-white paper, a deep pine-green folio, a burnt-clay ceramic cup, a fountain pen, raking late-afternoon light casting long soft shadows. No faces, no hands, no legible text on the documents, no branding. Warm earth palette, quiet and expensive, shallow depth of field.",
  },
  /* The four asset-class cards on the home page. These were briefly pointed at
     property photographs, which put the same three frames on the page twice —
     once as a category, once as a featured asset. Each class gets its own. */
  categoryOffice: {
    src: "/images/site/category-office.webp",
    prompt:
      "Editorial architectural photograph of a Grade A office district in Riyadh at late afternoon: two bone-limestone office towers with deep vertical fins seen across a landscaped plaza, long shadows, mature ghaf trees, a reflecting channel. Deep pine-green sky, warm clay light on the stone. No people, no signage. Wide 35mm, institutional and calm.",
  },
  categoryMixed: {
    src: "/images/site/category-mixed.webp",
    prompt:
      "Editorial architectural photograph of a contemporary Gulf mixed-use block at golden hour, seen from across the street: retail glazing at ground level, residential and office floors above stepping back with planted terraces, precast bone stone with deep geometric mashrabiya screens, burnt-clay fabric awnings, date palms along the pavement. No people, no legible branding. Wide 28mm, warm earth palette.",
  },
  categoryIndustrial: {
    src: "/images/site/category-industrial.webp",
    prompt:
      "Aerial editorial photograph of a modern logistics estate in the Saudi desert at first light: several long warehouse units with deep pine-green roofs and bone metal walls, wide concrete yards, trailer bays, a highway corridor along one edge, ochre desert ground and low scrub. Clean geometric composition, long shadows, warm earth palette, no text.",
  },
  categoryRetail: {
    src: "/images/site/category-retail.webp",
    prompt:
      "Editorial photograph of a premium open-air retail and hospitality quarter at dusk: bush-hammered bone limestone facades, deep pine-green steel canopies, warm-lit shopfronts, a wide stone-paved promenade with burnt-clay planters and olive trees, a shallow water channel reflecting the light. No people, no legible signage. Wide 28mm, upscale and calm.",
  },
  /* Social card. Composed for a 1.91:1 crop, so the subject sits in a wide
     central band with room for the platform's own chrome top and bottom. */
  ogDefault: {
    src: "/images/site/og-default.webp",
    prompt:
      "Wide editorial architectural photograph of the Riyadh skyline at blue-hour dusk, shot long from across the city: bone and sand-toned towers catching the last warm light, deep pine-green sky above, a band of burnt-clay glow at the horizon, faint desert haze. Composed for a very wide crop with the skyline across the central third and clean empty sky above. No text, no logos, no people. Cinematic, restrained, warm earth palette.",
  },
} as const;
