# Stato di verifica della consegna

## Completato e verificabile offline

- struttura Astro + Tailwind CSS + TypeScript;
- configurazione Cloudflare Workers Static Assets;
- versioni dirette fissate in modo esatto in `package.json`;
- Node.js e pnpm fissati;
- nessun `pnpm-workspace.yaml` per il progetto a pacchetto singolo;
- dominio configurabile in un solo punto (`astro.config.mjs`) e sitemap condizionato alla sua presenza;
- pagine separate per privacy, termini e cookie;
- GA4 caricato solo dopo consenso analitico;
- contenuto pubblico in italiano;
- JSON-LD `TouristAttraction`/`Place` e `FAQPage`;
- logo e favicon locali coerenti;
- mappa Google incorporata con parametri linguistici italiani;
- riferimenti istituzionali ed elementi di associazione dell'entità Piazza della Repubblica, Firenze.

## Blocco dell'ambiente di esecuzione

L'ambiente usato per generare questa consegna non riesce a raggiungere il registro npm né gli host binari delle fotografie tramite la shell/container. Di conseguenza non è possibile dichiarare onestamente completati due requisiti richiesti:

1. generazione/verifica di un `pnpm-lock.yaml` completo per le versioni correnti e successiva esecuzione reale di `CI=1 corepack pnpm install --frozen-lockfile`, `pnpm check` e `pnpm build`;
2. download dei file JPG originali documentati in `CREDITS.md` dentro `public/images/`.

Non vengono inseriti lockfile inventati, immagini sintetiche o segnaposto presentati come fotografie reali.

Questa directory è quindi **un candidato sorgente da completare, non una consegna certificata come build-passed** finché le due condizioni precedenti non sono soddisfatte in un ambiente con accesso di rete.
