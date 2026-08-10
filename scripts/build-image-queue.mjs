#!/usr/bin/env node
/**
 * Converts the site's image slots into the queue format the
 * `chatgpt-images` skill expects (images/prompts.json).
 *
 * One "produit" per property, deliberately: the skill opens a fresh
 * conversation per produit and keeps it for that produit's images, so the three
 * frames of a building are generated in one thread and come back looking like
 * the same building. Site images get one produit each — they share no scene, so
 * they gain nothing from a shared thread and would only crowd its memory.
 *
 * Nothing here declares a `source`: these are pure text-to-image slots, not
 * restyled client photos.
 *
 *   node scripts/build-image-queue.mjs
 */

import { writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const { properties } = await import("../src/data/properties.ts");
const { siteImages } = await import("../src/data/siteImages.ts");

/** ChatGPT renders 2:3, 1:1 or 3:2. Everything else is cropped by object-cover. */
const framing = {
  "3:4": "PORTRAIT 2:3.",
  "4:5": "PORTRAIT 2:3.",
  "16:10": "LANDSCAPE 3:2.",
  "1.91:1": "LANDSCAPE 3:2. Compose for a wide central band — the top and bottom eighths will be cropped away, so keep the subject clear of them.",
  "21:9": "LANDSCAPE 3:2. Compose for a wide central band — the top and bottom sixths will be cropped away, so keep the subject clear of them.",
};

const HOUSE = `PALETTE — strict. Warm earth only: bone limestone, burnt clay terracotta, deep pine green, sage. NO navy blue anywhere. NO gold, NO brass, NO champagne metallics. This is the single most important constraint.
NEVER RENDER — no text, no lettering, no signage, no logos, no watermarks, no people, no caption bands, no borders, no UI overlays.
FEEL — institutional, calm, expensive, restrained. Editorial architectural photography, full-frame, high dynamic range, natural light.`;

const compose = (prompt, aspect) =>
  `${prompt}\n\nFRAMING — ${framing[aspect] ?? "LANDSCAPE 3:2."}\n\n${HOUSE}`;

const produits = [];
let id = 0;
const next = () => String(++id).padStart(2, "0");

for (const [key, image] of Object.entries(siteImages)) {
  const aspect =
    key === "hero" ? "3:4"
    : key === "ctaConsultation" ? "4:5"
    : key.startsWith("category") ? "16:10"
    : key === "ogDefault" ? "1.91:1"
    : "21:9";
  const file = image.src.replace("/images/", "").replace(/\.(png|webp|jpe?g)$/, "");
  produits.push({
    id: next(),
    nom: `Site — ${key}`,
    dossier: "site",
    images: [
      {
        fichier: file,
        role: "principale",
        sujet: `${key} (${aspect})`,
        prompt: compose(image.prompt, aspect),
      },
    ],
  });
}

for (const property of properties) {
  produits.push({
    id: next(),
    nom: property.name.en,
    dossier: property.slug,
    images: property.images.map((image, index) => ({
      fichier: image.src.replace("/images/", "").replace(/\.(png|webp|jpe?g)$/, ""),
      role: index === 0 ? "principale" : "declinaison",
      sujet: image.alt.en,
      prompt: compose(image.prompt, "16:10"),
    })),
  });
}

const queue = { sortie: "images/generated", produits };

await mkdir(join(root, "images"), { recursive: true });
await mkdir(join(root, "images/generated/site"), { recursive: true });
await mkdir(join(root, "images/generated/assets"), { recursive: true });
await writeFile(
  join(root, "images/prompts.json"),
  JSON.stringify(queue, null, 2),
);

const count = produits.reduce((n, p) => n + p.images.length, 0);
console.log(
  `images/prompts.json — ${produits.length} produits, ${count} images.\n` +
    `Output staged to images/generated/ (placeholders in public/images stay untouched until adopted).`,
);
