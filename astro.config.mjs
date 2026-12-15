import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://cindymateus.com',
  // Only set for private preview builds in a subfolder (e.g. /preview-header). Live build uses '/'.
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Legal pages are noindex drafts: keep them out of the sitemap.
      // Remove a slug here when its page is reviewed and indexable.
      filter: (page) =>
        !/\/(privacy-policy|legal-notice|cookies|politique-de-confidentialite|mentions-legales|politica-de-privacidade|aviso-legal)\/$/.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', pt: 'pt-PT' } },
    }),
  ],
});
