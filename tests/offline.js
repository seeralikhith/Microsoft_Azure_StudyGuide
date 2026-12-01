// Offline behaviour, tested on a throwaway copy of the built site so that downloads can be made to
// fail, the server stopped or slowed, and a new version "deployed".
//
//   node tests/offline.js [folder with the built site]   (also run by tests/run.js)
const fs = require("fs"), path = require("path"), os = require("os"), http = require("http"), crypto = require("crypto");

// Node 20 and 21 have WebSocket behind a flag; start again with it
if (typeof WebSocket === "undefined") {
  const r = require("child_process").spawnSync(process.execPath, ["--experimental-websocket", "--no-warnings", __filename, ...process.argv.slice(2)], { stdio: "inherit" });
  process.exit(r.status === null ? 1 : r.status);
}
const { sleep, openTab, withBrowser, TYPES } = require("./browser.js");

const SOURCE = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const SITE = fs.mkdtempSync(path.join(os.tmpdir(), "site-copy-"));
const GUIDES = ["az-900", "dp-900", "ai-901", "pl-300", "dp-600", "dp-700", "dp-750", "dp-300", "dp-800"];
const ALL_SAVED = "All 9 guides and the atlas are saved on this device.";
// what an earlier release's worker looked like to the page: in charge, but unable to answer questions
const OLD_WORKER = `self.addEventListener("install", (e) => e.waitUntil(caches.open("study-0000000000").then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
`;

function deploy() {
  for (const f of ["index.html", "sw.js", "manifest.webmanifest"]) fs.copyFileSync(path.join(SOURCE, f), path.join(SITE, f));
  for (const d of ["guides", "icons"]) fs.cpSync(path.join(SOURCE, d), path.join(SITE, d), { recursive: true });
}

let server = null, port = 0, broken = null, delay = 0, requests = [];
const sockets = new Set();
function start() {
  server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]); requests.push(p); if (p.endsWith("/")) p += "index.html";
    if (broken && p.endsWith(broken)) { res.writeHead(500); return res.end(); }
    const file = path.join(SITE, p);
    if (!file.startsWith(SITE + path.sep)) { res.writeHead(403); return res.end(); }
    setTimeout(() => fs.readFile(file, (e, body) => {
      if (e) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "text/plain", "Cache-Control": "no-store" }); res.end(body);
    }), delay);
  });
  server.on("connection", (s) => { sockets.add(s); s.on("close", () => sockets.delete(s)); });
  return new Promise((ok) => server.listen(port, "127.0.0.1", () => { port = server.address().port; ok(); }));
}
function stop() { sockets.forEach((s) => s.destroy()); return new Promise((ok) => server.close(ok)); }

let checks = 0; const failures = [];
function expect(what, got, want) { checks++; if (String(got) !== String(want)) failures.push(what + ": expected " + want + ", got " + got); }

// each scenario gets its own browser profile, so nothing is left over from the one before
function scenario(n, job) {
  return withBrowser(40 + n, async (debugPort) => {
    const tab = await openTab(debugPort);
    const run = async (expression) => {
      const r = await tab.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      return r.result.value;
    };
    // wait for the page to reach a state, rather than sleeping a fixed time
    const until = async (expression, ms) => {
      const end = Date.now() + (ms || 20000); let value;
      while (Date.now() < end) { try { value = await run(expression); if (value) return value; } catch (e) {} await sleep(250); }
      return value;
    };
    const open = async (hash) => {
      await tab.send("Page.navigate", { url: "http://127.0.0.1:" + port + "/?n=" + Math.random().toString(36).slice(2) + "#" + hash });
      await until('document.readyState === "complete" && !!document.querySelector("#off-status")');
    };
    const status = () => until('(() => { const t = (document.querySelector("#off-status") || {}).textContent || ""; return /Saving|Checking/.test(t) ? "" : t; })()', 40000);
    try { await job({ run, until, open, status }); }
    finally { await tab.close(); }
  });
}

(async () => {
  deploy(); await start();

  // 1. one download fails on the first visit
  await scenario(0, async ({ run, open, status }) => {
    broken = "guides/dp-700.json";
    await open("");
    expect("a failed download is named", await status(), "Not saved yet: DP-700.");
    broken = null;
    await run('document.querySelector("#off-retry").click()');
    await sleep(300);
    expect("trying again saves it", await status(), ALL_SAVED);

    // 2. no server at all: every guide still opens, with its practice questions
    await stop();
    for (const g of GUIDES) {
      await open(g + "-notes");
      expect(g + " notes offline", await run('new Promise(r => setTimeout(() => r(document.querySelectorAll("#notes-article .obj").length > 0), 900))'), true);
      await run('location.hash = "' + g + '-practice"'); await sleep(300);
      expect(g + " practice offline", await run('(document.querySelector("#qz-setup").offsetParent !== null) && document.querySelector("#full-text") !== null'), true);
    }
    await open("services");
    expect("atlas offline", !!(await run('new Promise(r => setTimeout(() => r(document.querySelectorAll("#atlas .svc").length > 40), 1200))')), true);
    await start();
  });

  // 3. an update that changes one guide downloads only that guide
  await scenario(1, async ({ run, open, status }) => {
    deploy(); await open(""); await status();
    const file = path.join(SITE, "guides/dp-900.json"), data = JSON.parse(fs.readFileSync(file));
    data.cards[0].a = "UPDATED " + data.cards[0].a;
    fs.writeFileSync(file, JSON.stringify(data));
    const sw = path.join(SITE, "sw.js"), stamp = crypto.createHash("sha1").update(fs.readFileSync(file)).digest("hex").slice(0, 10);
    fs.writeFileSync(sw, fs.readFileSync(sw, "utf8").replace(/("url":"guides\/dp-900\.json","v":")[^"]+/, "$1" + stamp));
    requests = [];
    await run("navigator.serviceWorker.getRegistration().then(r => r.update())");
    for (let i = 0; i < 40 && !requests.includes("/guides/dp-900.json"); i++) await sleep(250);
    await sleep(1500);
    expect("only the changed guide is downloaded", [...new Set(requests.filter((p) => p.startsWith("/guides/")))].join(), "/guides/dp-900.json");
  });

  // 4. a returning visitor whose earlier worker is still in charge when the new page loads
  await scenario(2, async ({ run, open, status, until }) => {
    deploy(); fs.writeFileSync(path.join(SITE, "sw.js"), OLD_WORKER);
    await open("");
    expect("old worker installed", await until("navigator.serviceWorker.controller !== null"), true);
    deploy();
    await open("");
    expect("status finishes on the first visit after an update", await status(), ALL_SAVED);
    expect("old cache removed", await until('caches.keys().then(k => k.join() === "study-offline")'), true);
  });

  // 5. a connection too slow to answer: the saved copy is shown
  await scenario(3, async ({ run, open, status, until }) => {
    deploy(); await open(""); await status();
    delay = 30000;
    await run('location.href = "/?slow=1#dp-300-notes"');
    expect("saved copy used on a slow connection", !!(await until('document.querySelectorAll("#notes-article .obj").length > 0', 25000)), true);
    delay = 0;
  });

  await stop();
  try { fs.rmSync(SITE, { recursive: true, force: true }); } catch (e) {} // the temporary copy made above
  console.log("offline: " + checks + " checks, " + failures.length + " failed");
  failures.forEach((f) => console.log("  " + f));
  process.exit(failures.length ? 1 : 0);
})().catch((e) => { console.error("offline tests stopped: " + e.message); process.exit(1); });
