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
  if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) { openSearch(); e.preventDefault(); return; }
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
  // while answering or flipping cards the button would sit next to "Next", so it stays away
  var busy = current === "flashcards" || (current === "practice" && (qzScreen === "run" || qzScreen === "mock"));
  var show = !busy && max > 700 && y > 240;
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
var themePref = savedTheme();
var hostTheme = themePref === "auto" ? rootEl.getAttribute("data-theme") : (window.__dp900HostTheme || null);
function savedTheme(){ var t = store.get("dp900:theme", "auto"); return t === "light" || t === "dark" ? t : "auto"; }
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

