# Impastario

Applicazione Next.js (App Router) in italiano con **17 calcolatori per impasti pizza**, glossario tecnico (23 lemmi), guide pratiche e **13 articoli tecnici di panificazione**. Tutti i calcoli e le ricette salvate operano localmente nel browser senza account o database remoti.

## Requisiti e Avvio Locale

Richiede Node.js 20 o superiore.

```bash
npm install
npm run dev
```

Apri `http://localhost:3000`.

## Verifiche Pre-Deploy

```bash
npm run typecheck
npm test
npm run build
```

* `npm run typecheck` — Controllo TypeScript (`tsc --noEmit`)
* `npm test` — Suite Vitest sulle formule in `src/lib/calculate.ts` e sui 17 calcolatori
* `npm run build` — Build statica/SSG di produzione (`next build`)

## Variabili d’Ambiente

* `NEXT_PUBLIC_SITE_URL` — URL canonico di produzione (default `https://impastario.bond`). Usato per metadata, canonical, `robots.txt`, `sitemap.xml` e `llms.txt`.

## Deploy

1. Importa il repository su **Vercel** (o avvia con `npm run build && npm start` su Node.js 20+).
2. Imposta `NEXT_PUBLIC_SITE_URL=https://impastario.bond` (o il dominio definitivo).
3. Dopo il deploy, verifica il dominio in **Google Search Console** e **Bing Webmaster Tools** inviando `/sitemap.xml`.

## Privacy e Consenso

* I calcoli degli impasti e le ricette salvate (`localStorage`) non lasciano il dispositivo dell’utente.
* Google Tag Manager (`GTM-5P9PXBRT`) è configurato con **Google Consent Mode v2** impostato su `denied` di default fino a scelta esplicita nel banner consenso.
