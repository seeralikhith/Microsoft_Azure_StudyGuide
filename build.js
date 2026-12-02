// Builds the study guide site from src/.
//
//   node build.js                      -> index.html + guides/<exam>.json
//   node build.js --artifact <file>    -> also writes a body-only page fragment
//                                         (for hosts that add their own <html>/<head>/<body>)
//   node build.js --lengths            -> also lists the practice questions whose right answer is
//                                         the longest option (the build warns when a guide has too many)
//
// Each guide lives in src/guides/<exam>/ as notes.html, sheet.html, plan.html and data.js
// (module.exports = { cards: [...], qs: [...] }). The build validates every guide and
// stops with a list of problems if anything is inconsistent.
const fs = require("fs");
const path = require("path");

const root = __dirname;
const src = path.join(root, "src");
const outDir = path.join(root, "guides");
// line endings are normalised, so a Windows checkout and a Linux one build identical files
const read = (...p) => fs.readFileSync(path.join(...p), "utf8").replace(/\r\n/g, "\n");
fs.mkdirSync(outDir, { recursive: true });

// exam slug -> number of skill domains in the official outline
const DOMAINS = { "az-900": 3, "dp-900": 4, "ai-901": 2, "pl-300": 4, "dp-600": 3, "dp-700": 3, "dp-750": 4, "dp-300": 5, "dp-800": 3 };

const READY = [], COUNTS = {}, LENGTHS = {}, problems = [];
for (const slug of Object.keys(DOMAINS)) {
  const dir = path.join(src, "guides", slug);
  if (!fs.existsSync(path.join(dir, "data.js"))) continue;
  const notes = read(dir, "notes.html"), sheet = read(dir, "sheet.html"), plan = read(dir, "plan.html");
  // optional: memory aids page (memory.html) and scenario drill (data.js scen)
  const memory = fs.existsSync(path.join(dir, "memory.html")) ? read(dir, "memory.html") : null;
  delete require.cache[require.resolve(path.join(dir, "data.js"))];
  const { cards, qs, scen } = require(path.join(dir, "data.js"));
  const p = (msg) => problems.push(slug + ": " + msg);
  const nd = DOMAINS[slug];

  const objIds = [...notes.matchAll(/<div class="obj" id="o-(\d+)-(\d+)"/g)].map((m) => m[1] + "." + m[2]);
  const objSet = new Set(objIds);
  if (objSet.size !== objIds.length) p("duplicate objective ids");
  for (const s of objIds) {
    if (!notes.includes('data-obj="' + s + '"')) p("objective " + s + " has no tick box");
    if (!new RegExp('id="o-' + s.replace(".", "-") + '"[^>]*data-short="').test(notes)) p("objective " + s + " has no data-short");
  }
  for (let d = 1; d <= nd; d++) if (!notes.includes('id="d' + d + '"')) p("domain header d" + d + " missing");

  const terms = new Set();
  cards.forEach((c, i) => {
    if (!c.t || !c.a) p("card " + i + " incomplete");
    if (terms.has(c.t)) p("duplicate card term " + c.t);
    terms.add(c.t);
    if (!objSet.has(c.s)) p("card " + c.t + " -> unknown objective " + c.s);
    if (!(c.d >= 1 && c.d <= nd) || String(c.s).split(".")[0] !== String(c.d)) p("card " + c.t + " domain mismatch");
  });
  const qtexts = new Set();
  qs.forEach((q, i) => {
    if (qtexts.has(q.q)) p("duplicate question " + i);
    qtexts.add(q.q);
    if (!Array.isArray(q.o) || q.o.length < 2 || q.o.length > 6) p("question " + i + " options");
    if (!Array.isArray(q.a) || !q.a.length || !q.a.every((k) => k >= 0 && k < q.o.length)) p("question " + i + " answer index");
    if (!q.x) p("question " + i + " explanation missing");
    if (!objSet.has(q.s)) p("question " + i + " -> unknown objective " + q.s);
    if (!(q.d >= 1 && q.d <= nd) || String(q.s).split(".")[0] !== String(q.d)) p("question " + i + " domain mismatch");
  });
  // a warning, not an error: a right answer that is simply the longest option can be picked without knowing the topic
  const textLen = (s) => String(s).replace(/<[^>]+>/g, "").trim().length;
  const single = qs.filter((q) => Array.isArray(q.a) && q.a.length === 1 && Array.isArray(q.o) && q.o.length >= 3);
  LENGTHS[slug] = {
    n: single.length,
    chance: single.reduce((a, q) => a + 1 / q.o.length, 0),
    longest: single.filter((q) => { const l = q.o.map(textLen), r = l[q.a[0]]; return l.every((x, k) => k === q.a[0] || x < r); })
  };
  (scen || []).forEach((c, i) => {
    if (!objSet.has(c.s)) p("scenario " + i + " -> unknown objective " + c.s);
    if (String(c.s).split(".")[0] !== String(c.d)) p("scenario " + i + " domain mismatch");
    if (!Array.isArray(c.o) || c.o.length < 2 || !(c.a >= 0 && c.a < c.o.length)) p("scenario " + i + " options or answer");
    if (!c.x) p("scenario " + i + " explanation missing");
    const opens = c.t.split("[[").length - 1, closes = c.t.split("]]").length - 1;
    if (!opens || opens !== closes) p("scenario " + i + " needs balanced [[keyword]] marks");
  });
  if (memory) {
    for (const m of memory.matchAll(/<script type="application\/json" data-widget="([a-z]+)">([\s\S]*?)<\/script>/g)) {
      let w; try { w = JSON.parse(m[2]); } catch (e) { p("memory: " + m[1] + " widget JSON: " + e.message); continue; }
      if (m[1] === "sorts") w.forEach(t => { if (!objSet.has(t.s)) p("memory: sorter " + t.name + " -> unknown objective " + t.s); t.items.forEach(it => { if (!(it[1] >= 0 && it[1] < t.buckets.length)) p("memory: sorter " + t.name + " bad bucket for " + it[0]); }); });
      if (m[1] === "path") { const ids = new Set(Object.keys(w.nodes)); Object.values(w.nodes).forEach(nd => nd.o.forEach(o => { const t = o[1]; if (t.startsWith("r:") ? !w.results[t.slice(2)] : !ids.has(t)) p("memory: path option leads nowhere: " + t); })); Object.values(w.results).forEach(r => { if (!objSet.has(r.s)) p("memory: path result " + r.t + " -> unknown objective " + r.s); }); }
    }
  }
  for (const [name, html] of [["notes", notes], ["sheet", sheet], ["plan", plan]].concat(memory ? [["memory", memory]] : [])) {
    for (const tag of ["div", "section", "table", "ul", "ol", "pre", "p", "header", "label", "dl"]) {
      const open = (html.match(new RegExp("<" + tag + "[\\s>]", "g")) || []).length;
      const close = (html.match(new RegExp("</" + tag + ">", "g")) || []).length;
      if (open !== close) p(name + ": <" + tag + "> " + open + " open vs " + close + " closed");
    }
  }
  fs.writeFileSync(path.join(outDir, slug + ".json"), JSON.stringify(Object.assign({ notes, sheet, plan, cards, qs }, memory ? { memory, scen: scen || [] } : {})));
  READY.push(slug);
  COUNTS[slug] = { obj: objIds.length, cards: cards.length, qs: qs.length };
}

