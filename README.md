# Guida indipendente a Piazza della Repubblica, Firenze

Sito informativo indipendente e senza scopo di lucro dedicato a Piazza della Repubblica nel centro storico di Firenze. L'interfaccia pubblica è esclusivamente in italiano e il progetto è statico: nessun database, login o CMS.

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

## Dominio: un solo punto di configurazione

Il dominio pubblico si configura soltanto nella costante `site` di `astro.config.mjs`.

Quando `site` è vuoto:

- il progetto resta progettato per compilare;
- canonical e `og:url` assoluti vengono omessi;
- le immagini Open Graph possono restare come percorsi relativi;
- gli URL JSON-LD assoluti vengono omessi o degradano a percorsi locali;
- l'integrazione `@astrojs/sitemap` resta disattivata;
- non viene inserito alcun dominio fittizio.

Quando sarà disponibile il dominio definitivo, compilare solo quella costante e ricostruire il progetto.

## Pagine

- `/` — guida principale
- `/privacy/` — informativa privacy
- `/termini/` — termini di servizio
- `/cookie/` — impostazioni cookie
- `/404/` — pagina di errore

## Analisi e consenso

GA4 usa l'identificatore `G-HXM22WWPKP`. Lo script di Google Analytics viene caricato dinamicamente solo se il visitatore abilita l'analisi nella pagina `/cookie/`. La scelta viene salvata nel browser.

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

Dopo il build, verificare che l'output non contenga URL di sviluppo o schemi di estensioni browser e che, quando `site` è configurato, il sitemap derivi esclusivamente dal dominio reale e non contenga date `lastmod` inventate.

## Fotografie

Le fotografie previste sono reali e documentate in `CREDITS.md`. Devono esistere come file JPG locali in `public/images/` prima di considerare la consegna completa. Il sito non deve dipendere da immagini remote a runtime.
