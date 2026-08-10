#!/usr/bin/env node
/**
 * Promotes reviewed generations from images/generated/ into public/images/,
 * converting each PNG to WebP on the way.
 *
 * Kept as a separate, explicit step: the generation queue writes PNGs to a
 * staging directory so a bad frame can be deleted and re-queued. Once a file
 * lands in public/images the placeholder is gone, and the queue's resume logic
 * would treat that slot as done.
 *
 *   node scripts/adopt-images.mjs             # report only
 *   node scripts/adopt-images.mjs --apply     # convert + write into public/images
 *   node scripts/adopt-images.mjs --apply --no-webp   # copy the PNGs as-is
 */

import { readdir, copyFile, stat, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { toWebp, hasCwebp } from "./lib/webp.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const staging = join(root, "images/generated");
const target = join(root, "public/images");
const apply = process.argv.includes("--apply");
const webp = !process.argv.includes("--no-webp");

if (!existsSync(staging)) {
  console.error("Nothing staged — run the generation queue first.");
  process.exit(1);
}

if (apply && webp && !(await hasCwebp())) {
  console.error("cwebp not found — install it with `brew install webp`, or pass --no-webp.");
  process.exit(1);
}

async function walk(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(full)));
    else if (entry.name.endsWith(".png")) found.push(full);
  }
  return found.sort();
}

const files = await walk(staging);
if (!files.length) {
  console.error("Nothing staged — run the generation queue first.");
  process.exit(1);
}

let adopted = 0;
let before = 0;
let after = 0;

for (const file of files) {
  const rel = relative(staging, file);
  const destination = join(target, webp ? rel.replace(/\.png$/, ".webp") : rel);
  const source = await stat(file);
  before += source.size;

  if (!existsSync(dirname(destination))) {
    console.error(`  ✗ ${rel} — no matching slot in public/images`);
    continue;
  }

  if (!apply) {
    console.log(`  · ${rel}  (${(source.size / 1024 / 1024).toFixed(1)} MB)`);
    continue;
  }

  if (webp) await toWebp(file, destination);
  else await copyFile(file, destination);

  // The placeholder it replaces carried the old extension; leaving it behind
  // would ship an unreferenced 25 kB file per slot.
  const stale = join(target, rel);
  if (webp && existsSync(stale)) await unlink(stale);

  const written = await stat(destination);
  after += written.size;
  adopted++;
  console.log(
    `  → ${relative(target, destination)}  ${(source.size / 1024 / 1024).toFixed(1)} MB → ${(written.size / 1024).toFixed(0)} kB`,
  );
}

if (apply) {
  console.log(
    `\n${adopted}/${files.length} adopted into public/images — ` +
      `${(before / 1024 / 1024).toFixed(0)} MB → ${(after / 1024 / 1024).toFixed(1)} MB.`,
  );
} else {
  console.log(`\n${files.length} staged. Re-run with --apply to write them into public/images.`);
}
