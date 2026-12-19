<<<<<<< HEAD
const CACHE_NAME = 'mythic-offline-pack-v5.01';
=======
const CACHE_NAME = 'mythic-offline-pack-v4.95';
>>>>>>> 5c8ccd0561e759edddeb2c812868bca45ed16e37

const HERO_IDS = [
  'lucifer', 'michael', 'uriel', 'zeus', 'athena', 'hades', 'poseidon',
  'raphael', 'apollo', 'artemis', 'hermes', 'hephaestus', 'heracles', 'medusa',
  'centaur', 'minotaur', 'cerberus', 'hydra', 'griffin', 'orc', 'ghoul',
  'slime', 'goblin', 'skeleton', 'harpy', 'golem', 'wolf', 'kobold'
];

const TWO_FRAME_CUTIN_IDS = ['lucifer', 'michael', 'uriel', 'zeus', 'athena', 'hades', 'poseidon', 'raphael'];
const ONE_FRAME_CUTIN_IDS = ['apollo', 'artemis', 'hermes', 'hephaestus', 'heracles', 'medusa', 'centaur'];

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './images/ui/title_bg.webp',
  './images/ui/arena_bg.webp',
  './images/ui/gacha_altar.webp',
  './images/ui/card_back.webp',
  './images/ui/board_frame_arcade.webp',
  './images/ui/story_hq_bg.webp',
  './images/ui/story_gate_rift.webp',
  './images/bg/bg_transcend.webp',
  './images/banners/banner_olympus.webp',
  './images/banners/banner_archangel.webp',
  './images/banners/fever_banner.webp',
  './images/banners/victory_crest.webp',
  './images/icons/orb_fire.webp',
  './images/icons/orb_ice.webp',
  './images/icons/orb_leaf.webp',
  './images/icons/orb_bolt.webp',
  './images/icons/orb_dark.webp',
  './images/icons/rune_dice.webp',
  './images/characters/guide_luna.webp',
  './images/cutins/transcend_lucifer_cutin.webp',
  './images/cutins/transcend_lucifer_poster.webp',
  './images/characters/lucifer_transcend.webp',
  './images/characters/lucifer_transcend_attack.webp',
  './images/characters/lucifer_transcend_illust.webp',
  './images/bg/bg_gold_raid.webp',
  './images/bg/bg_transcend_raid.webp',
  './images/characters/golden_golem_sprite.webp',
  './images/characters/lucifer_transcend_raid.webp',
  './images/banners/advent_athena.webp',
  './images/banners/advent_zeus.webp',
  './images/banners/advent_hades.webp',
  './images/banners/advent_poseidon.webp',
  './images/banners/advent_uriel.webp',
  './images/banners/advent_michael.webp',
  './images/banners/advent_lucifer.webp',
  './images/vfx/lucifer_transcend_blackhole.webp',
  './images/vfx/lucifer_transcend_slash.webp',
  './images/vfx/zeus_transcend_bolt.webp',
  './images/cutins/transcend_zeus_cutin.webp',
  './images/characters/zeus_transcend.webp',
  './images/characters/zeus_transcend_attack.webp',
  './images/characters/zeus_transcend_illust.webp'
];

HERO_IDS.forEach(id => {
  PRECACHE_URLS.push(`./images/characters/${id}_sprite.webp`);
});
TWO_FRAME_CUTIN_IDS.forEach(id => {
  PRECACHE_URLS.push(`./images/cutins/${id}_cutin_1.webp`);
  PRECACHE_URLS.push(`./images/cutins/${id}_cutin_2.webp`);
});
ONE_FRAME_CUTIN_IDS.forEach(id => {
  PRECACHE_URLS.push(`./images/cutins/${id}_cutin.webp`);
});

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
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

  if (req.url.includes('firebase') || req.url.includes('peerjs') || req.url.includes('googleapis')) {
    return;
  }

  if (req.destination === 'image' || req.destination === 'audio' || req.url.includes('/images/') || req.url.includes('/Audio/')) {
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
