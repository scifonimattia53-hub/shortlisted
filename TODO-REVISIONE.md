# TODO-REVISIONE — Checklist Prima del Lancio Pubblico di Shortlisted

Completa questi passaggi prima di condividere il sito pubblicamente o attivare il dominio definitivo:

## 1. Dati Legali Obbligatori (`src/config/site.json`)
Apri `src/config/site.json` e sostituisci i campi `legal` con i tuoi dati reali (oppure quelli della società/ditta individuale):
- `ownerName`: Nome e Cognome / Ragione Sociale
- `vatNumber`: Partita IVA / Codice Fiscale
- `streetAddress`: Via e numero civico
- `cityPostalCountry`: CAP, Città, Italia

## 2. Passaggio da Polar.sh Sandbox a Produzione
Attualmente in `src/config/site.json` sono configurati i 6 link **Sandbox** di Polar.sh (`mode: "sandbox"`).
Quando sei pronto a incassare pagamenti reali:
1. Crea i 6 prodotti/link reali nella dashboard di produzione di **Polar.sh** (uno per lingua: `it`, `en`, `de`, `es`, `fr`, `pt`), caricando il rispettivo archivio `.zip` tradotto.
2. Sostituisci i 6 URL in `polar.checkoutUrls` dentro `src/config/site.json` e imposta `"mode": "live"`.

## 3. Dominio Definitivo e Attivazione Indicizzazione SEO/AI
Finché usi il sottodominio temporaneo `shortlisted.pages.dev`, `usingTemporarySubdomain` è impostato su `true` (il sito blocca l'indicizzazione su Google per evitare contenuti duplicati).
Quando colleghi il dominio personalizzato (es. `https://getshortlisted.com`) su Cloudflare Pages:
1. Aggiorna `"siteUrl"` in `src/config/site.json` con il dominio definitivo (senza `/` finale).
2. Cambia `"usingTemporarySubdomain": false`.
3. Invia `https://TUODOMINIO.com/sitemap.xml` su **Google Search Console** e **Bing Webmaster Tools**.

## 4. Cloudflare Web Analytics (Facoltativo ma Consigliato)
1. Nella dashboard Cloudflare -> **Web Analytics**, aggiungi il tuo sito e copia il token JS.
2. Incollalo in `"cloudflareAnalyticsToken"` dentro `src/config/site.json`.

## 5. Verifica Moduli Esterni
- **Brevo**: Testa l'invio di un'email nel box "Anteprima Gratuita" e verifica che arrivi l'email automatica con la checklist PDF.
- **Tally.so**: Verifica che il sondaggio `https://tally.so/r/DqVXp5` sia pubblicato e attivo.
