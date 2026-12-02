/* ================= timed mock exam =================
   Questions are drawn in proportion to the exam's skill-area weights. Nothing is marked until you
   submit. The end time is stored, so the clock keeps running if you leave the page. The time can be
   standard, standard plus 30 minutes (as with an extra-time accommodation), or untimed. */
var MOCK_MAX = 50, MK = null, mockTimer = null, mockAsking = false;
var MOCK_TIMING = { std: "Standard", extra: "Extra time", none: "Untimed" };
function mockSize(){ return Math.min(MOCK_MAX, QS.length); }
function mockMinutes(){ return Math.max(5, Math.round((G.level === "Fundamentals" ? 45 : 100) * mockSize() / MOCK_MAX)); }
function mockExtra(){ return Math.max(5, Math.round(30 * mockSize() / MOCK_MAX)); }
function mockTiming(){ var t = store.get("hub:mocktime", "std"); return has(MOCK_TIMING, t) ? t : "std"; }
function mockLimit(t){ return t === "extra" ? mockMinutes() + mockExtra() : mockMinutes(); }
function untimed(m){ return m.timing === "none"; }
/* every way into practice: a mode, the unfinished set, or the mock exam */
function qzStartAny(m){
  if (m === "resume") qzResume();
  else if (m === "mock") { MK = mockLoad(); if (MK) mockOpen(); else mockStart(); }
  else qzStartMode(m);
}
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
  if (!m || !Array.isArray(m.order) || !m.order.length || !m.ans || !m.flags) return null;
  if (m.timing === "none" ? typeof m.started !== "number" : typeof m.ends !== "number") return null;
  if (m.order.some(function(i){ return typeof i !== "number" || i < 0 || i >= QS.length; })) return null;
  m.pos = Math.max(0, Math.min(m.order.length - 1, m.pos | 0));
  return m;
}
function mockSave(){ gset("mock", MK); }
function mockLeft(m){ return untimed(m) ? Infinity : Math.max(0, Math.round((m.ends - Date.now()) / 1000)); }
function mockUsed(m){ return Math.max(0, Math.round((Date.now() - m.started) / 1000)); }
function mockClock(sec){ var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
function mockStart(){
  var t = mockTiming();
  MK = { order: mockDraw(), ans: {}, flags: {}, pos: 0, timing: t, started: Date.now(), ends: t === "none" ? null : Date.now() + mockLimit(t) * 60000 };
  mockSave(); mockOpen();
}
function mockOpen(){
  MK = MK || mockLoad(); if (!MK) return;
  if (mockLeft(MK) <= 0) { mockSubmit(); return; }
  mockAsking = false; qzView("mock"); mockRender(); mockTick();
  var lv = $("#mk-leave"); lv.textContent = untimed(MK) ? "Save and leave" : "Leave";
  if (!untimed(MK)) lv.appendChild(mk("span", "lg", " (clock keeps running)"));
  if (!mockTimer) mockTimer = setInterval(mockTick, 1000);
  toTop(); if (current === "practice") qzFocus();
}
function mockStop(){ if (mockTimer) { clearInterval(mockTimer); mockTimer = null; } }
function mockTick(){
  if (!MK || qzScreen !== "mock") { mockStop(); return; }
  var el = $("#mk-time");
  $("#mk-time-l").textContent = untimed(MK) ? "Time used" : "Time left";
  if (untimed(MK)) { el.textContent = mockClock(mockUsed(MK)); el.classList.remove("low"); return; }
  var left = mockLeft(MK);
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
  var f = $("#mk-flag"); f.setAttribute("aria-pressed", MK.flags[pos] ? "true" : "false"); // the end of each label gives way on phones
  f.textContent = MK.flags[pos] ? "⚑ Flagged" : "⚐ Flag"; f.appendChild(mk("span", "lg", " for review"));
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
function mockGo(k){
  MK.pos = Math.max(0, Math.min(MK.order.length - 1, k)); mockSave(); mockRender(); keepInView($("#qz-mock"));
  // the question grid is redrawn, and Previous or Next can become disabled: then focus goes to the question
  var a = document.activeElement; if (!a || a === document.body || a.disabled || !a.isConnected) qzFocus();
}
function mockSubmit(){
  if (!MK) return;
  var set = MK, results = set.order.map(function(idx, k){
    var sel = set.ans[k] || [], ok = sel.length > 0 && sameSet(sel, QS[idx].a);
    if (sel.length) qlast[QS[idx].q] = ok ? 1 : 0;
    return { i: idx, ok: ok, sel: sel };
  });
  mockStop(); MK = null; gset("mock", null); gset("qlast", qlast);
  actAdd("qs", results.filter(function(r){ return r.sel.length; }).length);
  var keep = gget("attempt", null); // an unfinished practice set must survive the mock
  var pct = Math.round(results.filter(function(r){ return r.ok; }).length / results.length * 100), top = gget("mockbest", null);
  if (typeof top !== "number" || pct > top) gset("mockbest", pct);
  mockRecord(results, pct, set.timing || "std");
  QZ = { mode: "mock", label: "Mock exam", order: set.order, results: results, pos: 0, checked: false, sel: [] };
  qzFinish();
  gset("attempt", keep);
}
function paintMockSetup(){
  paintHistory();
  var m = mockLoad(), best = gget("mockbest", null), t = mockTiming();
  var time = t === "none" ? "no time limit" : mockLimit(t) + " minutes" + (t === "extra" ? " (" + mockMinutes() + " plus " + mockExtra() + " extra)" : "");
  $("#mock-text").textContent = m && untimed(m) ? "In progress, untimed: " + mockClock(mockUsed(m)) + " so far. Select to carry on."
    : m && mockLeft(m) > 0 ? "In progress: " + mockClock(mockLeft(m)) + " left. Select to carry on."
    : (m ? "Time ran out. Select to see your result." : mockSize() + " questions weighted like the exam, " + time + ", no answers until you submit." + (t === "none" ? "" : " The clock keeps running if you leave.") + (typeof best === "number" ? " Best: " + best + "%." : ""));
  // the time is chosen before starting; an exam already under way keeps its own
  $(".mk-timing").hidden = !!m;
  $$("#mk-timing button").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-mt") === t ? "true" : "false"); });
}
$$("#mk-timing button").forEach(function(b){ b.addEventListener("click", function(){ store.set("hub:mocktime", b.getAttribute("data-mt")); paintMockSetup(); }); });
$("#mode-mock").addEventListener("click", function(){ qzStartAny("mock"); });
$("#mk-prev").addEventListener("click", function(){ mockGo(MK.pos - 1); });
$("#mk-next").addEventListener("click", function(){ mockGo(MK.pos + 1); });
$("#mk-flag").addEventListener("click", function(){ if (MK.flags[MK.pos]) delete MK.flags[MK.pos]; else MK.flags[MK.pos] = true; mockSave(); mockRender(); });
$("#mk-submit").addEventListener("click", function(){ mockAsking = true; mockPalette(); $("#mk-yes").focus(); });
$("#mk-yes").addEventListener("click", mockSubmit);
$("#mk-no").addEventListener("click", function(){ mockAsking = false; mockPalette(); $("#mk-submit").focus(); });
$("#mk-leave").addEventListener("click", function(){ mockSave(); mockStop(); qzView("setup"); paintSetup(); toTop(); qzFocus(); });