// Azure services atlas: src/services.js -> guides/services.json
let SVC_COUNT = 0;
if (fs.existsSync(path.join(src, "services.js"))) {
  delete require.cache[require.resolve(path.join(src, "services.js"))];
  const atlas = require(path.join(src, "services.js"));
  const cats = new Set(atlas.cats.map((c) => c[0])), ids = new Set(), sp = (m) => problems.push("services: " + m);
  atlas.services.forEach((v) => { if (ids.has(v.id)) sp("duplicate id " + v.id); ids.add(v.id); });
  atlas.services.forEach((v) => {
    if (!v.n || !v.d) sp(v.id + " needs a name and description");
    if (!cats.has(v.c)) sp(v.id + " unknown category " + v.c);
    if (["ga", "preview", "retiring", "retired"].indexOf(v.s) < 0) sp(v.id + " unknown status " + v.s);
    if (v.r && !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(v.r)) sp(v.id + " bad date " + v.r);
    if (v.s === "retired" && !v.r) sp(v.id + " is retired but has no date");
    if (v.to && !ids.has(v.to)) sp(v.id + " successor not found: " + v.to);
    if (v.to === v.id) sp(v.id + " is its own successor");
    (v.f || []).forEach((f) => { if (!Array.isArray(f) || !f[0] || !(f[1] > 1990)) sp(v.id + " bad former name entry"); });
  });
  Object.keys(atlas.exams || {}).forEach((slug) => {
    if (!DOMAINS[slug]) sp("exam list for unknown guide " + slug);
    atlas.exams[slug].forEach((id) => { if (!ids.has(id)) sp(slug + " lists unknown service " + id); else if (!(atlas.uses || {})[id]) sp(slug + " service " + id + " has no use case"); });
  });
  Object.keys(atlas.uses || {}).forEach((id) => { if (!ids.has(id)) sp("use case for unknown service " + id); });
  fs.writeFileSync(path.join(outDir, "services.json"), JSON.stringify(atlas));
  SVC_COUNT = atlas.services.length;
}
if (problems.length) {
  console.error("Build stopped. Fix these first:\n  " + problems.join("\n  "));
  process.exit(1);
}

