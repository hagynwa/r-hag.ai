// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://r-hag.ai',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Workshop questionnaire and its private results stay out of the sitemap.
      filter: (page) => !page.includes('/tzufim'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', he: 'he' },
      },
    }),
  ],
});
