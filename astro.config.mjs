import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cfg from './site.config.mjs';

export default defineConfig({
  site: cfg.site,
  base: cfg.base || '/',
  output: 'static',
  trailingSlash: 'always',
  // Track pages (/for/<track>/) are hidden: keep them out of the sitemap.
  integrations: [sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/for/') })],
});