const title = "Cloud, Data and AI Study Guides";
// comments and indentation stay in the source files but are left out of the published page
// styles are split by feature and joined in filename order: later files override earlier ones
const cssDir = path.join(src, "css");
const css = fs.readdirSync(cssDir).filter((f) => f.endsWith(".css")).sort().map((f) => read(cssDir, f)).join("")
 .replace(/\/\*[\s\S]*?\*\//g, "").replace(/\r?\n\s*/g, "\n").replace(/\n{2,}/g, "\n");
// the app script is one closure split into files by feature; they are joined in filename order
const jsDir = path.join(src, "js");
const engine = fs.readdirSync(jsDir).filter((f) => f.endsWith(".js")).sort().map((f) => read(jsDir, f)).join("")
  .replace('/*@READY@*/["dp-900"]', JSON.stringify(READY))
  .replace("/*@COUNTS@*/{}", JSON.stringify(COUNTS))
  .replace("/*@SVCN@*/0", String(SVC_COUNT));
try { new (require("vm").Script)(engine, { filename: "src/js (joined)" }); }
catch (e) { console.error("Build stopped. The app script has a syntax error: " + e.message); process.exit(1); }
const early = '<script>\n(function(){ try { var r = document.documentElement; window.__dp900HostTheme = r.getAttribute("data-theme"); var t = JSON.parse(localStorage.getItem("dp900:theme") || "null"); if (t === "light" || t === "dark") r.setAttribute("data-theme", t); } catch (e) {} try { var rp = JSON.parse(localStorage.getItem("hub:read") || "null"), ts = { s: 0.9, l: 1.15, xl: 1.3 }[rp && rp.size]; if (ts) r.style.setProperty("--ts", String(ts)); } catch (e) {} try { var h = location.hash.slice(1); if (!h || h === "guides" || h.indexOf("services") === 0) document.body.classList.add("hub"); } catch (e) {} })();\n</script>\n';
const body = early + "\n" + read(src, "shell.html") + "\n<script>\n" + engine + "</script>\n";

// Icons for the browser tab and for "add to home screen", drawn here so no image files are edited by hand
function icon(size) {
  const zlib = require("zlib"), px = Buffer.alloc((size * 4 + 1) * size);
  const tiles = [[0.2, 0.2], [0.55, 0.2], [0.2, 0.55], [0.55, 0.55]];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, t = (u + v) / 2, at = y * (size * 4 + 1) + 1 + x * 4;
    const white = tiles.some(([a, b]) => u >= a && u < a + 0.25 && v >= b && v < b + 0.25);
    const rgb = white ? [255, 255, 255] : [Math.round(27 + t * 83), Math.round(88 - t * 20), Math.round(196 - t * 4)];
    px.set([rgb[0], rgb[1], rgb[2], 255], at);
  }
  const table = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b) => { let c = 0xffffffff; for (const v of b) c = table[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const body = Buffer.concat([Buffer.from(type), data]), out = Buffer.alloc(body.length + 8); out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc(body), body.length + 4); return out; };
  const head = Buffer.alloc(13); head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4); head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(px)), chunk("IEND", Buffer.alloc(0))]);
}
fs.mkdirSync(path.join(root, "icons"), { recursive: true });
// compression can differ between Node versions, so an icon is rewritten only if its pixels change
const pixels = (png) => { const parts = []; for (let i = 8; i < png.length; i += png.readUInt32BE(i) + 12) if (png.toString("ascii", i + 4, i + 8) === "IDAT") parts.push(png.subarray(i + 8, i + 8 + png.readUInt32BE(i))); return require("zlib").inflateSync(Buffer.concat(parts)); };
for (const size of [180, 192, 512]) {
  const file = path.join(root, "icons", "icon-" + size + ".png"), png = icon(size);
  if (!fs.existsSync(file) || !pixels(fs.readFileSync(file)).equals(pixels(png))) fs.writeFileSync(file, png);
}
fs.writeFileSync(path.join(root, "manifest.webmanifest"), JSON.stringify({
  name: title, short_name: "Study Guides", start_url: "./", scope: "./", display: "standalone", background_color: "#f1f4f6", theme_color: "#ffffff",
  icons: [192, 512].map((s) => ({ src: "icons/icon-" + s + ".png", sizes: s + "x" + s, type: "image/png", purpose: "any maskable" }))
}, null, 1));
const pageHead = '<link rel="icon" type="image/png" href="icons/icon-192.png">\n<link rel="apple-touch-icon" href="icons/icon-180.png">\n<link rel="manifest" href="manifest.webmanifest">\n' +
  // the browser's own toolbar matches the page header in each theme (the page updates these when a theme is picked)
  '<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#111C26" media="(prefers-color-scheme: dark)">\n';
