// One Image: A Friendly Robot Trying to Bake Bread — an entry for the
// make.fun bounty
// u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.
// The judged picture is a square 1024x1024 PNG of a tiny flour-dusted
// kitchen robot proudly hoisting a hilariously lopsided sourdough loaf.
// It is stored beside this file as base64 text (image.b64, one line) so
// the repository stays plain UTF-8 text; the program decodes it and
// writes entry.png to the output directory (MAKEFUN_OUTPUT_DIR outside
// the grader, /output inside it). Node standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const png = Buffer.from(readFileSync(join(here, "image.b64"), "utf8").trim(), "base64");

const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSignature.every((byte, i) => png[i] === byte)) {
  throw new Error("image.b64 does not decode to a PNG");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`Wrote entry.png (${png.length} bytes, 1024x1024)`);
