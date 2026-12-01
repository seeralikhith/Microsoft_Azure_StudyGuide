/* ================= header and bottom bar follow the text size =================
   Measures the sticky header and whichever bottom bar is showing (guide sections or site
   navigation) into --hdr and --navh, adds a session's pinned bars into --cover-top and
   --cover-bottom (the page's scroll padding), and stacks the desktop header if its tabs don't fit. */
var chromeTop = $(".topbar"), chromeNav = $(".tabs"), chromeHubNav = $(".sitenav"), fitQueued = false;
function fixedBar(el){ var cs = getComputedStyle(el); return cs.position === "fixed" && el.getClientRects().length ? el.getBoundingClientRect().height : 0; }
function stuck(el){ return el && el.getClientRects().length && getComputedStyle(el).position === "sticky" ? el.getBoundingClientRect().height : 0; }
function fitChrome(){
  var b = document.body, ncs = getComputedStyle(chromeNav), navFixed = ncs.position === "fixed", navShown = ncs.display !== "none" && chromeNav.getClientRects().length > 0;
  b.classList.remove("hdr-stack");
  if (!navFixed && navShown && chromeNav.scrollWidth > chromeNav.clientWidth + 1) b.classList.add("hdr-stack");
  var tps = getComputedStyle(chromeTop).position;
  var hdr = (tps === "sticky" || tps === "fixed") && chromeTop.getClientRects().length ? chromeTop.getBoundingClientRect().height : 0;
  var navh = fixedBar(chromeNav) || fixedBar(chromeHubNav);
  var top = hdr + stuck(sessionBar()) + (current === "notes" ? stuck($(".notes-jump")) : 0), bottom = navh + stuck(actionBar());
  // the floating Top/Bottom button: its real place while it shows, else the room it will need
  var jump = $("#totop"), jr = jump.hidden ? null : jump.getBoundingClientRect();
  if (jr && jr.height) bottom = Math.max(bottom, window.innerHeight - jr.top);
  else if (totopRoom) bottom = Math.max(bottom, (navh ? navh + 12 : 16) + parseFloat(getComputedStyle(document.documentElement).fontSize) * 2.75);
  var st = document.documentElement.style;
  st.setProperty("--hdr", Math.ceil(hdr) + "px"); st.setProperty("--navh", Math.ceil(navh) + "px");
  st.setProperty("--cover-top", Math.ceil(top) + "px"); st.setProperty("--cover-bottom", Math.ceil(bottom) + "px");
}
function queueFit(){ if (fitQueued) return; fitQueued = true; requestAnimationFrame(function(){ fitQueued = false; fitChrome(); }); }
if (window.ResizeObserver) { var chromeRO = new ResizeObserver(queueFit); chromeRO.observe(chromeTop); chromeRO.observe(chromeNav); chromeRO.observe(chromeHubNav); }
window.addEventListener("resize", queueFit);

/* ================= start ================= */
startOffline();

paintTop();
newEntry();
route(false);
fitChrome();
})();
