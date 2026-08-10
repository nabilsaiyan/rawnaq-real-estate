#!/usr/bin/env node
/**
 * Placeholder image generator.
 *
 * Writes real PNGs (pure Node — zlib only, no dependencies) into public/images
 * using the Rawnaq palette, so the layout can be validated at true aspect ratio
 * and true file weight before any photography exists.
 *
 * Filenames match the final asset names exactly, so a placeholder and a real
 * frame occupy the same slot and no application code changes between them.
 *
 *   node scripts/generate-placeholders.mjs
 */

import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/* -------------------------------------------------------------------------- */
/* PNG encoder                                                                 */
/* -------------------------------------------------------------------------- */

const crcTable = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typeAndData = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typeAndData));
  return Buffer.concat([length, typeAndData, crc]);
}

function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // colour type: truecolour
  ihdr[10] = 0; // deflate
  ihdr[11] = 0; // adaptive filtering
  ihdr[12] = 0; // no interlace

  // One filter byte (0 = None) per scanline.
  const raw = Buffer.alloc(height * (1 + width * 3));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 3);
    raw[rowStart] = 0;
    rgb.copy(raw, rowStart + 1, y * width * 3, (y + 1) * width * 3);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* -------------------------------------------------------------------------- */
/* Palette                                                                     */
/* -------------------------------------------------------------------------- */

const hex = (value) => [
  parseInt(value.slice(1, 3), 16),
  parseInt(value.slice(3, 5), 16),
  parseInt(value.slice(5, 7), 16),
];

const palette = {
  pine: hex("#17301F"),
  pineDeep: hex("#0D1E14"),
  pineLight: hex("#24462F"),
  moss: hex("#3F5A45"),
  clay: hex("#C0562F"),
  clayDeep: hex("#98401F"),
  bone: hex("#F1EDE4"),
  paper: hex("#FAF8F2"),
  limestone: hex("#E0D8C8"),
  limestoneDeep: hex("#CFC4AE"),
  ink: hex("#111611"),
  inkSoft: hex("#2A3128"),
  sage: hex("#8FA087"),
};

/** Gradient pairs, plus the ink colour that stays legible on each. */
const variants = [
  { from: palette.pine, to: palette.pineDeep, text: palette.sage, rule: palette.clay },
  { from: palette.limestone, to: palette.limestoneDeep, text: palette.inkSoft, rule: palette.clay },
  { from: palette.clay, to: palette.clayDeep, text: palette.bone, rule: palette.bone },
  { from: palette.moss, to: palette.pine, text: palette.bone, rule: palette.clay },
  { from: palette.bone, to: palette.limestone, text: palette.inkSoft, rule: palette.clay },
  { from: palette.inkSoft, to: palette.pine, text: palette.limestone, rule: palette.clay },
];

const mix = (a, b, t) => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

/* -------------------------------------------------------------------------- */
/* 5x7 bitmap font — enough to label each frame                                */
/* -------------------------------------------------------------------------- */

