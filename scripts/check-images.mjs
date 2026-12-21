// Confirms every image named in the brief's section 9 image map exists in /images.
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const FOLDERS = {
  'homepage': 'homepage', 'oct-dec-camps': 'holiday-camps-singapore',
  'resilient-child-camp': 'resilient-child-camp', 'swiss-club': 'swiss-club-holiday-camps',
  'dulwich': 'dulwich-holiday-camps', 'multi-sports': 'multi-sports-camp',
  'chinese-summer-camp': 'chinese-summer-camp', 'sel-resilient-child': 'resilient-child',
  'parent-info': 'parent-info', 'about-us': 'about-us', 'contact': 'contact',
};
const r = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}_${a + i}`);
const names = new Set([
  ...r('homepage', 1, 32),
  ...r('oct-dec-camps', 1, 54),
  ...r('resilient-child-camp', 1, 14),
  ...r('swiss-club', 1, 12),
  ...r('dulwich', 1, 30),
  ...r('multi-sports', 1, 11),
  ...r('chinese-summer-camp', 1, 7),
  ...r('sel-resilient-child', 1, 3),
  ...r('parent-info', 1, 27),
  ...r('about-us', 1, 33),
  ...r('contact', 1, 3),
]);

const root = new URL('../images/', import.meta.url).pathname;
const missing = [], found = new Map();
for (const n of names) {
  const prefix = n.slice(0, n.lastIndexOf('_'));
  const dir = join(root, FOLDERS[prefix]);
  const hit = existsSync(dir) && readdirSync(dir).find(f => f.replace(/\.[^.]+$/, '') === n);
  hit ? found.set(n, hit) : missing.push(n);
}
// files on disk that the map does not name
const extra = [];
for (const [, folder] of Object.entries(FOLDERS))
  for (const f of readdirSync(join(root, folder)))
    if (!names.has(f.replace(/\.[^.]+$/, ''))) extra.push(`${folder}/${f}`);

console.log(`Mapped: ${names.size}  found: ${found.size}  missing: ${missing.length}  unmapped on disk: ${extra.length}`);
if (missing.length) console.log('MISSING:', missing.join(', '));
if (extra.length) console.log('UNMAPPED:', extra.join(', '));
process.exit(missing.length ? 1 : 0);
