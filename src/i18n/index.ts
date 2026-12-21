// Language helpers. English pages live at the root ("/parent-info"), Chinese pages mirror them under
// /zh ("/zh/parent-info"). Every component reads the language from the URL, so no prop drilling is needed:
//   const lang = getLang(Astro.url); const t = ui[lang];
import { pages } from '../data/site';

export type Lang = 'en' | 'zh';
export const LANGS: Lang[] = ['en', 'zh'];
export const ZH_PREFIX = '/zh';

/** BCP 47 tags used in <html lang>, hreflang and schema inLanguage. */
export const htmlLang: Record<Lang, string> = { en: 'en-SG', zh: 'zh-Hans-SG' };
export const ogLocale: Record<Lang, string> = { en: 'en_SG', zh: 'zh_SG' };

const clean = (p: string) => decodeURI(p).replace(/\/$/, '') || '/';

export function getLang(url: URL | string): Lang {
  const p = clean(typeof url === 'string' ? url : url.pathname);
  return p === ZH_PREFIX || p.startsWith(`${ZH_PREFIX}/`) ? 'zh' : 'en';
}

/** The language-neutral path of a URL: "/zh/parent-info" → "/parent-info", "/zh" → "/". */
export function basePath(url: URL | string): string {
  const p = clean(typeof url === 'string' ? url : url.pathname);
  if (p === ZH_PREFIX) return '/';
  if (p.startsWith(`${ZH_PREFIX}/`)) return p.slice(ZH_PREFIX.length);
  return p;
}

const pagePaths = new Set<string>(Object.values(pages));

/**
 * Localise an internal link. Page links (with or without #hash) get the /zh prefix on Chinese pages;
 * files, media, anchors-only, mailto/tel and external URLs are returned unchanged.
 */
export function lp(href: string, lang: Lang): string {
  if (lang === 'en' || !href.startsWith('/') || href.startsWith('//')) return href;
  const [path, hash] = href.split('#');
  const p = path.replace(/\/$/, '') || '/';
  if (!pagePaths.has(p)) return href;
  const out = p === '/' ? ZH_PREFIX : `${ZH_PREFIX}${p}`;
  return hash !== undefined ? `${out}#${hash}` : out;
}

/** Same page in the other language. */
export function switchPath(url: URL | string, to: Lang): string {
  const base = basePath(url);
  return to === 'en' ? base : lp(base, 'zh');
}

/** Pick the value for the current language from an { en, zh } pair. */
export const pick = <T>(pair: Record<Lang, T>, lang: Lang): T => pair[lang];
