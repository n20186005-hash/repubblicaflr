# Stato di verifica della consegna

## Completato e verificabile offline

- struttura Astro + Tailwind CSS + TypeScript;
- configurazione Cloudflare Workers Static Assets;
- versioni dirette fissate in modo esatto in `package.json`;
- dominio canonico `https://repubblicaflr.com` configurato in `astro.config.mjs`;
- bilingue: italiano (default, `/`) + inglese (`/en/`), selettore IT/EN nell'header;
- hreflang (`it`, `en`, `x-default`) e canonical su ogni pagina;
- `@astrojs/sitemap` attivo con config `i18n` per gli alternates;
- pagine separate per privacy, termini e cookie, in entrambe le lingue;
- GA4 caricato solo dopo consenso analitico;
- contenuti data-driven in `src/i18n/it.ts` e `src/i18n/en.ts`, pagina resa da `src/components/Guide.astro`;
- contenuto approfondito: sezione **Storie e leggende** (5 voci: colonna della Dovizia, iscrizione dell'Arcone, caffè letterari e futuristi, polemica dello sventramento, tradizione del salotto urbano) e sezione **Servizi e comfort** (8 categorie solo-tipo e neutre: bagni pubblici, parcheggi, ristorazione, alloggi, supermercati, benzina/ricarica, farmacie/bancomat, Wi-Fi; nessun nome di attività) + FAQ da 8 a 9 domande e voce di navigazione "Servizi";
- dati dell'entità concentrati in `src/config.ts` (nome, coordinate, Plus Code Q7C3+HJ, rating 4,6/27.760, Google Maps, embed, fonti, immagini);
- JSON-LD `TouristAttraction` (con `@id`, `image`, `openingHoursSpecification`, `aggregateRating`, `hasMap`, `sameAs`), `FAQPage` (9 domande), `Organization`, `WebSite`, `WebPage` (`dateModified` 2026-09-01), `BreadcrumbList`;
- breadcrumb visivo e cluster semantico (Duomo, Signoria, Strozzi, Ponte Vecchio);
- PWA: `manifest.webmanifest`, `sw.js`, icone PNG 192/512/maskable generate localmente, `robots.txt`;
- foto reali (4 JPG) scaricate e presenti in `public/images/` (vedi CREDITS.md).

## Verifica eseguita

- `node scripts/generate-icons.mjs` → PNG validi generati;
- `read_lints` su `src/` → 0 errori;
- download foto via proxy `images.weserv.nl` (Wikimedia/upload.wikimedia.org non raggiungibili direttamente da questa shell) → 4 JPG validi (`FF D8 FF`) in `public/images/`.

## Blocco residuo dell'ambiente di esecuzione

Non è ancora stato possibile eseguire localmente, in questo ambiente, la catena completa `pnpm install` + `pnpm check` + `pnpm build` (installazione saltata dall'utente per tempi di attesa). Resta quindi da confermare in un ambiente con `npm install` autorizzato:

1. generazione del `pnpm-lock.yaml` per le versioni correnti ed esecuzione reale di `CI=1 corepack pnpm install --frozen-lockfile`, `pnpm check` e `pnpm build`;
2. verifica dell'output `dist/` (sitemap con hreflang, pagine `/` e `/en/`, manifest e SW serviti correttamente).

Nota: la versione locale di Node (24.14.0) è inferiore al minimo dichiarato (24.20.0); è opportuno ripetere la verifica con la versione dichiarata.
