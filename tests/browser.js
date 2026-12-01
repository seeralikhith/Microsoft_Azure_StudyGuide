// A headless Edge or Chrome and a minimal DevTools Protocol client, shared by the tests.
const { spawn, spawnSync } = require("child_process");
const fs = require("fs"), path = require("path"), os = require("os");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findBrowser() {
  const win = [process.env["PROGRAMFILES(X86)"], process.env.PROGRAMFILES, process.env.LOCALAPPDATA].filter(Boolean)
    .flatMap((d) => [path.join(d, "Microsoft/Edge/Application/msedge.exe"), path.join(d, "Google/Chrome/Application/chrome.exe")]);
  // on Linux Chrome comes first: it is what CI installs, and Edge there can be slow to start
  const other = ["/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"];
  const found = [process.env.BROWSER, ...win, ...other].find((p) => p && fs.existsSync(p));
  if (!found) { console.error("No Edge or Chrome found. Set BROWSER to its path."); process.exit(1); }
  return found;
}
const BROWSER = findBrowser();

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

async function openTab(port) {
  const target = await (await fetch("http://127.0.0.1:" + port + "/json/new?about:blank", { method: "PUT" })).json();
  const session = await connect(target.webSocketDebuggerUrl);
  session.close = async () => {
    try { session.ws.close(); } catch (e) {}
    try { await fetch("http://127.0.0.1:" + port + "/json/close/" + target.id); } catch (e) {}
  };
  return session;
}

// ask the browser itself to quit (it may be running as a different process from the one we started)
function closeBrowser(wsUrl) {
  return new Promise((done) => {
    let ws; const t = setTimeout(() => { try { ws.close(); } catch (e) {} done(); }, 3000);
    try {
      ws = new WebSocket(wsUrl);
      ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: "Browser.close" }));
      ws.onclose = ws.onerror = () => { clearTimeout(t); done(); };
    } catch (e) { clearTimeout(t); done(); }
  });
}
// last resort: end every process still using this run's profile folder
function killByProfile(profile) {
  const name = path.basename(profile);
  try {
    if (process.platform === "win32") spawnSync("powershell", ["-NoProfile", "-NonInteractive", "-Command",
      "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*" + name + "*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"], { stdio: "ignore", timeout: 20000 });
    else spawnSync("pkill", ["-9", "-f", name], { stdio: "ignore" });
  } catch (e) {}
}

// start a browser with a fresh profile, run the job, then shut it down and remove the profile.
// The browser picks a free port itself (so a browser left over from another run can never answer
// instead) and says which on its error output, or in the DevToolsActivePort file in the profile.
async function withBrowser(n, job) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "site-test-"));
  const br = spawn(BROWSER, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-sync", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", ...(process.env.CI ? ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  // keep the end of what the browser says, to find its port and to explain a browser that never starts
  let said = ""; br.stderr.on("data", (d) => { said = (said + d).slice(-4000); });
  let exited = null; br.on("exit", (code) => { exited = code; });
  let ver = null;
  try {
    let port = null;
    // a cold CI machine can take a while to start a browser the first time: up to 60 seconds.
    // The process we started may hand over to another and end with code 0; only a failure code stops the wait.
    for (let i = 0; i < 300 && !ver && !(exited !== null && exited !== 0); i++) {
      if (!port) { const m = /DevTools listening on ws:\/\/[^:]+:(\d+)\//.exec(said); if (m) port = +m[1]; }
      if (!port) { try { port = parseInt(fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0], 10) || null; } catch (e) {} }
      if (port) { try { ver = await (await fetch("http://127.0.0.1:" + port + "/json/version")).json(); } catch (e) {} }
      if (!ver) await sleep(200);
    }
    if (!ver) throw new Error("the browser did not start (" + BROWSER + (exited !== null ? ", exited with code " + exited : ", no answer in 60s") + ")" + (said.trim() ? "\n" + said.trim().split("\n").slice(-12).join("\n") : ""));
    return await job(port, ver["User-Agent"].replace("HeadlessChrome", "Chrome"));
  } finally {
    if (ver && ver.webSocketDebuggerUrl) await closeBrowser(ver.webSocketDebuggerUrl);
    try { if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(br.pid), "/T", "/F"], { stdio: "ignore" }); else br.kill("SIGKILL"); } catch (e) {}
    await sleep(500);
    killByProfile(profile);
    for (let i = 0; i < 5; i++) { try { fs.rmSync(profile, { recursive: true, force: true }); break; } catch (e) { await sleep(400); } } // the temporary profile made above
  }
}

const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webmanifest": "application/manifest+json" };

module.exports = { sleep, openTab, withBrowser, TYPES };
