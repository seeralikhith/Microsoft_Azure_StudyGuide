/* ================= active guide state ================= */
var G = null, DATA = {};
var CARDS = [], QS = [], objs = [], OBJ_IDS = [], SHORT = {};
var got = {}, known = {}, planDone = {}, qlast = {}, best = null, QZ = null, qzScreen = "setup";
var article = $("#notes-article"), sheetBox = $("#sheet-box"), planBox = $("#plan-box");
function sk(k){ return G.key + ":" + k; }
function gget(k, d){ return store.get(sk(k), d); }
function gset(k, v){ store.set(sk(k), v); }
function dShort(d){ var x = G.domains[d - 1]; return x ? x.short : "Area " + d; }
function dLong(d){ var x = G.domains[d - 1]; return x ? x.n : "Area " + d; }
function vHref(view){ return "#" + G.slug + (view && view !== "home" ? "-" + view : ""); }
function objHash(s){ return "#" + G.slug + "-o-" + String(s).replace(".", "-"); }
function domHash(d){ return "#" + G.slug + "-d" + d; }
function objName(s){ return s + " " + (SHORT[s] || ""); }
function knownCount(list){ return (list || CARDS).filter(function(c){ return known[c.t]; }).length; }
function answered(q){ return has(qlast, q.q); }

var LOADING = {}; // requests still in flight, by file name
function loadJSON(name){
  if (!LOADING[name]) LOADING[name] = fetch("guides/" + name + ".json", { cache: "no-cache" }).then(function(r){
    if (!r.ok) throw new Error("the server answered " + r.status);
    return r.json();
  }).then(function(d){ delete LOADING[name]; return d; }, function(e){ delete LOADING[name]; throw e; });
  return LOADING[name];
}
function loadGuide(slug){
  if (DATA[slug]) return Promise.resolve(DATA[slug]);
  return loadJSON(slug).then(function(d){ DATA[slug] = d; return d; });
}

function activate(slug){
  var g = guideBySlug(slug), d = DATA[slug];
  G = g; CARDS = d.cards; QS = d.qs;
  got = toSet(gget("got", [])); known = toSet(gget("known", [])); planDone = toSet(gget("plan", []));
  qlast = gget("qlast", {}); if (!qlast || typeof qlast !== "object" || Array.isArray(qlast)) qlast = {};
  best = gget("best", null); if (typeof best !== "number") best = null;
  QZ = loadAttempt(); qzScreen = "setup";
  store.set("hub:last", slug);
  var seen = store.get("hub:seen", {}); if (!seen || typeof seen !== "object" || Array.isArray(seen)) seen = {}; seen[slug] = Date.now(); store.set("hub:seen", seen);
  var crumb = $(".crumb"); crumb.textContent = g.code; crumb.setAttribute("href", vHref("home"));
  $$(".tab").forEach(function(t){ t.setAttribute("href", vHref(t.getAttribute("data-view"))); });
  $("#h-notes").href = vHref("notes"); $("#h-fc").href = vHref("flashcards"); $("#h-pr").href = vHref("practice");
  $("#notes-eyebrow").textContent = "Step 1 · Learn · " + g.code;
  article.innerHTML = d.notes; buildNotes();
  sheetBox.innerHTML = d.sheet; stackTables(sheetBox); planBox.innerHTML = d.plan; paintPlan();
  $(".tab[data-view=\"memory\"]").hidden = !d.memory; document.body.classList.toggle("has-memory", !!d.memory); resetMemory();
  var hm = $("#h-mem"); hm.hidden = !d.memory; hm.href = vHref("memory");
  $("#gsvc").removeAttribute("data-open"); paintGuideServices();
  if (typeof fitChrome === "function") queueFit();  // tab count may have changed (DP-900 has seven)
  buildChips();
  FC.d = 0; FC.hide = false; $("#fc-hide").checked = false; fcChips(); fcNewRound();
  $("#full-text").textContent = "All " + QS.length + " questions, shuffled. About " + Math.max(10, Math.round(QS.length / 2)) + " minutes. Your best score is saved.";
  qzView("setup"); paintSetup();
  buildSearchIndex(); closeSearch();
  paintOverviewStatic();
  resetIdle();
  currentKey = null;
}

