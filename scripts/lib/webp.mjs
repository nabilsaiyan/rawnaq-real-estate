import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileP = promisify(execFile);

/**
 * PNG → WebP via `cwebp`.
 *
 * Photographs are stored as WebP, not PNG: the generated frames land as 2.2 MB
 * PNGs, and the same frame at q85 is ~150 kB with no visible difference at web
 * scale. Across 40 slots that is 97 MB versus 6 MB in the repository, and a
 * much smaller source for `next/image` to optimise on the fly.
 */
export async function toWebp(source, destination, quality = 85) {
  try {
    await execFileP("cwebp", ["-q", String(quality), "-m", "6", source, "-o", destination]);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(
        "cwebp not found — install it with `brew install webp`, or keep the PNGs by passing --no-webp",
      );
    }
    throw error;
  }
}

export async function hasCwebp() {
  try {
    await execFileP("cwebp", ["-version"]);
    return true;
  } catch {
    return false;
  }
}
