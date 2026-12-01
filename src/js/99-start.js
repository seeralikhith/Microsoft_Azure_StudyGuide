/* ================= header and bottom bar follow the text size =================
   Measures the sticky header and the phone bottom bar into --hdr and --navh (used for
   deep-link offsets and bottom padding), and stacks the desktop header if its tabs don't fit. */
var chromeTop = $(".topbar"), chromeNav = $(".tabs"), fitQueued = false;
function fitChrome(){
  var b = document.body, ncs = getComputedStyle(chromeNav), navFixed = ncs.position === "fixed", navShown = ncs.display !== "none";
  b.classList.remove("hdr-stack");
  if (!navFixed && navShown && chromeNav.scrollWidth > chromeNav.clientWidth + 1) b.classList.add("hdr-stack");
  var tps = getComputedStyle(chromeTop).position;
  var hdr = tps === "sticky" || tps === "fixed" ? chromeTop.getBoundingClientRect().height : 0;
  var navh = navFixed && navShown ? chromeNav.getBoundingClientRect().height : 0;
  document.documentElement.style.setProperty("--hdr", Math.ceil(hdr) + "px");
  document.documentElement.style.setProperty("--navh", Math.ceil(navh) + "px");
}
function queueFit(){ if (fitQueued) return; fitQueued = true; requestAnimationFrame(function(){ fitQueued = false; fitChrome(); }); }
if (window.ResizeObserver) { var chromeRO = new ResizeObserver(queueFit); chromeRO.observe(chromeTop); chromeRO.observe(chromeNav); }
window.addEventListener("resize", queueFit);

/* ================= start ================= */
startOffline();

paintTop();
newEntry();
route(false);
fitChrome();
})();