/* ================= scroll or paged layout (remembered per area) ================= */
var LAY_DEF = { notes: "scroll", quiz: "pages", mem: "scroll" };
function layoutOf(area){ var v = store.get("hub:lay:" + area, LAY_DEF[area]); return v === "pages" || v === "scroll" ? v : LAY_DEF[area]; }
function layToggle(area, onChange){
  var seg = mk("div", "seg lay"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Page layout"); seg.setAttribute("data-lay-area", area);
  [["scroll", "Scroll"], ["pages", "Pages"]].forEach(function(x){
    var b = mk("button", null, x[1]); b.type = "button"; b.setAttribute("data-lay", x[0]);
    b.setAttribute("aria-pressed", layoutOf(area) === x[0] ? "true" : "false");
    b.addEventListener("click", function(){
      if (layoutOf(area) === x[0]) return;
      store.set("hub:lay:" + area, x[0]);
      $$('.lay[data-lay-area="' + area + '"] button').forEach(function(o){ o.setAttribute("aria-pressed", o.getAttribute("data-lay") === x[0] ? "true" : "false"); });
      onChange(x[0]);
    });
    seg.appendChild(b);
  });
  return seg;
}
function pager(count, i, what, go){
  var nav = mk("nav", "pager"); nav.setAttribute("aria-label", what + " pages");
  var prev = mk("button", "btn", "← Previous"), next = mk("button", "btn primary", "Next →"), at = mk("span", "pager-at", what + " " + (i + 1) + " of " + count);
  prev.type = next.type = "button"; prev.disabled = i <= 0; next.disabled = i >= count - 1;
  prev.addEventListener("click", function(){ go(i - 1); }); next.addEventListener("click", function(){ go(i + 1); });
  nav.appendChild(prev); nav.appendChild(at); nav.appendChild(next); return nav;
}
function keepInView(el){
  var h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr")) || 0;
  if (el.getBoundingClientRect().top < h) instant(function(){ window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - h - 12)); });
}

/* ================= breadcrumbs: Back to home ← Back to the guide ← … ← this page ================= */
var VIEW_NAME = { notes: "Study notes", flashcards: "Flashcards", memory: "Memory aids", practice: "Practice", cheatsheet: "Cheat sheet", plan: "Study plan" };
var MEM_SUBS = [["hooks", "m-hooks"], ["sorts", "m-sort"], ["path", "m-path"], ["scen", "m-scen"]];
var memSub = "", memNames = {};
function paintCrumbs(){
  var bar = $("#backbar"), view = current;
  bar.hidden = !view || view === "guides" || view === "loading";
  if (bar.hidden) return;
  var trail = [{ t: "Back to home", h: "#guides" }], here = "";
  if (view === "services") here = "Azure atlas";
  else if (view === "exam") here = (guideBySlug(parseHash(rawHash()).slug) || {}).code || "Exam";
  else if (G) {
    if (view === "home") here = G.code + " overview";
    else {
      trail.push({ t: "Back to " + G.code, h: vHref("home") });
      here = VIEW_NAME[view] || view;
      if (view === "memory" && memSub) { trail.push({ t: "Back to memory aids", h: vHref("memory") }); here = memNames[memSub] || here; }
      if (view === "practice" && qzScreen !== "setup") { trail.push({ t: "Back to practice", h: vHref("practice"), qz: true }); here = qzScreen === "results" ? "Results" : (QZ ? QZ.label : "Questions"); }
    }
  }
  var ol = mk("ol");
  trail.forEach(function(c, i){
    var li = mk("li"), a = mk("a", i ? "crumb-back" : "crumb-back back-home"); a.href = c.h;
    a.appendChild(mk("span", "crumb-ar", "←")); a.firstChild.setAttribute("aria-hidden", "true"); a.appendChild(document.createTextNode(c.t));
    if (c.qz) a.addEventListener("click", function(){ saveAttempt(); qzView("setup"); paintSetup(); toTop(); });
    li.appendChild(a); ol.appendChild(li);
  });
  var cur = mk("li", "crumb-here"), s = mk("span", null, here); s.setAttribute("aria-current", "page");
  var ar = mk("span", "crumb-ar", "←"); ar.setAttribute("aria-hidden", "true"); cur.appendChild(ar); cur.appendChild(s); ol.appendChild(cur);
  bar.innerHTML = ""; bar.appendChild(ol);
}

