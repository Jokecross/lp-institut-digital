# L'Institut Digital — page de vente

Page statique sans build (HTML + CSS + JS), sur le modèle de nos pages clients.

- `index.html` — la page ; `merci.html` — confirmation après paiement ; `legal.html` — mentions, CGV, confidentialité
- `reglages.js` — prix, plan Whop, Supabase, pixels, vidéos : **tout ce qui se règle est là**
- `institut.css` — charte (noir #0a0a0a, dégradé #a855f7 → #e935e3, Space Grotesk + Inter en local)
- `page.js` / `merci.js` — comportement

Parcours : bouton → fenêtre (prénom, e-mail, WhatsApp, case de confirmation, code promo) →
lead enregistré dans Supabase (opt-in) → paiement Whop intégré (19,99 €, `metadata.lead_id`) → `merci.html?lead=…`, où la personne réserve son appel de lancement (fonctions `rdv_etat`, `rdv_calendrier`, `rdv_reserver` de la base du CRM).

Aperçu : `python3 -m http.server 8260 --bind 127.0.0.1` puis http://127.0.0.1:8260
