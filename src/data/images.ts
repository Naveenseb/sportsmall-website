import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * srcset for a photo in /public/images, listing the smaller copies made by `npm run images`
 * (name-480.webp, name-800.webp) that actually exist, plus the original.
 * Returns undefined when there are no smaller copies, so the <img> simply uses src.
 */
export function photoSrcset(src: string, width: number): string | undefined {
  const match = src.match(/^(\/images\/[^/]+)\.(webp|jpe?g|png)$/i);
  if (!match) return undefined;
  const entries = [480, 800]
    .filter((w) => w < width && existsSync(join(process.cwd(), "public", `${match[1]}-${w}.webp`)))
    .map((w) => `${match[1]}-${w}.webp ${w}w`);
  return entries.length ? [...entries, `${src} ${width}w`].join(", ") : undefined;
}
