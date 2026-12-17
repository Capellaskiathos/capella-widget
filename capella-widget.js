/* CAPELLA | Σύγκριση τιμών - πλωτό widget
   Για αλλαγή τιμών: μόνο το κομμάτι 01 | ΡΥΘΜΙΣΕΙΣ πιο κάτω. */
(function () {
  if (document.getElementById('cpw-float-css')) return;
  var st = document.createElement('style'); st.id = 'cpw-float-css';
  st.textContent = "\n  #cpw-float{--green:#435249;--green-deep:#303e36;--green-soft:#53645b;--ink:#303435;--muted:#66706b;--sand:#f1f0ea;--sand-light:#f8f7f3;--line:#d3d8d4;--accent:#d4c19c;\n    position:fixed;right:24px;bottom:24px;z-index:9000;color:var(--ink);font-family:Inter,Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}\n  #cpw-float *{box-sizing:border-box}\n  #cpw-float button{font-family:inherit}\n  #cpw-float .cpw-pill{display:flex;align-items:center;gap:10px;min-height:46px;padding:10px 16px;border:0;border-radius:0;background:var(--green);color:#fff;box-shadow:0 10px 28px rgba(39,50,44,.22);cursor:pointer;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;transition:background .25s ease,transform .3s ease,opacity .3s ease}\n  #cpw-float .cpw-pill:hover{background:var(--green-deep)}\n  #cpw-float .cpw-pill b{font-family:Georgia,\"Times New Roman\",serif;font-size:17px;font-weight:400;letter-spacing:0;text-transform:none}\n  #cpw-float .cpw-short{display:none}\n  #cpw-float .cpw-pill svg{width:12px;height:12px;fill:none;stroke:#fff;stroke-width:2}\n  #cpw-float .cpw-card{width:330px;background:#fff;box-shadow:0 18px 44px rgba(39,50,44,.22)}\n  #cpw-float[data-open=\"false\"] .cpw-card{display:none}\n  #cpw-float[data-open=\"true\"] .cpw-pill{display:none}\n  #cpw-float .cpw-head{position:relative;padding:18px 20px 12px}\n  #cpw-float .cpw-eyebrow{margin:0 0 6px;color:var(--green-soft);font-size:10px;font-weight:700;letter-spacing:.17em;text-transform:uppercase}\n  #cpw-float .cpw-title{margin:0;color:var(--green);font-family:Georgia,\"Times New Roman\",serif;font-size:21px;font-weight:400;line-height:1.15}\n  #cpw-float .cpw-close{position:absolute;top:10px;right:10px;width:34px;height:34px;padding:0;border:0;background:transparent;color:var(--muted);cursor:pointer;font-size:22px;line-height:1}\n  #cpw-float .cpw-close:hover{color:var(--green)}\n  #cpw-float .cpw-tabs{display:grid;grid-template-columns:1fr 1fr;margin:0 20px;border:1px solid var(--line)}\n  #cpw-float .cpw-tab{min-height:36px;padding:6px 4px;border:0;background:#fff;color:var(--muted);cursor:pointer;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}\n  #cpw-float .cpw-tab[aria-selected=\"true\"]{background:var(--sand);color:var(--green)}\n  #cpw-float .cpw-meta{margin:10px 20px 8px;color:var(--muted);font-size:12px}\n  #cpw-float .cpw-row{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:6px 20px}\n  #cpw-float .cpw-row--member{padding:11px 20px;background:var(--green);color:#fff}\n  #cpw-float .cpw-row--member span:first-child{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}\n  #cpw-float .cpw-row--member span:last-child{font-family:Georgia,serif;font-size:25px;line-height:1}\n  #cpw-float .cpw-row--direct{margin:0 20px;padding:9px 0;border-bottom:1px solid var(--line)}\n  #cpw-float .cpw-row--direct span:last-child{font-family:Georgia,serif;font-size:18px;color:var(--green)}\n  #cpw-float .cpw-row--ota{color:var(--muted)}\n  #cpw-float .cpw-row--ota span:last-child{text-decoration:line-through;text-decoration-color:#a3aaa5}\n  #cpw-float .cpw-save{margin:8px 20px 0;padding:9px 12px;border-left:3px solid var(--accent);background:var(--sand-light);font-size:13px}\n  #cpw-float .cpw-save strong{color:var(--green)}\n  #cpw-float a.cpw-book{display:flex;min-height:46px;margin:14px 20px 0;align-items:center;justify-content:center;border:1px solid var(--green);background:var(--green);color:#fff!important;font-size:12px;font-weight:700;letter-spacing:.06em;text-decoration:none;text-transform:uppercase;transition:background .25s ease,color .25s ease}\n  #cpw-float a.cpw-book:hover{background:#fff;color:var(--green)!important}\n  #cpw-float a.cpw-join{display:block;margin:10px 20px 0;color:var(--green)!important;font-size:12px;font-weight:700;text-align:center;text-decoration:underline;text-underline-offset:3px}\n  #cpw-float .cpw-note{margin:10px 20px 0;padding-bottom:16px;color:var(--muted);font-size:10px;line-height:1.45}\n  #cpw-float :is(button,a):focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n  #cpw-float{opacity:0;transform:translateY(12px);transition:opacity .4s ease,transform .4s ease}\n  #cpw-float.is-visible{opacity:1;transform:none}\n  @media (max-width:620px){\n    #cpw-float{right:12px;bottom:12px}\n    #cpw-float .cpw-pill{min-height:38px;padding:7px 12px;gap:7px;font-size:10px;letter-spacing:.06em;box-shadow:0 6px 18px rgba(39,50,44,.22)}\n    #cpw-float .cpw-pill b{font-size:15px}\n    #cpw-float .cpw-long{display:none}\n    #cpw-float .cpw-short{display:inline}\n    #cpw-float[data-open=\"true\"]{right:0;bottom:0;left:0}\n    #cpw-float .cpw-card{width:100%;max-height:85vh;overflow:auto;box-shadow:0 -10px 30px rgba(39,50,44,.25)}\n  }\n  @media (prefers-reduced-motion:reduce){#cpw-float,#cpw-float *{transition:none!important}}";
  (document.head || document.documentElement).appendChild(st);
})();

