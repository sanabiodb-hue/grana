
const prefix = 'grana:' + self.registration.scope + ':';
const cacheName = prefix + 'e9615d914ce37a0b';
const files = ["assets/index-DMt-Cq48.css","assets/index-DPycJriQ.js","assets/pdf-B5hdmj_1.js","assets/pdf.worker.min-EipBoiTd.js","assets/pdf.worker.min-yatZIOMy.mjs","carteira.svg","fonts/OFL.txt","fonts/inter-latin.woff2","grana.svg","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    const cached = await cache.match(request.mode === 'navigate' ? 'index.html' : request);
    return cached || fetch(request);
  }));
});