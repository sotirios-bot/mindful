// Copies /images (except the GIF) into src/assets/images (same folder structure), shrinking anything
// over 2560px on the long edge. JPEG -> q85, PNG stays lossless. /images is never modified.
import { readdirSync, mkdirSync, copyFileSync, statSync, existsSync, readFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const SRC = new URL('../images/', import.meta.url).pathname;
const OUT = new URL('../src/assets/images/', import.meta.url).pathname;
const MAX = 2560;
// Logos exported with large transparent margins: trim them so they display at a sensible size.
const TRIM = new Set(['homepage_5.png', 'resilient-child-camp_1.png', 'resilient-child-camp_2.png', 'contact_2.png', 'about-us_30.png', 'about-us_31.png', 'about-us_32.png', 'about-us_33.png']);
// Descriptive output names (from alt text), e.g. homepage/homepage_10.jpg -> homepage/kids-on-a-forest-trail.jpg.
const NAMES = JSON.parse(readFileSync(new URL('../src/data/image-names.json', import.meta.url), 'utf8'));
let resized = 0, copied = 0, skipped = 0;

for (const folder of readdirSync(SRC)) {
  mkdirSync(join(OUT, folder), { recursive: true });
  for (const file of readdirSync(join(SRC, folder))) {
    const ext0 = extname(file);
    const slug = NAMES[`${folder}/${file}`];
    const from = join(SRC, folder, file), to = join(OUT, folder, slug ? slug + ext0 : file);
    if (existsSync(to) && statSync(to).mtimeMs >= statSync(from).mtimeMs) { skipped++; continue; }
    const ext = extname(file).toLowerCase();
    if (ext === '.gif') { skipped++; continue; } // the sports GIF is served as /media/*.mp4
    if (TRIM.has(file) || /^about-us_([7-9]|1\d|2[0-5])\.png$/.test(file)) { await sharp(from).trim().png().toFile(to); resized++; continue; }
    const img = sharp(from, { failOn: 'none' });
    const { width = 0, height = 0 } = await img.metadata();
    if (Math.max(width, height) <= MAX) { copyFileSync(from, to); copied++; continue; }
    let p = img.rotate().resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
    if (ext === '.png') p = p.png({ compressionLevel: 9 });
    else if (ext === '.webp') p = p.webp({ quality: 85 });
    else p = p.jpeg({ quality: 85, mozjpeg: true });
    await p.toFile(to); resized++;
  }
}
console.log(`resized ${resized}, copied ${copied}, unchanged ${skipped}`);
