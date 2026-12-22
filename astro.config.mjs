import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://catsnur.github.io',
  integrations: [mdx(), sitemap(), tailwind()],
  base: '/',
  // old blog URLs (before the section was renamed to publications)
  redirects: {
    '/blog': '/publications/',
    '/blog/[slug]': '/publications/[slug]',
  },
});