/* ================= mock exam history =================
   One series (score per attempt), so: one colour, no legend, a dashed 80% target line, labels on
   the latest and best bars, details on hover or focus, and the same numbers in a table. */
var HIST_MAX = 20, HIST_SHOWN = 10;
function mockHistory(){
  var h = gget("mockhist", []);
  return (Array.isArray(h) ? h : []).filter(function(x){ return x && typeof x.pct === "number" && x.by && typeof x.d === "number"; });
}
function mockRecord(results, pct, timing){
  var by = {}, rec = { d: Date.now(), pct: pct, by: by };
  results.forEach(function(r){ var d = QS[r.i].d, e = by[d] || (by[d] = [0, 0]); e[1]++; if (r.ok) e[0]++; });
  if (timing && timing !== "std") rec.t = timing; // extra time or untimed, shown beside the score
  gset("mockhist", mockHistory().concat([rec]).slice(-HIST_MAX));
}
function timingNote(x){ return x.t === "extra" ? " (extra time)" : x.t === "none" ? " (untimed)" : ""; }
function histDate(ms){ var d = new Date(ms); return d.getDate() + " " + MONTHS[d.getMonth()]; }
function areaPct(e){ return e && e[1] ? Math.round(e[0] / e[1] * 100) : null; }
function paintHistory(){
  var box = $("#mock-hist"), all = mockHistory();
  box.hidden = !all.length; if (!all.length) return;
  box.innerHTML = "";
  var shown = all.slice(-HIST_SHOWN), last = all[all.length - 1], prev = all[all.length - 2];
  var top = Math.max.apply(null, shown.map(function(x){ return x.pct; }));
  box.appendChild(mk("h3", null, "Mock exam scores"));
  var diff = prev ? last.pct - prev.pct : 0;
  box.appendChild(mk("p", "small muted", "Latest " + last.pct + "%" + (prev ? (diff === 0 ? ", the same as last time" : ", " + (diff > 0 ? "up " : "down ") + Math.abs(diff) + " points") : "") + ". The dashed line marks 80%, a sensible target before booking."));

  var chart = mk("div", "mh-chart"), tip = mk("p", "mh-tip small"); tip.setAttribute("aria-live", "polite");
  var target = mk("span", "mh-target"); target.appendChild(mk("i", null, "80%")); chart.appendChild(target);
  var bestShown = false;
  shown.forEach(function(x, i){
    var n = all.length - shown.length + i + 1, col = mk("button", "mh-col"); col.type = "button";
    var text = "Attempt " + n + ", " + histDate(x.d) + ": " + x.pct + "%" + timingNote(x);
    col.setAttribute("aria-label", text);
    var plot = mk("span", "mh-plot"), bar = mk("span", "mh-bar"); bar.style.height = Math.max(x.pct, 1) + "%";
    var isLast = i === shown.length - 1, isBest = !bestShown && x.pct === top;
    if (isBest) bestShown = true;
    plot.appendChild(bar);
    if (isLast || isBest) { var val = mk("b", null, x.pct + "%"); val.style.bottom = Math.max(x.pct, 1) + "%"; plot.appendChild(val); } col.appendChild(plot); col.appendChild(mk("span", "mh-x", String(n)));
    function show(){ tip.textContent = text; }
    col.addEventListener("mouseenter", show); col.addEventListener("focus", show); col.addEventListener("click", show);
    chart.appendChild(col);
  });
  box.appendChild(chart); box.appendChild(mk("p", "mh-axis small muted", "Attempt number, oldest to newest"));
  box.appendChild(tip);

  var wrap = mk("div", "mh-tables"), table = mk("table", "mh-table"), head = mk("tr");
  table.appendChild(mk("caption", null, "By skill area, latest attempt"));
  ["Area", "Score", "Change"].forEach(function(t){ var th = mk("th", null, t); th.scope = "col"; head.appendChild(th); });
  table.appendChild(head);
  G.domains.forEach(function(dm, i){
    var now = areaPct(last.by[i + 1]); if (now == null) return;
    var was = prev ? areaPct(prev.by[i + 1]) : null, tr = mk("tr");
    var th = mk("th", null, dm.short); th.scope = "row"; tr.appendChild(th);
    tr.appendChild(mk("td", null, now + "%"));
    tr.appendChild(mk("td", null, was == null ? "–" : now === was ? "no change" : (now > was ? "▲ " : "▼ ") + Math.abs(now - was)));
    table.appendChild(tr);
  });
  wrap.appendChild(table);
  var more = mk("details"), list = mk("table", "mh-table"), h2 = mk("tr");
  more.appendChild(mk("summary", null, "All " + all.length + (all.length === 1 ? " attempt" : " attempts") + " as a table"));
  ["Attempt", "Date", "Score"].forEach(function(t){ var th = mk("th", null, t); th.scope = "col"; h2.appendChild(th); });
  list.appendChild(h2);
  all.forEach(function(x, i){ var tr = mk("tr"); [String(i + 1), histDate(x.d), x.pct + "%" + timingNote(x)].forEach(function(t){ tr.appendChild(mk("td", null, t)); }); list.appendChild(tr); });
  more.appendChild(list); wrap.appendChild(more);
  box.appendChild(wrap);
}
