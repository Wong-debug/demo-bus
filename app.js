/* ==========================================================
   app.js  -  shared data, helpers and page shell (nav/footer)
   Loaded on every page AFTER lang-config.js
   ----------------------------------------------------------
   EDIT HERE to change company details, cities, timetable.
   ========================================================== */

const CONFIG = {
  operator: 'City Bus',
  app: 'BotsQuick',
  phone: '+267 391 4400',
  dispatch: '+267 72 382 353',
  zimPhone: '+263 77 608 6257',
  email: 'ask@citybuscoaches.com',
  totalSeats: 65,
  extraLuggageFee: 50
};

// Image URLs (same photos the City Bus site uses). If a photo can't load the pages still look fine (dark fallback).
const IMG = {
  hero: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1800&q=80',
  fleet: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1800&q=80',
  cabin: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=1400&q=80',
  terminal: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80'
};

/* ---------- Cities & timetable ---------- */
const CITIES = [
  { code: 'GBE', name: 'Gaborone' },
  { code: 'FTW', name: 'Francistown' },
  { code: 'MUN', name: 'Maun' },
  { code: 'SER', name: 'Serowe' },
  { code: 'MOL', name: 'Molepolole' }
];
const cityName = (code) => (CITIES.find((c) => c.code === code) || CITIES[0]).name;

// City Bus corridors (real timetable from the City Bus site)
const FIXED = {
  'FTW-GBE': { dur: 330, times: ['06:00', '10:30', '15:00'], stops: ['PALAPYE', 'MAHALAPYE / PALAPYE', 'PALAPYE / SERULE'], fare: 240 },
  'GBE-MUN': { dur: 660, times: ['05:30', '20:00'], stops: ['JWANENG / KANG / GHANZI', 'JWANENG / KANG / GHANZI'], fare: 480 },
  'FTW-MUN': { dur: 360, times: ['07:00', '13:30'], stops: ['NATA / GWETA', 'NATA / MOTOPI'], fare: 290 }
};
// Demo-only approximate road distances (km) for the other pairs
const KM = { 'GBE-SER': 270, 'GBE-MOL': 50, 'FTW-SER': 330, 'FTW-MOL': 480, 'MUN-SER': 820, 'MOL-MUN': 990, 'MOL-SER': 290 };
const STOPS = { 'GBE-SER': 'MAHALAPYE', 'FTW-SER': 'PALAPYE', 'FTW-MOL': 'PALAPYE / MAHALAPYE', 'MUN-SER': 'GWETA / PALAPYE' };

const pairKey = (a, b) => [a, b].sort().join('-');
const hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = (seed) => { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
const pad2 = (n) => String(n).padStart(2, '0');
const addMinutes = (hhmm, m) => { const [h, mm] = hhmm.split(':').map(Number); const x = (h * 60 + mm + m) % 1440; return pad2(Math.floor(x / 60)) + ':' + pad2(x % 60); };
const minusMinutes = (hhmm, m) => addMinutes(hhmm, 1440 - (m % 1440));
const fmtDuration = (m) => Math.floor(m / 60) + 'H ' + pad2(m % 60) + 'M';

function getDepartures(a, b) {
  if (!a || !b || a === b) return [];
  const key = pairKey(a, b);
  let dur, times, fare, stops;
  if (FIXED[key]) {
    ({ dur, times, fare } = FIXED[key]);
    stops = FIXED[key].stops;
  } else {
    const km = KM[key] || 300;
    dur = Math.round((km / 78) * 60 / 5) * 5;
    fare = Math.max(30, Math.round((km * 0.55) / 5) * 5);
    times = km < 150 ? ['06:00', '09:30', '13:00', '16:30'] : km < 500 ? ['06:30', '11:00', '15:30'] : ['05:30', '20:00'];
    stops = times.map(() => STOPS[key] || '');
  }
  return times.map((dep, i) => ({
    id: key + '-' + i,
    coach: 'CBC-' + pad2(2 + (hash(key + i) % 14)),
    dep, arr: addMinutes(dep, dur), duration: fmtDuration(dur),
    stops: Array.isArray(stops) ? stops[i] : stops, fare
  }));
}
const findDeparture = (from, to, id) => getDepartures(from, to).find((d) => d.id === id);

/* ---------- Seats: 13 rows x (2 + 3) = 65 numbered seats ---------- */
const SEAT_ROWS = 13;
const seatKind = (n) => ['window', 'aisle', 'aisle', 'middle', 'window'][(n - 1) % 5];

function bookedSeats(depId, date) {
  const r = rng(hash(depId + '|' + date));
  const count = 22 + Math.floor(r() * 28); // 22-49 already taken
  const pool = Array.from({ length: CONFIG.totalSeats }, (_, i) => i + 1);
  const out = [];
  while (out.length < count) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  // seats this device already bought on the same coach/date also show as taken
  getTickets().forEach((t) => { if (t.depId === depId && t.date === date) t.seats.forEach((s) => { if (!out.includes(s)) out.push(s); }); });
  return out;
}

/* ---------- Formatting ---------- */
const bwp = (n) => 'P ' + Number(n || 0).toFixed(2);
const fmtDate = (iso) => {
  if (!iso) return '-';
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d) ? iso : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
};
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Storage (wrapped: never crash if storage is blocked) ---------- */
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
};
const emptyBooking = () => ({
  from: 'GBE', to: 'FTW', date: todayISO(), pax: 1, depId: null, seats: [],
  passenger: { name: '', phone: '+267 ', id: '', email: '', luggage: '' },
  method: 'mobile', provider: 'Orange Money', wallet: ''
});
const getBooking = () => Object.assign(emptyBooking(), store.get('bq_booking', {}));
const saveBooking = (b) => store.set('bq_booking', b);
const getTickets = () => store.get('bq_tickets', []);
const saveTicket = (t) => { const all = getTickets().filter((x) => x.ref !== t.ref); all.unshift(t); store.set('bq_tickets', all); };
const newRef = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)]; return 'CB-' + s; };
const luggageFee = (b) => (b.passenger.luggage && b.passenger.luggage.trim() ? CONFIG.extraLuggageFee : 0);