const noScript = '<noscript><p style="padding:16px;font:16px/1.5 system-ui">These study guides need JavaScript. Turn it on and reload the page.</p></noscript>\n';

// Full standalone page (open via any static web server, or GitHub Pages)
const page =
  '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  "<title>" + title + "</title>\n" +
  '<meta name="description" content="Unofficial interactive study guides for Microsoft exams AZ-900, DP-900, AI-901, PL-300, DP-600, DP-700, DP-750, DP-300 and DP-800.">\n' +
  pageHead + read(src, "head-links.html").trim() + "\n" +
  "<style>\n:root{color-scheme:light;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}\nbody{margin:0}\nimg{max-width:100%}\n[hidden]{display:none!important}\n" +
  css + "</style>\n</head>\n<body>\n" + noScript + body + "</body>\n</html>\n";
fs.writeFileSync(path.join(root, "index.html"), page);

// Offline support: the service worker saves every guide, the atlas and the page itself. Each file
// carries a fingerprint of its content, so after an update only the changed files are downloaded.
const crypto = require("crypto");
const fingerprint = (file) => crypto.createHash("sha1").update(file.endsWith(".png") ? fs.readFileSync(path.join(root, file)) : read(root, file)).digest("hex").slice(0, 10);
const offline = ["index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"]
  .concat(READY.map((s) => "guides/" + s + ".json"), ["guides/services.json"])
  .map((url) => ({ url, v: fingerprint(url) }));
offline.unshift({ url: "./", v: fingerprint("index.html") });
const fontCss = (/href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/.exec(read(src, "head-links.html")) || [])[1] || "";
fs.writeFileSync(path.join(root, "sw.js"), read(src, "sw.js").replace('["__FILES__"]', JSON.stringify(offline)).replace('"__FONT_CSS__"', JSON.stringify(fontCss)));

// Optional body-only fragment for hosts that wrap pages in their own document
const ai = process.argv.indexOf("--artifact");
if (ai > 0 && process.argv[ai + 1]) {
  const fragment = "<title>" + title + '</title>\n<meta name="claude:viewport-fit-sides" content="cover">' +
    read(src, "head-links.html") + "<style>" + css + "</style>\n" + body;
  fs.writeFileSync(path.resolve(process.argv[ai + 1]), fragment);
  console.log("fragment ->", process.argv[ai + 1]);
}

console.log("index.html " + page.length + " chars");
for (const s of READY) console.log("guides/" + s + ".json  " + COUNTS[s].obj + " objectives, " + COUNTS[s].cards + " cards, " + COUNTS[s].qs + " questions");

// Answers that give themselves away by length (aim: the right answer is the longest option in at most 35% of a guide's questions).
// `node build.js --lengths` lists the questions to rewrite.
const LIMIT = 0.35, pct = (a, b) => Math.round(100 * a / b) + "%";
const rated = READY.filter((s) => LENGTHS[s] && LENGTHS[s].n), over = rated.filter((s) => LENGTHS[s].longest.length / LENGTHS[s].n > LIMIT);
if (over.length) {
  const all = rated.reduce((a, s) => a + LENGTHS[s].n, 0), hit = rated.reduce((a, s) => a + LENGTHS[s].longest.length, 0), chance = rated.reduce((a, s) => a + LENGTHS[s].chance, 0);
  console.log("\nWarning: answers that can be guessed by length. In " + pct(hit, all) + " of single-answer questions the right answer is the longest option (by chance it would be about " + pct(chance, all) + "). " +
    "Over " + pct(LIMIT, 1) + ": " + over.map((s) => s.toUpperCase() + " " + pct(LENGTHS[s].longest.length, LENGTHS[s].n)).join(", ") + ".");
  if (process.argv.includes("--lengths")) over.forEach((s) => {
    console.log("\n" + s.toUpperCase() + ", " + LENGTHS[s].longest.length + " questions whose right answer is the longest option:");
    LENGTHS[s].longest.forEach((q) => { const t = q.q.replace(/<[^>]+>/g, "").trim(); console.log("  - " + (t.length > 100 ? t.slice(0, 99) + "…" : t)); });
  });
  else console.log("Run `node build.js --lengths` to list them.");
}
