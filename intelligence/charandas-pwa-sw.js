const CACHE_NAME = "charandas-garrf-pwa-v12";
const APP_SHELL = [
  "./AIintelligence1.html",
  "./charandas-pwa-manifest.json",
  "./charandas-humanoid-192.png",
  "./charandas-humanoid-512.png",
  "./charandas-rupali.gif",
  "./charandas-mitaly.gif",
  "./charandas-noori.gif",
  "./charandas-merry.gif",
  "./charandas-archana.gif",
  "./charandas-hanuman.gif",
  "./charandas-bhimsen.gif",
  "./charandas-anand.gif",
  "./charandas-rupali.gif",
  "./charandas-mitaly.gif",
  "./charandas-noori.gif",
  "./charandas-merry.gif",
  "./charandas-archana.gif",
  "./charandas-hanuman.gif",
  "./charandas-bhimsen.gif",
  "./charandas-anand.gif"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("charandas-garrf-pwa-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/") || url.pathname.endsWith(".json") && !url.pathname.endsWith("charandas-pwa-manifest.json")) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put("./AIintelligence1.html", copy)); }
      return response;
    }).catch(() => caches.match("./AIintelligence1.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(request, copy)); }
    return response;
  })));
});
