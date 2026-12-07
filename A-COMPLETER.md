# À compléter — page de vente L'Institut Digital

Refonte propre de la page systeme.io (offre « IA Institut ») : mêmes sections, mêmes textes,
mêmes visuels, prix passé de 19,99 € à **14,99 €** (paiement unique, accès + appel de lancement).
Tous les réglages sont dans `reglages.js`.

## Branchements
- [ ] **Plan Whop à 14,99 €** → `WHOP_PLAN_ID` (l'ancien plan_Bipf1NAxdTZAK est à 19,99 € : ne pas le réutiliser)
- [ ] Webhook Whop → fonction `whop-webhook` du CRM (pose `paye_at` sur le lead grâce à `metadata.lead_id`)
- [ ] Projet Supabase du CRM → `SUPABASE_URL`, `SUPABASE_ANON_KEY` (clé anon seulement)
- [ ] Pixel Meta / TikTok → `PIXELS` (PageView, InitiateCheckout, Purchase sur merci.html)
- [ ] Domaine définitif (ajouter aussi l'adresse de merci.html comme URL de retour côté Whop si besoin)
- [ ] Vidéo de bienvenue sur merci.html → `VIDEO_MERCI` (facultatif, masquée si vide)
- [ ] Test complet : lead « TEST A SUPPRIMER » → paiement réel → merci.html « Paiement confirmé » → lead payé dans le CRM

## À valider
- [ ] Libellé des boutons : gardé tel quel « Je lance ma boutique pour 14,99 € » (l'achat sert à réserver l'appel de lancement)
- [ ] Merci : « Un coach t'appelle dans les 24h » (page d'origine) alors que l'offre dit « tu réserves ton appel juste après ton paiement » → choisir l'un des deux (lien de réservation sur merci.html ou appel sortant)
- [ ] Chiffres de résultats et captures Shopify repris de la page d'origine : à garder seulement si le client peut les justifier (captures réelles, accord des élèves)

## Légal (legal.html)
- [ ] Société, directeur de publication, contact, région Supabase
- [ ] CGV : contenu de l'accès, rétractation (contenu numérique), remboursement, plateforme partenaire payante à part
- [ ] Confidentialité : durées de conservation, sous-traitants, enregistrement des appels

## Médias
- Images converties en WebP dans `img/` ; vidéos témoins et VSL hébergées avec la page (`videos/`, ~24 Mo pour la VSL).
- Sources d'origine (codes systeme.io, fichiers bruts) : `~/Marcel Base44/sources-brutes/` (hors dépôt).
