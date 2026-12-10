
const CACHE_NAME = 'mythic-strike-cache-v1';

// 최초 설치 시 핵심 게임 파일 미리 다운로드
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './images/gacha_altar.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS).catch(() => {}))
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

// 이미지 및 정적 파일은 스마트폰 내부 캐시에서 즉시 로드 (없으면 1회 다운로드 후 저장)
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Firebase 실시간 DB/인증 및 PeerJS 통신은 캐시하지 않고 실시간 네트워크 사용
  if (req.url.includes('firebase') || req.url.includes('peerjs') || req.url.includes('googleapis')) {
    return;
  }

  // 이미지는 스마트폰 내부 저장소 우선(Cache-First)으로 0.1초 즉시 로딩
  if (req.destination === 'image' || req.url.includes('/images/')) {
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          return res;
        });
      })
    );
    return;
  }

  // index.html 등은 온라인일 땐 최신 버전 확인, 오프라인일 땐 저장된 버전 실행
  event.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req))
  );
});
