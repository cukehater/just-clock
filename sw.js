/* 저장된 파일을 고치면 이 버전을 올려야 기기에 반영된다. */
const CACHE = 'just-clock-v3';
const FILES = [
  './',
  'manifest.webmanifest',
  'favicon.ico',
  ...['32', '180', '192', '512', 'maskable-512'].map((size) => `assets/icons/icon-${size}.png`),
  ...['h', 'm'].flatMap((set) => [
    `assets/digits/${set}-dot.png`,
    ...Array.from({ length: 10 }, (_, n) => `assets/digits/${set}${n}.webp`),
  ]),
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