/* Guards: send people back to the right step instead of showing a broken page */
function guard(step) {
  const b = getBooking();
  const dep = b.depId ? findDeparture(b.from, b.to, b.depId) : null;
  let go = null;
  if (step >= 2 && !dep) go = 'booking.html';
  else if (step >= 3 && b.seats.length === 0) go = 'seats.html';
  else if (step >= 4 && !(b.passenger.name || '').trim()) go = 'passenger.html';
  if (go) { location.replace(go); return null; }
  return { b, dep };
}

/* ---------- Icons ---------- */
const ICON = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  bus: '<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M3 11h18M8 3v8M16 3v8"/><circle cx="7.5" cy="19.5" r="1.6"/><circle cx="16.5" cy="19.5" r="1.6"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/>',
  banknote: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.2"/><path d="M6 12h.01M18 12h.01"/>',
  seat: '<path d="M5 11a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6H5z"/><path d="M3 13v6h2M21 13v6h-2M7 19v2M17 19v2"/>',
  plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
  luggage: '<rect x="6" y="6" width="12" height="15" rx="2"/><path d="M9 6V3h6v3M9 21v1M15 21v1M10 10v7M14 10v7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  ticket: '<path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 1 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M13 5v2M13 11v2M13 17v2"/>'
};
const icon = (name, size) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (size ? ' width="' + size + '" height="' + size + '"' : '') + '>' + ICON[name] + '</svg>';

/* ---------- Shell: navbar + footer ---------- */
function renderShell(active, opts) {
  opts = opts || {};
  const links = [
    ['routes.html', 'navRoutes', 'routes'],
    ['fleet.html', 'navFleet', 'fleet'],
    ['booking.html', 'navBook', 'book'],
    ['tickets.html', 'navTickets', 'tickets'],
    ['contact.html', 'navContact', 'contact']
  ];
  const lang = getCurrentLanguage();
  const navHost = document.getElementById('site-nav');
  if (navHost) {
    navHost.innerHTML =
      '<header class="nav ' + (opts.transparent ? 'nav-transparent' : 'nav-solid') + '" id="nav"><div class="wrap nav-in">' +
      '<a href="home.html" class="logo" aria-label="City Bus home"><span class="logo-city">City</span><span class="logo-bus">Bus</span><small data-translate="tagline">Connecting Cities</small></a>' +
      '<nav class="nav-links" id="nav-links">' +
      links.map((l) => '<a href="' + l[0] + '" class="' + (active === l[2] ? 'active' : '') + '" data-translate="' + l[1] + '"></a>').join('') +
      '</nav>' +
      '<div class="nav-right">' +
      '<div class="lang-switch" role="group" aria-label="Language"><button type="button" data-lang="en" class="' + (lang === 'en' ? 'on' : '') + '">EN</button><button type="button" data-lang="tn" class="' + (lang === 'tn' ? 'on' : '') + '">TN</button></div>' +
      '<a href="booking.html" class="btn btn-red nav-cta" data-translate="bookNow">Book Now</a>' +
      '<button class="nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false" type="button"><svg viewBox="0 0 24 24" id="nav-ico">' + ICON.menu + '</svg></button>' +
      '</div></div></header>';

    const nav = document.getElementById('nav');
    const panel = document.getElementById('nav-links');
    const toggle = document.getElementById('nav-toggle');
    toggle.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      nav.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open);
      document.getElementById('nav-ico').innerHTML = open ? ICON.x : ICON.menu;
    });
    navHost.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLanguage(b.dataset.lang)));

    if (opts.transparent) {
      const calc = () => {
        const h = nav.offsetHeight || 64;
        const over = Array.from(document.querySelectorAll('.hero, .page-head.dark')).some((el) => { const r = el.getBoundingClientRect(); return r.top < h && r.bottom > h; });
        nav.classList.toggle('nav-transparent', over); nav.classList.toggle('nav-solid', !over);
      };
      calc(); window.addEventListener('scroll', calc, { passive: true }); window.addEventListener('resize', calc);
    }
  }

  const footHost = document.getElementById('site-footer');
  if (footHost) {
    footHost.innerHTML =
      '<footer class="footer"><div class="wrap foot-grid">' +
      '<div><h3 class="display">CITY BUS COACHES</h3><p data-translate="footAbout">Intercity & cross-border coach operations across Gaborone, Francistown, and Maun.</p></div>' +
      '<div><p class="mono foot-h" data-translate="footLinks">QUICK LINKS</p>' +
      '<a href="routes.html" data-translate="footRoutes">Routes & Schedules</a><a href="fleet.html" data-translate="navFleet">Fleet & Comfort</a><a href="booking.html" data-translate="navBook">Book a Bus</a><a href="contact.html" data-translate="navContact">Depot & Contact</a></div>' +
      '<div><p class="mono foot-h" data-translate="footDesks">DEPOT & RANK DESKS</p>' +
      '<span data-translate="deskGabName">Gaborone Station Bay 4</span><span data-translate="deskFtwName">Francistown Rank Office 2</span><span class="mono">' + CONFIG.phone + '</span></div>' +
      '<div class="foot-cta"><a href="booking.html" class="btn btn-light" data-translate="bookNow">Book Now</a></div>' +
      '</div><div class="wrap foot-base"><span>© 2026 CITY BUS COACHES. <span data-translate="rights">ALL RIGHTS RESERVED.</span></span><span data-translate="footPowered">BOOKING POWERED BY BOTSQUICK • BWP FARES</span></div></footer>';
  }
  document.querySelectorAll('[data-bg]').forEach((el) => {
    const url = "url('" + IMG[el.dataset.bg] + "')";
    if (el.classList.contains('booking-visual')) el.style.setProperty('--img', url); else el.style.backgroundImage = url;
  });
  applyTranslations(lang);
  initReveal();
}

