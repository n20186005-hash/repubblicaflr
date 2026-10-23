import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

// UNICO punto in cui configurare il dominio canonico.
const site = 'https://repubblicaflr.com';

export default defineConfig({
  site,
  output: 'server',
  adapter: cloudflare({ configPath: './wrangler.jsonc', imageService: 'compile', session: false }),
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false }
  },
  integrations: [
    sitemap({
      customPages: ['/', '/en/', '/privacy/', '/en/privacy/', '/termini/', '/en/termini/', '/cookie/', '/en/cookie/'].map(p => new URL(p, site).href),
      // Esclude la pagina 404 (già marcata noindex) dalla sitemap generata.
      filter: (page) => !page.includes('/404/')
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    format: 'directory'
  }
});
