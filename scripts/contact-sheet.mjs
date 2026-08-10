#!/usr/bin/env node
/**
 * Builds labelled contact sheets from a directory of generated images, so a
 * batch can be reviewed in a handful of frames instead of one at a time.
 *
 * No image dependency: `sips` (macOS) downscales each frame to BMP — a header
 * trivial enough to decode in twenty lines — and the shared PNG writer emits
 * the sheet. The same trick the generation skill uses for perceptual hashing.
 *
 *   node scripts/contact-sheet.mjs [--dir images/generated] [--cols 3] [--rows 3]
 */

import { execFile } from "node:child_process";
import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { promisify } from "node:util";
import { join, dirname, relative, basename, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

import { encodePng, drawText } from "./lib/png.mjs";

const execFileP = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

const dirArg = arg("dir", "images/generated");
const dir = isAbsolute(dirArg) ? dirArg : join(root, dirArg);
const cols = Number(arg("cols", 3));
const rows = Number(arg("rows", 3));
const CELL_W = 460;
const GUTTER = 14;
const LABEL_H = 26;

const BG = [24, 27, 22];
const LABEL = [214, 208, 192];

async function walk(directory) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(full)));
    else if (/\.png$/i.test(entry.name)) found.push(full);
  }
  return found.sort();
}

/** Downscale to a fixed width via sips, then decode the BMP it writes. */
async function thumbnail(file, width) {
  const stem = join(tmpdir(), `sheet-${Math.random().toString(36).slice(2)}`);
  try {
    await execFileP("sips", [
      "-s", "format", "bmp",
      "--resampleWidth", String(width),
      file, "--out", `${stem}.bmp`,
    ]);
    const bmp = await readFile(`${stem}.bmp`);
    const offset = bmp.readUInt32LE(10);
    const w = bmp.readInt32LE(18);
    const rawH = bmp.readInt32LE(22);
    const h = Math.abs(rawH);
    const bpp = bmp.readUInt16LE(28) / 8;
    const stride = Math.ceil((w * bpp) / 4) * 4;
    // A positive height means the rows are stored bottom-up.
    const bottomUp = rawH > 0;

    const rgb = Buffer.alloc(w * h * 3);
    for (let y = 0; y < h; y++) {
      const sourceRow = bottomUp ? h - 1 - y : y;
      for (let x = 0; x < w; x++) {
        const i = offset + sourceRow * stride + x * bpp;
        const o = (y * w + x) * 3;
        rgb[o] = bmp[i + 2]; // BMP stores BGR
        rgb[o + 1] = bmp[i + 1];
        rgb[o + 2] = bmp[i];
      }
    }
    return { rgb, width: w, height: h };
  } finally {
    await rm(`${stem}.bmp`, { force: true });
  }
}

const files = await walk(dir);
if (!files.length) {
  console.error(`No PNGs under ${relative(root, dir)}`);
  process.exit(1);
}

const outDir = join(root, "images/sheets");
await mkdir(outDir, { recursive: true });
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const perSheet = cols * rows;
const sheets = Math.ceil(files.length / perSheet);

for (let s = 0; s < sheets; s++) {
  const batch = files.slice(s * perSheet, (s + 1) * perSheet);
  const thumbs = await Promise.all(batch.map((f) => thumbnail(f, CELL_W)));
  const cellH = Math.max(...thumbs.map((t) => t.height));

  const width = cols * CELL_W + (cols + 1) * GUTTER;
  const height = rows * (cellH + LABEL_H) + (rows + 1) * GUTTER;
  const canvas = Buffer.alloc(width * height * 3);
  for (let i = 0; i < width * height; i++) {
    canvas[i * 3] = BG[0];
    canvas[i * 3 + 1] = BG[1];
    canvas[i * 3 + 2] = BG[2];
  }

  const set = (x, y, rgb) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const i = (y * width + x) * 3;
    canvas[i] = rgb[0];
    canvas[i + 1] = rgb[1];
    canvas[i + 2] = rgb[2];
  };

  thumbs.forEach((thumb, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const originX = GUTTER + col * (CELL_W + GUTTER);
    const originY = GUTTER + row * (cellH + LABEL_H + GUTTER);

    for (let y = 0; y < thumb.height; y++) {
      for (let x = 0; x < thumb.width; x++) {
        const o = (y * thumb.width + x) * 3;
        set(originX + x, originY + y, [thumb.rgb[o], thumb.rgb[o + 1], thumb.rgb[o + 2]]);
      }
    }

    const name = basename(batch[index], ".png").slice(0, 34);
    drawText(set, name, originX, originY + thumb.height + 8, 2, LABEL);
  });

  const file = join(outDir, `sheet-${String(s + 1).padStart(2, "0")}.png`);
  await writeFile(file, encodePng(width, height, canvas));
  console.log(`${relative(root, file)} — ${batch.length} frames, ${width}×${height}`);
}

console.log(`\n${files.length} frames across ${sheets} sheet(s).`);
