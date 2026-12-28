// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const siteUrl = process.env.PUBLIC_SITE_URL?.replace(/\/$/, '');
const indexingEnabled = process.env.PUBLIC_INDEXING_ENABLED === 'true';

export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  site: siteUrl,
  integrations: [
    {
      name: 'design-system-dev-only',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') {
            injectRoute({
              pattern: '/design-system',
              entrypoint: './src/dev/design-system.astro',
            });
          }
        },
      },
    },
    ...(siteUrl && indexingEnabled
      ? [
          sitemap({
            filter: (page) => !page.includes('/design-system'),
          }),
        ]
      : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
