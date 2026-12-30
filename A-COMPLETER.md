# À compléter — page de vente L'Institut Digital

Refonte propre de la page systeme.io (offre « IA Institut ») : mêmes sections, mêmes textes,
mêmes visuels, prix : **5 €**, comme la page d'origine (paiement unique, accès + appel de lancement).
Tous les réglages sont dans `reglages.js`.

## Branchements
- [x] **Plan Whop** → `WHOP_PLAN_ID` = plan_Bipf1NAxdTZAK (« Offre IA », compte ScaleX, 5 € au checkout le 30/12 ; 19,99 € à l’origine, vérifié chez Whop le 08/12)
- [ ] Webhook Whop → fonction `whop-webhook` du CRM (pose `paye_at` sur le lead grâce à `metadata.lead_id`)
- [x] Projet Supabase du CRM branché (institut-digital, Paris) → `SUPABASE_URL`, `SUPABASE_ANON_KEY` dans reglages.js
- [ ] Pixel Meta / TikTok → `PIXELS` (PageView, InitiateCheckout, Purchase sur merci.html)
- [ ] Domaine définitif (ajouter aussi l'adresse de merci.html comme URL de retour côté Whop si besoin)
- [ ] Vidéo de bienvenue sur merci.html → `VIDEO_MERCI` (facultatif, masquée si vide)
- [ ] Test complet : lead « TEST A SUPPRIMER » → paiement réel → merci.html « Paiement confirmé » → lead payé dans le CRM

## À valider
- [x] Libellé des boutons : « Je lance ma boutique pour 5 € » (validé)
- [x] Merci : réservation de l'appel juste après le paiement, sur notre calendrier (créneaux = dispos des setters dans le CRM). Sans setter dispo, la page dit « l'équipe te contacte sur WhatsApp ».
- [ ] Chiffres de résultats et captures Shopify repris de la page d'origine : à garder seulement si le client peut les justifier (captures réelles, accord des élèves)

## Légal (legal.html)
- [ ] Société, directeur de publication, contact, région Supabase (Paris, eu-west-3)
- [ ] CGV : contenu de l'accès, rétractation (contenu numérique), remboursement, plateforme partenaire payante à part
- [ ] Confidentialité : durées de conservation, sous-traitants, enregistrement des appels

## Médias
- Images converties en WebP dans `img/` ; vidéos témoins et VSL hébergées avec la page (`videos/`, ~24 Mo pour la VSL).
- Sources d'origine (codes systeme.io, fichiers bruts) : `~/Marcel Base44/sources-brutes/` (hors dépôt).
