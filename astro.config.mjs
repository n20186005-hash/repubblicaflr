import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

// UNICO punto in cui configurare il dominio canonico.
const site = 'https://repubblicaflr.com';

export default defineConfig({
  site,
  output: 'server',
  adapter: cloudflare({ configPath: './wrangler.jsonc', imageService: 'compile', session: false, prerenderEnvironment: 'node' }),
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false }
  },
  integrations: [
    sitemap({
      customPages: [
        '/',
        '/en/',
        '/privacy/',
        '/en/privacy/',
        '/termini/',
        '/en/termini/',
        '/cookie/',
        '/en/cookie/',
        '/come-arrivare/',
        '/en/come-arrivare/',
        '/come-arrivare/da-santa-maria-novella/',
        '/en/come-arrivare/da-santa-maria-novella/',
        '/come-arrivare/dal-duomo/',
        '/en/come-arrivare/dal-duomo/',
        '/come-arrivare/da-piazza-della-signoria/',
        '/en/come-arrivare/da-piazza-della-signoria/',
        '/come-arrivare/dall-aeroporto-di-firenze/',
        '/en/come-arrivare/dall-aeroporto-di-firenze/',
        '/come-arrivare/dall-aeroporto-di-pisa/',
        '/en/come-arrivare/dall-aeroporto-di-pisa/',
        '/parcheggi-ztl/',
        '/en/parcheggi-ztl/',
        '/accessibilita/',
        '/en/accessibilita/',
        '/giostra-bambini/',
        '/en/giostra-bambini/',
        '/storia/',
        '/en/storia/',
        '/storia/foro-romano/',
        '/en/storia/foro-romano/',
        '/storia/mercato-vecchio/',
        '/en/storia/mercato-vecchio/',
        '/storia/ghetto-ebraico/',
        '/en/storia/ghetto-ebraico/',
        '/storia/risanamento-ottocento/',
        '/en/storia/risanamento-ottocento/',
        '/storia/arcone-vincenzo-micheli/',
        '/en/storia/arcone-vincenzo-micheli/',
        '/storia/colonna-abbondanza/',
        '/en/storia/colonna-abbondanza/',
        '/storia/caffe-letterari-futurismo/',
        '/en/storia/caffe-letterari-futurismo/',
        '/caffe-storici/',
        '/en/caffe-storici/',
        '/caffe-storici/gilli/',
        '/en/caffe-storici/gilli/',
        '/caffe-storici/paszkowski/',
        '/en/caffe-storici/paszkowski/',
        '/caffe-storici/giubbe-rosse/',
        '/en/caffe-storici/giubbe-rosse/',
        '/colazione-in-piazza/',
        '/en/colazione-in-piazza/',
        '/aperitivo-in-piazza/',
        '/en/aperitivo-in-piazza/',
        '/ristoranti-vicino/',
        '/en/ristoranti-vicino/',
        '/street-food-vicino/',
        '/en/street-food-vicino/',
        '/dintorni/',
        '/en/dintorni/',
        '/dintorni/orsanmichele/',
        '/en/dintorni/orsanmichele/',
        '/dintorni/duomo/',
        '/en/dintorni/duomo/',
        '/dintorni/piazza-della-signoria/',
        '/en/dintorni/piazza-della-signoria/',
        '/dintorni/palazzo-strozzi/',
        '/en/dintorni/palazzo-strozzi/',
        '/dintorni/mercato-del-porcellino/',
        '/en/dintorni/mercato-del-porcellino/',
        '/dintorni/ponte-vecchio/',
        '/en/dintorni/ponte-vecchio/',
        '/dintorni/vie-shopping-storiche/',
        '/en/dintorni/vie-shopping-storiche/',
        '/itinerari/',
        '/en/itinerari/',
        '/itinerari/30-minuti/',
        '/en/itinerari/30-minuti/',
        '/itinerari/mezza-giornata/',
        '/en/itinerari/mezza-giornata/',
        '/itinerari/un-giorno/',
        '/en/itinerari/un-giorno/',
        '/itinerari/con-bambini/',
        '/en/itinerari/con-bambini/',
        '/itinerari/pioggia/',
        '/en/itinerari/pioggia/',
        '/itinerari/fotografia-e-sera/',
        '/en/itinerari/fotografia-e-sera/'
      ].map(p => new URL(p, site).href),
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
