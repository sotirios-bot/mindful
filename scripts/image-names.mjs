// Turns the alt texts recorded during an IMG_MANIFEST build (.astro/image-alts.json) into descriptive,
// unique file names for the prepared images: src/data/image-names.json maps "folder/file.ext" -> slug.
// Run with `npm run names` after adding or re-describing images; commit the JSON.
import { readFileSync, writeFileSync } from 'node:fs';

const alts = JSON.parse(readFileSync('.astro/image-alts.json', 'utf8'));
const used = new Set();
const out = {};
const slugify = (s) =>
  s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .split('-').slice(0, 10).join('-').slice(0, 72).replace(/-[a-z0-9]*$/, (m) => (s.length > 72 ? '' : m)).replace(/-+$/, '');
const STOP = new Set(['a', 'an', 'the', 'of', 'on', 'in', 'at', 'with', 'and', 'to', 'for', 'by', 'from', 'mindful']);
const tidy = (slug) => { const w = slug.split('-'); while (w.length > 3 && STOP.has(w[w.length - 1])) w.pop(); return w.join('-'); };
for (const key of Object.keys(alts).sort()) {
  let base = tidy(slugify(alts[key]));
  if (base.length < 8) continue; // non-Latin or too short to be useful: keep the original name
  if (!/camp|kid|child|camper/.test(base)) base = `${base}-holiday-camp`;
  let slug = base, n = 2;
  while (used.has(slug)) slug = `${base}-${n++}`;
  used.add(slug);
  out[key] = slug;
}
writeFileSync('src/data/image-names.json', JSON.stringify(out, null, 2) + '\n');
console.log(`${Object.keys(out).length} descriptive names written to src/data/image-names.json`);
