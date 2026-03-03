const CACHE_NAME = 'zenfocus-v1';
const assets = [
  './',
  './index.html',
  './style.css',
  './js/timer.js',
  './js/audio.js',
  './js/ui.js',
  './manifest.json',
  
];
// Uygulama yüklendiğinde dosyaları önbelleğe al
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// İnternet yoksa önbellekteki dosyaları kullan
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});