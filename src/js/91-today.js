/* ================= "Study today" on the home page =================
   One guide (the nearest exam, else the one with most cards due, else the last one studied) and up to
   three short steps: due flashcards, the objective missed most, and ten questions. */
var todayAsk = 0;
function todayGuide(){
  var exam = upcomingExams()[0]; if (exam) return exam.g;
  var due = GUIDES.map(function(g){ return { g: g, n: srsDueCount(g) }; }).filter(function(x){ return x.n > 0; }).sort(function(a, b){ return b.n - a.n; })[0];
  if (due) return due.g;
  var last = guideBySlug(store.get("hub:last", ""));
  return last && hasProgress(rawProgress(last)) ? last : null;
}
function weakestObjective(g, qs){
  var ql = store.get(g.key + ":qlast", {}), by = {};
  qs.forEach(function(q){
    if (!ql || !has(ql, q.q)) return;
    var e = by[q.s] || (by[q.s] = { s: q.s, n: 0, miss: 0 });
    e.n++; if (ql[q.q] === 0) e.miss++;
  });
  return Object.keys(by).map(function(k){ return by[k]; }).filter(function(e){ return e.miss > 0; })
    .sort(function(a, b){ return (b.miss / b.n - a.miss / a.n) || (b.miss - a.miss); })[0] || null;
}
function todaySteps(g, weak){
  var steps = [], due = srsDueCount(g);
  if (due) {
    var cards = mk("a", null, "Review " + plural(due, "flashcard") + " due"); cards.href = "#" + g.slug + "-flashcards";
    cards.addEventListener("click", function(){ pendingDue = g.slug; if (location.hash === cards.getAttribute("href")) route(true); });
    steps.push(cards);
  }
  if (weak) { var read = mk("a", null, "Reread objective " + weak.s + ", missed " + weak.miss + " of " + weak.n); read.href = "#" + g.slug + "-o-" + String(weak.s).replace(".", "-"); steps.push(read); }
  var quiz = mk("a", null, "Answer 10 questions"); quiz.href = "#" + g.slug + "-practice"; quiz.setAttribute("data-qmode", "quick"); quiz.setAttribute("data-qslug", g.slug);
  steps.push(quiz);
  return steps;
}
function paintToday(){
  var box = $("#g-plan"), go = $("#g-study"), g = todayGuide(), ask = ++todayAsk;
  box.hidden = go.hidden = !g;
  $("#g-cont-btn").classList.toggle("primary", !g); // one primary button: "Study today" once there is something to study
  if (!g) return;
  function draw(weak){
    var list = $("#g-plan-steps"); list.innerHTML = "";
    todaySteps(g, weak).forEach(function(a){ var li = mk("li"); li.appendChild(a); list.appendChild(li); });
  }
  $("#g-plan-title").textContent = "Today in " + g.code;
  // the plan already lists this guide's due cards; the separate row is for cards due elsewhere
  if (!GUIDES.some(function(x){ return x !== g && srsDueCount(x) > 0; })) $("#g-due").hidden = true;
  draw(null);
  var ql = store.get(g.key + ":qlast", {});
  if (ql && Object.keys(ql).some(function(k){ return ql[k] === 0; })) {
    loadGuide(g.slug).then(function(d){ if (ask === todayAsk) draw(weakestObjective(g, d.qs)); })["catch"](function(){});
  }
}
$("#g-study").addEventListener("click", function(){ var first = $("#g-plan-steps a"); if (first) first.click(); });
