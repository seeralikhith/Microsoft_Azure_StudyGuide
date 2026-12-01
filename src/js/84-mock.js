/* ================= timed mock exam =================
   Questions are drawn in proportion to the exam's skill-area weights. Nothing is marked until you
   submit. The end time is stored, so the clock keeps running if you leave the page. */
var MOCK_MAX = 50, MK = null, mockTimer = null, mockAsking = false;
function mockSize(){ return Math.min(MOCK_MAX, QS.length); }
function mockMinutes(){ return Math.max(5, Math.round((G.level === "Fundamentals" ? 45 : 100) * mockSize() / MOCK_MAX)); }
function mockDraw(){
  var n = mockSize(), weights = G.domains.map(function(d){ return midW(d.w); }), total = weights.reduce(function(a, b){ return a + b; }, 0);
  var pools = G.domains.map(function(_, i){ return shuffle(QS.map(function(q, k){ return k; }).filter(function(k){ return QS[k].d === i + 1; })); });
  var picked = [];
  pools.forEach(function(pool, i){ picked = picked.concat(pool.splice(0, Math.floor(n * weights[i] / total))); });
  var rest = shuffle([].concat.apply([], pools));
  return shuffle(picked.concat(rest.slice(0, n - picked.length)));
}
function mockLoad(){
  var m = gget("mock", null);
  if (!m || !Array.isArray(m.order) || !m.order.length || !m.ans || !m.flags || typeof m.ends !== "number") return null;
  if (m.order.some(function(i){ return typeof i !== "number" || i < 0 || i >= QS.length; })) return null;
  m.pos = Math.max(0, Math.min(m.order.length - 1, m.pos | 0));
  return m;
}
function mockSave(){ gset("mock", MK); }
function mockLeft(m){ return Math.max(0, Math.round((m.ends - Date.now()) / 1000)); }
function mockClock(sec){ var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
function mockStart(){
  MK = { order: mockDraw(), ans: {}, flags: {}, pos: 0, ends: Date.now() + mockMinutes() * 60000 };
  mockSave(); mockOpen();
}
function mockOpen(){
  MK = MK || mockLoad(); if (!MK) return;
  if (mockLeft(MK) <= 0) { mockSubmit(); return; }
  mockAsking = false; qzView("mock"); mockRender(); mockTick();
  if (!mockTimer) mockTimer = setInterval(mockTick, 1000);
  toTop();
}
function mockStop(){ if (mockTimer) { clearInterval(mockTimer); mockTimer = null; } }
function mockTick(){
  if (!MK || qzScreen !== "mock") { mockStop(); return; }
  var left = mockLeft(MK), el = $("#mk-time");
  el.textContent = mockClock(left); el.classList.toggle("low", left <= 300);
  if (left <= 0 && current === "practice") mockSubmit();
}
function mockRender(){
  var q = QS[MK.order[MK.pos]], n = MK.order.length;
  $("#mk-count").textContent = "Question " + (MK.pos + 1) + " of " + n;
  var tag = $("#mk-dtag"); tag.textContent = dShort(q.d); tag.setAttribute("data-d", q.d);
  $("#mk-q").textContent = q.q;
  $("#mk-hint").textContent = qzHint(q);
  var pos = MK.pos;
  qzOptions($("#mk-opts"), q, "mk-o", function(sel){ if (sel.length) MK.ans[pos] = sel; else delete MK.ans[pos]; mockSave(); mockPalette(); });
  $$("#mk-opts input").forEach(function(el){ el.checked = (MK.ans[pos] || []).indexOf(parseInt(el.value, 10)) >= 0; });
  var f = $("#mk-flag"); f.setAttribute("aria-pressed", MK.flags[pos] ? "true" : "false"); f.textContent = MK.flags[pos] ? "⚑ Flagged for review" : "⚐ Flag for review";
  $("#mk-prev").disabled = pos === 0; $("#mk-next").disabled = pos === n - 1;
  mockPalette();
}
function mockPalette(){
  var box = $("#mk-palette"); box.innerHTML = "";
  MK.order.forEach(function(_, k){
    var done = !!MK.ans[k], flagged = !!MK.flags[k];
    var b = mk("button", "mk-n" + (done ? " done" : "") + (flagged ? " flag" : ""), String(k + 1)); b.type = "button";
    b.setAttribute("aria-label", "Question " + (k + 1) + (done ? ", answered" : ", not answered") + (flagged ? ", flagged" : ""));
    if (k === MK.pos) b.setAttribute("aria-current", "true");
    b.addEventListener("click", function(){ mockGo(k); });
    box.appendChild(b);
  });
  var open = MK.order.length - Object.keys(MK.ans).length, fl = Object.keys(MK.flags).length;
  $("#mk-summary").textContent = open + " unanswered · " + fl + " flagged";
  $("#mk-confirm").hidden = !mockAsking;
  if (mockAsking) $("#mk-confirm-text").textContent = open || fl ? "You have " + open + " unanswered and " + fl + " flagged. Submit anyway?" : "Every question is answered. Submit now?";
}
function mockGo(k){ MK.pos = Math.max(0, Math.min(MK.order.length - 1, k)); mockSave(); mockRender(); keepInView($("#qz-mock")); }
function mockSubmit(){
  if (!MK) return;
  var set = MK, results = set.order.map(function(idx, k){
    var sel = set.ans[k] || [], ok = sel.length > 0 && sameSet(sel, QS[idx].a);
    if (sel.length) qlast[QS[idx].q] = ok ? 1 : 0;
    return { i: idx, ok: ok, sel: sel };
  });
  mockStop(); MK = null; gset("mock", null); gset("qlast", qlast);
  var keep = gget("attempt", null); // an unfinished practice set must survive the mock
  var pct = Math.round(results.filter(function(r){ return r.ok; }).length / results.length * 100), top = gget("mockbest", null);
  if (typeof top !== "number" || pct > top) gset("mockbest", pct);
  mockRecord(results, pct);
  QZ = { mode: "mock", label: "Mock exam", order: set.order, results: results, pos: 0, checked: false, sel: [] };
  qzFinish();
  gset("attempt", keep);
}
function paintMockSetup(){
  paintHistory();
  var m = mockLoad(), best = gget("mockbest", null);
  $("#mock-text").textContent = m && mockLeft(m) > 0
    ? "In progress: " + mockClock(mockLeft(m)) + " left. Select to carry on."
    : (m ? "Time ran out. Select to see your result." : mockSize() + " questions weighted like the exam, " + mockMinutes() + " minutes, no answers until you submit." + (typeof best === "number" ? " Best: " + best + "%." : ""));
}
$("#mode-mock").addEventListener("click", function(){ MK = mockLoad(); if (MK) mockOpen(); else mockStart(); });
$("#mk-prev").addEventListener("click", function(){ mockGo(MK.pos - 1); });
$("#mk-next").addEventListener("click", function(){ mockGo(MK.pos + 1); });
$("#mk-flag").addEventListener("click", function(){ if (MK.flags[MK.pos]) delete MK.flags[MK.pos]; else MK.flags[MK.pos] = true; mockSave(); mockRender(); });
$("#mk-submit").addEventListener("click", function(){ mockAsking = true; mockPalette(); $("#mk-yes").focus(); });
$("#mk-yes").addEventListener("click", mockSubmit);
$("#mk-no").addEventListener("click", function(){ mockAsking = false; mockPalette(); });
$("#mk-leave").addEventListener("click", function(){ mockSave(); mockStop(); qzView("setup"); paintSetup(); toTop(); });
