// make.fun entry: Convince the AI Judge to Visit Your House
// A letter in one image. This program copies the pre-rendered invitation
// (entry.png, 1024x1024, drawn by draw_letter.py) to the grader's output
// directory as /output/entry.png.
import { copyFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png not found next to main.ts (${src})`);
}
// Gate guard: refuse to ship anything that is not a whole PNG.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const bytes = readFileSync(src);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}
if (bytes.length > 1_048_576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
// Confirm the copy landed whole: size on disk must match the source.
const written = readFileSync(dst);
if (written.length !== bytes.length) {
  throw new Error(`copy incomplete: wrote ${written.length} of ${bytes.length} bytes`);
}
console.log(`wrote ${dst} (${written.length} bytes)`);
