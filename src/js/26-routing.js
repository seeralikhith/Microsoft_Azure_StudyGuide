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
  document.body.setAttribute("data-page", view);
  if (changed) introSeen(view);
  document.body.classList.toggle("is-loading", view === "loading" && $("#ld-actions").hidden);
  paintSiteNav(view);
  paintCrumbs();
  paintMore();
  if (view !== "services") document.body.classList.remove("sheet-open");
  paintSession();
  if (chromeTop) fitChrome();  // the bottom bar may have just appeared: measure it now, not next frame
  if (scrollTop && changed) toTop();
  fitPlaceholders(); // now, so a filter box never shows a placeholder too long for it, even for a frame
  requestAnimationFrame(function(){ fitPlaceholders(); fitSheetTable(); });
}
/* the long introduction on a study page is shown on the first visit only (phones) */
function introSeen(view){
  var on = view === "flashcards" || view === "notes", seen = store.get("hub:intro", {});
  if (!seen || typeof seen !== "object") seen = {};
  document.body.classList.toggle("intro-seen", on && !!seen[view]);
  if (on && !seen[view]) { seen[view] = 1; store.set("hub:intro", seen); }
}
var routeFrom = "", atlasReturn = null, atlasReturnY = 0, pendingY = null;
/* where you were on each page: Back, Forward and the "Back to …" links return you there */
var SITE_TITLE = document.title, curSid = 0, curHash = rawHash(), sidY = {}, hashY = {}, wantY = null, crumbBack = false, sidNext = Date.now();
try { history.scrollRestoration = "manual"; } catch (e) {}
function newEntry(){ curSid = ++sidNext; try { history.replaceState({ sid: curSid }, ""); } catch (e) {} }
window.addEventListener("scroll", function(){ sidY[curSid] = window.scrollY; hashY[curHash] = window.scrollY; }, { passive: true });
function applyY(){
  if (wantY == null) return false;
  var y = wantY; wantY = null; fitChrome(); instant(function(){ window.scrollTo(0, y); }); return true;
}
/* move keyboard and screen-reader focus to the new page's heading */
function activeView(){ return $$(".view").filter(function(x){ return !x.hidden; })[0]; }
function focusView(){
  var v = activeView();
  if (!v || current === "loading") return;
  if (current === "practice" && qzScreen !== "setup") { qzFocus(); return; } // a set or mock exam that just opened: its question (or result)
  var h = $$("h1, .tool-head h2, .ms-head h2", v).filter(function(x){ return x.offsetParent !== null; })[0] || v;
  if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
  h.focus({ preventScroll: true });
}
$("#skip").addEventListener("click", function(){ focusView(); var v = activeView(); if (v) v.scrollIntoView({ block: "start" }); });
function onNavigate(){
  var st = null; try { st = history.state; } catch (e) {}
  if (st && st.sid && sidY[st.sid] != null) { curSid = st.sid; wantY = sidY[curSid]; }
  else { wantY = crumbBack && hashY[rawHash()] != null ? hashY[rawHash()] : null; newEntry(); }
  if (jumpY != null) { wantY = jumpY; jumpY = null; }
  crumbBack = false; curHash = rawHash();
  route(true);
  if (!parseHash(rawHash()).svc) focusView();
}

function route(scrollTop){
  var from = routeFrom; routeFrom = rawHash();
  var r = parseHash(rawHash());
  if (r.view === "guides") { closeSearch(); show("guides", scrollTop, "guides"); paintGuides(); applyY(); return; }
  if (r.view === "services") {
    if (r.svc && current !== "services" && from && from.indexOf("services") !== 0) { atlasReturn = from; atlasReturnY = window.scrollY; }
    else if (!r.svc) atlasReturn = null;
    closeSearch(); show("services", scrollTop, "services"); showAtlas(r.svc, r.exam); if (!r.svc) applyY(); return;
  }
  if (r.view === "exam") { closeSearch(); renderExam(r.slug); show("exam", scrollTop, "exam:" + r.slug); return; }
  var g = guideBySlug(r.slug);
  if (!G || G.slug !== g.slug) {
    if (!DATA[g.slug]) {
      showLoading(g, null); show("loading", true, "loading:" + g.slug);
      loadGuide(g.slug).then(function(){ var now = parseHash(rawHash()); if (now.slug === g.slug && now.view !== "exam") { activate(g.slug); route(true); focusView(); } })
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
  if (r.view === "flashcards") {
    if (pendingDue === G.slug) { pendingDue = null; fcSetDomain(-1); }
    else if (pendingNew && pendingNew.slug === G.slug) { // "learn N new flashcards": a round of those N, skipping known ones
      FC.once = pendingNew.n || 0; pendingNew = null; FC.hide = true; $("#fc-hide").checked = true; fcSetDomain(0);
    }
    else paintDueChip();
    fcShowChip(); // the row can only be measured once the view is shown
    paintSession();
  }
  saveResume();
  if (r.view === "practice") {
    if (pending && pending.slug === G.slug) { var pm = pending.mode; pending = null; qzStartAny(pm); }
    else if (qzScreen === "setup") paintSetup();
  }
  if (r.view === "plan" && pendingPlanDay && pendingPlanDay.slug === G.slug) { // from Today: show that day
    var pd = $('[data-plan="' + pendingPlanDay.id + '"]', planBox); pendingPlanDay = null; wantY = null;
    if (pd) { var day = pd.closest(".day"); instant(function(){ day.scrollIntoView({ block: "center" }); }); day.classList.add("day-target"); setTimeout(function(){ day.classList.remove("day-target"); }, 2400); }
    return;
  }
  if (pendingY != null) { var py = pendingY; pendingY = null; instant(function(){ window.scrollTo(0, py); }); }
  if (applyY()) return;
  if (r.target) { var el = document.getElementById(r.target); if (el) { fitChrome(); instant(function(){ el.scrollIntoView({ block: "start" }); }); } }
}
function go(name){ if (rawHash() === name) route(true); else location.hash = name; }
window.addEventListener("hashchange", onNavigate);
function showLoading(g, err){
  $("#ld-code").textContent = g.code + " study guide";
  $("#ld-title").textContent = err ? "This guide didn't load" : "Loading the " + g.code + " guide…";
  $("#ld-text").textContent = err ? "Check your connection and try again (" + (err.message || "unknown error") + ")." : "This takes a moment the first time.";
  $("#ld-actions").hidden = !err;
  $("[data-view=\"loading\"] .loading-box").classList.toggle("failed", !!err);
  if (err) document.body.classList.remove("is-loading");
}
$("#ld-retry").addEventListener("click", function(){ route(true); });

