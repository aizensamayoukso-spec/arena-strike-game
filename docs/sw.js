const VERSION = '1.3.0';
const CACHE_NAME = `arena-strike-${VERSION}`;
const HD_CACHE_NAME = 'arena-strike-hd-v1';

const ASSETS = [
  './',
  './index.html',
  './backend.js',
  './game.js',
  './styles.css',
  './manifest.webmanifest',
  './pwa.js',
  './version.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './vendor/three.module.min.js',
  './vendor/peerjs.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== HD_CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('version.json')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }).catch(() => caches.match(event.request)));
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
