// A short Markdown report of a test run, for the GitHub job summary: the totals the runner printed,
// the checks that failed, and every screen with layout problems (from tests/results.jsonl).
//   node tests/report.js <file with the runner's output> [title]
const fs = require("fs"), path = require("path");
const [file, title] = process.argv.slice(2);
const lines = (file && fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "").split(/\r?\n/);

let md = "### " + (title || "Tests") + "\n\n";
const totals = lines.filter((l) => /^(features|accessibility [^:]+|offline|offline tests stopped|layout):/.test(l));
const verdict = lines.map((l) => l.trim()).filter((l) => l === "PASSED" || l === "FAILED").pop();
md += totals.length ? totals.map((l) => "- " + l.trim()).join("\n") + "\n" : "_The run stopped before printing any totals. See the log._\n";
if (verdict) md += "\n**" + verdict + "**\n";

// the runner prints each failed feature, accessibility or offline check indented under its total
const failed = lines.filter((l) => /^ {2}\S/.test(l)).slice(0, 30);
if (failed.length) md += "\n#### Failed checks\n\n" + failed.map((l) => "- " + l.trim()).join("\n") + "\n";

const results = path.join(__dirname, "results.jsonl");
if (fs.existsSync(results)) {
  const bad = fs.readFileSync(results, "utf8").split("\n").filter(Boolean)
    .map((l) => { try { return JSON.parse(l); } catch (e) { return null; } })
    .filter((r) => r && (r.n || r.err || (r.jsErrors || []).length));
  if (bad.length) {
    md += "\n#### Screens with layout problems\n\n";
    bad.slice(0, 20).forEach((r) => {
      md += "- **" + r.run.w + "×" + r.run.h + "**" + (r.run.tag ? " " + r.run.tag : "") + (r.err ? ": " + r.err : "") + "\n";
      (r.issues || []).concat(r.jsErrors || []).slice(0, 8).forEach((i) => { md += "  - " + String(i).replace(/\|/g, "·") + "\n"; });
    });
    if (bad.length > 20) md += "- …and " + (bad.length - 20) + " more\n";
  }
}
process.stdout.write(md);
