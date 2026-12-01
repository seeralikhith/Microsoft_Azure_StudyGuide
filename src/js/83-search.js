/* ================= search across every guide and the atlas ================= */
var ALL_IDX = null, allLoading = null, searchScope = "guide", searchAsk = 0;
function inGuideNow(){ return !!G && !document.body.classList.contains("hub"); }
function guideEntries(g, d){
  var doc = new DOMParser().parseFromString(d.notes, "text/html"), out = [];
  Array.prototype.forEach.call(doc.querySelectorAll(".obj"), function(o){
    var num = o.querySelector(".onum").textContent.trim(), keys = o.querySelector(".keys");
    out.push({ kind: "obj", g: g, t: num + " " + o.querySelector("h3").textContent, a: keys ? keys.textContent.replace(/^\s*Key points/, "").replace(/\s+/g, " ").trim() : "", s: num, d: parseInt(num, 10) });
  });
  d.cards.forEach(function(c){ out.push({ kind: "card", g: g, t: c.t, a: c.a, s: c.s, d: c.d }); });
  return out;
}
/* guides that fail to load are skipped, so search still works with what arrived */
function loadAllIndex(){
  if (ALL_IDX) return Promise.resolve(ALL_IDX);
  if (!allLoading) {
    var missed = 0;
    var jobs = GUIDES.filter(function(g){ return g.status === "ready"; }).map(function(g){
      return loadGuide(g.slug).then(function(d){ return guideEntries(g, d); })["catch"](function(){ missed++; return []; });
    });
    jobs.push(loadAtlas().then(function(a){
      return a.services.map(function(v){ return { kind: "svc", t: v.n, a: v.d, id: v.id, former: (v.f || []).map(function(f){ return f[0]; }).join(" ") }; });
    })["catch"](function(){ missed++; return []; }));
    allLoading = Promise.all(jobs).then(function(parts){
      var all = [].concat.apply([], parts);
      allLoading = null;
      if (!missed) ALL_IDX = all;
      return all;
    });
  }
  return allLoading;
}
function matchIndex(index, raw, limit){
  var q = raw.trim().toLowerCase(); if (!q) return [];
  var words = q.split(/\s+/), out = [];
  index.forEach(function(it){
    var t = it.t.toLowerCase(), a = (it.a + " " + (it.former || "")).toLowerCase(), sc = 0;
    if (t === q) sc = 10; else if (t.indexOf(q) === 0) sc = 6; else if (t.indexOf(q) >= 0) sc = 4; else if (a.indexOf(q) >= 0) sc = 2;
    else if (words.every(function(w){ return t.indexOf(w) >= 0 || a.indexOf(w) >= 0; })) sc = 1;
    if (sc) out.push({ it: it, sc: sc - (it.kind === "card" ? 0.5 : 0) });
  });
  out.sort(function(x, y){ return y.sc - x.sc; });
  return out.slice(0, limit).map(function(o){ return o.it; });
}
function paintScope(){
  var row = $("#search-scope"), inG = inGuideNow();
  row.innerHTML = "";
  if (!inG) return;
  [["guide", "This guide (" + G.code + ")"], ["all", "All guides and atlas"]].forEach(function(x){
    var b = mk("button", "chip", x[1]); b.type = "button"; b.setAttribute("data-scope", x[0]);
    b.setAttribute("aria-pressed", searchScope === x[0] ? "true" : "false");
    b.addEventListener("click", function(){ searchScope = x[0]; paintScope(); renderSearch(); $("#search-q").focus(); });
    row.appendChild(b);
  });
}
function renderAllSearch(box, raw){
  var q = raw.trim().toLowerCase();
  if (!q) { box.appendChild(mk("p", "sr-h", "Search objectives and terms in every guide, and every Azure service.")); return; }
  if (ALL_IDX) { paintAllResults(box, ALL_IDX, raw); return; }
  box.appendChild(mk("p", "sr-h", "Loading all guides…"));
  var asked = ++searchAsk;
  loadAllIndex().then(function(all){
    // only the latest request may paint, and only while "all guides" is still what is shown
    if (asked !== searchAsk || $("#search").hidden || (inGuideNow() && searchScope !== "all")) return;
    box.innerHTML = ""; paintAllResults(box, all, $("#search-q").value);
  });
}
function paintAllResults(box, index, raw){
  var q = raw.trim().toLowerCase(), res = matchIndex(index, raw, 20);
  if (!q) return;
  if (!res.length) { box.appendChild(mk("p", "sr-none", "No matches for “" + raw.trim() + "”. Try a shorter word.")); return; }
  box.appendChild(mk("p", "sr-h", res.length + (res.length === 1 ? " match" : " matches") + " across all guides · Enter opens the first"));
  res.forEach(function(it){
    var svc = it.kind === "svc", a = mk("a", "sr");
    a.href = svc ? "#services-" + it.id : "#" + it.g.slug + "-o-" + String(it.s).replace(".", "-");
    if (!svc) a.setAttribute("data-d", it.d);
    a.appendChild(mk("em", null, svc ? "Azure service" : it.g.code + " · " + (it.kind === "obj" ? "Objective" : "Term")));
    var b = mk("b"); hl(b, it.t, q); a.appendChild(b);
    var sp = mk("span"); hl(sp, it.kind === "obj" ? "Open this objective in the notes" : it.a, q); a.appendChild(sp);
    box.appendChild(a);
  });
}
