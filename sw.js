// Offline copy of the site. build.js fills in the file list and writes ../sw.js.
//
// - Every guide and the atlas are saved on the first visit, one file at a time, so a single failed
//   download never loses the rest. Anything missing is fetched again later.
// - After an update only the files that changed are downloaded.
// - Pages and data come from the network first, so updates show at once; the saved copy is used when
//   there is no connection, or when the connection is too slow to answer in a few seconds.
const CACHE = "study-offline", STAMPS = "saved-versions.json";
const FILES = [{"url":"./","v":"67c3abb0c6"},{"url":"index.html","v":"67c3abb0c6"},{"url":"manifest.webmanifest","v":"1fb971aed8"},{"url":"icons/icon-180.png","v":"d087312cc1"},{"url":"icons/icon-192.png","v":"56afa3071d"},{"url":"icons/icon-512.png","v":"23ff464956"},{"url":"guides/az-900.json","v":"c9f75db3f0"},{"url":"guides/dp-900.json","v":"8313b2378a"},{"url":"guides/ai-901.json","v":"ff5c25987c"},{"url":"guides/pl-300.json","v":"7815fa4e32"},{"url":"guides/dp-600.json","v":"9a8afc0bd3"},{"url":"guides/dp-700.json","v":"17fdf1db34"},{"url":"guides/dp-750.json","v":"b3781b8137"},{"url":"guides/dp-300.json","v":"459213d456"},{"url":"guides/dp-800.json","v":"7ba460e46f"},{"url":"guides/services.json","v":"865f1d3b50"}]; // [{ url, v: content fingerprint }]
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,500..800&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap";
const SLOW_MS = 4000;

const at = (url) => new URL(url, self.registration.scope).href;
let filling = null;

async function readStamps(cache) {
  const hit = await cache.match(at(STAMPS));
  try { return hit ? await hit.json() : {}; } catch (e) { return {}; }
}

// download whatever is missing or out of date; report what is saved
function fill() {
  if (!filling) filling = (async () => {
    const cache = await caches.open(CACHE), stamps = await readStamps(cache), missing = [];
    await Promise.all(FILES.map(async (f) => {
      if (stamps[f.url] === f.v && await cache.match(at(f.url))) return;
      try {
        const res = await fetch(at(f.url), { cache: "no-cache" });
        if (!res.ok || res.redirected && f.url === "index.html") throw new Error(String(res.status));
        await cache.put(at(f.url), res);
        stamps[f.url] = f.v;
      } catch (e) {
        if (!(await cache.match(at(f.url)))) missing.push(f.url); // an older copy still counts as saved
      }
    }));
    await cache.put(at(STAMPS), new Response(JSON.stringify(stamps), { headers: { "Content-Type": "application/json" } }));
    return { total: FILES.length, saved: FILES.length - missing.length, missing };
  })().finally(() => { filling = null; });
  return filling;
}

async function saveFonts(cache) {
  try {
    let css = await cache.match(FONT_CSS);
    if (!css) { const res = await fetch(FONT_CSS, { mode: "cors" }); if (!res.ok) return; await cache.put(FONT_CSS, res.clone()); css = res; }
    const urls = (await css.clone().text()).match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) || [];
    await Promise.all(urls.map(async (u) => { if (!(await cache.match(u))) { const r = await fetch(u, { mode: "cors" }); if (r.ok) await cache.put(u, r); } }));
  } catch (e) { /* offline or blocked */ }
}

self.addEventListener("install", (e) => {
  e.waitUntil(fill().then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("study-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// the page asks what is saved (and has anything missing fetched)
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "offline-check" || !e.ports[0]) return;
  e.waitUntil(fill()
    .then((status) => e.ports[0].postMessage(status))
    .then(() => caches.open(CACHE)).then(saveFonts)); // fonts are nice to have: without them the system fonts show
});

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== self.location.origin && !font) return;
  const keep = (res) => { if ((res.ok || res.type === "opaque") && (font || !url.search)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  if (font) { e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then(keep))); return; }

  const saved = () => caches.match(req, { ignoreSearch: true, ignoreVary: true })
    .then((hit) => hit || (req.mode === "navigate" ? caches.match(at("index.html")) : undefined));
  const network = fetch(req).then(keep);
  e.respondWith(new Promise((resolve, reject) => {
    const timer = setTimeout(() => saved().then((hit) => { if (hit) resolve(hit); }), SLOW_MS);
    network.then((res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); saved().then((hit) => (hit ? resolve(hit) : reject(err))); });
  }));
  e.waitUntil(network.catch(() => {}));
});
