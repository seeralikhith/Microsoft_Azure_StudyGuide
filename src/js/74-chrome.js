/* ================= global clicks and keys ================= */
/* "?" lists the keyboard shortcuts (a modal dialog: Esc or Close returns focus to where it was) */
var keysDlg = $("#keys");
function openKeys(){ if (keysDlg.open) return; if (keysDlg.showModal) keysDlg.showModal(); else keysDlg.setAttribute("open", ""); }
function closeKeys(){ if (keysDlg.close) keysDlg.close(); else keysDlg.removeAttribute("open"); }
$("#keys-close").addEventListener("click", closeKeys);
keysDlg.addEventListener("click", function(e){ // a click on the dimmed backdrop, outside the box
  var r = keysDlg.getBoundingClientRect();
  if (e.target === keysDlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) closeKeys();
});
$("#keys-open").addEventListener("click", openKeys);
document.addEventListener("click", function(e){
  var t = e.target; if (!t || !t.closest) return;
  var qm = t.closest("[data-qmode]");
  if (qm) {
    e.preventDefault();
    if (qm.getAttribute("aria-disabled") === "true") return;
    var m = qm.getAttribute("data-qmode"), qs = qm.getAttribute("data-qslug");
    if (qs && (!G || G.slug !== qs)) { pending = { slug: qs, mode: m }; go(qs + "-practice"); return; }
    if (!G) return;
    qzStartAny(m);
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
  if (keysDlg.open) return; // the dialog handles its own keys (Esc closes it)
  if (!$("#search").hidden) { if (e.key === "Escape") { closeSearch(); e.preventDefault(); } return; }
  if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) { openSearch(); e.preventDefault(); return; }
  if (e.key === "?" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { openKeys(); e.preventDefault(); return; }
  if (typing || e.altKey || e.ctrlKey || e.metaKey) return;
  if (current === "flashcards") fcKey(e, tag);
  else if (current === "practice" && qzScreen === "run") qzKey(e, tag);
});
/* scroll progress bar, header shadow, and a button back to the top of a long page */
var totop = $("#totop"), sprogBar = $("#sprog i"), topQueued = false, totopRoom = false, topLastY = 0, topGoingUp = false;
function paintTop(){
  var de = document.documentElement, max = Math.max(0, de.scrollHeight - window.innerHeight), y = window.scrollY;
  if (Math.abs(y - topLastY) > 8) { topGoingUp = y < topLastY; topLastY = y; } // which way the page last moved
  var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
  sprogBar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  $("#sprog").classList.toggle("on", max > 200);
  document.body.classList.toggle("scrolled", y > 4);
  // while answering or flipping cards the button would sit next to "Next", so it stays away
  var busy = current === "flashcards" || (current === "practice" && (qzScreen === "run" || qzScreen === "mock"));
  // one way only, back to the top, and only well down a long page (two screens), so it rarely covers text;
  // phones get a small round ↑ that shows while you scroll back up (reading down, it would sit on the
  // buttons at the right edge, such as each objective's fold button)
  var phone = window.matchMedia && window.matchMedia("(max-width: 40em)").matches;
  var show = !busy && max > 700 && y > window.innerHeight * 2 && (!phone || topGoingUp || document.activeElement === totop);
  totop.hidden = !show; totop.classList.toggle("mini", phone);
  // on a page long enough for the button, its corner is kept clear for keyboard focus before it appears
  // (it shows only after the browser has scrolled a newly focused control into view)
  if (totopRoom !== (!busy && max > 700)) { totopRoom = !busy && max > 700; queueFit(); }
  if (show && totop.getAttribute("data-mini") !== String(phone)) {
    totop.setAttribute("data-mini", String(phone)); totop.textContent = phone ? "↑" : "↑ Top"; totop.setAttribute("aria-label", "Back to top");
  }
}
function queueTop(){ if (topQueued) return; topQueued = true; requestAnimationFrame(function(){ topQueued = false; paintTop(); }); }
window.addEventListener("scroll", queueTop, { passive: true });
window.addEventListener("resize", queueTop);
if (window.ResizeObserver) new ResizeObserver(queueTop).observe(document.body);
// the button goes once the page is back at the top, so keyboard focus moves to the page heading
totop.addEventListener("click", function(){ window.scrollTo({ top: 0, behavior: smooth() }); focusView(); });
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
  /* anchor the menu to its button: under it in the header (which scrolls away on short screens),
     above it in the phone bottom bar */
  function place(){
    if (!menu.open) return;
    var r = menu.querySelector("summary").getBoundingClientRect();
    if (r.top > window.innerHeight / 2) {
      var hb = Math.max(0, $(".topbar").getBoundingClientRect().bottom); // never over the header
      pop.style.top = "auto"; pop.style.bottom = Math.round(window.innerHeight - r.top + 6) + "px";
      pop.style.maxHeight = Math.max(120, r.top - hb - 12) + "px"; return;
    }
    pop.style.bottom = "";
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
var THEME_NAME = { light: "Light", dark: "Dark", auto: "Match my device" }, THEME_BAR = { light: "#FFFFFF", dark: "#111C26" };
function applyTheme(){
  var want = themePref === "auto" ? hostTheme : themePref;
  if (want === "light" || want === "dark") { if (rootEl.getAttribute("data-theme") !== want) rootEl.setAttribute("data-theme", want); }
  else if (rootEl.hasAttribute("data-theme")) rootEl.removeAttribute("data-theme");
  $$("[data-theme-set]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-theme-set") === themePref ? "true" : "false"); });
  // the settings button shows the current choice
  var ic = $("#set-ic"), on = $('[data-theme-set="' + themePref + '"] svg');
  if (ic && on) { ic.innerHTML = ""; ic.appendChild(on.cloneNode(true)); $("#set-open").title = "Theme: " + THEME_NAME[themePref]; }
  // the browser's own toolbar matches the header: by device setting, or by the theme picked here
  $$('meta[name="theme-color"]').forEach(function(m){
    if (!m.hasAttribute("data-scheme")) m.setAttribute("data-scheme", /dark/.test(m.getAttribute("media") || "") ? "dark" : "light");
    m.setAttribute("content", THEME_BAR[want === "light" || want === "dark" ? want : m.getAttribute("data-scheme")]);
  });
}
$$("[data-theme-set]").forEach(function(b){ b.addEventListener("click", function(){ themePref = b.getAttribute("data-theme-set"); store.set("dp900:theme", themePref); applyTheme(); }); });
if ("MutationObserver" in window) {
  new MutationObserver(function(){
    var cur = rootEl.getAttribute("data-theme");
    if (themePref === "auto") hostTheme = cur; else if (cur !== themePref) { hostTheme = cur; applyTheme(); }
  }).observe(rootEl, { attributes: true, attributeFilter: ["data-theme"] });
}
applyTheme();

