// Tests for the built site. Needs only Node.js and Microsoft Edge or Google Chrome.
//
//   node tests/run.js             features + layout audit on every screen in screens.json (about 15 minutes)
//   node tests/run.js --smoke     features + layout audit on four screens (about 3 minutes)
//   node tests/run.js --features  features and accessibility only
//   options: --workers N (default 4); --screens <file> to audit your own list; BROWSER=<path to Edge or Chrome>
//
// Run "node build.js" first: the tests load index.html and guides/ from the repository root.
const { spawn, spawnSync } = require("child_process");
const fs = require("fs"), path = require("path"), os = require("os"), http = require("http");

// Node 20 and 21 have WebSocket behind a flag; start again with it
if (typeof WebSocket === "undefined") {
  if (process.env.TESTS_RESPAWNED) { console.error("Node.js 20 or later is required."); process.exit(1); }
  const r = spawnSync(process.execPath, ["--experimental-websocket", "--no-warnings", __filename, ...process.argv.slice(2)], { stdio: "inherit", env: { ...process.env, TESTS_RESPAWNED: "1" } });
  process.exit(r.status === null ? 1 : r.status);
}

const args = process.argv.slice(2), flag = (f) => args.includes(f);
const workers = Math.max(1, (flag("--workers") && parseInt(args[args.indexOf("--workers") + 1], 10)) || 4);
const ROOT = path.join(__dirname, ".."), OUT = path.join(__dirname, "results.jsonl");
const script = (name) => fs.readFileSync(path.join(__dirname, name), "utf8").replace(/^(\s*\/\/.*\r?\n)+/, "").trim().replace(/;$/, "");
const AUDIT = script("layout-audit.js"), FEATURES = script("features.js"), A11Y = script("a11y.js");
const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36 EdgA/130.0.0.0";
const LIMIT = Number(process.env.TEST_TIMEOUT_MS) || 240000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let BASE = "";
// a load that times out after its run already gave up must not end the whole audit
process.on("unhandledRejection", (e) => console.log("note: ignored late error:", e.message));

function findBrowser() {
  const win = [process.env["PROGRAMFILES(X86)"], process.env.PROGRAMFILES, process.env.LOCALAPPDATA].filter(Boolean)
    .flatMap((d) => [path.join(d, "Microsoft/Edge/Application/msedge.exe"), path.join(d, "Google/Chrome/Application/chrome.exe")]);
  const other = ["/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/microsoft-edge", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"];
  const found = [process.env.BROWSER, ...win, ...other].find((p) => p && fs.existsSync(p));
  if (!found) { console.error("No Edge or Chrome found. Set BROWSER to its path."); process.exit(1); }
  return found;
}
const BROWSER = findBrowser();

function serve() {
  const types = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webmanifest": "application/manifest+json" };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end("not found"); }
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" }); res.end(buf);
    });
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

// minimal Chrome DevTools Protocol client for one tab
function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url); let id = 0; const pending = new Map(), listeners = new Set();
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
      else if (m.method) listeners.forEach((l) => l(m));
    };
    ws.onerror = () => reject(new Error("websocket error"));
    ws.onclose = () => pending.forEach((p) => p.rej(new Error("websocket closed")));
    ws.onopen = () => resolve({
      ws, listeners,
      send: (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params: params || {} })); }),
      once: (method, ms) => new Promise((res, rej) => {
        const l = (m) => { if (m.method === method) { clearTimeout(t); listeners.delete(l); res(m.params); } };
        const t = setTimeout(() => { listeners.delete(l); rej(new Error("timeout waiting for " + method)); }, ms);
        listeners.add(l);
      }),
    });
  });
}

