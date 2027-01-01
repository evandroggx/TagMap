const CACHE_NAME = 'tagmap-v2.08';
const ASSETS = [
  './',
  './index.html',
  './consulta.html',
  './topologia.html',
  './tags.html',
  './modelos.html',
  './cabos.html',
  './import-export.html',
  './usuarios.html',
  './ajuda.html',
  './config.js',
  './menu.js',
  './manifest.json',
  './icone-512.png',
  './vis-network.min.js',
  './xlsx.full.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Não intercepta requisições para o Google Apps Script (API)
  if (event.request.url.includes('https://google.com') || event.request.url.includes('https://googleusercontent.com')) {
    return;
  }

  // Estratégia Network-First com fallback para o Cache offline
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
