/* 조동이네 — offline cache (v27: 날이 바뀌면 오늘 칸 자동 정리·이월 · 챙길 것 3분할 · 일기 사진 IndexedDB · 네트워크 우선) */
var CACHE = 'jodong-todo-v27-8';
var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './app.js',
  './assets/couple.jpg',
  './data/coupang-daily.json'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;   // Supabase 등 바깥 요청은 건드리지 않음

  // 화면·스크립트는 네트워크 우선 (새 버전이 바로 반영), 실패하면 캐시
  var fresh = req.mode === 'navigate' || /\.(html|js|webmanifest)$/i.test(url.pathname);
  if (fresh) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (r) {
          return r || caches.match('./index.html').then(function (x) { return x || caches.match('./'); });
        });
      })
    );
    return;
  }

  // 나머지(이미지 등)는 캐시 우선
  e.respondWith(
    caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
