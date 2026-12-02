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
  if (!inGuideNow() || searchScope === "all") { renderAllSearch(box, raw); return; }
  if (!q) {
    say("search-say", "");
    box.appendChild(mk("p", "sr-h", "Try one of these in " + G.code));
    var sg = mk("div", "sugg");
    (G.sugg || []).forEach(function(w){ var b = mk("button", "chip", w); b.type = "button"; b.addEventListener("click", function(){ $("#search-q").value = w; renderSearch(); $("#search-q").focus(); }); sg.appendChild(b); });
    box.appendChild(sg); return;
  }
  var res = runSearch(raw);
  if (!res.length) { var none = "No matches for “" + raw.trim() + "” in " + G.code + ". Try a shorter word."; box.appendChild(mk("p", "sr-none", none)); say("search-say", none, 450); return; }
  res = searchKindFilter(box, res, renderSearch);
  box.appendChild(srHead(res.length + (res.length === 1 ? " match" : " matches") + " in " + G.code));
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
  var s = $("#search"); if (!s.hidden || current === "loading") return;
  searchScope = inGuideNow() ? "guide" : "all"; searchKind = ""; paintScope();
  lastFocus = document.activeElement; s.hidden = false; document.body.style.overflow = "hidden";
  var i = $("#search-q"); i.focus(); i.select(); renderSearch(); fitPlaceholders();
}
function closeSearch(){
  var s = $("#search"); if (s.hidden) return;
  s.hidden = true; document.body.style.overflow = ""; say("search-say", "");
  if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
}
$("#search-open").addEventListener("click", openSearch);
$("#search-close").addEventListener("click", closeSearch);
$("#search").addEventListener("click", function(e){ if (e.target === e.currentTarget) closeSearch(); });
$("#search-q").addEventListener("input", renderSearch);
$("#search-q").addEventListener("keydown", function(e){ if (e.key === "Enter") { var f = $("#search-res .sr"); if (f) { e.preventDefault(); f.click(); } } });
/* the count of matches, and (where there is a keyboard) how to open one */
function srHead(text){ say("search-say", text, 450); var p = mk("p", "sr-h", text); p.appendChild(mk("span", "h-mouse", " · Enter opens the first, ↓ goes through them")); return p; }
/* ↓ and ↑ move from the search box through the results and back; Enter opens the one with focus */
$("#search").addEventListener("keydown", function(e){
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  var list = $$("#search-res .sr"), at = list.indexOf(document.activeElement); if (!list.length) return;
  if (e.key === "ArrowDown") list[at < 0 ? 0 : Math.min(list.length - 1, at + 1)].focus();
  else if (at <= 0) $("#search-q").focus(); else list[at - 1].focus();
  e.preventDefault();
});

