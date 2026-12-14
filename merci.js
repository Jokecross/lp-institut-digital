/* ============================================================
   L'Institut Digital — page de confirmation (merci.html).
   ============================================================ */
(function(){
  'use strict';
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $$('[data-prix]').forEach(function(el){ el.textContent = PRIX; });
  $$('[data-lien]').forEach(function(a){ var l = LIENS[a.getAttribute('data-lien')]; if (l) a.href = l; });

  var lead = null;
  try { lead = new URLSearchParams(location.search).get('lead') || (JSON.parse(sessionStorage.getItem('institut_lead') || 'null') || {}).id || null; } catch(e){}

  /* ---------- Pixel : Purchase, une seule fois par lead ---------- */
  if (PIXELS.meta){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXELS.meta); fbq('track', 'PageView');
    var cle = 'institut_achat_' + (lead || 'x');
    try {
      if (!localStorage.getItem(cle)){
        // eventID = identifiant du lead : un envoi serveur futur sera dédoublonné.
        fbq('track', 'Purchase', { value: parseFloat(PRIX.replace(',', '.')) || 0, currency: 'EUR' }, lead ? { eventID: 'achat-' + lead } : undefined);
        localStorage.setItem(cle, '1');
      }
    } catch(e){}
  }

  /* ---------- Paiement confirmé ----------
     Plus de réservation de créneau : dès que le paiement est passé (webhook
     Whop), le lead tombe dans les Leads du jour du CRM et un sales l'appelle.
     La page ne fait qu'afficher si le paiement est bien confirmé. */
  var statut = $('#statut'), essais = 0;
  function verifierEtat(){
    fetch(SUPABASE_URL + '/rest/v1/rpc/rdv_etat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY },
      body: JSON.stringify({ p_lead: lead })
    }).then(function(r){ return r.ok ? r.json() : null; }).then(function(e){
      if (!e) return;
      var paye = !!e.paye;
      statut.className = paye ? 'pilule ok' : 'pilule attente';
      statut.textContent = paye ? 'Paiement confirmé' : 'Paiement en cours de vérification';
      if (!paye && ++essais < 40) setTimeout(verifierEtat, 3000);
    }).catch(function(){});
  }
  if (lead && SUPABASE_URL && SUPABASE_ANON_KEY) verifierEtat();

  /* ---------- Vidéo de bienvenue ---------- */
  var bv = $('#bienvenue');
  if (VIDEO_MERCI){
    var v = $('video', bv); v.src = VIDEO_MERCI + '#t=0.5'; bv.hidden = false;
    v.addEventListener('loadedmetadata', function(){ if (v.videoHeight > v.videoWidth) bv.classList.add('vertical'); });
  }

  /* ---------- Témoignages vidéo ---------- */
  var LIRE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
  var piste = $('#piste'), n = +piste.getAttribute('data-clips') || 0, html = '';
  for (var i = 1; i <= n; i++){
    var k = (i < 10 ? '0' : '') + i;
    html += '<div class="clip"><video preload="none" playsinline poster="img/temoins/clip-' + k + '.webp" src="videos/temoins/clip-' + k + '.mp4"></video>'
          + '<button type="button" class="lire" aria-label="Lire la vidéo ' + i + '">' + LIRE + '</button></div>';
  }
  piste.innerHTML = html;
  var clips = $$('.clip', piste);
  function arreterAutres(cur){ $$('video').forEach(function(x){ if (x !== cur){ x.pause(); x.controls = false; var c = x.closest('.clip'); if (c) c.classList.remove('en-lecture'); } }); }
  clips.forEach(function(c){
    var x = $('video', c);
    function lire(){ arreterAutres(x); x.controls = true; c.classList.add('en-lecture'); x.play(); }
    $('.lire', c).addEventListener('click', lire);
    x.addEventListener('click', function(){ if (!c.classList.contains('en-lecture')) lire(); });
    x.addEventListener('ended', function(){ c.classList.remove('en-lecture'); x.controls = false; });
  });
  $$('.m-fleches button').forEach(function(b){
    b.addEventListener('click', function(){ piste.scrollBy({ left: (+b.getAttribute('data-sens')) * ((clips[0] ? clips[0].offsetWidth : 240) + 16), behavior: 'smooth' }); });
  });

  /* ---------- Agrandir une capture ---------- */
  var loupe = $('#loupe'), li = $('img', loupe);
  $$('.capture').forEach(function(f){ f.addEventListener('click', function(){ var im = $('img', f); li.src = im.src; li.alt = im.alt; loupe.classList.add('ouverte'); }); });
  loupe.addEventListener('click', function(){ loupe.classList.remove('ouverte'); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') loupe.classList.remove('ouverte'); });

  /* ---------- Apparitions au défilement ---------- */
  var els = $$('.rv');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('vu'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function(el, i){ el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else els.forEach(function(el){ el.classList.add('vu'); });
})();
