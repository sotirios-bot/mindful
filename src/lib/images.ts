import type { ImageMetadata } from 'astro';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import names from '../data/image-names.json';

// Lazy glob over the prepared copies in src/assets/images (see scripts/prepare-images.mjs).
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/**/*.{jpg,jpeg,png,webp}');
const seoNames = names as Record<string, string>;

/** Path of the prepared copy: images with alt text are saved under a descriptive name. */
export function preparedPath(key: string) {
  const slug = seoNames[key];
  if (!slug) return key;
  const dir = key.slice(0, key.lastIndexOf('/'));
  const ext = key.slice(key.lastIndexOf('.'));
  return `${dir}/${slug}${ext}`;
}

/** Resolve an image key such as "homepage/homepage_10.jpg" (folder/original file name under /images). */
export async function getImage(key: string): Promise<ImageMetadata> {
  const loader = files[`/src/assets/images/${preparedPath(key)}`] ?? files[`/src/assets/images/${key}`];
  if (!loader) throw new Error(`Image not found: ${key}. Run "npm run prepare:images" and check the key.`);
  return (await loader()).default;
}

const MANIFEST = '.astro/image-alts.json';
/** Build-time only: remember the first alt text used for each image key. */
export function recordAlt(key: string, alt: string) {
  const data: Record<string, string> = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
  if (data[key] && /[a-z]{3}/i.test(data[key])) return; // prefer an English alt over a Chinese one
  data[key] = alt;
  writeFileSync(MANIFEST, JSON.stringify(data, null, 1));
}
