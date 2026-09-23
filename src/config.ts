// UNICO punto di configurazione del dominio e dei dati dell'entità geografica.
// Valori coerenti con Google Maps (Piazza della Repubblica, Firenze) e con le fonti istituzionali citate nelle fonti.

export const DOMAIN = 'repubblicaflr.com';
export const BASE_URL = `https://${DOMAIN}`;

// Google Maps embed (src) fornito dal progetto; i parametri di lingua vengono adattati a it/en.
const MAPS_EMBED_BASE =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5242362.9288560515!2d8.024186646493721!3d43.82865865292944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132a54019502f1db%3A0xdde56095f8051043!2zUGlhenphIGRlbGxhIFJlcHViYmxpY2E!5e1!3m2!1szh-CN!2s!4v1788188903306!5m2!1szh-CN!2s';

export const siteConfig = {
  domain: DOMAIN,
  baseUrl: BASE_URL,

  // Nome SEO canonico: "Nome attrazione + Città + Guida Turistica".
  // Formato usato per og:site_name, manifest e coerenza tra le lingue.
  siteName: 'Piazza della Repubblica Firenze — Guida Turistica',

  // Entità
  name: 'Piazza della Repubblica',
  alternateNames: ['Piazza della Repubblica Firenze', 'Piazza della Repubblica di Firenze'],
  city: 'Firenze',
  province: 'Toscana',
  country: 'Italia',
  countryCode: 'IT',
  postalCode: '50123',
  streetAddress: 'Piazza della Repubblica',
  latitude: 43.77151,
  longitude: 11.25402,
  plusCode: 'Q7C3+HJ',

  // Valutazione Google Maps fornita per questo progetto (valori indicativi)
  rating: '4.6',
  reviewCount: '27760',

  // Mappe
  mapsUrl: 'https://maps.app.goo.gl/9ppZiqiEpGnTebRTA',
  mapsEmbedSrc: (lang: 'it' | 'en') => MAPS_EMBED_BASE.replace(/zh-CN/g, lang),

  // Portale turistico ufficiale (FeelFlorence è il portale ufficiale del turismo del Comune di Firenze)
  govtTourismUrl: 'https://www.feelflorence.it/',

  officialSources: [
    {
      label: 'FeelFlorence · scheda ufficiale',
      href: 'https://www.feelflorence.it/it/punti-di-interesse/piazza-della-repubblica'
    },
    { label: 'Comune di Firenze', href: 'https://www.comune.fi.it/' },
    {
      label: 'Visit Tuscany',
      href: 'https://www.visittuscany.com/it/attrazioni/piazza-della-repubblica-a-firenze/'
    },
    { label: 'Italia.it / ENIT', href: 'https://www.italia.it/' },
    { label: 'Autolinee Toscane · C2', href: 'https://www.at-bus.it/it/linee-e-orari/firenze-urbano/c2' },
    { label: 'Tramvia di Firenze (GEST)', href: 'https://www.gestramvia.it/' },
    { label: 'Aeroporto di Firenze · Amerigo Vespucci (FLR)', href: 'https://www.aeroporto.firenze.it/' }
  ],

  // Landmark principali raggiungibili a piedi (cluster semantico)
  nearby: ['Piazza del Duomo', 'Piazza della Signoria', 'Palazzo Strozzi', 'Ponte Vecchio'],

  // Immagini: copie locali; provenienza e licenze in CREDITS.md
  heroImage: '/images/piazza-repubblica-hero.jpg',
  ogImage: '/images/piazza-repubblica-hero.jpg',
  // Dimensioni reali del file JPEG hero (2000x1300) per i meta OG completi.
  ogImageWidth: 2000,
  ogImageHeight: 1300,
  // Alt testuale canonico del hero (template SEO: "Nome - Main view in Città, Paese").
  heroImageAlt: `Piazza della Repubblica - Main view in Firenze, Italia`,
  galleryImages: [
    '/images/piazza-repubblica-arch.jpg',
    '/images/piazza-repubblica-carousel.jpg',
    '/images/piazza-repubblica-evening.jpg'
  ]
} as const;

export type SiteConfig = typeof siteConfig;
