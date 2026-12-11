// Höj versionen vid varje publicering – annars ser användarna inte ändringarna.
const CACHE = 'korkort-v10';
const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './questions.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './assets/road-signs/a1-2.png',
  './assets/road-signs/a10-1.png',
  './assets/road-signs/a13-1.png',
  './assets/road-signs/a15-1.png',
  './assets/road-signs/a16-1.png',
  './assets/road-signs/a19-1.png',
  './assets/road-signs/a20-1.png',
  './assets/road-signs/a22-1.png',
  './assets/road-signs/a28-1.png',
  './assets/road-signs/a40-1.png',
  './assets/road-signs/b1-1.png',
  './assets/road-signs/b2-1.png',
  './assets/road-signs/b4-1.png',
  './assets/road-signs/b5-1.png',
  './assets/road-signs/c1-1.png',
  './assets/road-signs/c25-1.png',
  './assets/road-signs/c26-1.png',
  './assets/road-signs/c27-1.png',
  './assets/road-signs/c31-3.png',
  './assets/road-signs/c31-5.png',
  './assets/road-signs/c31-9.png',
  './assets/road-signs/c35-1.png',
  './assets/road-signs/c36-1.png',
  './assets/road-signs/c37-1.png',
  './assets/road-signs/c38-1.png',
  './assets/road-signs/c39-1.png',
  './assets/road-signs/c40-1.png',
  './assets/road-signs/c40-2.png',
  './assets/road-signs/c40-6.png',
  './assets/road-signs/c41-1.png',
  './assets/road-signs/d1-2.png',
  './assets/road-signs/d2-1.png',
  './assets/road-signs/d3-1.png',
  './assets/road-signs/d4-1.png',
  './assets/road-signs/d5-1.png',
  './assets/road-signs/e16-1.png',
  './assets/road-signs/e17-1.png',
  './assets/road-signs/e18-1.png',
  './assets/road-signs/e19-1.png',
  './assets/road-signs/e20-1.png',
  './assets/road-signs/e23-1.png',
  './assets/road-signs/t11-5.png',
  './assets/road-signs/t11-7.png',
  './assets/road-signs/t11-8.png',
  './assets/road-signs/t16.png',
  './assets/road-signs/t17-1.png',
  './assets/road-signs/t18.png',
  './assets/road-signs/t19.png',
  './assets/road-signs/t24-1.png',
  './assets/road-signs/t6-1.png'
];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  // Engångsövergång: v2 saknar uppdateringsknapp, så ta över direkt därifrån.
  if (await caches.has('korkort-v2')) self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('korkort-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

// Sidan skickar SKIP_WAITING när användaren trycker "Uppdatera".
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (req.mode === 'navigate') return (await c.match('./index.html')) || fetch(req);
    return (await c.match(req, { ignoreSearch: true })) || fetch(req);
  })());
});
