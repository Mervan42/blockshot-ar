// Blockshot AR – Offline-Cache: Spiel + Bibliotheken bleiben nach dem ersten Start gespeichert
const CACHE = 'blockshot-v20';
const DATEN = 'blockshot-dateien-v1'; // Modelle, Bilder, Klänge: bleiben über Spiel-Updates hinweg gespeichert (Nummer erhöhen, wenn sich diese Dateien ändern)
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './datenschutz.html', './lizenzen.html', './fonts/rubik-latin-400-normal.woff2', './fonts/rubik-latin-600-normal.woff2', './fonts/rubik-latin-800-normal.woff2', './fonts/black-ops-one-latin-400-normal.woff2'];
const CDN = /^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com|storage\.googleapis\.com|tfhub\.dev|www\.kaggle\.com)\//;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== DATEN).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin && /\/(models|audio)\//.test(u.pathname)) { // große Dateien: einmal laden, dann aus dem Speicher
    e.respondWith(caches.open(DATEN).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }))));
  } else if (u.origin === location.origin) { // Spiel: erst Netz (neueste Version), sonst Cache
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
  } else if (CDN.test(r.url)) { // Bibliotheken und KI-Modell: aus dem Cache, im Hintergrund aktualisieren
    e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; }).catch(() => m); return m || f; }));
  }
});
