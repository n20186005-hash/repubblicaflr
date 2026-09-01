# Guida indipendente a Piazza della Repubblica, Firenze

Sito informativo indipendente e senza scopo di lucro dedicato a Piazza della Repubblica nel centro storico di Firenze. Il sito è statico: nessun database, login o CMS.

## Lingue

- **Italiano (default)** — `/`
- **English** — `/en/`

Il selettore di lingua è nell'header (IT/EN). Ogni pagina espone i propri `hreflang` alternati (`it`, `en`, `x-default`) nel `<head>`.

## Stack fissato

- Astro `7.2.9`
- Tailwind CSS `4.3.3` + `@tailwindcss/vite` `4.3.3`
- TypeScript `6.0.3`
- `@astrojs/check` `0.9.10`
- `@astrojs/sitemap` `3.7.3`
- Wrangler `4.127.1`
- pnpm `11.24.0`
- Node.js `24.20.0` LTS

Le versioni dichiarate in `package.json` sono esatte, senza intervalli mobili.

## Dominio e dati dell'entità: un solo punto di configurazione

- Il dominio pubblico si configura nella costante `site` di `astro.config.mjs`.
- I dati dell'entità geografica (nome, indirizzo, coordinate, Plus Code, valutazione, link Google Maps, embed, fonti ufficiali, immagini) sono concentrati in `src/config.ts`.

Quando `site` è configurato (stato corrente):

- canonical e `og:url` assoluti vengono generati da `https://repubblicaflr.com`;
- JSON-LD assoluti (TouristAttraction, FAQPage, Organization, WebSite, WebPage, BreadcrumbList) vengono generati automaticamente;
- `@astrojs/sitemap` è attivo e genera anche gli alternates `hreflang` grazie alla config `i18n` (default `it`, prefisso `en`).

## Pagine

- `/` — guida principale (italiano)
- `/en/` — guida principale (inglese)
- `/privacy/` e `/en/privacy/` — informativa privacy
- `/termini/` e `/en/termini/` — termini di servizio
- `/cookie/` e `/en/cookie/` — impostazioni cookie
- `/404/` — pagina di errore

La pagina principale è resa dal componente data-driven `src/components/Guide.astro`; i contenuti vivono in `src/i18n/it.ts` e `src/i18n/en.ts`.

Struttura della pagina: Hero → Fatti rapidi → Storia (time line) → **Storie e leggende** (5 vicende documentate/tradizioni) → Fotografie → Info visita → Come arrivare (mappa) → **Servizi e comfort** (8 categorie: bagni pubblici, parcheggi, ristorazione, alloggi, supermercati, benzina/ricarica, farmacie/bancomat, Wi-Fi — solo tipi, nessun nome di attività) → Parcheggio e ZTL → Sapori → Dintorni → FAQ (9 domande) → Fonti.

## SEO (entity binding)

La pagina applica il modello "single-attraction SEO":

- **H1**: `Piazza della Repubblica (Firenze)` — nome completo + città;
- **H2**: storia, visita, posizione/come arrivare, dintorni e FAQ includono il nome dell'entità;
- **JSON-LD**: `TouristAttraction` (con `@id`, `image`, `geo`, `address`, `openingHoursSpecification`, `aggregateRating`, `hasMap`, `sameAs`), `FAQPage` (9 domande), `Organization`, `WebSite`, `WebPage` (`dateModified`), `BreadcrumbList`;
- **Breadcrumb visivo**: `Piazza della Repubblica → Firenze → Toscana → Italia`;
- **Cluster semantico**: Piazza del Duomo, Piazza della Signoria, Palazzo Strozzi, Ponte Vecchio;
- **Sezione fonti** con portali turistici ufficiali (FeelFlorence, Visit Tuscany) e crediti fotografici;
- **Mappa**: embed Google Maps (src fornito dal progetto, parametri di lingua adattati a it/en) + link Google Maps condiviso.

## PWA

- `public/manifest.webmanifest` — nome, tema `#6d1d2d`, icone 192/512/maskable;
- `public/sw.js` — service worker (precache di pagine e icone, cache-first per immagini);
- icone PNG generate da `scripts/generate-icons.mjs` (Node puro, nessuna dipendenza);
- registrazione del service worker in `BaseLayout.astro`.

## Analisi e consenso

GA4 usa l'identificatore `G-HXM22WWPKP`. Lo script di Google Analytics viene caricato dinamicamente solo se il visitatore abilita l'analisi nella pagina `/cookie/` (o `/en/cookie/`). La scelta viene salvata nel browser.

## Cloudflare Workers Static Assets

`wrangler.jsonc` pubblica `./dist` come Static Assets. Dopo un build verificato e l'autenticazione Cloudflare:

```bash
pnpm deploy
```

## Verifica richiesta

In un ambiente con accesso al registro npm e Node.js 24.20.0:

```bash
rm -rf node_modules dist .astro
CI=1 corepack pnpm install --frozen-lockfile
pnpm check
pnpm build
```

Dopo il build, verificare che l'output non contenga URL di sviluppo, che il sitemap derivi esclusivamente dal dominio reale e che le pagine `/` e `/en/` espongano gli hreflang corretti.

## Fotografie

Le fotografie sono reali, documentate in `CREDITS.md` e presenti come file JPG locali in `public/images/` (`piazza-repubblica-hero.jpg`, `piazza-repubblica-arch.jpg`, `piazza-repubblica-carousel.jpg`, `piazza-repubblica-evening.jpg`). Il sito non dipende da immagini remote a runtime.
