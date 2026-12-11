const CACHE = 'mugma-app-shell-v23';
const SHELL = ['./MUGMA_MOBILE.html', './mugma-mobile-reference.css', './mugma-mobile-reference.js', './mugma-export-names.js', './mugma-export-controls.js', './mugma-reading-engine.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './favicon.png?v=9', './apple-touch-icon.png?v=14'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('mugma-app-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const shellUrls = SHELL.map(path => new URL(path, self.registration.scope).href);
  if (!shellUrls.includes(url.href)) return;
  event.respondWith(fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
    }
    return response;
  }).catch(() => caches.match(request)));
});