// a fresh tab for every run, so a stuck page can never affect later runs
async function runOne(port, ua, run, source) {
  const target = await (await fetch("http://127.0.0.1:" + port + "/json/new?about:blank", { method: "PUT" })).json();
  const s = await connect(target.webSocketDebuggerUrl);
  const errors = [];
  s.listeners.add((m) => {
    if (m.method === "Runtime.exceptionThrown") errors.push(((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description) || m.params.exceptionDetails.text || "").slice(0, 200));
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push("console.error: " + m.params.args.map((a) => a.value || a.description).join(" ").slice(0, 200));
  });
  let timer;
  try {
    await s.send("Page.enable"); await s.send("Runtime.enable");
    await s.send("Emulation.setDeviceMetricsOverride", { width: run.w, height: run.h, deviceScaleFactor: run.dsf || 1, mobile: !!run.mobile, screenWidth: run.w, screenHeight: run.h });
    await s.send("Emulation.setTouchEmulationEnabled", { enabled: !!run.mobile, maxTouchPoints: run.mobile ? 5 : 1 });
    await s.send("Emulation.setScrollbarsHidden", { hidden: !!run.mobile });
    await s.send("Emulation.setUserAgentOverride", { userAgent: run.mobile ? MOBILE_UA : ua });
    await s.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: run.scheme || "light" }] });
    await s.send("Page.setFontSizes", { fontSizes: { standard: Math.round(16 * (run.deffont || 100) / 100), fixed: Math.round(13 * (run.deffont || 100) / 100) } });
    const loaded = s.once("Page.loadEventFired", 30000);
    await s.send("Page.navigate", { url: BASE + "?v=" + Math.random().toString(36).slice(2) + "#guides" });
    await loaded;
    for (let i = 0; i < 60; i++) { // the blank tab can fire its own load event first: wait for the app itself
      const chk = await s.send("Runtime.evaluate", { expression: "location.href.indexOf(" + JSON.stringify(BASE) + ') === 0 && document.readyState === "complete" && !!document.querySelector(\'[data-view="loading"]\')', returnByValue: true });
      if (chk.result.value) break;
      await sleep(100);
    }
    await sleep(500);
    const opts = { deep: !!run.deep, theme: run.theme || null, font: run.font || null };
    const ev = s.send("Runtime.evaluate", { expression: "(" + source + ")(" + JSON.stringify(opts) + ")", awaitPromise: true, returnByValue: true });
    ev.catch(() => {});
    const r = await Promise.race([ev, new Promise((_, rej) => { timer = setTimeout(() => rej(new Error("audit timed out")), LIMIT); })]);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception ? r.exceptionDetails.exception.description : r.exceptionDetails.text);
    const out = r.result.value; out.jsErrors = errors.slice(0, 5); return out;
  } finally {
    clearTimeout(timer);
    try { s.ws.close(); } catch (e) {}
    try { await fetch("http://127.0.0.1:" + port + "/json/close/" + target.id); } catch (e) {}
  }
}

async function withBrowser(n, job) {
  const port = 9600 + n, profile = fs.mkdtempSync(path.join(os.tmpdir(), "site-test-"));
  const br = spawn(BROWSER, ["--headless=new", "--remote-debugging-port=" + port, "--user-data-dir=" + profile, "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-sync", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank"], { stdio: "ignore" });
  try {
    let ver;
    for (let i = 0; i < 100 && !ver; i++) { try { ver = await (await fetch("http://127.0.0.1:" + port + "/json/version")).json(); } catch (e) { await sleep(200); } }
    if (!ver) throw new Error("the browser did not start");
    return await job(port, ver["User-Agent"].replace("HeadlessChrome", "Chrome"));
  } finally {
    try { if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(br.pid), "/T", "/F"], { stdio: "ignore" }); else br.kill("SIGKILL"); } catch (e) {}
    await sleep(500);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) {} // the temporary browser profile made above
  }
}

async function features() {
  const out = await withBrowser(0, (port, ua) => runOne(port, ua, { w: 1280, h: 800 }, FEATURES));
  const problems = out.failures.concat(out.jsErrors);
  console.log("features: " + out.checks + " checks, " + problems.length + " failed");
  problems.forEach((p) => console.log("  " + p));
  return problems.length;
}

