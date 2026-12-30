// Makes every size the site asks for. Run it after adding or changing a file in images/.
import { readdir } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

const WIDTHS = [160, 480, 960, 1400]; // Same as images in next.config.ts

for (const file of await readdir("images"))
  for (const width of WIDTHS)
    await sharp(`images/${file}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76, effort: 6 })
      .toFile(`public/img/${parse(file).name}-${width}.webp`);
