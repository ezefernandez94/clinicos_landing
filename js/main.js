/* Thalasoma — main.js */
'use strict';

/* Set your Calendly link here. Until it is set, "Book a meeting" scrolls to the contact form. */
const CALENDLY_URL = 'https://calendly.com/ezequiel-thalasoma/30min';

document.documentElement.classList.add('js');
/* ?still renders the page without entrance motion (used for screenshots). */
if (new URLSearchParams(location.search).has('still')) document.documentElement.classList.add('still');

/* ---------- Language ---------- */
const STORE_KEY = 'thalasoma-lang';
const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
nodes.forEach((n) => { n.dataset.en = n.textContent; });

function t(key, lang) {
  const dict = window.I18N[lang] || {};
  return dict[key] ?? window.I18N.en[key] ?? key;
}

let currentLang = 'en';
function setLang(lang) {
  currentLang = lang === 'es' ? 'es' : 'en';
  nodes.forEach((n) => {
    const key = n.dataset.i18n;
    n.textContent = currentLang === 'en' ? n.dataset.en : (window.I18N.es[key] ?? n.dataset.en);
  });
  document.documentElement.lang = currentLang === 'es' ? 'es-AR' : 'en';
  document.title = t('js.title', currentLang);
  document.querySelectorAll('.lang__btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === currentLang)));
  try { localStorage.setItem(STORE_KEY, currentLang); } catch (_) { /* storage unavailable */ }
  renderFeed();
}
document.querySelectorAll('.lang__btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---------- Nav ---------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.getElementById('burger');
const links = document.getElementById('nav-links');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  links.classList.remove('is-open');
  burger.setAttribute('aria-expanded', 'false');
}));

/* ---------- Calendly ---------- */
document.querySelectorAll('[data-calendly]').forEach((a) => {
  if (CALENDLY_URL) {
    a.href = CALENDLY_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  } else {
    a.href = '#contact';
  }
});

/* ---------- Live audit feed (synthetic demo data) ---------- */
const EVENTS = {
  en: [
    ['k-sign', 'CASE-0412', 'phase 2 signed by M. Paz', true],
    ['', 'STOCK-88', '2 units consumed by CASE-0412', true],
    ['k-amend', 'RES-2291', 'amended: transcription error', true],
    ['', 'CASE-0415', 'created from referral API', false],
    ['k-deny', 'protocol:publish', 'denied for user A. Ríos', false],
    ['', 'PROTOCOL v3', 'read by CASE-0412', true],
    ['k-sign', 'CASE-0409', 'report signed by M. Paz', false],
    ['', 'PATIENT-118', 'history viewed by L. Ferrari', false],
  ],
  es: [
    ['k-sign', 'CASE-0412', 'fase 2 firmada por M. Paz', true],
    ['', 'STOCK-88', '2 unidades consumidas por CASE-0412', true],
    ['k-amend', 'RES-2291', 'enmendado: error de transcripción', true],
    ['', 'CASE-0415', 'creado desde la API de derivaciones', false],
    ['k-deny', 'protocol:publish', 'denegado para A. Ríos', false],
    ['', 'PROTOCOL v3', 'leído por CASE-0412', true],
    ['k-sign', 'CASE-0409', 'informe firmado por M. Paz', false],
    ['', 'PATIENT-118', 'historia vista por L. Ferrari', false],
  ],
};
const feed = document.getElementById('feed');
const FEED_LEN = 7;
let cursor = 0;
let clock = 10 * 60 + 2; // 10:02

function stamp(m) {
  const h = String(Math.floor(m / 60) % 24).padStart(2, '0');
  return `${h}:${String(m % 60).padStart(2, '0')}`;
}
function feedItem(idx, minute, isNew) {
  const [kind, id, text, related] = EVENTS[currentLang][idx % EVENTS[currentLang].length];
  const li = document.createElement('li');
  if (isNew) li.className = 'is-new';
  if (related) li.dataset.related = '';
  const time = document.createElement('time');
  time.textContent = stamp(minute);
  const body = document.createElement('span');
  const b = document.createElement('b');
  b.textContent = id;
  if (kind) b.className = kind;
  body.append(b, ` ${text}`);
  li.append(time, body);
  return li;
}
function renderFeed() {
  feed.replaceChildren();
  for (let i = 0; i < FEED_LEN; i++) feed.append(feedItem(cursor + i, clock - i * 3, false));
}
const motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
if (motionOK) {
  setInterval(() => {
    if (document.hidden) return;
    cursor = (cursor + EVENTS.en.length - 1) % EVENTS.en.length;
    clock += 1 + Math.floor(Math.random() * 3);
    feed.prepend(feedItem(cursor, clock, true));
    while (feed.children.length > FEED_LEN) feed.lastElementChild.remove();
  }, 3200);
}