// contrast and screen-reader basics, on a phone in light mode and a desktop in dark mode
async function accessibility() {
  let total = 0;
  for (const run of [{ w: 390, h: 844, dsf: 2, mobile: true, scheme: "light" }, { w: 1280, h: 800, scheme: "dark" }]) {
    const out = await withBrowser(0, (port, ua) => runOne(port, ua, run, A11Y));
    const problems = out.failures.concat(out.jsErrors);
    console.log("accessibility " + run.scheme + " " + run.w + "px: " + out.checks + " checks, " + problems.length + " failed");
    problems.forEach((p) => console.log("  " + p));
    total += problems.length;
  }
  return total;
}

function describe(run, out) {
  return (out.err || out.n || out.jsErrors.length ? "FAIL " : "ok   ") + (run.tag || "") + " " + run.w + "x" + run.h + "@" + (run.dsf || 1) +
    (run.mobile ? " touch" : "") + (run.deep ? " deep" : "") + (run.font ? " rootfont" + run.font : "") + (run.deffont ? " browserfont" + run.deffont : "") +
    (run.scheme === "dark" || run.theme === "dark" ? " dark" : "") + " " + out.secs + "s" + (out.tries > 1 ? " (retried)" : "") +
    (out.n ? " issues=" + out.n : "") + (out.err ? " ERR " + out.err : "");
}

async function layout(screens) {
  fs.writeFileSync(OUT, "");
  const queue = screens.slice(), results = [], t0 = Date.now();
  const record = (job, out) => {
    out.run = job.run; out.secs = Math.round((Date.now() - job.started) / 1000); out.tries = job.tries;
    results.push(out); fs.appendFileSync(OUT, JSON.stringify(out) + "\n");
    console.log(describe(job.run, out));
  };
  // a run that fails goes back on the queue once, and the worker starts a new browser:
  // a browser that has stalled must not take the following screens down with it
  const worker = async (n) => {
    while (queue.length) {
      await withBrowser(n + 1, async (port, ua) => {
        while (queue.length) {
          const next = queue.shift(), job = next.run ? next : { run: next, tries: 0, started: Date.now() };
          job.tries++;
          try { record(job, await runOne(port, ua, job.run, AUDIT)); }
          catch (e) {
            if (job.tries >= 2) record(job, { err: String(e.message || e).slice(0, 300), jsErrors: [] });
            else queue.unshift(job);
            return;
          }
        }
      });
    }
  };
  await Promise.all(Array.from({ length: Math.min(workers, screens.length) }, (_, i) => worker(i)));
  const bad = results.filter((r) => r.err || r.n || r.jsErrors.length);
  console.log("\nlayout: " + results.length + " of " + screens.length + " screens in " + Math.round((Date.now() - t0) / 1000) + "s; " +
    results.reduce((a, r) => a + (r.checks || 0), 0) + " checks; " + bad.length + " screens failed");
  const kinds = {}, count = (k) => { kinds[k] = (kinds[k] || 0) + 1; };
  bad.forEach((r) => {
    if (r.err) count("ERR " + r.err.slice(0, 80));
    r.jsErrors.forEach((e) => count("JS " + e.slice(0, 80)));
    (r.issues || []).forEach((i) => count(i.split(" | ").slice(1).join(" | ").replace(/-?\d+(\.\d+)?/g, "N")));
  });
  Object.entries(kinds).sort((a, b) => b[1] - a[1]).slice(0, 40).forEach(([k, v]) => console.log(v + "  " + k));
  return bad.length + (screens.length - results.length);
}

(async () => {
  if (!fs.existsSync(path.join(ROOT, "index.html"))) throw new Error('index.html is missing: run "node build.js" first');
  const server = await serve(); BASE = "http://127.0.0.1:" + server.address().port + "/";
  let failed = await features();
  failed += await accessibility();
  if (!flag("--features")) {
    const list = flag("--screens") ? path.resolve(args[args.indexOf("--screens") + 1]) : path.join(__dirname, "screens.json");
    const all = JSON.parse(fs.readFileSync(list, "utf8"));
    const smoke = [all[1], all.find((r) => r.tag === "sweep-desktop"), all.find((r) => r.tag === "sweep-touch"), all.find((r) => r.deffont === 200)];
    failed += await layout(flag("--smoke") ? smoke : all);
  }
  server.close();
  console.log(failed ? "\nFAILED" : "\nPASSED");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
