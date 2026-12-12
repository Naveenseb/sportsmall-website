// Creates smaller copies of the large photos in public/images so phones can download
// a version that fits their screen (used via srcset, see src/data/images.ts).
// Run after adding or replacing photos:  npm run images
import { readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const SKIP = /^(og-cover|sm-mark|hero-athletes-)|-(480|800)\.webp$/;
const WIDTHS = [480, 800];

for (const file of await readdir(dir)) {
  if (!/\.(webp|jpe?g|png)$/i.test(file) || SKIP.test(file)) continue;
  const src = path.join(dir, file);
  const { width } = await sharp(src).metadata();
  const base = file.replace(/\.[^.]+$/, "");
  for (const w of WIDTHS) {
    if (width <= w * 1.2) continue; // not worth a smaller copy
    const out = path.join(dir, `${base}-${w}.webp`);
    if (existsSync(out)) continue;
    await sharp(src).resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(out);
    console.log("created", path.relative(process.cwd(), out));
  }
}
