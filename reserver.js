/* ============================================================
   /reserver — le lead choisit le jour et l'heure de son appel.
   Les créneaux viennent de la base (rpc resa_creneaux) : la base
   décide aussi quel sales prend l'appel (le moins chargé du jour
   parmi ceux libres à cette heure). Tout s'affiche à l'heure de Paris.
   ============================================================ */
(function(){
  var CAMPAGNE = 'noel', DUREE = 30, TZ = 'Europe/Paris';
  var $ = function(s){ return document.querySelector(s); };
  var jours = $('#jours'), heures = $('#heures'), form = $('#form'), msg = $('#msg');
  var creneaux = [], jourChoisi = null, choisi = null, envoi = false;

  function fmt(d, o, tz){ return new Intl.DateTimeFormat('fr-FR', Object.assign({ timeZone: tz || TZ }, o)).format(d); }
  function heure(d, tz){ return fmt(d, { hour: '2-digit', minute: '2-digit' }, tz).replace(':', 'h'); }
  function cleJour(d){ return fmt(d, { year: 'numeric', month: '2-digit', day: '2-digit' }); }
  function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
  function quand(d){ return maj(fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })) + ' à ' + heure(d); }
  /* Défilement vertical seul : scrollIntoView décale aussi le conteneur
     (overflow:hidden à cause des halos) sur les écrans larges. */
  function allerA(el){
    var y = el.getBoundingClientRect().top + window.pageYOffset - 24;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
  function dire(t, err){ msg.textContent = t || ''; msg.className = 'resa-msg' + (err ? ' err' : ''); }

  function rpc(nom, corps){
    return fetch(SUPABASE_URL + '/rest/v1/rpc/' + nom, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY },
      body: JSON.stringify(corps)
    }).then(function(r){
      return r.json().then(function(j){ if (!r.ok) throw new Error((j && j.message) || 'Erreur'); return j; });
    });
  }

  /* ---------- Les créneaux ---------- */
  function charger(garderJour){
    return rpc('resa_creneaux', { p_campagne: CAMPAGNE }).then(function(liste){
      creneaux = (liste || []).map(function(c){ return { d: new Date(c.debut), libre: !!c.libre }; });
      dessinerJours(garderJour);
    }).catch(function(){
      heures.innerHTML = '';
      dire('Les créneaux ne se chargent pas. Vérifie ta connexion et recharge la page.', true);
    });
  }

  function dessinerJours(garderJour){
    var parJour = {}, ordre = [];
    creneaux.forEach(function(c){
      var k = cleJour(c.d);
      if (!parJour[k]){ parJour[k] = { d: c.d, libres: 0 }; ordre.push(k); }
      if (c.libre) parJour[k].libres++;
    });
    if (!ordre.length){
      jours.innerHTML = '';
      heures.innerHTML = '<p class="r-vide">Il n\'y a plus de créneau disponible pour le moment.</p>';
      return;
    }
    if (!garderJour || !parJour[jourChoisi]){
      jourChoisi = ordre.filter(function(k){ return parJour[k].libres > 0; })[0] || ordre[0];
    }
    jours.innerHTML = ordre.map(function(k){
      var j = parJour[k];
      return '<button type="button" class="resa-jour" role="tab" data-k="' + k + '" aria-selected="' + (k === jourChoisi) + '"' +
        (j.libres ? '' : ' disabled') + '><small>' + fmt(j.d, { weekday: 'short' }).replace('.', '') + '</small><b>' +
        fmt(j.d, { day: 'numeric' }) + ' ' + fmt(j.d, { month: 'short' }).replace('.', '') + '</b><em>' +
        (j.libres ? j.libres + ' dispo' + (j.libres > 1 ? 's' : '') : 'Complet') + '</em></button>';
    }).join('');
    dessinerHeures();
  }

  function dessinerHeures(){
    var liste = creneaux.filter(function(c){ return cleJour(c.d) === jourChoisi; });
    heures.innerHTML = liste.map(function(c){
      var iso = c.d.toISOString();
      return '<button type="button" class="resa-heure" data-d="' + iso + '" aria-pressed="' + (choisi === iso) + '"' +
        (c.libre ? '' : ' disabled aria-label="' + heure(c.d) + ', complet"') + '>' + heure(c.d) + '</button>';
    }).join('');
  }

  jours.addEventListener('click', function(e){
    var b = e.target.closest('.resa-jour'); if (!b || b.disabled) return;
    jourChoisi = b.getAttribute('data-k');
    jours.querySelectorAll('.resa-jour').forEach(function(x){ x.setAttribute('aria-selected', String(x === b)); });
    dessinerHeures();
  });

  heures.addEventListener('click', function(e){
    var b = e.target.closest('.resa-heure'); if (!b || b.disabled) return;
    choisi = b.getAttribute('data-d');
    $('#choixTexte').textContent = quand(new Date(choisi));
    $('#blocCreneau').hidden = true;
    form.hidden = false; dire('');
    try { $('#f-prenom').value ? $('#f-tel').focus() : $('#f-prenom').focus(); } catch(x){}
    allerA(form);
  });

  $('#changer').addEventListener('click', function(){
    form.hidden = true; $('#blocCreneau').hidden = false; dire('');
    dessinerHeures();
  });

  /* ---------- Le téléphone (même logique que la page de vente) ---------- */
  var PAYS = [
    ['FR','France','33'],['BE','Belgique','32'],['CH','Suisse','41'],['LU','Luxembourg','352'],['MC','Monaco','377'],
    ['CA','Canada','1'],['MA','Maroc','212'],['DZ','Algérie','213'],['TN','Tunisie','216'],['SN','Sénégal','221'],
    ['CI',"Côte d'Ivoire",'225'],['CM','Cameroun','237'],['RE','Réunion','262'],['GP','Guadeloupe','590'],
    ['MQ','Martinique','596'],['GF','Guyane','594'],['ES','Espagne','34'],['IT','Italie','39'],['DE','Allemagne','49'],
    ['PT','Portugal','351'],['NL','Pays-Bas','31'],['GB','Royaume-Uni','44'],['US','États-Unis','1']
  ];
  var fInd = $('#f-indicatif');
  fInd.innerHTML = PAYS.map(function(p){ return '<option value="' + p[2] + '" aria-label="' + p[1] + ' +' + p[2] + '">' + p[0] + ' +' + p[2] + '</option>'; }).join('');
  var ZERO_GARDE = ['225', '39'];
  function versE164(ind, brut){
    var s = String(brut).trim();
    // Un numéro tapé avec son indicatif (+213…, 00213…) est pris tel quel.
    if (/^(\+|00)/.test(s)) return '+' + s.replace(/^00/, '').replace(/\D/g, '');
    var c = s.replace(/\D/g, '');
    if (ZERO_GARDE.indexOf(ind) === -1) c = c.replace(/^0+/, '');
    return c ? '+' + ind + c : '';
  }

  /* Un lien envoyé par un sales peut préremplir : ?prenom=…&tel=…&email=… */
  var q = new URLSearchParams(location.search);
  if (q.get('prenom')) $('#f-prenom').value = q.get('prenom').slice(0, 80);
  if (q.get('nom')) $('#f-nom').value = q.get('nom').slice(0, 80);
  if (q.get('email')) $('#f-email').value = q.get('email').slice(0, 160);
  if (q.get('tel')) $('#f-tel').value = q.get('tel').slice(0, 30);

  /* ---------- La réservation ---------- */
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (envoi || !choisi) return;
    var prenom = $('#f-prenom').value.trim(), tel = versE164(fInd.value, $('#f-tel').value);
    $('#c-prenom').classList.toggle('invalide', !prenom);
    var chiffres = tel.replace(/\D/g, '');
    var telOk = chiffres.length >= 9 && chiffres.length <= 15;
    $('#c-tel').classList.toggle('invalide', !telOk);
    if (!prenom || !telOk) return;

    envoi = true;
    var bouton = $('#envoyer'); bouton.disabled = true; bouton.textContent = 'Réservation…';
    dire('');
    rpc('resa_reserver', {
      p_prenom: prenom, p_nom: $('#f-nom').value.trim() || null, p_tel: tel,
      p_email: $('#f-email').value.trim() || null, p_debut: choisi, p_campagne: CAMPAGNE
    }).then(function(r){
      if (r && r.ok) return montrerFait(r.debut, r.prenom, false);
      if (r && r.raison === 'deja') return montrerFait(r.debut, r.prenom, true);
      // Pris entre-temps : on recharge et on revient au choix de l'heure.
      choisi = null;
      form.hidden = true; $('#blocCreneau').hidden = false;
      dire('Ce créneau vient d\'être pris. Choisis-en un autre.', true);
      return charger(true);
    }).catch(function(err){
      dire(String(err.message || 'La réservation n\'a pas abouti. Réessaie.'), true);
    }).then(function(){
      envoi = false; bouton.disabled = false; bouton.textContent = 'Réserver mon appel';
    });
  });

  function montrerFait(debut, prenom, deja){
    var d = new Date(debut), f = new Date(d.getTime() + DUREE * 60000);
    $('#faitSur').textContent = deja ? 'Tu as déjà un appel réservé' : 'C\'est réservé';
    $('#faitQuand').textContent = quand(d);
    var local = null;
    try { local = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch(x){}
    $('#faitLocal').textContent = local && heure(d, local) !== heure(d)
      ? 'Heure de Paris. Chez toi : ' + heure(d, local) + '.' : 'Heure de Paris.';
    $('#faitAvec').textContent = (prenom ? prenom + ', coach de l\'Institut, t\'appelle' : 'Un coach de l\'Institut t\'appelle') +
      ' sur ton numéro. ' + DUREE + ' minutes.' + (deja ? ' Pour changer d\'heure, réponds au message de ton coach.' : '');
    var z = function(x){ return x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
    var titre = 'Appel avec ton coach · L\'Institut Digital',
        texte = 'Ton coach de l\'Institut t\'appelle sur le numéro que tu as donné. Garde ton téléphone près de toi.';
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Institut Digital//Appel//FR', 'BEGIN:VEVENT',
      'UID:appel-' + z(d) + '-' + Math.random().toString(36).slice(2) + '@institut-digital', 'DTSTAMP:' + z(new Date()),
      'DTSTART:' + z(d), 'DTEND:' + z(f), 'SUMMARY:' + titre, 'DESCRIPTION:' + texte,
      'BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:' + titre, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    $('#ics').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
    $('#google').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(titre) +
      '&dates=' + z(d) + '/' + z(f) + '&details=' + encodeURIComponent(texte);
    $('#choix').hidden = true; $('#fait').hidden = false;
    allerA($('.resa'));
  }

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY){ dire('Réservation indisponible pour le moment.', true); return; }
  charger(false);
  // Les créneaux bougent pendant qu'on regarde : on rafraîchit chaque minute.
  setInterval(function(){ if (!form.hidden || envoi) return; charger(true); }, 60000);
})();
