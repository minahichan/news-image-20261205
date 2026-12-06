// main.ts — entry program for the make.fun news-image-20261205 bounty.
//
// Copies the front-page image "THE WORLD — Saturday, 5 December 2026"
// (entry.png, in this repository) to $MAKEFUN_OUTPUT_DIR/entry.png
// (default /output/entry.png). Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
// The copy is byte-for-byte by construction; confirm the size matches so a
// truncated write is caught instead of silently submitted.
const sourceBytes = statSync(source).size;
const bytes = statSync(target).size;
if (bytes !== sourceBytes) {
  throw new Error(`copy mismatch: wrote ${bytes} bytes, expected ${sourceBytes}`);
}
console.log(`wrote ${target} (${bytes} bytes)`);
