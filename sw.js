const CACHE_NAME = 'astral-surge-v5';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './assets/logo.webp',
  './assets/Hero.webp',
  './assets/hero-island.webp',
  './assets/enemy-island1.webp',
  './assets/enemy-island2.webp',
  './assets/cosmic-bg1.webp',
  './assets/cosmic-bg2.webp',
  './assets/cosmic-bg3.webp',
  './assets/cosmic-bg4.webp',
  './assets/cosmic-bg5.webp',
  './assets/fx-explosion1.webp',
  './assets/fx-explosion2.webp',
  './assets/fx-moon.webp',
  './assets/Enemy-archer1.webp',
  './assets/Enemy-archer2.webp',
  './assets/Enemy-guardian.webp',
  './assets/Enemy-Senapati.webp',
  './assets/floating-wraith.webp',
  './assets/floating-wrath1.webp',
  './assets/Mahasura.webp',
  './assets/Default-Bow.webp',
  './assets/Vayu-Bow.webp',
  './assets/Vajra-Bow.webp',
  './assets/Pinaka-Bow.webp',
  './assets/Agni-Bow.webp',
  './assets/Chandra-Bow.webp',
  './assets/Vishnu-padam-Bow.webp',
  './assets/Astra-baan.webp',
  './assets/Astra-vayu.webp',
  './assets/Astra-varun.webp',
  './assets/Astra-agni.webp',
  './assets/Astra-naga.webp',
  './assets/Astra-chandra.webp',
  './assets/Astra-surya.webp',
  './assets/Astra-Vajra.webp',
  './assets/Astra-sudarshan.webp',
  './assets/Astra-Pashupatastra.webp',
  './assets/Astra-Brahmastra.webp',
  './assets/Astra-BrahmaBhairavastra.webp',
  './assets/Enemy-arrow.webp',
  './assets/Enemy-Bhala.webp',
  './assets/Enemy-Gada.webp',
  './assets/Enemy-Chakram.webp',
  './assets/Enemy-Trishul.webp',
  './assets/Enemy-khadag.webp',
  './assets/sfx/_bg-music.mp3',
  './assets/sfx/_boss-intro.mp3',
  './assets/sfx/_brahmastra-fire.mp3',
  './assets/sfx/_coin-collect.mp3',
  './assets/sfx/_kavach-block.mp3',
  './assets/sfx/_sudarshan-spin.mp3',
  './assets/sfx/agni-blast.mp3',
  './assets/sfx/arrow-hit.mp3',
  './assets/sfx/arrow-release.mp3',
  './assets/sfx/bhairava-roar.mp3',
  './assets/sfx/bow-draw.mp3',
  './assets/sfx/headshot-crit.mp3',
  './assets/sfx/pashupata-trishul.mp3',
  './assets/sfx/vajra-thunder.mp3',
  './assets/sfx/varuna-splash.mp3',
  './assets/sfx/vayu-slash.mp3'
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