function renderStepper(current) {
  const host = document.getElementById('stepper');
  if (!host) return;
  const steps = [['booking.html', 'stepRoute'], ['seats.html', 'stepSeats'], ['passenger.html', 'stepPassenger'], ['payment.html', 'stepPayment']];
  host.innerHTML = '<div class="wrap"><ol>' + steps.map((s, i) => {
    const num = '<span class="num">' + pad2(i + 1) + '</span>';
    if (i < current) return '<li class="done"><a href="' + s[0] + '">' + num + '<span data-translate="' + s[1] + '"></span></a></li>';
    return '<li class="' + (i === current ? 'now' : 'todo') + '"><span class="st">' + num + '<span data-translate="' + s[1] + '"></span></span></li>';
  }).join('') + '</ol></div>';
  host.className = 'stepper';
}

function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
  els.forEach((e) => io.observe(e));
}

/* Barcode-style graphic generated from the booking reference (decorative, demo) */
function barcodeHTML(ref) {
  const r = rng(hash(ref));
  let bars = '';
  for (let i = 0; i < 46; i++) bars += '<i style="width:' + (1 + Math.floor(r() * 3)) + 'px;margin-right:' + (1 + Math.floor(r() * 3)) + 'px"></i>';
  return '<div class="barcode" aria-hidden="true">' + bars + '</div>';
}

/* Ticket card HTML (used on confirmation + payment summary) */
function ticketHTML(tk) {
  const warn = tk.status === 'reserved';
  const seats = tk.seats.map((s) => s + ' (' + t('seat_' + seatKind(s)) + ')').join(', ');
  return '<div class="ticket" id="ticket-print">' +
    '<div class="ticket-top"><div class="ticket-ref">' + icon('ticket') + '<div><p class="mono blue">' + t('ticketConfirmation') + '</p><h3 class="mono">REF: ' + esc(tk.ref) + '</h3></div></div>' +
    '<span class="badge mono' + (warn ? ' warn' : '') + '">' + t(warn ? 'statusReserved' : 'statusPaid') + '</span></div>' +
    '<div class="ticket-grid">' +
    '<div class="full"><p class="mono muted">' + t('route').toUpperCase() + '</p><strong>' + esc(cityName(tk.from)) + ' → ' + esc(cityName(tk.to)) + '</strong></div>' +
    '<div><p class="mono muted">' + t('dateDeparture') + '</p><span class="mono tabular">' + fmtDate(tk.date).slice(0, 6) + ' • ' + tk.dep + '</span></div>' +
    '<div><p class="mono muted">' + t('seatNumber') + '</p><span class="mono red">' + esc(seats) + '</span></div>' +
    '<div><p class="mono muted">' + t('passenger').toUpperCase() + '</p><span>' + esc(tk.passenger.name) + '</span></div>' +
    '<div><p class="mono muted">' + t('totalLabel') + '</p><span class="mono tabular">' + bwp(tk.total) + '</span></div>' +
    '</div>' + barcodeHTML(tk.ref) +
    '<div class="ticket-foot"><span>' + (warn ? t('reservedNote') : t('smsSent', { phone: esc(tk.passenger.phone) })) + '</span>' +
    '<span class="mono tabular">' + t('boardingBay', { bay: 4, time: minusMinutes(tk.dep, 15) }) + '</span></div></div>';
}