/* ---------- Trace: follow CASE-0412 across the wall ---------- */
const wall = document.getElementById('wall');
const svg = document.getElementById('trace-lines');
const traced = Array.from(wall.querySelectorAll('.frag[data-trace]'));
let pinned = false;

function drawLines() {
  const box = wall.getBoundingClientRect();
  const pts = traced.map((f) => {
    const link = f.querySelector('[data-case]') || f.querySelector('.frag__head');
    const r = link.getBoundingClientRect();
    return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
  });
  const hub = wall.querySelector('.frag--protocol [data-case]').getBoundingClientRect();
  const hx = hub.left + hub.width / 2 - box.left;
  const hy = hub.top + hub.height / 2 - box.top;
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  svg.innerHTML = pts
    .filter(([x, y]) => Math.abs(x - hx) > 2 || Math.abs(y - hy) > 2)
    .map(([x, y]) => {
      const mx = (hx + x) / 2;
      return `<path d="M${hx},${hy} C${mx},${hy} ${mx},${y} ${x},${y}" />`;
    })
    .join('');
}
function trace(on) {
  wall.classList.toggle('is-tracing', on);
  traced.forEach((f) => f.classList.toggle('is-on', on));
  if (on) drawLines(); else svg.innerHTML = '';
}
wall.querySelectorAll('[data-case]').forEach((el) => {
  el.addEventListener('mouseenter', () => { if (!pinned) trace(true); });
  el.addEventListener('mouseleave', () => { if (!pinned) trace(false); });
  el.addEventListener('focus', () => { if (!pinned) trace(true); });
  el.addEventListener('blur', () => { if (!pinned) trace(false); });
  el.addEventListener('click', () => {
    pinned = !pinned;
    wall.querySelectorAll('[data-case]').forEach((b) => b.setAttribute('aria-pressed', String(pinned)));
    trace(pinned);
  });
  el.setAttribute('aria-pressed', 'false');
});
window.addEventListener('resize', () => { if (wall.classList.contains('is-tracing')) drawLines(); });

/* Play the trace once, unprompted, so visitors see the wall is linked. */
if (motionOK && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    setTimeout(() => {
      if (pinned) return;
      trace(true);
      setTimeout(() => { if (!pinned) trace(false); }, 2600);
    }, 1900);
  }, { threshold: 0.4 });
  io.observe(wall);
}

/* ---------- Contact form (Netlify Forms) ---------- */
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');
const submitBtn = form.querySelector('button[type="submit"]');

function say(text, cls) {
  msg.textContent = text;
  msg.className = `form__msg ${cls || ''}`;
}
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = form.elements.name;
  const email = form.elements.email;
  const nameOK = name.value.trim().length > 1;
  const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  name.setAttribute('aria-invalid', String(!nameOK));
  email.setAttribute('aria-invalid', String(!emailOK));
  if (!nameOK || !emailOK) {
    say(t('js.invalid', currentLang), 'is-error');
    (nameOK ? email : name).focus();
    return;
  }
  submitBtn.disabled = true;
  say(t('js.sending', currentLang));
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!res.ok) throw new Error(String(res.status));
    form.reset();
    say(t('js.sent', currentLang), 'is-ok');
  } catch (_) {
    say(t('js.failed', currentLang), 'is-error');
  } finally {
    submitBtn.disabled = false;
  }
});

/* ---------- Init ---------- */
let saved = null;
try { saved = localStorage.getItem(STORE_KEY); } catch (_) { /* storage unavailable */ }
setLang(saved || 'en');
