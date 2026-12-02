/* ================= study sessions: a running quiz, mock exam or flashcard round =================
   While a round runs, the back buttons, introduction and layout toggle give way to one slim bar
   (with its own way out), phones and short screens hide the header and bottom bar, and the buttons
   that move you on stay pinned to the bottom of the screen. */
function inSession(){
  if (current === "practice") return qzScreen === "run" || qzScreen === "mock";
  if (current === "flashcards") return !$("#fc-run").hidden;
  return false;
}
function sessionBar(){
  if (!document.body.classList.contains("in-session")) return null;
  if (current === "flashcards") return $(".fc-progress");
  return qzScreen === "mock" ? $("#qz-mock .mk-top") : $("#qz-sbar");
}
function actionBar(){
  if (!document.body.classList.contains("in-session")) return null;
  if (current === "flashcards") return $$(".fc-actions").filter(function(x){ return !x.hidden; })[0] || null;
  if (qzScreen === "mock") return $("#mk-card .mk-nav");
  return $("#qz-card").hidden ? null : $("#qz-card .qz-actions");
}
function paintSession(){
  var b = document.body;
  b.classList.toggle("in-session", inSession());
  b.classList.toggle("mock-on", current === "practice" && qzScreen === "mock");
  fitChrome();
}
/* scroll so an element starts just under whatever is pinned to the top */
function underCover(el, smoothly){
  var d = el.getBoundingClientRect().top - coverTop();
  if (d < 0) window.scrollBy({ top: d, behavior: smoothly ? smooth() : "auto" });
}

/* a row of chips that scrolls sideways on phones keeps the selected one in sight */
function rowShow(row, on){
  if (!row || !on || row.scrollWidth <= row.clientWidth) return;
  var left = on.getBoundingClientRect().left - row.getBoundingClientRect().left, over = left + on.offsetWidth - row.clientWidth;
  if (left < 0) row.scrollLeft += left - 8; else if (over > 0) row.scrollLeft += over + 8;
}