(function () {
  if (document.getElementById('cpw-float')) return;

  /* ======================================================================
     01 | ΡΥΘΜΙΣΕΙΣ - Τιμές WebHotelier (Prepay & Save) και ποσοστά
     ====================================================================== */
  var CFG = {
    /* Πραγματικές τιμές 7 νυχτών, ελεγμένες ζωντανά 17/12/2026, μη επιστρεπτέες, 2 ενήλικες.
       booking / expedia = τιμή για μέλη της πλατφόρμας (η χαμηλότερη που βλέπει ο πελάτης τους). */
    checkin: '2027-07-01', checkout: '2027-07-08', nights: 7,
    stays: [
      { name: 'Skiathos Town',       room: 'Standard King Room', member: 911.05, direct: 959,  booking: 1055,    expedia: 1065 },
      { name: 'Skiathos Residences', room: 'Superior King Room', member: 1043,   direct: 1099, booking: 1203.05, expedia: 1240.70 }
    ],
    bookingUrl: 'https://capellahotels.reserve-online.net/',
    joinPath: 'offers/',              /* σελίδα Members Club */
    updated: '2026-12-17',
    desktopOpenDelay: 2500,           /* ms πριν ανοίξει η κάρτα σε υπολογιστή */
    mobileShowAfterScroll: 300        /* px κύλισης πριν φανεί η ετικέτα στο κινητό */
  };

  /* 02 | Γλώσσα σελίδας και κείμενα */
  var lang = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  var TXT = {
    en: { loc:'en-GB', engine:'en_US', home:'', eyebrow:'Official direct booking', title:'Your best price is here',
          pill:'Book direct & save up to', pillShort:'Save up to', meta:'7 nights · {d} · 2 adults · {r} · non-refundable',
          member:'Member Rate', direct:'Direct rate', save:'Save at least <strong>€{s}</strong> vs. booking sites.',
          book:'Check availability', join:'Join Members Club', close:'Close', open:'Show price comparison',
          note:'Prices for the stay shown, as listed on each site on {u}. Booking.com and Expedia prices include their member discounts.' },
    el: { loc:'el-GR', engine:'el', home:'el/', eyebrow:'Επίσημη απευθείας κράτηση', title:'Η καλύτερη τιμή είναι εδώ',
          pill:'Απευθείας κράτηση, κερδίζετε έως', pillShort:'Κερδίστε έως', meta:'7 νύχτες · {d} · 2 ενήλικες · {r} · μη επιστρεπτέα',
          member:'Τιμή μέλους', direct:'Απευθείας τιμή', save:'Εξοικονομείτε τουλάχιστον <strong>€{s}</strong> έναντι των πλατφορμών.',
          book:'Έλεγχος διαθεσιμότητας', join:'Γίνετε μέλος', close:'Κλείσιμο', open:'Σύγκριση τιμών',
          note:'Τιμές για τη διαμονή που αναγράφεται, όπως εμφανίζονταν σε κάθε κανάλι στις {u}. Οι τιμές Booking.com και Expedia περιλαμβάνουν τις εκπτώσεις μελών τους.' },
    it: { loc:'it-IT', engine:'it', home:'it/', eyebrow:'Prenotazione diretta ufficiale', title:'Il miglior prezzo è qui',
          pill:'Prenota diretto, risparmi fino a', pillShort:'Risparmi fino a', meta:'7 notti · {d} · 2 adulti · {r} · non rimborsabile',
          member:'Tariffa membri', direct:'Tariffa diretta', save:'Risparmi almeno <strong>€{s}</strong> rispetto ai siti di prenotazione.',
          book:'Verifica disponibilità', join:'Diventa membro', close:'Chiudi', open:'Confronto prezzi',
          note:'Prezzi per il soggiorno indicato, come pubblicati su ciascun sito il {u}. I prezzi di Booking.com ed Expedia includono i loro sconti per i membri.' },
    de: { loc:'de-DE', engine:'de', home:'de/', eyebrow:'Offizielle Direktbuchung', title:'Ihr bester Preis ist hier',
          pill:'Direkt buchen, bis zu', pillShort:'Sparen bis', meta:'7 Nächte · {d} · 2 Erwachsene · {r} · nicht erstattbar',
          member:'Mitgliederpreis', direct:'Direktpreis', save:'Sparen Sie mindestens <strong>€{s}</strong> gegenüber Buchungsportalen.',
          book:'Verfügbarkeit prüfen', join:'Mitglied werden', close:'Schließen', open:'Preisvergleich',
          note:'Preise für den angegebenen Aufenthalt, wie am {u} auf der jeweiligen Website angezeigt. Die Preise von Booking.com und Expedia enthalten deren Mitgliederrabatte.' }
  };
  var t = TXT[lang] || TXT.en;

  /* 03 | Στρογγυλοποίηση: δικές μας τιμές προς τα πάνω, τιμές καναλιών προς τα κάτω */
  var prices = CFG.stays.map(function (s) {
    var member = Math.ceil(s.member), bk = Math.floor(s.booking), ex = Math.floor(s.expedia);
    return { member: member, direct: Math.ceil(s.direct), booking: bk, expedia: ex, save: Math.min(bk, ex) - member };
  });
  var maxSave = Math.max.apply(null, prices.map(function (p) { return p.save; }));
  var fmt = function (d, o) { return new Date(d + 'T12:00:00').toLocaleDateString(t.loc, o); };
  var dateTxt = fmt(CFG.checkin, { day: 'numeric', month: 'long' }) + ' – ' + fmt(CFG.checkout, { day: 'numeric', month: 'long', year: 'numeric' });
  var eur = function (n) { return '€' + n.toLocaleString(t.loc); };
  var updTxt = fmt(CFG.updated, { day: 'numeric', month: 'long', year: 'numeric' });
  var bookHref = CFG.bookingUrl + '?lang=' + t.engine + '&cur=EUR&checkin=' + CFG.checkin + '&checkout=' + CFG.checkout + '&rooms=1&adults=2&children=0&infants=0';
  var joinHref = 'https://www.capellahotels.gr/' + t.home + CFG.joinPath;

  /* 04 | Δημιουργία widget */
  var box = document.createElement('aside');
  box.id = 'cpw-float';
  box.setAttribute('lang', lang);
  box.setAttribute('aria-label', t.eyebrow);
  box.dataset.open = 'false';
  box.innerHTML =
    '<button type="button" class="cpw-pill" aria-expanded="false" aria-label="' + t.open + '">' + '<span class="cpw-long">' + t.pill + '</span><span class="cpw-short">' + t.pillShort + '</span> <b>' + eur(maxSave) + '</b>' +
      '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8l4-4 4 4"/></svg></button>' +
    '<div class="cpw-card" role="region" aria-label="' + t.title + '">' +
      '<div class="cpw-head"><p class="cpw-eyebrow">' + t.eyebrow + '</p><p class="cpw-title">' + t.title + '</p>' +
      '<button type="button" class="cpw-close" aria-label="' + t.close + '">×</button></div>' +
      '<div class="cpw-tabs" role="tablist">' + CFG.stays.map(function (s, i) {
        return '<button type="button" class="cpw-tab" role="tab" data-i="' + i + '" aria-selected="' + (i === 0) + '">' + s.name + '</button>'; }).join('') + '</div>' +
      '<p class="cpw-meta"></p><div class="cpw-rows"></div>' +
      '<a class="cpw-book" href="' + bookHref + '">' + t.book + '</a>' +
      '<a class="cpw-join" href="' + joinHref + '">' + t.join + '</a>' +
      '<p class="cpw-note">' + t.note.replace('{u}', updTxt) + '</p>' +
    '</div>';

  function showStay(i) {
    var s = CFG.stays[i], p = prices[i];
    box.querySelectorAll('.cpw-tab').forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.i === i)); });
    box.querySelector('.cpw-meta').textContent = t.meta.replace('{d}', dateTxt).replace('{r}', s.room);
    box.querySelector('.cpw-rows').innerHTML =
      '<div class="cpw-row cpw-row--member"><span>' + t.member + '</span><span>' + eur(p.member) + '</span></div>' +
      '<div class="cpw-row cpw-row--direct"><span>' + t.direct + '</span><span>' + eur(p.direct) + '</span></div>' +
      '<div class="cpw-row cpw-row--ota"><span>Booking.com</span><span>' + eur(p.booking) + '</span></div>' +
      '<div class="cpw-row cpw-row--ota"><span>Expedia</span><span>' + eur(p.expedia) + '</span></div>' +
      '<p class="cpw-save">' + t.save.replace('€{s}', eur(p.save)) + '</p>';
  }

  /* 05 | Άνοιγμα, κλείσιμο και μνήμη επιλογής για την επίσκεψη */
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  function setOpen(open, byUser) {
    box.dataset.open = String(open);
    box.querySelector('.cpw-pill').setAttribute('aria-expanded', String(open));
    if (byUser) store.set('cpw-closed', open ? '0' : '1');
    if (open && byUser) box.querySelector('.cpw-close').focus();
    if (!open && byUser) box.querySelector('.cpw-pill').focus();
  }
  box.addEventListener('click', function (e) {
    if (e.target.closest('.cpw-pill')) setOpen(true, true);
    else if (e.target.closest('.cpw-close')) setOpen(false, true);
    else if (e.target.closest('.cpw-tab')) showStay(+e.target.closest('.cpw-tab').dataset.i);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.dataset.open === 'true') setOpen(false, true); });

  /* 06 | Εκκίνηση: υπολογιστής = ανοίγει μόνο του, κινητό = μόνο ετικέτα μετά από κύλιση */
  function start() {
    document.body.appendChild(box);
    showStay(0);
    var mobile = window.matchMedia('(max-width: 620px)').matches;
    if (mobile) {
      var reveal = function () {
        if (window.scrollY > CFG.mobileShowAfterScroll) { box.classList.add('is-visible'); window.removeEventListener('scroll', reveal); }
      };
      window.addEventListener('scroll', reveal, { passive: true }); reveal();
    } else {
      requestAnimationFrame(function () { box.classList.add('is-visible'); });
      if (store.get('cpw-closed') !== '1') setTimeout(function () { if (box.dataset.open === 'false') setOpen(true, false); }, CFG.desktopOpenDelay);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