const font = {
  A: [0x0e, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  B: [0x1e, 0x11, 0x11, 0x1e, 0x11, 0x11, 0x1e],
  C: [0x0e, 0x11, 0x10, 0x10, 0x10, 0x11, 0x0e],
  D: [0x1e, 0x11, 0x11, 0x11, 0x11, 0x11, 0x1e],
  E: [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x1f],
  F: [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x10],
  G: [0x0e, 0x11, 0x10, 0x17, 0x11, 0x11, 0x0f],
  H: [0x11, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  I: [0x0e, 0x04, 0x04, 0x04, 0x04, 0x04, 0x0e],
  J: [0x07, 0x02, 0x02, 0x02, 0x02, 0x12, 0x0c],
  K: [0x11, 0x12, 0x14, 0x18, 0x14, 0x12, 0x11],
  L: [0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x1f],
  M: [0x11, 0x1b, 0x15, 0x15, 0x11, 0x11, 0x11],
  N: [0x11, 0x19, 0x15, 0x13, 0x11, 0x11, 0x11],
  O: [0x0e, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  P: [0x1e, 0x11, 0x11, 0x1e, 0x10, 0x10, 0x10],
  Q: [0x0e, 0x11, 0x11, 0x11, 0x15, 0x12, 0x0d],
  R: [0x1e, 0x11, 0x11, 0x1e, 0x14, 0x12, 0x11],
  S: [0x0f, 0x10, 0x10, 0x0e, 0x01, 0x01, 0x1e],
  T: [0x1f, 0x04, 0x04, 0x04, 0x04, 0x04, 0x04],
  U: [0x11, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  V: [0x11, 0x11, 0x11, 0x11, 0x11, 0x0a, 0x04],
  W: [0x11, 0x11, 0x11, 0x15, 0x15, 0x1b, 0x11],
  X: [0x11, 0x11, 0x0a, 0x04, 0x0a, 0x11, 0x11],
  Y: [0x11, 0x11, 0x0a, 0x04, 0x04, 0x04, 0x04],
  Z: [0x1f, 0x01, 0x02, 0x04, 0x08, 0x10, 0x1f],
  0: [0x0e, 0x11, 0x13, 0x15, 0x19, 0x11, 0x0e],
  1: [0x04, 0x0c, 0x04, 0x04, 0x04, 0x04, 0x0e],
  2: [0x0e, 0x11, 0x01, 0x02, 0x04, 0x08, 0x1f],
  3: [0x1f, 0x02, 0x04, 0x02, 0x01, 0x11, 0x0e],
  4: [0x02, 0x06, 0x0a, 0x12, 0x1f, 0x02, 0x02],
  5: [0x1f, 0x10, 0x1e, 0x01, 0x01, 0x11, 0x0e],
  6: [0x06, 0x08, 0x10, 0x1e, 0x11, 0x11, 0x0e],
  7: [0x1f, 0x01, 0x02, 0x04, 0x08, 0x08, 0x08],
  8: [0x0e, 0x11, 0x11, 0x0e, 0x11, 0x11, 0x0e],
  9: [0x0e, 0x11, 0x11, 0x0f, 0x01, 0x02, 0x0c],
  "-": [0x00, 0x00, 0x00, 0x1f, 0x00, 0x00, 0x00],
  "/": [0x01, 0x02, 0x02, 0x04, 0x08, 0x08, 0x10],
  ".": [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x04],
  " ": [0, 0, 0, 0, 0, 0, 0],
};

/* -------------------------------------------------------------------------- */
/* Frame composition                                                           */
/* -------------------------------------------------------------------------- */

function render({ width, height, variant, label, sublabel }) {
  const { from, to, text, rule } = variants[variant % variants.length];
  const buffer = Buffer.alloc(width * height * 3);

  const set = (x, y, rgb) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const i = (y * width + x) * 3;
    buffer[i] = rgb[0];
    buffer[i + 1] = rgb[1];
    buffer[i + 2] = rgb[2];
  };

  // Base: diagonal-biased gradient so large flat fields do not look synthetic.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const t = (y / height) * 0.82 + (x / width) * 0.18;
      set(x, y, mix(from, to, Math.min(1, t)));
    }
  }

  // Najdi parapet silhouette across the lower third.
  const merlons = 7;
  const period = width / merlons;
  const amplitude = height * 0.14;
  const baseline = height * 0.72;

  for (let x = 0; x < width; x++) {
    const local = (x % period) / period;
    const peak = amplitude * (1 - Math.abs(local * 2 - 1));
    const top = baseline - peak;
    for (let y = Math.floor(top); y < height; y++) {
      const i = (y * width + x) * 3;
      const current = [buffer[i], buffer[i + 1], buffer[i + 2]];
      set(x, y, mix(current, palette.pineDeep, 0.42));
    }
  }

  // Accent rule at the reading start.
  const ruleY = Math.round(height * 0.5);
  const ruleW = Math.round(width * 0.16);
  const ruleH = Math.max(3, Math.round(height * 0.006));
  const margin = Math.round(width * 0.055);
  for (let y = ruleY; y < ruleY + ruleH; y++) {
    for (let x = margin; x < margin + ruleW; x++) set(x, y, rule);
  }

  // Labels
  const scale = Math.max(2, Math.round(width / 190));
  drawText(set, label, margin, Math.round(height * 0.5) - scale * 16, scale, text);
  if (sublabel) {
    drawText(
      set,
      sublabel,
      margin,
      Math.round(height * 0.5) + ruleH + scale * 6,
      Math.max(2, Math.round(scale * 0.62)),
      text,
    );
  }

  return encodePng(width, height, buffer);
}

function drawText(set, value, originX, originY, scale, colour) {
  let cursor = originX;
  for (const character of value.toUpperCase()) {
    const glyph = font[character] ?? font[" "];
    for (let row = 0; row < 7; row++) {
      for (let column = 0; column < 5; column++) {
        if ((glyph[row] >> (4 - column)) & 1) {
          for (let dy = 0; dy < scale; dy++) {
            for (let dx = 0; dx < scale; dx++) {
              set(cursor + column * scale + dx, originY + row * scale + dy, colour);
            }
          }
        }
      }
    }
    cursor += 6 * scale;
  }
}

/* -------------------------------------------------------------------------- */
/* Manifest                                                                    */
/* -------------------------------------------------------------------------- */

const siteImages = [
  { path: "site/hero-riyadh-tower.webp", width: 1200, height: 1600, label: "Hero", sublabel: "Riyadh tower / dusk" },
  { path: "site/about-partners-room.webp", width: 2100, height: 900, label: "About", sublabel: "Partners room" },
  { path: "site/contact-riyadh-aerial.webp", width: 2100, height: 900, label: "Contact", sublabel: "Riyadh aerial" },
  { path: "site/cta-consultation.webp", width: 1200, height: 1500, label: "Consult", sublabel: "Portfolio review" },
];

const assetSlugs = [
  "olaya-financial-tower",
  "rawdah-mixed-use-quarter",
  "sudair-logistics-park",
  "khobar-waterfront-retail",
  "difc-gate-annexe",
  "dhahran-techno-campus",
  "jeddah-cold-chain-terminal",
  "malqa-boulevard-retail",
  "yas-commercial-pavilion",
  "riyadh-north-distribution-hub",
  "corniche-hospitality-block",
  "qiddiya-gateway-offices",
];

const assetImages = assetSlugs.flatMap((slug, assetIndex) =>
  [1, 2, 3].map((frame) => ({
    path: `assets/${slug}-0${frame}.webp`,
    width: 1600,
    height: 1000,
    label: slug.split("-")[0],
    sublabel: `${slug} / 0${frame}`,
    variant: assetIndex + frame,
  })),
);

const manifest = [...siteImages, ...assetImages];

let bytes = 0;
for (const [index, entry] of manifest.entries()) {
  const target = join(root, "public/images", entry.path);
  mkdirSync(dirname(target), { recursive: true });
  const png = render({
    width: entry.width,
    height: entry.height,
    variant: entry.variant ?? index,
    label: entry.label,
    sublabel: entry.sublabel,
  });
  // The app references .webp; the encoder here only writes PNG, so each frame
  // is converted on the way out and the intermediate removed.
  const intermediate = `${target}.png`;
  writeFileSync(intermediate, png);
  try {
    execFileSync("cwebp", ["-q", "88", "-m", "6", intermediate, "-o", target], { stdio: "ignore" });
  } catch {
    console.error("cwebp not found — install it with `brew install webp`.");
    process.exit(1);
  }
  unlinkSync(intermediate);
  bytes += png.length;
}

console.log(
  `Wrote ${manifest.length} placeholder PNGs (${(bytes / 1024 / 1024).toFixed(2)} MB) to public/images`,
);
