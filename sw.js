// Offline copy of the site. build.js fills in the version and file list and writes ../sw.js.
// Pages and data are fetched from the network first, so updates show at once; the stored copy is
// used when there is no connection. Web fonts rarely change, so they come from the copy first.
const CACHE = "study-8b48e6f93f", FILES = ["./","index.html","manifest.webmanifest","icons/icon-192.png","guides/az-900.json","guides/dp-900.json","guides/ai-901.json","guides/pl-300.json","guides/dp-600.json","guides/dp-700.json","guides/dp-750.json","guides/dp-300.json","guides/dp-800.json","guides/services.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("study-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== self.location.origin && !font) return;
  const keep = (res) => { if ((res.ok || res.type === "opaque") && (font || !url.search)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  if (font) { e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(keep))); return; }
  e.respondWith(fetch(req).then(keep).catch(() => caches.match(req, { ignoreSearch: true })
    .then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
