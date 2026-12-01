/* ================= reset (current guide) ================= */
var resetWrap = $("#reset-wrap");
function resetIdle(){ resetWrap.innerHTML = ""; var b = mk("button", "linkish", "Reset progress for " + (G ? G.code : "this guide")); b.type = "button"; b.addEventListener("click", resetAsk); resetWrap.appendChild(b); }
function resetAsk(){
  resetWrap.innerHTML = "";
  var box = mk("span", "confirm"); box.appendChild(mk("span", null, "Erase " + G.code + " ticks, known cards, scores and plan progress?"));
  var yes = mk("button", "btn sm", "Erase " + G.code + " progress"); yes.type = "button"; yes.addEventListener("click", resetAll);
  var no = mk("button", "btn ghost sm", "Cancel"); no.type = "button"; no.addEventListener("click", resetIdle);
  box.appendChild(yes); box.appendChild(no); resetWrap.appendChild(box); no.focus();
}
function resetAll(){
  got = {}; known = {}; planDone = {}; qlast = {}; best = null; QZ = null;
  ["got", "known", "plan", "qlast", "best", "attempt", "last", "scen", "scenmiss"].forEach(function(k){ gset(k, null); });
  resetMemory();
  paintObjectives(); paintPlan(); fcNewRound(); qzView("setup"); paintSetup(); paintHome(); resetIdle();
}

/* ================= plan + cheat sheet ================= */
function paintPlan(){
  var inputs = $$("[data-plan]", planBox);
  inputs.forEach(function(el){ el.checked = !!planDone[el.getAttribute("data-plan")]; });
  var n = $("#plan-n", planBox); if (n) n.textContent = inputs.filter(function(el){ return el.checked; }).length;
  $$(".day .up", planBox).forEach(function(u){ u.parentNode.removeChild(u); });
  var first = inputs.filter(function(el){ return !el.checked; })[0];
  if (first) { var dn = first.parentNode.querySelector(".dn"); if (dn) dn.appendChild(mk("span", "up", "Up next")); }
}
planBox.addEventListener("change", function(e){
  var el = e.target; if (!el.matches || !el.matches("[data-plan]")) return;
  var id = el.getAttribute("data-plan"); if (el.checked) planDone[id] = true; else delete planDone[id];
  gset("plan", Object.keys(planDone)); paintPlan();
});
sheetBox.addEventListener("input", function(e){
  var csIn = e.target; if (!csIn || csIn.id !== "cs-filter") return;
  var q = csIn.value.trim().toLowerCase(), sep = null, shown = 0, total = 0;
  function close(){ if (sep) sep.hidden = shown === 0; }
  $$("#cs-table tbody tr", sheetBox).forEach(function(r){
    if (r.classList.contains("sep")) { close(); sep = r; shown = 0; return; }
    var ok = !q || r.textContent.toLowerCase().indexOf(q) >= 0; r.hidden = !ok; if (ok) { shown++; total++; }
  });
  close(); var none = $("#cs-none", sheetBox); if (none) none.hidden = total > 0;
});

