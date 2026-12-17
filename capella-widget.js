/* CAPELLA | Σύγκριση τιμών - πλωτό widget (έκδοση 2)
   Για αλλαγή τιμών: μόνο το κομμάτι 01 | ΡΥΘΜΙΣΕΙΣ πιο κάτω. */
(function () {
  if (document.getElementById('cpw-float')) return;

  /* ======================================================================
     01 | ΡΥΘΜΙΣΕΙΣ
     Πραγματικές τιμές 7 νυχτών, ελεγμένες ζωντανά 17/12/2026, μη επιστρεπτέες, 2 ενήλικες.
     booking / expedia = τιμή για μέλη της πλατφόρμας (η χαμηλότερη που βλέπει ο πελάτης τους).
     ====================================================================== */
  var CFG = {
    checkin: '2027-07-01', checkout: '2027-07-08',
    stays: [
      { name: 'Skiathos Town',       room: 'Standard King Room', member: 911.05, direct: 959,  booking: 1055,    expedia: 1065 },
      { name: 'Skiathos Residences', room: 'Superior King Room', member: 1043,   direct: 1099, booking: 1203.05, expedia: 1240.70 }
    ],
    bookingUrl: 'https://capellahotels.reserve-online.net/',
    joinPath: 'offers/',
    updated: '2026-12-17',
    desktopOpenDelay: 2500,
    mobileShowAfterScroll: 300
  };

  /* 02 | Εμφάνιση */
  var CSS = [
    '#cpw-float{--g:#435249;--gd:#2b3830;--gs:#53645b;--ink:#1f2523;--txt:#3a403d;--mut:#59625d;--sand:#f1f0ea;--sandl:#f8f7f3;--line:#dfe3e0;--gold:#c9ad78;--goldl:#e3cf9f;',
    'position:fixed;right:24px;bottom:24px;z-index:9000;color:var(--ink);font-family:Lato,"Helvetica Neue",Arial,sans-serif;font-size:15px;line-height:1.45;-webkit-font-smoothing:antialiased;',
    'opacity:0;transform:translateY(14px);transition:opacity .45s ease,transform .45s ease}',
    '#cpw-float.is-visible{opacity:1;transform:none}',
    '#cpw-float *{box-sizing:border-box}',
    '#cpw-float button{font-family:inherit;margin:0}',
    '#cpw-float p{margin:0}',
    /* ετικέτα */
    '#cpw-float .cpw-pill{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 14px 10px 18px;border:0;border-left:4px solid var(--gold);border-radius:0;background:var(--gd);color:#fff;box-shadow:0 14px 34px rgba(20,30,25,.30);cursor:pointer;font-size:12px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;transition:transform .2s ease,box-shadow .2s ease}',
    '#cpw-float .cpw-pill:hover{transform:translateY(-2px);box-shadow:0 18px 40px rgba(20,30,25,.36)}',
    '#cpw-float .cpw-pill b{color:var(--goldl);font-family:"Noto Serif",Georgia,serif;font-size:20px;font-weight:400;letter-spacing:0;text-transform:none}',
    '#cpw-float .cpw-pill i{display:grid;place-items:center;width:26px;height:26px;border:1px solid rgba(255,255,255,.35);font-style:normal}',
    '#cpw-float .cpw-pill svg{width:11px;height:11px;fill:none;stroke:#fff;stroke-width:2}',
    '#cpw-float .cpw-short{display:none}',
    '#cpw-float[data-open="true"] .cpw-pill,#cpw-float[data-open="false"] .cpw-card{display:none}',
    /* κάρτα */
    '#cpw-float .cpw-card{width:368px;max-height:calc(100vh - 48px);overflow-y:auto;background:#fff;box-shadow:0 24px 60px rgba(20,30,25,.30);overflow:hidden}',
    '#cpw-float .cpw-head{position:relative;padding:22px 24px 20px;background:var(--gd);color:#fff}',
    '#cpw-float .cpw-eyebrow{display:flex;align-items:center;gap:8px;color:var(--goldl);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}',
    '#cpw-float .cpw-eyebrow:before{content:"";width:18px;height:1px;background:var(--gold)}',
    '#cpw-float .cpw-title{margin-top:10px;font-family:"Noto Serif",Georgia,serif;font-size:22px;font-weight:400;line-height:1.2;color:#fff}',
    '#cpw-float .cpw-big{display:block;margin-top:2px;color:var(--goldl);font-family:"Noto Serif",Georgia,serif;font-size:44px;line-height:1.05}',
    '#cpw-float .cpw-big small{margin-left:8px;color:#d9dfdb;font-family:Lato,Arial,sans-serif;font-size:13px;letter-spacing:.02em}',
    '#cpw-float .cpw-close{position:absolute;top:12px;right:12px;width:36px;height:36px;padding:0;border:0;background:transparent;color:#d9dfdb;cursor:pointer;font-size:24px;line-height:1}',
    '#cpw-float .cpw-close:hover{color:#fff}',
    '#cpw-float .cpw-tabs{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid var(--line)}',
    '#cpw-float .cpw-tab{min-height:46px;padding:8px 6px;border:0;border-bottom:3px solid transparent;background:#fff;color:var(--mut);cursor:pointer;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}',
    '#cpw-float .cpw-tab[aria-selected="true"]{border-bottom-color:var(--g);color:var(--g)}',
    '#cpw-float .cpw-body{padding:16px 24px 0}',
    '#cpw-float .cpw-meta{color:var(--txt);font-size:13px}',
    '#cpw-float .cpw-meta strong{color:var(--ink)}',
    '#cpw-float .cpw-group{margin-top:14px;color:var(--mut);font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}',
    '#cpw-float .cpw-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line);color:var(--txt);font-size:16px}',
    '#cpw-float .cpw-row .cpw-p{color:var(--ink);font-size:17px;font-weight:700;font-variant-numeric:tabular-nums}',
    '#cpw-float .cpw-row--direct{border-bottom:0}',
    '#cpw-float .cpw-best{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:2px -24px 0;padding:14px 24px;background:var(--sand);border-left:5px solid var(--g)}',
    '#cpw-float .cpw-best-l{display:grid;gap:2px}',
    '#cpw-float .cpw-best-name{color:var(--g);font-size:17px;font-weight:700}',
    '#cpw-float .cpw-best-sub{color:var(--txt);font-size:12px}',
    '#cpw-float .cpw-badge{justify-self:start;margin-bottom:3px;padding:3px 7px;background:var(--gold);color:var(--gd);font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}',
    '#cpw-float .cpw-best-p{color:var(--g);font-family:"Noto Serif",Georgia,serif;font-size:34px;line-height:1;font-variant-numeric:tabular-nums}',
    '#cpw-float a.cpw-book{display:flex;min-height:54px;margin:18px 24px 0;align-items:center;justify-content:center;gap:10px;border:0;background:var(--g);color:#fff!important;font-size:14px;font-weight:700;letter-spacing:.08em;text-decoration:none!important;text-transform:uppercase;transition:background .2s ease}',
    '#cpw-float a.cpw-book:hover{background:var(--gd)}',
    '#cpw-float a.cpw-book span{color:var(--goldl);font-size:18px;line-height:1}',
    '#cpw-float a.cpw-join{display:block;margin:12px 24px 0;color:var(--g)!important;font-size:13px;font-weight:700;text-align:center;text-decoration:underline;text-underline-offset:3px}',
    '#cpw-float .cpw-note{margin:12px 24px 0;padding-bottom:18px;color:var(--mut);font-size:11px;line-height:1.45}',
    '#cpw-float :is(button,a):focus-visible{outline:2px solid var(--gold);outline-offset:2px}',
    /* κινητό */
    '@media (max-width:620px){',
    '#cpw-float{right:12px;bottom:12px}',
    '#cpw-float .cpw-pill{min-height:44px;gap:8px;padding:7px 10px 7px 12px;border-left-width:3px;font-size:10.5px;letter-spacing:.07em;box-shadow:0 8px 22px rgba(20,30,25,.30)}',
    '#cpw-float .cpw-pill b{font-size:17px}',
    '#cpw-float .cpw-pill i{width:22px;height:22px}',
    '#cpw-float .cpw-long{display:none}#cpw-float .cpw-short{display:inline}',
    '#cpw-float[data-open="true"]{right:0;bottom:0;left:0}',
    '#cpw-float .cpw-card{width:100%;max-height:88vh;overflow:auto;box-shadow:0 -12px 36px rgba(20,30,25,.30)}',
    '#cpw-float .cpw-head{padding:18px 20px 16px}',
    '#cpw-float .cpw-big{font-size:38px}',
    '#cpw-float .cpw-body{padding:14px 20px 0}',
    '#cpw-float .cpw-best{margin:2px -20px 0;padding:12px 20px}',
    '#cpw-float a.cpw-book,#cpw-float a.cpw-join,#cpw-float .cpw-note{margin-left:20px;margin-right:20px}',
    '}',
    '@media (prefers-reduced-motion:reduce){#cpw-float,#cpw-float *{transition:none!important}}'
  ].join('\n');

  /* 03 | Κείμενα ανά γλώσσα */
  var lang = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  var TXT = {
    en: { loc:'en-GB', engine:'en_US', home:'', eyebrow:'Official website', title:'Book direct and save',
          vs:'vs. {o}', pill:'Book direct & save up to', pillShort:'Save up to',
          meta:'<strong>7 nights</strong> · {d} · 2 adults<br>{r} · non-refundable rate',
          ota:'On booking sites', own:'On our website', direct:'Direct rate', best:'Best price',
          member:'Member Rate', memberSub:'Free sign-up · extra 5% off',
          book:'Book direct now', join:'Join Members Club, it’s free', close:'Close', open:'Show price comparison',
          note:'Prices for the stay shown, as listed on each site on {u}. Booking.com and Expedia prices include their member discounts.' },
    el: { loc:'el-GR', engine:'el', home:'el/', eyebrow:'Επίσημη ιστοσελίδα', title:'Κλείστε απευθείας και κερδίστε',
          vs:'έναντι {o}', pill:'Απευθείας κράτηση, κερδίζετε έως', pillShort:'Κερδίστε έως',
          meta:'<strong>7 νύχτες</strong> · {d} · 2 ενήλικες<br>{r} · μη επιστρεπτέα τιμή',
          ota:'Στις πλατφόρμες', own:'Στο site μας', direct:'Απευθείας τιμή', best:'Καλύτερη τιμή',
          member:'Τιμή μέλους', memberSub:'Δωρεάν εγγραφή · επιπλέον 5% έκπτωση',
          book:'Κράτηση απευθείας', join:'Γίνετε μέλος δωρεάν', close:'Κλείσιμο', open:'Σύγκριση τιμών',
          note:'Τιμές για τη διαμονή που αναγράφεται, όπως εμφανίζονταν σε κάθε κανάλι στις {u}. Οι τιμές Booking.com και Expedia περιλαμβάνουν τις εκπτώσεις μελών τους.' },
    it: { loc:'it-IT', engine:'it', home:'it/', eyebrow:'Sito ufficiale', title:'Prenota diretto e risparmia',
          vs:'rispetto a {o}', pill:'Prenota diretto, risparmi fino a', pillShort:'Risparmi fino a',
          meta:'<strong>7 notti</strong> · {d} · 2 adulti<br>{r} · tariffa non rimborsabile',
          ota:'Sui portali di prenotazione', own:'Sul nostro sito', direct:'Tariffa diretta', best:'Miglior prezzo',
          member:'Tariffa membri', memberSub:'Iscrizione gratuita · 5% di sconto in più',
          book:'Prenota diretto ora', join:'Iscriviti gratis al Members Club', close:'Chiudi', open:'Confronto prezzi',
          note:'Prezzi per il soggiorno indicato, come pubblicati su ciascun sito il {u}. I prezzi di Booking.com ed Expedia includono i loro sconti per i membri.' },
    de: { loc:'de-DE', engine:'de', home:'de/', eyebrow:'Offizielle Website', title:'Direkt buchen und sparen',
          vs:'gegenüber {o}', pill:'Direkt buchen, bis zu', pillShort:'Sparen bis',
          meta:'<strong>7 Nächte</strong> · {d} · 2 Erwachsene<br>{r} · nicht erstattbarer Tarif',
          ota:'Bei Buchungsportalen', own:'Auf unserer Website', direct:'Direktpreis', best:'Bestpreis',
          member:'Mitgliederpreis', memberSub:'Kostenlose Anmeldung · zusätzlich 5% Rabatt',
          book:'Jetzt direkt buchen', join:'Kostenlos Mitglied werden', close:'Schließen', open:'Preisvergleich',
          note:'Preise für den angegebenen Aufenthalt, wie am {u} auf der jeweiligen Website angezeigt. Die Preise von Booking.com und Expedia enthalten deren Mitgliederrabatte.' }
  };
  var t = TXT[lang] || TXT.en;

  /* 04 | Τιμές: δικές μας στρογγυλοποίηση προς τα πάνω, καναλιών προς τα κάτω */
  var prices = CFG.stays.map(function (s) {
    var m = Math.ceil(s.member), bk = Math.floor(s.booking), ex = Math.floor(s.expedia);
    var low = bk <= ex ? { p: bk, n: 'Booking.com' } : { p: ex, n: 'Expedia' };
    return { member: m, direct: Math.ceil(s.direct), booking: bk, expedia: ex, save: low.p - m, vs: low.n };
  });
  var maxSave = Math.max.apply(null, prices.map(function (p) { return p.save; }));
  var fmt = function (d, o) { return new Date(d + 'T12:00:00').toLocaleDateString(t.loc, o); };
  var eur = function (n) { return '€' + n.toLocaleString(t.loc); };
  var dateTxt = fmt(CFG.checkin, { day: 'numeric', month: 'long' }) + ' – ' + fmt(CFG.checkout, { day: 'numeric', month: 'long', year: 'numeric' });
  var updTxt = fmt(CFG.updated, { day: 'numeric', month: 'long', year: 'numeric' });
  var bookHref = CFG.bookingUrl + '?lang=' + t.engine + '&cur=EUR&checkin=' + CFG.checkin + '&checkout=' + CFG.checkout + '&rooms=1&adults=2&children=0&infants=0';
  var joinHref = 'https://www.capellahotels.gr/' + t.home + CFG.joinPath;

  /* 05 | Δημιουργία */
  var st = document.createElement('style'); st.id = 'cpw-float-css'; st.textContent = CSS;
  var box = document.createElement('aside');
  box.id = 'cpw-float'; box.setAttribute('lang', lang); box.setAttribute('aria-label', t.title); box.dataset.open = 'false';
  box.innerHTML =
    '<button type="button" class="cpw-pill" aria-expanded="false" aria-label="' + t.open + '">' +
      '<span class="cpw-long">' + t.pill + '</span><span class="cpw-short">' + t.pillShort + '</span><b>' + eur(maxSave) + '</b>' +
      '<i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 8l4-4 4 4"/></svg></i></button>' +
    '<div class="cpw-card" role="region" aria-label="' + t.title + '">' +
      '<div class="cpw-head"><p class="cpw-eyebrow">' + t.eyebrow + '</p><p class="cpw-title">' + t.title + '</p>' +
        '<p class="cpw-big"></p><button type="button" class="cpw-close" aria-label="' + t.close + '">×</button></div>' +
      '<div class="cpw-tabs" role="tablist">' + CFG.stays.map(function (s, i) {
        return '<button type="button" class="cpw-tab" role="tab" data-i="' + i + '" aria-selected="' + (i === 0) + '">' + s.name + '</button>'; }).join('') + '</div>' +
      '<div class="cpw-body"></div>' +
      '<a class="cpw-book" href="' + bookHref + '">' + t.book + ' <span aria-hidden="true">→</span></a>' +
      '<a class="cpw-join" href="' + joinHref + '">' + t.join + '</a>' +
      '<p class="cpw-note">' + t.note.replace('{u}', updTxt) + '</p>' +
    '</div>';

  function row(cls, l, p) { return '<div class="cpw-row ' + cls + '"><span>' + l + '</span><span class="cpw-p">' + eur(p) + '</span></div>'; }
  function showStay(i) {
    var s = CFG.stays[i], p = prices[i];
    box.querySelectorAll('.cpw-tab').forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.i === i)); });
    box.querySelector('.cpw-big').innerHTML = eur(p.save) + '<small>' + t.vs.replace('{o}', p.vs) + '</small>';
    box.querySelector('.cpw-body').innerHTML =
      '<p class="cpw-meta">' + t.meta.replace('{d}', dateTxt).replace('{r}', s.room) + '</p>' +
      '<p class="cpw-group">' + t.ota + '</p>' + row('', 'Booking.com', p.booking) + row('', 'Expedia', p.expedia) +
      '<p class="cpw-group">' + t.own + '</p>' + row('cpw-row--direct', t.direct, p.direct) +
      '<div class="cpw-best"><div class="cpw-best-l"><span class="cpw-badge">' + t.best + '</span>' +
        '<span class="cpw-best-name">' + t.member + '</span><span class="cpw-best-sub">' + t.memberSub + '</span></div>' +
        '<span class="cpw-best-p">' + eur(p.member) + '</span></div>';
  }

  /* 06 | Άνοιγμα, κλείσιμο, μνήμη για την επίσκεψη */
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  function setOpen(open, byUser) {
    box.dataset.open = String(open);
    box.querySelector('.cpw-pill').setAttribute('aria-expanded', String(open));
    if (byUser) store.set('cpw-closed', open ? '0' : '1');
    if (byUser) box.querySelector(open ? '.cpw-close' : '.cpw-pill').focus();
  }
  box.addEventListener('click', function (e) {
    if (e.target.closest('.cpw-pill')) setOpen(true, true);
    else if (e.target.closest('.cpw-close')) setOpen(false, true);
    else if (e.target.closest('.cpw-tab')) showStay(+e.target.closest('.cpw-tab').dataset.i);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.dataset.open === 'true') setOpen(false, true); });

  /* 07 | Εκκίνηση: υπολογιστής = ανοίγει μόνο του, κινητό = μόνο ετικέτα μετά από κύλιση */
  function start() {
    (document.head || document.documentElement).appendChild(st);
    document.body.appendChild(box);
    showStay(0);
    if (window.matchMedia('(max-width: 620px)').matches) {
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
