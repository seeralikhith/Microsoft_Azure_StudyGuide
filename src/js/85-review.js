/* ================= flashcard review schedule and weak areas =================
   A card you know comes back after 1, 3, 7, 14 then 30 days. A card you are still learning is due
   again the same day. */
var SRS_DAYS = [1, 3, 7, 14, 30], pendingDue = null;
function today(){ var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
function srsAll(key){ var s = store.get(key + ":srs", {}); return s && typeof s === "object" && !Array.isArray(s) ? s : {}; }
function srsMark(term, knew){
  var all = srsAll(G.key), e = all[term], now = today();
  if (!knew) all[term] = [0, now];
  else if (!e || e[1] <= now) { var box = Math.min((e ? e[0] : 0) + 1, SRS_DAYS.length); all[term] = [box, now + SRS_DAYS[box - 1]]; }
  gset("srs", all);
}
function srsDue(){
  var all = srsAll(G.key), now = today();
  return CARDS.map(function(c, i){ return i; }).filter(function(i){ var e = all[CARDS[i].t]; return e && e[1] <= now; });
}
function srsDueCount(g){
  var all = srsAll(g.key), now = today();
  return Object.keys(all).filter(function(t){ return all[t] && all[t][1] <= now; }).length;
}
function paintDueChip(){
  var chip = $('#fc-filter [data-fd="-1"]'); if (!chip) return;
  chip.textContent = "Due today (" + srsDue().length + ")";
}
function paintDueHome(){
  var box = $("#g-due"), list = GUIDES.map(function(g){ return { g: g, n: srsDueCount(g) }; }).filter(function(x){ return x.n > 0; });
  box.hidden = !list.length; if (!list.length) return;
  var total = list.reduce(function(a, x){ return a + x.n; }, 0);
  $("#g-due-title").textContent = total + (total === 1 ? " flashcard due today" : " flashcards due today");
  var row = $("#g-due-list"); row.innerHTML = "";
  list.forEach(function(x){
    var a = mk("a", "chip", x.g.code + " · " + x.n); a.href = "#" + x.g.slug + "-flashcards";
    a.addEventListener("click", function(){
      pendingDue = x.g.slug;
      if (location.hash === a.getAttribute("href")) route(true);
    });
    row.appendChild(a);
  });
}
/* weak areas on the guide overview, from the last answer to each question */
function paintWeak(){
  var box = $("#weak"), by = {};
  QS.forEach(function(q){
    if (!has(qlast, q.q)) return;
    var e = by[q.s] || (by[q.s] = { s: q.s, d: q.d, n: 0, miss: 0 });
    e.n++; if (qlast[q.q] === 0) e.miss++;
  });
  var weak = Object.keys(by).map(function(k){ return by[k]; }).filter(function(e){ return e.miss > 0; })
    .sort(function(a, b){ return (b.miss / b.n - a.miss / a.n) || (b.miss - a.miss); }).slice(0, 5);
  box.hidden = !weak.length; if (!weak.length) return;
  var list = $("#weak-list"); list.innerHTML = "";
  weak.forEach(function(e){
    var li = mk("li"); li.setAttribute("data-d", e.d);
    var tx = mk("span", "wk-t"); tx.appendChild(mk("b", null, objName(e.s)));
    tx.appendChild(mk("span", null, e.miss + " of " + e.n + " answered wrongly last time")); li.appendChild(tx);
    var row = mk("span", "wk-a"), read = mk("a", "btn sm", "Reread"); read.href = objHash(e.s);
    var quiz = mk("a", "btn sm", "Practice area"); quiz.href = vHref("practice"); quiz.setAttribute("data-qmode", "d" + e.d);
    row.appendChild(read); row.appendChild(quiz); li.appendChild(row); list.appendChild(li);
  });
}