/* ================= routing ================= */
var GVIEWS = ["notes", "flashcards", "memory", "practice", "cheatsheet", "plan"];
var LEGACY = { home: "home", notes: "notes", flashcards: "flashcards", practice: "practice", cheatsheet: "cheatsheet", plan: "plan" };
var TARGET_RE = /^(o-\d+-\d+|d\d+)$/;
function parseHash(h){
  if (!h || h === "guides") return { view: "guides" };
  if (h === "services") return { view: "services" };
  if (h.indexOf("services-exam-") === 0) return { view: "services", exam: h.slice(14) };
  if (h.indexOf("services-") === 0) return { view: "services", svc: h.slice(9) };
  if (has(LEGACY, h)) return { slug: "dp-900", view: LEGACY[h] };
  if (TARGET_RE.test(h)) return { slug: "dp-900", view: "notes", target: h };
  for (var i = 0; i < GUIDES.length; i++) {
    var g = GUIDES[i];
    if (h === g.slug) return { slug: g.slug, view: g.status === "ready" ? "home" : "exam" };
    if (h.indexOf(g.slug + "-") === 0) {
      if (g.status !== "ready") return { slug: g.slug, view: "exam" };
      var rest = h.slice(g.slug.length + 1);
      if (GVIEWS.indexOf(rest) >= 0) return { slug: g.slug, view: rest };
      if (rest.indexOf("memory-") === 0) return { slug: g.slug, view: "memory", sub: rest.slice(7) };
      if (TARGET_RE.test(rest)) return { slug: g.slug, view: "notes", target: rest };
      return { slug: g.slug, view: "home" };
    }
  }
  return { view: "guides" };
}
function rawHash(){ var h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) {} return h; }
var current = null, currentKey = null, pending = null;
function show(view, scrollTop, key){
  var changed = currentKey !== key;
  $$(".view").forEach(function(v){ v.hidden = v.getAttribute("data-view") !== view; });
  $$(".tab").forEach(function(t){ if (t.getAttribute("data-view") === view) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current"); });
  document.body.classList.toggle("hub", view === "guides" || view === "exam" || view === "loading" || view === "services");
  current = view; currentKey = key;
  document.body.classList.toggle("is-loading", view === "loading" && $("#ld-actions").hidden);
  paintSiteNav(view);
  paintCrumbs();
  if (view !== "services") document.body.classList.remove("sheet-open");
  if (chromeTop) fitChrome();  // the bottom bar may have just appeared: measure it now, not next frame
  if (scrollTop && changed) toTop();
}
var routeFrom = "", atlasReturn = null, atlasReturnY = 0, pendingY = null;
function route(scrollTop){
  var from = routeFrom; routeFrom = rawHash();
  var r = parseHash(rawHash());
  if (r.view === "guides") { closeSearch(); show("guides", scrollTop, "guides"); paintGuides(); return; }
  if (r.view === "services") {
    if (r.svc && current !== "services" && from && from.indexOf("services") !== 0) { atlasReturn = from; atlasReturnY = window.scrollY; }
    else if (!r.svc) atlasReturn = null;
    closeSearch(); show("services", scrollTop, "services"); showAtlas(r.svc, r.exam); return;
  }
  if (r.view === "exam") { closeSearch(); renderExam(r.slug); show("exam", scrollTop, "exam:" + r.slug); return; }
  var g = guideBySlug(r.slug);
  if (!G || G.slug !== g.slug) {
    if (!DATA[g.slug]) {
      showLoading(g, null); show("loading", true, "loading:" + g.slug);
      loadGuide(g.slug).then(function(){ var now = parseHash(rawHash()); if (now.slug === g.slug && now.view !== "exam") { activate(g.slug); route(true); } })
        ["catch"](function(err){ if (parseHash(rawHash()).slug === g.slug) showLoading(g, err); });
      return;
    }
    activate(g.slug);
  }
  if (r.view === "memory" && !DATA[G.slug].memory) r.view = "home";
  memSub = r.view === "memory" && MEM_SUBS.some(function(m){ return m[0] === r.sub; }) ? r.sub : "";
  if (r.view === "memory") { ensureMemory(); showMem(); }
  if (r.target && r.view === "notes") notesGoTarget(r.target);
  show(r.view, scrollTop, G.slug + ":" + r.view + (memSub ? ":" + memSub : ""));
  if (r.view === "home") paintHome();
  if (r.view === "practice") {
    if (pending && pending.slug === G.slug) { var pm = pending.mode; pending = null; qzStartMode(pm); }
    else if (qzScreen === "setup") paintSetup();
  }
  if (pendingY != null) { var py = pendingY; pendingY = null; instant(function(){ window.scrollTo(0, py); }); }
  if (r.target) { var el = document.getElementById(r.target); if (el) { fitChrome(); instant(function(){ el.scrollIntoView({ block: "start" }); }); } }
}
function go(name){ if (rawHash() === name) route(true); else location.hash = name; }
window.addEventListener("hashchange", function(){ route(true); });
function showLoading(g, err){
  $("#ld-code").textContent = g.code + " study guide";
  $("#ld-title").textContent = err ? "This guide didn't load" : "Loading the " + g.code + " guide…";
  $("#ld-text").textContent = err ? "Check your connection and try again (" + (err.message || "unknown error") + ")." : "This takes a moment the first time.";
  $("#ld-actions").hidden = !err;
  $("[data-view=\"loading\"] .loading-box").classList.toggle("failed", !!err);
  if (err) document.body.classList.remove("is-loading");
}
$("#ld-retry").addEventListener("click", function(){ route(true); });

