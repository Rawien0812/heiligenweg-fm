// Heiligenweg FM · service worker — © Rawien Paltoe
// Maakt de site installeerbaar als app. Pagina's komen altijd vers van internet;
// alleen als je offline bent, krijg je de laatst bewaarde startpagina te zien.
const CACHE = "hfm-v1";
const BASIS = ["./", "./manifest.webmanifest", "./images/icons/icon-192.png", "./images/icons/apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASIS)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;   // YouTube, Firebase enz.: niet aankomen
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then((res) => { const kopie = res.clone(); caches.open(CACHE).then((c) => c.put("./", kopie)).catch(() => {}); return res; })
      .catch(() => caches.match("./")));
  }
});
