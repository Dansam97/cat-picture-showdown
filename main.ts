// Entry for make.fun bounty u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.
// "Cutest Cat Picture Showdown" — a grey tabby kitten wedged into a
// cardboard box, paws draped over the rim, big green eyes.
//
// The picture itself is committed as entry.png (rendered locally with PIL
// from an original procedural drawing). This program is a Node 22
// standard-library-only copier: it writes that picture to the grader's
// output directory as /output/entry.png. It reads no other repo file.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const out = path.join(outDir, "entry.png");

// Guard the sealed scorer's validity gate before writing: the entry must
// be a whole PNG, at most 1 MiB and at most 1024x1024 pixels. Fail loudly
// instead of submitting an invalid entry.
const data = fs.readFileSync(src);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (data.length < 33 || !data.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a whole PNG file");
}
if (data.length > 1048576) {
  throw new Error(`entry.png is ${data.length} bytes, must be at most 1048576`);
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, must be at most 1024x1024`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(out, data);
// Verify the copy is byte-identical to the committed picture.
if (!fs.readFileSync(out).equals(data)) {
  throw new Error("copied entry.png does not match the committed entry.png");
}
