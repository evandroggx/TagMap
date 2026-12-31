const CACHE_NAME = 'tagmap-v2.41';
const ASSETS = [
  './',
  './config.js',
  './menu.js',
  './index.html',
  './topologia.html',
  './tags.html',
  './modelos.html',
  './cabos.html',
  './usuarios.html',
  './import-export.html',
  './ajuda.html',
  './vis-network.min.js',
  './xlsx.full.min.js',
  './manifest.json',
  './icone-512.png'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('script.google.com') || e.request.method !== 'GET') {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((networkResponse) => {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, responseClone);
        });
        return networkResponse;
      })
      .catch(async () => {
        const cached = await caches.match(e.request);
        return cached || Response.error();
      })
  );
});
