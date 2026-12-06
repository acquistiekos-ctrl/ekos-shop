# Shop EKOS Coatings (versione di prova: /shop-test)

Architettura: pagine statiche su GitHub Pages + **Supabase** (database, accessi, archivio file, funzioni) + **Stripe** (carte; PayPal si attiva dentro Stripe) + **Resend** (email, opzionale).
Il sito attuale e il link /shop verso eBay NON sono toccati.

## Messa in funzione (una volta sola)
1. **Supabase**: crea un progetto su supabase.com (regione UE). In *SQL Editor* incolla ed esegui `schema.sql`.
2. In *Project Settings › API* copia *Project URL* e chiave *anon public* dentro `config.js`. (Mai la chiave "service_role" nei file del sito.)
3. **Diventa amministratore**: in `/shop-test/#/account` registrati con la tua email e conferma; poi in SQL Editor: `update profiles set is_admin=true where id=(select id from auth.users where email='LA-TUA-EMAIL');`
4. **Stripe**: crea l'account, attiva i metodi (carte, PayPal) in *Impostazioni › Metodi di pagamento*. Copia la chiave segreta (sk_...).
5. **Funzioni** (con la Supabase CLI):
   ```
   supabase secrets set STRIPE_SECRET_KEY=sk_... SITE_URL=https://ekoscoatings.it
   supabase functions deploy create-order
   supabase functions deploy stripe-webhook --no-verify-jwt
   ```
   In Stripe › Sviluppatori › Webhook aggiungi l'endpoint `https://<progetto>.supabase.co/functions/v1/stripe-webhook`, evento `checkout.session.completed`, poi `supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...`.
6. **Email** (opzionale ma consigliata): account Resend, verifica il dominio, `supabase secrets set RESEND_API_KEY=re_... FROM_EMAIL="EKOS Coatings <ordini@ekoscoatings.it>"`.
7. **Admin** `/shop-test/admin.html` › *prodotti* › "Importa i 61 prodotti del sito" (arrivano nascosti e senza prezzo, con descrizioni, caratteristiche e schede tecniche già presenti sul sito). Per ogni prodotto aggiungi formati, prezzi, giacenze, scheda di sicurezza e attivalo.

## Regole già impostate
IVA 22%, spedizione 9,99 € (IVA inclusa, modificabile in Admin › impostazioni, con soglia di gratuità e costo particolare per prodotto), bonifico su IBAN indicato in schema.sql (modificabile da Admin).
I prezzi inseriti e mostrati sono IVA INCLUSA (come su eBay); nel riepilogo l'IVA è indicata come quota contenuta nel totale. Prezzi, sconti, stock e totali sono ricalcolati dal server: il browser non può alterarli.
Un prodotto senza prezzo non è acquistabile (mostra "Prezzo su richiesta").

## Prima della pubblicazione (da fare)
- Prova completa con le chiavi *test* di Stripe, poi passa alle chiavi *live*.
- Policy di privacy, condizioni di vendita, diritto di recesso (per i clienti consumatori) e cookie: servono testi legali approvati da te/dal tuo consulente.
- SEO: ora gli URL usano `#/` e Google non li indicizza bene; prima del lancio si generano pagine statiche per prodotto + sitemap. Non ancora fatto.
- Sostituire il link SHOP del menu e togliere eBay solo dopo il tuo OK.
