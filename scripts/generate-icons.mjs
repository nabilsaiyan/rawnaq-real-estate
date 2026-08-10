#!/usr/bin/env node
/**
 * Rasterises the Rawnaq mark (the Najdi parapet) to a PNG touch icon.
 *
 * Apple's touch icon is not reliably served from SVG, and a home-screen icon
 * that falls back to a screenshot looks careless. Drawn with the same
 * dependency-free PNG writer the placeholders use — the mark is a polygon, so
 * a scanline fill is the whole job.
 *
 *   node scripts/generate-icons.mjs
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { encodePng } from "./lib/png.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SIZE = 180;
const BONE = [241, 237, 228];
const CLAY = [192, 86, 47];

/** The mark, in a 24x24 space: base line, two merlons, back to the base. */
const outline = [
  [3, 21], [3, 10.6], [7.2, 3.6], [11.4, 10.6], [15.6, 3.6], [19.8, 10.6], [19.8, 21],
];

const inside = (x, y, poly) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

/** Distance from a point to the polygon's edges, for the stroke. */
const edgeDistance = (x, y, poly) => {
  let best = Infinity;
  for (let i = 0; i < poly.length - 1; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[i + 1];
    const dx = x2 - x1, dy = y2 - y1;
    const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
    best = Math.min(best, Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy)));
  }
  // The base line closes the shape.
  best = Math.min(best, Math.abs(y - 21) + (x < 3 || x > 19.8 ? 99 : 0));
  return best;
};

const buffer = Buffer.alloc(SIZE * SIZE * 3);
const scale = 24 / SIZE;
const SS = 3; // supersample for clean edges

for (let py = 0; py < SIZE; py++) {
  for (let px = 0; px < SIZE; px++) {
    let fill = 0, stroke = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const x = (px + (sx + 0.5) / SS) * scale;
        const y = (py + (sy + 0.5) / SS) * scale;
        if (inside(x, y, outline)) fill++;
        if (edgeDistance(x, y, outline) < 0.9) stroke++;
      }
    }
    const n = SS * SS;
    const a = Math.min(1, stroke / n + (fill / n) * 0.16);
    const i = (py * SIZE + px) * 3;
    for (let c = 0; c < 3; c++) {
      buffer[i + c] = Math.round(BONE[c] + (CLAY[c] - BONE[c]) * a);
    }
  }
}

const target = join(root, "public/apple-icon.png");
writeFileSync(target, encodePng(SIZE, SIZE, buffer));
console.log(`public/apple-icon.png — ${SIZE}x${SIZE}`);