/* ================= search ================= */
var IDX = [];
function buildSearchIndex(){
  IDX = CARDS.map(function(c){ return { kind: "card", t: c.t, a: c.a, s: c.s, d: c.d }; });
  objs.forEach(function(o, i){
    var keys = o.querySelector(".keys");
    IDX.push({ kind: "obj", t: OBJ_IDS[i] + " " + o.querySelector("h3").textContent, a: keys ? keys.textContent.replace(/^\s*Key points/, "").replace(/\s+/g, " ").trim() : "", s: OBJ_IDS[i], d: parseInt(o.closest(".domain").getAttribute("data-d"), 10) });
  });
}
function runSearch(raw){
  var q = raw.trim().toLowerCase(); if (!q) return [];
  var words = q.split(/\s+/), out = [];
  IDX.forEach(function(it){
    var t = it.t.toLowerCase(), a = it.a.toLowerCase(), sc = 0;
    if (t === q) sc = 10; else if (t.indexOf(q) === 0) sc = 6; else if (t.indexOf(q) >= 0) sc = 4; else if (a.indexOf(q) >= 0) sc = 2;
    else if (words.every(function(w){ return t.indexOf(w) >= 0 || a.indexOf(w) >= 0; })) sc = 1;
    if (sc) out.push({ it: it, sc: sc - (it.kind === "obj" ? 0.5 : 0) });
  });
  out.sort(function(x, y){ return y.sc - x.sc; });
  return out.slice(0, 14).map(function(o){ return o.it; });
}
function hl(parent, text, q){
  var lower = text.toLowerCase(), i = 0;
  if (q) { for (;;) { var j = lower.indexOf(q, i); if (j < 0) break; if (j > i) parent.appendChild(document.createTextNode(text.slice(i, j))); parent.appendChild(mk("mark", null, text.slice(j, j + q.length))); i = j + q.length; } }
  if (i < text.length) parent.appendChild(document.createTextNode(text.slice(i)));
}
function renderSearch(){
  var raw = $("#search-q").value, q = raw.trim().toLowerCase(), box = $("#search-res"); box.innerHTML = "";
  if (!q) {
    box.appendChild(mk("p", "sr-h", "Try one of these in " + G.code));
    var sg = mk("div", "sugg");
    (G.sugg || []).forEach(function(w){ var b = mk("button", "chip", w); b.type = "button"; b.addEventListener("click", function(){ $("#search-q").value = w; renderSearch(); $("#search-q").focus(); }); sg.appendChild(b); });
    box.appendChild(sg); return;
  }
  var res = runSearch(raw);
  if (!res.length) { box.appendChild(mk("p", "sr-none", "No matches for “" + raw.trim() + "” in " + G.code + ". Try a shorter word.")); return; }
  box.appendChild(mk("p", "sr-h", res.length + (res.length === 1 ? " match" : " matches") + " in " + G.code + " · Enter opens the first"));
  res.forEach(function(it){
    var a = mk("a", "sr"); a.href = objHash(it.s); a.setAttribute("data-d", it.d);
    a.appendChild(mk("em", null, it.kind === "obj" ? "Objective · " + dShort(it.d) : "Term · " + it.s + " " + dShort(it.d)));
    var b = mk("b"); hl(b, it.t, q); a.appendChild(b);
    var sp = mk("span"); hl(sp, it.kind === "obj" ? "Open this objective in the notes" : it.a, q); a.appendChild(sp);
    box.appendChild(a);
  });
}
var lastFocus = null;
function openSearch(){
  var s = $("#search"); if (!s.hidden || !G || document.body.classList.contains("hub")) return;
  lastFocus = document.activeElement; s.hidden = false; document.body.style.overflow = "hidden";
  var i = $("#search-q"); i.focus(); i.select(); renderSearch();
}
function closeSearch(){
  var s = $("#search"); if (s.hidden) return;
  s.hidden = true; document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
}
$("#search-open").addEventListener("click", openSearch);
$("#search-close").addEventListener("click", closeSearch);
$("#search").addEventListener("click", function(e){ if (e.target === e.currentTarget) closeSearch(); });
$("#search-q").addEventListener("input", renderSearch);
$("#search-q").addEventListener("keydown", function(e){ if (e.key === "Enter") { var f = $("#search-res .sr"); if (f) { e.preventDefault(); f.click(); } } });

/* ================= global clicks and keys ================= */
document.addEventListener("click", function(e){
  var t = e.target; if (!t || !t.closest) return;
  var qm = t.closest("[data-qmode]");
  if (qm) {
    e.preventDefault();
    if (qm.getAttribute("aria-disabled") === "true") return;
    var m = qm.getAttribute("data-qmode"), qs = qm.getAttribute("data-qslug");
    if (qs && (!G || G.slug !== qs)) { pending = { slug: qs, mode: m }; go(qs + "-practice"); return; }
    if (!G) return;
    if (m === "resume") qzResume(); else qzStartMode(m);
    if (qzScreen === "setup") paintSetup();
    go(G.slug + "-practice"); return;
  }
  var fc = t.closest("[data-cards]");
  if (fc && G) { e.preventDefault(); fcSetDomain(parseInt(fc.getAttribute("data-cards"), 10)); go(G.slug + "-flashcards"); return; }
  var a = t.closest("a[href^='#']");
  if (a) { closeSearch(); var h = a.getAttribute("href"); if (!e.defaultPrevented && h === location.hash) { e.preventDefault(); route(true); } }
});
document.addEventListener("keydown", function(e){
  var tag = (e.target && e.target.tagName) || "";
  var typing = tag === "TEXTAREA" || tag === "SELECT" || (tag === "INPUT" && e.target.type !== "radio" && e.target.type !== "checkbox") || (e.target && e.target.isContentEditable);
  if (!$("#search").hidden) { if (e.key === "Escape") { closeSearch(); e.preventDefault(); } return; }
  if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) { if (G && !document.body.classList.contains("hub")) { openSearch(); e.preventDefault(); } return; }
  if (typing || e.altKey || e.ctrlKey || e.metaKey) return;
  if (current === "flashcards") fcKey(e, tag);
  else if (current === "practice" && qzScreen === "run") qzKey(e, tag);
});
/* scroll progress bar, header shadow, and a jump button that switches between "Bottom" and "Top" */
var totop = $("#totop"), sprogBar = $("#sprog i"), topQueued = false, jumpDown = false;
function paintTop(){
  var de = document.documentElement, max = Math.max(0, de.scrollHeight - window.innerHeight), y = window.scrollY;
  var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
  sprogBar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  $("#sprog").classList.toggle("on", max > 200);
  document.body.classList.toggle("scrolled", y > 4);
  var show = max > 700 && y > 240;
  totop.hidden = !show;
  if (show) {
    var down = p < 0.5;
    if (down !== jumpDown || !totop.getAttribute("data-dir")) {
      jumpDown = down; totop.setAttribute("data-dir", down ? "down" : "up");
      totop.textContent = down ? "↓ Bottom" : "↑ Top";
      totop.setAttribute("aria-label", down ? "Jump to the bottom of the page" : "Back to top");
    }
  }
}
function queueTop(){ if (topQueued) return; topQueued = true; requestAnimationFrame(function(){ topQueued = false; paintTop(); }); }
window.addEventListener("scroll", queueTop, { passive: true });
window.addEventListener("resize", queueTop);
if (window.ResizeObserver) new ResizeObserver(queueTop).observe(document.body);
totop.addEventListener("click", function(){
  var de = document.documentElement;
  window.scrollTo({ top: jumpDown ? de.scrollHeight : 0, behavior: smooth() });
});
$("#ft-top").addEventListener("click", function(){ window.scrollTo({ top: 0, behavior: smooth() }); });

