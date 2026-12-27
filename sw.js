const CACHE_NAME = 'astral-surge-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './assets/Hero.webp',
  './assets/hero-island.webp',
  './assets/enemy-island1.webp',
  './assets/enemy-island2.webp',
  './assets/cosmic-bg1.webp',
  './assets/cosmic-bg2.webp',
  './assets/cosmic-bg3.webp',
  './assets/Enemy-archer1.webp',
  './assets/Enemy-archer2.webp',
  './assets/Enemy-guardian.webp',
  './assets/Enemy-Senapati.webp',
  './assets/floating-wraith.webp',
  './assets/floating-wrath1.webp',
  './assets/Mahasura.webp',
  './assets/Vayu-Bow.webp',
  './assets/Vajra-Bow.webp',
  './assets/Pinaka-Bow.webp',
  './assets/Agni-Bow.webp',
  './assets/Chandra-Bow.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        ASSETS_TO_CACHE.map((url) =>
          cache.add(url).catch(() => console.warn('Skipped caching:', url))
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      }).catch(() => cached);
    })
  );
});
