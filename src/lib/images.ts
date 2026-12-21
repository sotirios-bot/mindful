import type { ImageMetadata } from 'astro';

// Lazy glob: only images a page actually renders are processed and emitted.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/**/*.{jpg,jpeg,png,webp,gif}');

/** Resolve an image key such as "homepage/homepage_10.jpg" (folder/file under src/assets/images). */
export async function getImage(key: string): Promise<ImageMetadata> {
  const loader = files[`/src/assets/images/${key}`];
  if (!loader) throw new Error(`Image not found: ${key}. Run "npm run prepare:images" and check the key.`);
  return (await loader()).default;
}
