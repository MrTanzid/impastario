# PizzaTools Italia

Applicazione Next.js con App Router per calcolatori di pizza in italiano. Le formule girano nel browser; non sono presenti account o database. Le ricette sono memorizzate localmente nel browser.

## Avvio

Richiede Node.js 20 o superiore.

```bash
npm install
npm run dev
```

Apri `http://localhost:3000`. Per la build di produzione usa `npm run build`, poi `npm start`.

## Variabili d’ambiente

- `NEXT_PUBLIC_SITE_URL`: URL canonico del sito, ad esempio `https://www.example.it`. Impostalo prima del deploy per sitemap e metadata corretti.

## Deploy su Vercel

Importa il repository in Vercel, imposta `NEXT_PUBLIC_SITE_URL` sul dominio definitivo e distribuisci il progetto. La build usa `next build`. Aggiungi Search Console dopo aver verificato il dominio.

## Funzioni

- Quindici calcolatori a URL dedicato, directory con ricerca e filtri, pagine guida, preferiti e ricette locali.
- Metadata, canonical, Open Graph, sitemap e robots.
- Nessun account o servizio remoto richiesto per i calcoli.
- I risultati relativi a lievitazione, forno e pesi sono stime configurabili; controlla le ipotesi nelle pagine dei calcolatori.

## Prima della pubblicazione

Completa i dati del titolare nelle pagine legali e di contatto, verifica le formule con un professionista, configura il dominio definitivo e aggiungi analytics, gestione del consenso o AdSense solo dopo la relativa revisione privacy. Questa versione non carica annunci né analytics.

## Verifiche

`npm test` esegue i controlli Vitest sulle formule principali e sulla disponibilità dei 15 motori. `npm run build` verifica la compilazione Next.js.