/* site navigation (header) and guide links (header menu and footer) */
(function(){
  var pop = $("#sn-pop"), menu = $("#sn-guides");
  [["Fundamentals", "ft-fund"], ["Associate", "ft-assoc"]].forEach(function(lv){
    var grp = mk("div", "sn-grp"); grp.appendChild(mk("p", "sn-gh", lv[0]));
    GUIDES.filter(function(g){ return g.level === lv[0]; }).forEach(function(g){
      var a = mk("a", "sn-item"); a.href = "#" + g.slug;
      a.appendChild(mk("b", null, g.code)); a.appendChild(mk("span", null, g.title));
      grp.appendChild(a);
      var li = mk("li"), fa = mk("a", null, g.code + " · " + (g.cert || g.title).replace(/^Microsoft Certified: /, "").replace(/ Associate$/, "")); fa.href = "#" + g.slug; li.appendChild(fa); $("#" + lv[1]).appendChild(li);
    });
    pop.appendChild(grp);
  });
  /* anchor the menu under its button, so it never covers the header (which scrolls away on short screens) */
  function place(){
    if (!menu.open) return;
    var r = menu.querySelector("summary").getBoundingClientRect();
    if (r.bottom < 0) { menu.open = false; return; }
    var top = Math.max(8, r.bottom + 6);
    pop.style.top = top + "px"; pop.style.maxHeight = Math.max(160, window.innerHeight - top - 12) + "px";
  }
  menu.addEventListener("toggle", place);
  window.addEventListener("scroll", place, { passive: true });
  window.addEventListener("resize", place);
  pop.addEventListener("click", function(e){ if (e.target.closest("a")) menu.open = false; });
  document.addEventListener("click", function(e){ if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
})();
function paintSiteNav(view){
  var at = view === "services" ? "services" : (view === "guides" || view === "exam") ? "home" : "";
  $$(".sitenav [data-nav]").forEach(function(a){ if (a.getAttribute("data-nav") === at) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  var m = $("#sn-guides"); if (m) m.open = false;
}

/* ================= responsive tables (re-run after content swaps) ================= */
function stackTables(root){
  $$("table.tbl", root).forEach(function(tb){
    var heads = $$("thead th", tb).map(function(th){ return th.textContent.trim(); });
    if (heads.length < 3) return;
    tb.classList.add("stack");
    var rows = $$("tbody tr", tb);
    if (rows.length && rows.every(function(r){ return r.cells[0] && r.cells[0].classList.contains("plain"); })) tb.classList.add("stack-all");
    rows.forEach(function(r){ Array.prototype.forEach.call(r.cells, function(td, i){ if (heads[i]) td.setAttribute("data-label", heads[i]); }); });
  });
}

/* ================= theme ================= */
var rootEl = document.documentElement;
var themePref = store.get("dp900:theme", "auto"); if (themePref !== "light" && themePref !== "dark") themePref = "auto";
var hostTheme = themePref === "auto" ? rootEl.getAttribute("data-theme") : (window.__dp900HostTheme || null);
function applyTheme(){
  var want = themePref === "auto" ? hostTheme : themePref;
  if (want === "light" || want === "dark") { if (rootEl.getAttribute("data-theme") !== want) rootEl.setAttribute("data-theme", want); }
  else if (rootEl.hasAttribute("data-theme")) rootEl.removeAttribute("data-theme");
  $$("[data-theme-set]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-theme-set") === themePref ? "true" : "false"); });
}
$$("[data-theme-set]").forEach(function(b){ b.addEventListener("click", function(){ themePref = b.getAttribute("data-theme-set"); store.set("dp900:theme", themePref); applyTheme(); }); });
if ("MutationObserver" in window) {
  new MutationObserver(function(){
    var cur = rootEl.getAttribute("data-theme");
    if (themePref === "auto") hostTheme = cur; else if (cur !== themePref) { hostTheme = cur; applyTheme(); }
  }).observe(rootEl, { attributes: true, attributeFilter: ["data-theme"] });
}
applyTheme();

