// Interfaccia di internazionalizzazione: it (default) + en.
// Le pagine it restano alla radice (/), quelle en sotto /en/.

export const defaultLang = 'it' as const;

export const languages = {
  it: 'Italiano',
  en: 'English'
} as const;

export type Lang = keyof typeof languages;

export function isLang(value: string): value is Lang {
  return value === 'it' || value === 'en';
}

// Percorso assoluto di una pagina in una data lingua.
// Es. langPath('it', '/privacy/') = '/privacy/' — langPath('en', '/privacy/') = '/en/privacy/'
export function langPath(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  if (path === '/') return '/en/';
  return `/en${path}`;
}

// Da un pathname reale di Astro ricava il path "logico" (senza prefisso di lingua).
// Es. logicalPath('en', '/en/privacy/') = '/privacy/'
export function logicalPath(lang: Lang, urlPath: string): string {
  if (lang === defaultLang) return urlPath;
  const stripped = urlPath.replace(/^\/en/, '');
  return stripped === '' ? '/' : stripped;
}

// URL alternativi (hreflang) per una data pagina logica.
export function alternates(path: string): { it: string; en: string; 'x-default': string } {
  return {
    it: path,
    en: path === '/' ? '/en/' : `/en${path}`,
    'x-default': path
  };
}

export interface PhotoItem {
  src: string;
  alt: string;
  caption: string;
}

export interface CardItem {
  badge: string;
  title: string;
  text: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

export interface StepItem {
  title: string;
  text: string;
}

export interface MiniItem {
  tag: string;
  title: string;
  text: string;
}

export interface SeasonRow {
  season: string;
  months: string;
  weather: string;
  comfort: string;
  crowd: string;
  tip: string;
}

export interface ItineraryStep {
  time: string;
  title: string;
  text: string;
}

export interface ItineraryGroup {
  tag: string;
  title: string;
  steps: ItineraryStep[];
}

export interface ItineraryStandard {
  title: string;
  duration: string;
  steps: ItineraryStep[];
}

export interface ResponsibilityItem {
  tag: string;
  title: string;
  text: string;
}

export interface DistCard {
  tag: string;
  title: string;
  facts: string[];
  mapLink: string;
}

export interface DistOther {
  city: string;
  place: string;
  mapLink: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface PageContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    cityTag: string;
    lead: string;
    ctaMap: string;
    ctaDirections: string;
    caption: string;
  };
  breadcrumb: { label: string; items: string[] };
  facts: { label: string; value: string }[];
  intro: {
    eyebrow: string;
    title: string[];
    entity: string;
    lead: string;
    quote: string;
    timeline: TimelineItem[];
  };
  storie: {
    eyebrow: string;
    title: string[];
    lead: string;
    items: MiniItem[];
  };
  distinzione: {
    eyebrow: string;
    title: string[];
    lead: string;
    cards: DistCard[];
    mapCta: string;
    listTitle: string;
    others: DistOther[];
    note: string;
  };
  photo: {
    eyebrow: string;
    title: string[];
    ariaLabel: string;
    photos: PhotoItem[];
  };
  visita: {
    eyebrow: string;
    title: string[];
    cards: CardItem[];
  };
  arrivare: {
    eyebrow: string;
    title: string[];
    lead: string;
    steps: StepItem[];
  };
  servizi: {
    eyebrow: string;
    title: string[];
    lead: string;
    note: string;
    items: MiniItem[];
  };
  seasonal: {
    eyebrow: string;
    title: string[];
    lead: string;
    columns: SeasonRow[];
    note: string;
  };
  itineraries: {
    eyebrow: string;
    title: string[];
    lead: string;
    groups: ItineraryGroup[];
    standard: { half: ItineraryStandard; full: ItineraryStandard };
  };
  responsibility: {
    eyebrow: string;
    title: string[];
    lead: string;
    items: ResponsibilityItem[];
  };
  parcheggio: { title: string[]; text: string };
  sapori: {
    eyebrow: string;
    title: string[];
    lead: string;
    items: MiniItem[];
  };
  dintorni: {
    eyebrow: string;
    title: string[];
    lead: string;
    items: MiniItem[];
  };
  faq: {
    eyebrow: string;
    title: string[];
    items: FaqItem[];
  };
  sources: {
    eyebrow: string;
    title: string[];
    lead: string;
    portalText: string;
    links: { label: string; href: string }[];
    creditsHtml: string;
    ratingNoteHtml: string;
  };
}

export interface UiChrome {
  nav: { storia: string; distinzione: string; visita: string; arrivare: string; dintorni: string; faq: string; servizi: string };
  menuButton: string;
  langSwitchLabel: string;
  brandTagline: string;
  footerTitle: string;
  footerParagraphs: string[];
  footerDisclaimer: string;
  footerBottomLeft: string;
  footerBottomRight: string;
  legalLinks: { privacy: string; termini: string; cookie: string };
  mapTitle: string;
}

export interface LangPack {
  content: PageContent;
  ui: UiChrome;
}
