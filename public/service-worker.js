const CACHE_NAME = 'agrovision-mvp-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/service-worker.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).catch(() => {
           console.log("You are running in offline mode.");
        });
      })
  );
});
