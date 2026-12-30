/* ============================================================
   RÉGLAGES — L'Institut Digital. Tout ce qui reste à brancher est ici.
   Lu par index.html (la page) et merci.html (la confirmation).
   ============================================================ */

/* Le prix affiché partout (boutons, bloc prix, fenêtre, FAQ, barre mobile).
   Il doit être celui du plan Whop ci-dessous. */
var PRIX = '5 €';

/* Paiement : plan Whop à 5 € (paiement unique ; 19,99 € au départ, 4,99 € du 22 au 24/12, 19,99 € du 25/12, 5,00 € vérifié au checkout Whop le 30/12/2026).
   L'ancien plan (plan_wi9MoNXWyeYN9) n'est plus utilisé (choix de Martin, 08/12).
   Vide = la fenêtre enregistre le lead puis affiche « paiement bientôt disponible ».
   Plan « Offre IA » du compte Whop ScaleX (fourni par Martin le 08/12). */
var WHOP_PLAN_ID = 'plan_Bipf1NAxdTZAK';

/* Enregistrement des leads : table `leads` du projet Supabase du CRM.
   La clé anon est PUBLIQUE par conception (RLS : insertion seule).
   Jamais la clé service_role ici. Vide = le lead n'est pas enregistré
   (le paiement reste possible) et la console le signale.
   [À FOURNIR : projet Supabase du CRM de l'Institut] */
var SUPABASE_URL      = 'https://weqlmkkljbgululilhof.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlcWxta2tsamJndWx1bGlsaG9mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NzcwOTcsImV4cCI6MjExMjI1MzA5N30.2wIIppWLgXjCdKBq9J7CW8aodmDFoWxKZoMqA-mOb5Y';

/* Chaque lead part avec cette source. */
var SOURCE = 'institut-digital';

/* La vidéo de présentation (verticale 9:16) et son image d'attente.
   Nouvelle vidéo = nouveau nom de fichier (cache de 7 jours). */
var VSL = { fichier: 'videos/vsl-institut-01.mp4', affiche: 'img/vsl-affiche-01.webp' };

/* Pixels : vides = rien n'est chargé.
   Meta : PageView, InitiateCheckout à l'étape paiement, Purchase sur merci.html.
   [À FOURNIR : ID du pixel Meta / TikTok] */
var PIXELS = { meta: '', tiktok: '' };

/* Pages légales. [À FOURNIR : contenu de legal.html] */
var LIENS = { mentions: 'legal.html#mentions', cgv: 'legal.html#cgv', confidentialite: 'legal.html#confidentialite' };

/* Page de confirmation après paiement. */
var URL_MERCI = 'merci.html';

/* Vidéo de bienvenue sur merci.html (MP4, 16:9 ou 9:16). Vide = bloc masqué.
   [À FOURNIR si souhaité] */
var VIDEO_MERCI = '';
