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

