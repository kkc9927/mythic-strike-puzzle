const CACHE_NAME = 'mythic-offline-pack-v1';

const HERO_IDS = [
  'uriel', 'zeus', 'athena', 'hades', 'poseidon',
  'apollo', 'artemis', 'hermes', 'hephaestus', 'heracles', 'medusa',
  'centaur', 'minotaur', 'cerberus', 'hydra', 'griffin',
  'slime', 'goblin', 'skeleton', 'harpy', 'golem'
];

const SSR_IDS = ['uriel', 'zeus', 'athena', 'hades', 'poseidon'];
const SR_R_CUTIN_IDS = ['apollo', 'artemis', 'hermes', 'hephaestus', 'heracles', 'medusa', 'centaur'];

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './images/gacha_altar.png'
];

HERO_IDS.forEach(id => {
  PRECACHE_URLS.push(`./images/${id}_sprite.png`);
  PRECACHE_URLS.push(`./images/${id}_transcend.png`);
});
SSR_IDS.forEach(id => {
  PRECACHE_URLS.push(`./images/${id}_cutin_1.png`);
  PRECACHE_URLS.push(`./images/${id}_cutin_2.png`);
});
SR_R_CUTIN_IDS.forEach(id => {
  PRECACHE_URLS.push(`./images/${id}_cutin.png`);
});

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      // Cache core shell first, then attempt all hero images individually (ignore missing optional transcend files)
      await cache.addAll(['./', './index.html', './manifest.json']).catch(() => {});
      await Promise.all(
        PRECACHE_URLS.map(url =>
          fetch(url).then(res => {
            if (res && res.ok) return cache.put(url, res);
          }).catch(() => {})
        )
      );
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Keep Firebase Auth/DB and PeerJS multiplayer realtime
  if (req.url.includes('firebase') || req.url.includes('peerjs') || req.url.includes('googleapis')) {
    return;
  }

  // Serve images directly from local device storage first (0ms load, works offline)
  if (req.destination === 'image' || req.url.includes('/images/')) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // App shell (index.html): Network-first when online to get patches, instant local fallback when offline
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});