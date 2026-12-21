// Post-build: writes /llms-full.txt, the readable text of every indexable page (main content only), so AI
// assistants can quote the site accurately. Runs after `astro build` (see package.json "postbuild").
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'dist/client';
const SITE = 'https://www.themindfulcamp.com';
const SKIP = new Set(['404.html', 'privacy-policy/index.html', 'terms/index.html', 'privacy-policy.html', 'terms.html']);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? (f === '_astro' ? [] : walk(p)) : f.endsWith('.html') ? [p] : [];
});
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));

function pageText(html) {
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  let main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
  main = main
    .replace(/<(script|style|svg|template|dialog|noscript)[\s\S]*?<\/\1>/g, '')
    .replace(/<span class="sr-only">[^<]*<\/span>/g, '')
    .replace(/<h([1-6])[^>]*>/g, (_, n) => `\n\n${'#'.repeat(+n)} `)
    .replace(/<\/h[1-6]>/g, '\n')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<(dt)[^>]*>/g, '\n- ').replace(/<\/dt>/g, ': ')
    .replace(/<(th|td)[^>]*>/g, ' | ')
    .replace(/<\/(p|div|tr|summary|ul|ol|table|dl|section|article|blockquote)>/g, '\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, ' ');
  const text = decode(main).split('\n').map((l) => l.replace(/[ \t]+/g, ' ').replace(/ ([.,:;!?)])/g, '$1').replace(/\( /g, '(').trim()).filter((l) => l && l !== '-' && l !== '|')
    .filter((l, i, a) => !(l.startsWith('- ') && l === a[i - 1])).join('\n').replace(/\n(#+ )/g, '\n\n$1');
  return { title, text };
}

// English pages only; the /zh mirror carries the same facts in Chinese.
const files = walk(ROOT).filter((f) => !SKIP.has(relative(ROOT, f)) && !/^zh(\/|\.html$)/.test(relative(ROOT, f)));
const order = ['index.html'];
files.sort((a, b) => (order.includes(relative(ROOT, a)) ? -1 : order.includes(relative(ROOT, b)) ? 1 : a.localeCompare(b)));
const out = [
  '# The Mindful Camp: full site text',
  '',
  `> Plain-text copy of every page on ${SITE}, generated at build time. Booking: https://themindfulcamp-1.classcard.app/en/?view=Grid · WhatsApp +65 9797 0091 · info@themindfulcamp.com`,
];
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  const path = '/' + relative(ROOT, f).replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
  const { title, text } = pageText(html);
  out.push('', '---', '', `URL: ${SITE}${path === '/' ? '/' : encodeURI(path)}`, `Title: ${title}`, '', text);
}
const body = out.join('\n') + '\n';
for (const dir of [ROOT, '.vercel/output/static']) if (existsSync(dir)) writeFileSync(join(dir, 'llms-full.txt'), body);
console.log(`llms-full.txt: ${files.length} pages, ${(body.length / 1024).toFixed(0)} KB`);
