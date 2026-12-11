// Höj versionen vid varje publicering – annars ser användarna inte ändringarna.
const CACHE = 'korkort-v8';
const FILES = ['./', './index.html', './style.css', './app.js', './questions.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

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
