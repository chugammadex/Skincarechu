const CACHE_NAME = 'skincare-v1';
const ASSETS = ['./index.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

// 타이머 알림 수신
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'TIMER_DONE') {
    self.registration.showNotification('✦ 스킨케어 루틴', {
      body: '13분 대기 완료! EGF 원액을 발라주세요 🌿',
      icon: './icon-192.png',
      badge: './icon-192.png',
      vibrate: [200, 100, 200],
      tag: 'skincare-timer',
      renotify: true
    });
  }
});
