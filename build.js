// Builds the study guide site from src/.
//
//   node build.js                      -> index.html + guides/<exam>.json
//   node build.js --artifact <file>    -> also writes a body-only page fragment
//                                         (for hosts that add their own <html>/<head>/<body>)
//
// Each guide lives in src/guides/<exam>/ as notes.html, sheet.html, plan.html and data.js
// (module.exports = { cards: [...], qs: [...] }). The build validates every guide and
// stops with a list of problems if anything is inconsistent.
const fs = require("fs");
const path = require("path");

const root = __dirname;
const src = path.join(root, "src");
const outDir = path.join(root, "guides");
const read = (...p) => fs.readFileSync(path.join(...p), "utf8");
fs.mkdirSync(outDir, { recursive: true });

// exam slug -> number of skill domains in the official outline
const DOMAINS = { "az-900": 3, "dp-900": 4, "ai-901": 2, "pl-300": 4, "dp-600": 3, "dp-700": 3, "dp-750": 4, "dp-300": 5, "dp-800": 3 };

const READY = [], COUNTS = {}, problems = [];
for (const slug of Object.keys(DOMAINS)) {
  const dir = path.join(src, "guides", slug);
  if (!fs.existsSync(path.join(dir, "data.js"))) continue;
  const notes = read(dir, "notes.html"), sheet = read(dir, "sheet.html"), plan = read(dir, "plan.html");
  delete require.cache[require.resolve(path.join(dir, "data.js"))];
  const { cards, qs } = require(path.join(dir, "data.js"));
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
  for (const [name, html] of [["notes", notes], ["sheet", sheet], ["plan", plan]]) {
    for (const tag of ["div", "section", "table", "ul", "ol", "pre", "p", "header", "label", "dl"]) {
      const open = (html.match(new RegExp("<" + tag + "[\\s>]", "g")) || []).length;
      const close = (html.match(new RegExp("</" + tag + ">", "g")) || []).length;
      if (open !== close) p(name + ": <" + tag + "> " + open + " open vs " + close + " closed");
    }
  }
  fs.writeFileSync(path.join(outDir, slug + ".json"), JSON.stringify({ notes, sheet, plan, cards, qs }));
  READY.push(slug);
  COUNTS[slug] = { obj: objIds.length, cards: cards.length, qs: qs.length };
}
if (problems.length) {
  console.error("Build stopped. Fix these first:\n  " + problems.join("\n  "));
  process.exit(1);
}

const title = "Cloud, Data and AI Study Guides";
const css = read(src, "base.css") + read(src, "extra.css");
const engine = read(src, "engine.js")
  .replace('/*@READY@*/["dp-900"]', JSON.stringify(READY))
  .replace("/*@COUNTS@*/{}", JSON.stringify(COUNTS));
const early = '<script>\n(function(){ try { var r = document.documentElement; window.__dp900HostTheme = r.getAttribute("data-theme"); var t = JSON.parse(localStorage.getItem("dp900:theme") || "null"); if (t === "light" || t === "dark") r.setAttribute("data-theme", t); } catch (e) {} try { var h = location.hash.slice(1); if (!h || h === "guides") document.body.classList.add("hub"); } catch (e) {} })();\n</script>\n';
const body = early + "\n" + read(src, "shell.html") + "\n<script>\n" + engine + "</script>\n";

// Full standalone page (open via any static web server, or GitHub Pages)
const page =
  '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  "<title>" + title + "</title>\n" +
  '<meta name="description" content="Unofficial interactive study guides for Microsoft exams AZ-900, DP-900, AI-901, PL-300, DP-600, DP-700, DP-750, DP-300 and DP-800.">\n' +
  read(src, "head-links.html").trim() + "\n" +
  "<style>\n:root{color-scheme:light;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}\nbody{margin:0}\nimg{max-width:100%}\n[hidden]{display:none!important}\n" +
  css + "</style>\n</head>\n<body>\n" + body + "</body>\n</html>\n";
fs.writeFileSync(path.join(root, "index.html"), page);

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
