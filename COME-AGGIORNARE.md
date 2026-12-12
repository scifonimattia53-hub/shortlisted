# COME-AGGIORNARE — Manutenzione Rapida del Sito Senza Toccare Codice

Tutti i parametri principali si modificano direttamente da file JSON nella cartella `src/config/`:

- **Cambiare Prezzo, Valuta o Giorni di Rimborso**:
  Modifica `src/config/prices.json`.
  - Cambia `"amount": 29.99` per aggiornare automaticamente prezzi, badge e dati strutturati Schema.org in tutte le 6 lingue.
  - Cambia `"refundDays": 14` (se imposti `0`, la sezione garanzia volontaria sparisce automaticamente ovunque).

- **Aggiornare Link Checkout Polar, Dominio, Email o Dati Legali**:
  Modifica `src/config/site.json`.

- **Aggiungere Recensioni Verificate**:
  Aggiungi oggetti in `src/data/reviews.json` con questo formato:
  ```json
  [
    {
      "author": "Marco B.",
      "role": "Product Manager",
      "rating": 5,
      "text": "Modelli Word pulitissimi, finalmente il portale ha estratto tutte le esperienze senza errori.",
      "date": "2026-12-20",
      "locale": "it"
    }
  ]
  ```
  *Regola fondamentale: inserisci esclusivamente recensioni autentiche ricevute da acquirenti reali.*

Ogni volta che modifichi un file su GitHub e fai **Commit changes**, **Cloudflare Pages** ricostruisce e pubblica automaticamente il sito aggiornato in circa 40 secondi.
