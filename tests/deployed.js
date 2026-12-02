// Checks a live deployment against the commit it was built from:   node tests/deployed.js <deployment URL>
// Every file the offline copy saves (sw.js's list), and sw.js itself, must be served with status 200,
// the right content type and exactly the bytes that are committed. Run it from a checkout of that commit.
// A deployment behind Vercel's Deployment Protection needs VERCEL_AUTOMATION_BYPASS_SECRET (Settings >
// Deployment Protection > Protection Bypass for Automation); it is sent as a header, never printed.
// Needs Node.js 20 or later; no packages.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
let base = process.argv[2] || process.env.DEPLOYMENT_URL || "";
if (!base) { console.error("usage: node tests/deployed.js <deployment URL>"); process.exit(2); }
if (!/^https?:\/\//.test(base)) base = "https://" + base; // Vercel's payload may leave out the scheme
base = base.replace(/\/+$/, "") + "/";

const headers = { "User-Agent": "study-guides-deployment-check" };
if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET) headers["x-vercel-protection-bypass"] = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const m = sw.match(/const FILES = (\[.*?\]);/);
if (!m) { console.error("sw.js has no FILES list: run node build.js first"); process.exit(2); }
const urls = JSON.parse(m[1]).map((f) => f.url).concat("sw.js");
const types = { ".html": /text\/html/, ".js": /javascript/, ".json": /json/, ".webmanifest": /json/, ".png": /image\/png/ };

async function get(url) {
  for (let i = 0; ; i++) { // one retry: a fresh deployment's edge can need a moment
    try { return await fetch(url, { headers, redirect: "follow" }); }
    catch (e) { if (i) throw e; await new Promise((r) => setTimeout(r, 3000)); }
  }
}

(async () => {
  const problems = [], rows = [];
  for (const u of urls) {
    const local = u === "./" ? "index.html" : u;
    let res;
    try { res = await get(base + (u === "./" ? "" : u)); }
    catch (e) { problems.push(u + ": " + e.message); continue; }
    const body = Buffer.from(await res.arrayBuffer()), type = res.headers.get("content-type") || "";
    const want = types[path.extname(local)], same = body.equals(fs.readFileSync(path.join(root, local)));
    rows.push([u, res.status, type.split(";")[0], body.length, same ? "same" : "DIFFERENT"]);
    if (res.status === 401 || res.status === 403) problems.push(u + ": " + res.status + " (Deployment Protection? set VERCEL_AUTOMATION_BYPASS_SECRET)");
    else if (res.status !== 200) problems.push(u + ": status " + res.status);
    else {
      if (want && !want.test(type)) problems.push(u + ": served as " + (type || "no content type"));
      if (!same) problems.push(u + ": the deployed file differs from the commit's");
    }
  }
  for (const r of rows) console.log(String(r[1]).padEnd(4) + r[4].padEnd(10) + String(r[3]).padStart(8) + "  " + r[2].padEnd(26) + r[0]);
  const verdict = problems.length ? problems.length + " problem(s):\n  " + problems.join("\n  ") : "all " + urls.length + " files served as committed";
  console.log("\n" + base + ": " + verdict);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, "## Deployed site\n\n" + base + "\n\n" + (problems.length ? problems.map((p) => "- " + p).join("\n") : "All " + urls.length + " files are served as committed.") + "\n");
  }
  for (const p of problems) if (process.env.GITHUB_ACTIONS) console.log("::error title=Deployed site::" + p.replace(/%/g, "%25"));
  process.exit(problems.length ? 1 : 0);
})();
