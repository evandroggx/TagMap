const CACHE_NAME = 'gestao-conexoes-v2.001';
const ASSETS = [
  './',
  './config.js',
  './index.html',
  './topologia.html',
  './tags.html',
  './modelos.html',
  './cabos.html',
  './usuarios.html',
  './import-export.html',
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
    })
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('https://google.com')) {
    return;
  }
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
