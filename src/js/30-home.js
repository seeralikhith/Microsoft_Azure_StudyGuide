/* ================= landing ================= */
function rawProgress(g){
  var gt = store.get(g.key + ":got", []), kn = store.get(g.key + ":known", []), bs = store.get(g.key + ":best", null), at = store.get(g.key + ":attempt", null), ql = store.get(g.key + ":qlast", {});
  var c = g.counts;
  return {
    obj: Math.min(Array.isArray(gt) ? gt.length : 0, c.obj || 999),
    known: Math.min(Array.isArray(kn) ? kn.length : 0, c.cards || 9999),
    best: typeof bs === "number" ? bs : null,
    att: at && Array.isArray(at.order) && Array.isArray(at.results) && at.results.length < at.order.length ? at : null,
    ans: ql && typeof ql === "object" ? Object.keys(ql).length : 0
  };
}
function hasProgress(p){ return p.obj > 0 || p.known > 0 || p.best != null || !!p.att || p.ans > 0; }
function progressText(g, p){
  var parts = [];
  if (p.obj) parts.push(p.obj + " of " + g.counts.obj + " objectives ticked");
  if (p.known) parts.push(p.known + " of " + g.counts.cards + " cards known");
  if (p.best != null) parts.push("best practice score " + p.best + "%");
  if (p.att) parts.push("a practice set waiting at question " + (p.att.results.length + 1) + " of " + p.att.order.length);
  else if (p.ans && p.best == null) parts.push(p.ans + " practice questions answered");
  var s = parts.join(", ");
  return s ? s.charAt(0).toUpperCase() + s.slice(1) + "." : "Not started yet.";
}
function weightBar(g, cls){
  var bar = mk("div", cls || "gbar"); bar.setAttribute("aria-hidden", "true");
  g.domains.forEach(function(d, i){ var s = mk("span"); s.setAttribute("data-d", i + 1); s.style.flex = String(midW(d.w)); bar.appendChild(s); });
  return bar;
}
function tagList(g){ var t = mk("div", "gtags"); g.tags.forEach(function(x){ t.appendChild(mk("span", null, x)); }); return t; }
function outlineNote(g){ return g.domains.length + " skill areas · " + (g.asOf ? "outline of " + g.asOf : "outline checked Nov 2026"); }
function guideTop(g){
  var top = mk("div", "gtop"), l = mk("div", "gtl");
  l.appendChild(mk("span", "gcode", g.code)); l.appendChild(mk("span", "lvl", g.level)); top.appendChild(l);
  top.appendChild(mk("span", "gstatus " + (g.status === "ready" ? "ready" : "soon"), g.status === "ready" ? "Guide ready" : "Guide coming soon"));
  return top;
}
function guideCard(g){
  var p = rawProgress(g), ready = g.status === "ready";
  var c = mk("article", "gcard"); c.id = "g-" + g.slug;
  var info = mk("div", "ginfo");
  info.appendChild(guideTop(g)); info.appendChild(mk("h3", null, g.title)); info.appendChild(mk("p", "grole", g.role));
  info.appendChild(weightBar(g)); info.appendChild(mk("p", "gmeta", outlineNote(g))); info.appendChild(tagList(g));
  var side = mk("div", "gside"), prog = mk("div", "gprog");
  [[ready ? p.obj + "/" + g.counts.obj : "–", "Objectives done"], [ready ? p.known + "/" + g.counts.cards : "–", "Cards known"], [ready && p.best != null ? p.best + "%" : "–", "Best score"]].forEach(function(x){
    var b = mk("div", "gstat"); b.appendChild(mk("b", null, x[0])); b.appendChild(mk("span", null, x[1])); prog.appendChild(b);
  });
  side.appendChild(prog);
  var row = mk("div", "row");
  if (ready) {
    var open = mk("a", "btn primary", hasProgress(p) ? "Continue the guide" : "Open the guide"); open.href = "#" + g.slug;
    var quiz = mk("a", "btn", "Quick 10"); quiz.href = "#" + g.slug + "-practice"; quiz.setAttribute("data-qmode", "quick"); quiz.setAttribute("data-qslug", g.slug); // named after the practice mode it starts
    row.appendChild(open); row.appendChild(quiz);
  } else {
    var see = mk("a", "btn primary", "See what's covered →"); see.href = "#" + g.slug;
    row.appendChild(see);
  }
  side.appendChild(row);
  // phones show a compact card (code, name, progress, Open); the rest is one tap away
  var more = mk("button", "gmore", "Details"); more.type = "button"; more.setAttribute("aria-expanded", "false"); more.setAttribute("aria-label", "Details for " + g.code);
  more.addEventListener("click", function(){ var open = c.classList.toggle("open"); more.setAttribute("aria-expanded", open ? "true" : "false"); more.textContent = open ? "Less" : "Details"; });
  row.appendChild(more);
  c.appendChild(info); c.appendChild(side);
  return c;
}
/* ---- sort and filter the guide cards ---- */
var GF_TOPICS = [["cloud", "Cloud"], ["ai", "AI"], ["analytics", "Analytics and BI"], ["eng", "Data engineering"], ["db", "Databases"], ["fabric", "Microsoft Fabric"]];
var GF_OF = { "az-900": ["cloud"], "dp-900": ["analytics", "db"], "ai-901": ["ai"], "pl-300": ["analytics", "fabric"], "dp-600": ["analytics", "eng", "fabric"], "dp-700": ["eng", "fabric"], "dp-750": ["eng"], "dp-300": ["db"], "dp-800": ["db", "ai"] };
var GF_SORT = { path: "in learning-path order", code: "by exam code", progress: "most progress first", recent: "most recently studied first", size: "shortest guide first" };
function gfLoad(){
  var s = store.get("hub:filter", {}); if (!s || typeof s !== "object") s = {};
  return { q: "", sort: GF_SORT[s.sort] ? s.sort : "path", topic: typeof s.topic === "string" ? s.topic : "", prog: s.prog === "started" || s.prog === "new" ? s.prog : "", lvl: s.lvl === "Fundamentals" || s.lvl === "Associate" ? s.lvl : "" };
}
var GF = gfLoad();
function gfSave(){ store.set("hub:filter", { sort: GF.sort, topic: GF.topic, prog: GF.prog, lvl: GF.lvl }); }
function gfActive(){ return !!(GF.q || GF.topic || GF.prog || GF.lvl); }
function gfTopicNames(g){ return (GF_OF[g.slug] || []).map(function(k){ for (var i = 0; i < GF_TOPICS.length; i++) if (GF_TOPICS[i][0] === k) return GF_TOPICS[i][1]; return k; }); }
function gfMatch(g){
  if (GF.topic && (GF_OF[g.slug] || []).indexOf(GF.topic) < 0) return false;
  if (GF.lvl && g.level !== GF.lvl) return false;
  if (GF.prog) { var started = hasProgress(rawProgress(g)); if ((GF.prog === "started") !== started) return false; }
  if (GF.q) {
    var hay = [g.code, g.code.replace("-", ""), g.title, g.role, g.cert || "", g.level].concat(g.tags, gfTopicNames(g)).join(" ").toLowerCase();
    var words = GF.q.toLowerCase().split(/\s+/).filter(Boolean);
    for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
  }
  return true;
}
function gfScore(g){
  var p = rawProgress(g), c = g.counts || {};
  return ((c.obj ? p.obj / c.obj : 0) + (c.cards ? p.known / c.cards : 0) + (p.best != null ? p.best / 100 : 0)) / 3 + (hasProgress(p) ? 0.0001 : 0);
}
function gfSorted(list){
  var order = {}; GUIDES.forEach(function(g, i){ order[g.slug] = i; });
  var seen = store.get("hub:seen", {}); if (!seen || typeof seen !== "object") seen = {};
  var key = {
    path: function(){ return 0; },
    code: function(a, b){ return a.code < b.code ? -1 : a.code > b.code ? 1 : 0; },
    progress: function(a, b){ return gfScore(b) - gfScore(a); },
    recent: function(a, b){ return (+seen[b.slug] || 0) - (+seen[a.slug] || 0); },
    size: function(a, b){ return ((a.counts || {}).cards || 0) - ((b.counts || {}).cards || 0); }
  }[GF.sort];
  return list.slice().sort(function(a, b){ return key(a, b) || order[a.slug] - order[b.slug]; });
}
function gfPaintControls(){
  var box = $("#gf-topics");
  if (!box.children.length) {
    [["", "All topics"]].concat(GF_TOPICS).forEach(function(t){
      var b = mk("button", "chip", t[1]); b.type = "button"; b.setAttribute("data-v", t[0]);
      b.addEventListener("click", function(){ GF.topic = t[0]; gfSave(); renderHub(); });
      box.appendChild(b);
    });
  }
  $$("#gf-topics .chip").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-v") === GF.topic ? "true" : "false"); });
  $$("#gf-prog button").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-v") === GF.prog ? "true" : "false"); });
  $$("#gf-lvl button").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-v") === GF.lvl ? "true" : "false"); });
  $("#gf-sort").value = GF.sort;
  if ($("#gf-q").value.trim() !== GF.q) $("#gf-q").value = GF.q;
  $("#gf-reset").hidden = !gfActive();
  var n = (GF.topic ? 1 : 0) + (GF.prog ? 1 : 0) + (GF.lvl ? 1 : 0);
  $("#gf-more").textContent = n ? "Filters · " + n : "Filters";
}
function gfReset(){ GF.q = ""; GF.topic = ""; GF.prog = ""; GF.lvl = ""; gfSave(); renderHub(); }
function renderHub(){
  var fund = $("#g-fund"), assoc = $("#g-assoc"), flat = $("#g-flat");
  fund.innerHTML = ""; assoc.innerHTML = ""; flat.innerHTML = "";
  // "In progress / Not started" means nothing until a guide is started
  var started = GUIDES.some(function(g){ return hasProgress(rawProgress(g)); });
  $("#gf-prog").hidden = !started; if (!started && GF.prog) GF.prog = "";
  var list = gfSorted(GUIDES.filter(gfMatch)), grouped = GF.sort === "path";
  list.forEach(function(g){ (grouped ? (g.level === "Fundamentals" ? fund : assoc) : flat).appendChild(guideCard(g)); });
  $("#g-fund-tier").hidden = !grouped || !fund.children.length;
  $("#g-assoc-tier").hidden = !grouped || !assoc.children.length;
  $("#g-flat-tier").hidden = grouped || !list.length;
  $("#tier-flat").textContent = gfActive() ? "Matching guides" : "All guides";
  $("#tier-flat-sub").textContent = "Sorted " + GF_SORT[GF.sort];
  $("#gf-empty").hidden = list.length > 0;
  // said only once something is filtered: "Showing all 9 guides" on its own is noise
  $("#gf-count").textContent = !gfActive() ? "" : list.length === GUIDES.length ? "Showing all " + GUIDES.length + " guides" : "Showing " + list.length + " of " + GUIDES.length + " guides";
  gfPaintControls();
  var picked = $("#pick .chip[aria-pressed='true']");
  if (picked) { var gc = document.getElementById("g-" + picked.getAttribute("data-pick")); if (gc) gc.classList.add("picked"); }
}
(function(){
  var tmr = null, q = $("#gf-q");
  q.addEventListener("input", function(){ clearTimeout(tmr); tmr = setTimeout(function(){ GF.q = q.value.trim(); renderHub(); }, 90); });
  q.addEventListener("keydown", function(e){ if (e.key === "Escape" && q.value) { e.stopPropagation(); q.value = ""; GF.q = ""; renderHub(); } });
  $("#gf-sort").addEventListener("change", function(){ GF.sort = GF_SORT[this.value] ? this.value : "path"; gfSave(); renderHub(); });
  [["#gf-prog", "prog"], ["#gf-lvl", "lvl"]].forEach(function(x){
    $$(x[0] + " button").forEach(function(b){ b.addEventListener("click", function(){ GF[x[1]] = b.getAttribute("data-v"); gfSave(); renderHub(); }); });
  });
  $("#gf-reset").addEventListener("click", gfReset);
  $("#gf-more").addEventListener("click", function(){
    var open = $("#gfilter").classList.toggle("gf-open"); this.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $("#gf-empty-reset").addEventListener("click", function(){ gfReset(); $("#gf-q").focus(); });
})();
function paintGuides(){
  renderHub();
  paintDueHome();
  paintExamsHome();
  // the introduction is for new visitors; someone with progress or a page to return to goes straight to Today,
  // and the exam picker moves below their guides
  var back = GUIDES.some(function(g){ return hasProgress(rawProgress(g)); }) || !!store.get("hub:resume", null);
  document.body.classList.toggle("returning", back);
  $("#hub-h1").textContent = back ? "Welcome back" : "Pick your exam";
  var zone = $(".zone-guides"), ch = $("#chooser");
  if (back) { if (zone.lastElementChild !== ch) zone.appendChild(ch); }
  else if (ch.nextElementSibling !== $("#gfilter")) zone.insertBefore(ch, $("#gfilter"));
  paintToday();
  paintKeepNote();
}
$("#pick-toggle").addEventListener("click", function(){
  var open = $("#chooser").classList.toggle("open"); this.setAttribute("aria-expanded", open ? "true" : "false");
});
$$("#pick .chip").forEach(function(ch){
  ch.addEventListener("click", function(){
    var slug = ch.getAttribute("data-pick"), g = guideBySlug(slug);
    if (!g) return;
    if (!document.getElementById("g-" + slug)) gfReset(); /* the suggested guide is filtered out: show everything again */
    $$("#pick .chip").forEach(function(o){ o.setAttribute("aria-pressed", o === ch ? "true" : "false"); });
    $$(".gcard").forEach(function(c){ c.classList.toggle("picked", c.id === "g-" + slug); });
    var why = $("#pick-why"); why.innerHTML = "";
    why.appendChild(document.createTextNode(g.why + " "));
    var a = mk("a", null, g.status === "ready" ? "Open the " + g.code + " guide →" : "See what " + g.code + " covers →"); a.href = "#" + g.slug;
    why.appendChild(a);
    var card = document.getElementById("g-" + slug);
    if (card) card.scrollIntoView({ behavior: smooth(), block: "nearest" });
  });
});
function renderExam(slug){
  var idx = -1; GUIDES.forEach(function(g, i){ if (g.slug === slug) idx = i; });
  var g = GUIDES[idx]; if (!g) return;
  $("#ex-code").textContent = g.code; $("#ex-level").textContent = g.level;
  $("#ex-title").textContent = g.title; $("#ex-role").textContent = g.role;
  $("#ex-asof").textContent = g.asOf ? "Skills outline as of " + g.asOf + ", from Microsoft's official study guide." : "Microsoft's study guide doesn't show an outline date for this exam; checked November 2026.";
  var bw = $("#ex-bar"); bw.innerHTML = ""; bw.appendChild(weightBar(g, "wbar"));
  var list = $("#ex-doms"); list.innerHTML = "";
  g.domains.forEach(function(d, i){
    var li = mk("li", "ex-dom"); li.setAttribute("data-d", i + 1);
    var h = mk("div", "ex-dom-h"); h.appendChild(mk("b", null, d.n)); h.appendChild(mk("span", null, d.w)); li.appendChild(h);
    if (d.s) { var ul = mk("ul"); d.s.forEach(function(s){ ul.appendChild(mk("li", null, s)); }); li.appendChild(ul); }
    list.appendChild(li);
  });
  var kv = $("#ex-kv"); kv.innerHTML = "";
  [["Certification", g.cert], ["Level", g.level], ["Passing score", "700 out of 1,000"], ["Renewal", g.level === "Fundamentals" ? "Doesn't expire" : "Yearly, with a free online assessment"]].forEach(function(p){
    var row = mk("div"); row.appendChild(mk("dt", null, p[0])); row.appendChild(mk("dd", null, p[1])); kv.appendChild(row);
  });
  $("#ex-aud").textContent = g.audience || "";
  var tg = $("#ex-tags"); tg.innerHTML = ""; tg.appendChild(tagList(g));
  var sg = $("#ex-sg"); sg.href = SG_URL + g.slug; sg.querySelector("b").textContent = g.code + " study guide on Microsoft Learn";
  var nav = $("#ex-nav"); nav.innerHTML = "";
  var prev = GUIDES[idx - 1], next = GUIDES[idx + 1];
  var pa = mk("a", "nextlink", prev ? "← " + prev.code : "← All study guides"); pa.href = prev ? "#" + prev.slug : "#guides";
  var na = mk("a", "nextlink", next ? next.code + " →" : "All study guides →"); na.href = next ? "#" + next.slug : "#guides";
  nav.appendChild(pa); nav.appendChild(na);
}