/* ================= phones: five tabs, with memory aids, cheat sheet and plan under More ================= */
var MORE_VIEWS = ["memory", "cheatsheet", "plan"];
(function(){
  var btn = $("#tab-more"), menu = $("#more-menu");
  MORE_VIEWS.forEach(function(v){
    var t = $('.tab[data-view="' + v + '"]'), a = mk("a", "more-item"); a.setAttribute("data-view", v); a.href = t.getAttribute("href");
    a.appendChild(t.querySelector(".ti").cloneNode(true)); a.appendChild(mk("span", null, t.querySelector(".tl").textContent));
    menu.appendChild(a);
  });
  function close(back){ if (menu.hidden) return; menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (back) btn.focus(); }
  btn.addEventListener("click", function(){
    if (!menu.hidden) { close(true); return; }
    paintMore(); menu.hidden = false; btn.setAttribute("aria-expanded", "true");
    var first = $$("a", menu).filter(function(a){ return !a.hidden; })[0]; if (first) first.focus();
  });
  menu.addEventListener("click", function(e){ if (e.target.closest("a")) close(false); });
  document.addEventListener("click", function(e){ if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close(false); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !menu.hidden) close(true); });
})();
function paintMore(){
  $$("#more-menu a").forEach(function(a){
    var v = a.getAttribute("data-view"), t = $('.tab[data-view="' + v + '"]');
    a.href = t.getAttribute("href"); a.hidden = t.hidden;
    if (v === current) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  $("#tab-more").classList.toggle("is-current", MORE_VIEWS.indexOf(current) >= 0);
}

/* ================= theme, behind one settings button ================= */
(function(){
  var btn = $("#set-open"), pop = $("#set-pop"), box = $("#settings");
  function close(back){ if (pop.hidden) return; pop.hidden = true; btn.setAttribute("aria-expanded", "false"); if (back) btn.focus(); }
  btn.addEventListener("click", function(){
    if (!pop.hidden) { close(true); return; }
    pop.hidden = false; btn.setAttribute("aria-expanded", "true");
    ($('[data-theme-set][aria-pressed="true"]', pop) || $("[data-theme-set]", pop)).focus();
  });
  pop.addEventListener("click", function(e){ if (e.target.closest("[data-theme-set]")) close(true); });
  document.addEventListener("click", function(e){ if (!pop.hidden && !box.contains(e.target)) close(false); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !pop.hidden) close(true); });
})();

/* ================= search boxes keep a placeholder that fits =================
   The long one with examples where there is room, a short one on narrow screens. */
var PH_SHORT = { "gf-q": ["Filter guides", "Filter"], "search-q": ["Search"], "at-q": ["Search services", "Search"], "cs-filter": ["Filter"] }, phCanvas = null, phTimer = null;
// refitted in the observer itself, which runs after layout and before the next paint, so a placeholder too long
// for its box is never drawn (changing a placeholder can't resize the box, so this can't loop)
var phRO = window.ResizeObserver ? new ResizeObserver(function(){ fitPlaceholders(); }) : null;
function fitPlaceholders(){
  Object.keys(PH_SHORT).forEach(function(id){
    var el = document.getElementById(id); if (!el) return;
    if (phRO && !el.hasAttribute("data-ph-seen")) { el.setAttribute("data-ph-seen", ""); phRO.observe(el); } // refit when the box or its text size changes
    if (!el.getClientRects().length) return;
    if (!el.hasAttribute("data-ph")) el.setAttribute("data-ph", el.getAttribute("placeholder") || "");
    var full = el.getAttribute("data-ph"), cs = getComputedStyle(el), m = /^(.*?), for example /.exec(full);
    var room = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 6;
    phCanvas = phCanvas || document.createElement("canvas");
    var ctx = phCanvas.getContext("2d"); ctx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    // the full text, else shorter ones (the part before "for example" first), else the shortest
    var options = [full].concat(m ? [m[1]] : [], PH_SHORT[id]);
    var want = options.filter(function(t){ return ctx.measureText(t).width <= room; })[0] || options[options.length - 1];
    if (el.getAttribute("placeholder") !== want) el.setAttribute("placeholder", want);
  });
}
window.addEventListener("resize", function(){ clearTimeout(phTimer); phTimer = setTimeout(function(){ fitPlaceholders(); fitSheetTable(); }, 120); });
/* the cheat sheet's table drops its own sideways scroll (so its headings can stay pinned) only when it fits */
function fitSheetTable(){
  var t = document.getElementById("cs-table"), tw = t && t.closest(".tw"); if (!tw || !t.getClientRects().length) return;
  tw.classList.remove("sticky-ok");
  if (t.scrollWidth <= tw.clientWidth + 1) tw.classList.add("sticky-ok");
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPlaceholders);
// the fonts load without blocking the first paint, so whatever is sized by its text is fitted again when they arrive
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function(){ fitPlaceholders(); fitSheetTable(); refitFeedback(); });

/* ================= install as an app =================
   Where the browser offers it, a button; on iPhone and iPad, where it doesn't, the steps. */
var installEvt = null;
function standaloneApp(){ return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; }
function appleMobile(){ return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
function paintInstall(){
  var can = offlineSupported() && !standaloneApp() && (!!installEvt || appleMobile());
  $("#install-tile").hidden = !can;
  $("#install-btn").hidden = !installEvt;
  $("#install-text").textContent = installEvt ? "Open the guides from your home screen or desktop, even offline." : "On iPhone or iPad: tap Share, then Add to Home Screen. The guides then open like an app, even offline.";
}
window.addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); installEvt = e; paintInstall(); });
window.addEventListener("appinstalled", function(){ installEvt = null; paintInstall(); });
$("#install-btn").addEventListener("click", function(){
  var ev = installEvt; if (!ev) return; installEvt = null;
  ev.prompt(); Promise.resolve(ev.userChoice).then(paintInstall, paintInstall);
});
paintInstall();
