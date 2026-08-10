#!/usr/bin/env node
/**
 * Exports every image slot in the site — path, aspect ratio and generation
 * prompt — as both a JSON queue and a readable markdown brief.
 *
 * The prompts live beside the data they illustrate (src/data/properties.ts and
 * src/data/siteImages.ts); this script is the only place that flattens them.
 * Node reads the TypeScript sources directly via native type stripping.
 *
 *   node scripts/export-image-prompts.mjs
 *
 * Writes: image-queue.json, IMAGE_PROMPTS.md
 */

import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const { properties } = await import("../src/data/properties.ts");
const { siteImages } = await import("../src/data/siteImages.ts");

const STYLE_NOTE =
  "House style for every frame: warm earth palette only — bone limestone, burnt clay/terracotta, deep pine green, sage. Explicitly no navy blue and no gold. No people, no legible signage or branding, no text. Institutional, calm, expensive. Editorial architectural photography unless the prompt says render.";

const queue = [];

for (const [key, image] of Object.entries(siteImages)) {
  queue.push({
    id: `site-${key}`,
    file: `public${image.src}`,
    aspect: image.src.includes("hero")
      ? "3:4"
      : image.src.includes("cta")
        ? "4:5"
        : "21:9",
    prompt: `${image.prompt}\n\n${STYLE_NOTE}`,
  });
}

for (const property of properties) {
  for (const [index, image] of property.images.entries()) {
    queue.push({
      id: `${property.slug}-0${index + 1}`,
      file: `public${image.src}`,
      aspect: "16:10",
      asset: property.name.en,
      alt: image.alt.en,
      prompt: `${image.prompt}\n\n${STYLE_NOTE}`,
    });
  }
}

writeFileSync(join(root, "image-queue.json"), JSON.stringify(queue, null, 2));

const markdown = [
  "# Rawnaq — image generation brief",
  "",
  `${queue.length} images. Every file below currently holds a generated placeholder PNG.`,
  "Replacing a placeholder means writing the real image to the same path — no code changes.",
  "",
  "## House style",
  "",
  STYLE_NOTE,
  "",
  ...queue.map((item) =>
    [
      `## ${item.id}`,
      "",
      `- **File:** \`${item.file}\``,
      `- **Aspect:** ${item.aspect}`,
      ...(item.asset ? [`- **Asset:** ${item.asset}`] : []),
      "",
      "```",
      item.prompt,
      "```",
      "",
    ].join("\n"),
  ),
].join("\n");

writeFileSync(join(root, "IMAGE_PROMPTS.md"), markdown);

console.log(
  `Exported ${queue.length} image prompts to image-queue.json and IMAGE_PROMPTS.md`,
);
