import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// UNICO punto in cui configurare il dominio canonico.
// Inserire qui il dominio HTTPS definitivo quando sarà disponibile.
const site = '';

export default defineConfig({
  site: site || undefined,
  output: 'static',
  trailingSlash: 'always',
  integrations: site ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    format: 'directory'
  }
});
