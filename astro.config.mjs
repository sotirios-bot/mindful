// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.themindfulcamp.com',
  // Every page is prerendered. Only src/pages/api/contact.ts opts out (prerender = false)
  // and runs as a Vercel serverless function.
  output: 'static',
  adapter: vercel({ imageService: false }),
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|privacy-policy|terms)$/.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en-SG', zh: 'zh-Hans-SG' } },
    }),
  ],
  image: { responsiveStyles: true },
  vite: { plugins: [tailwindcss()] },
});
