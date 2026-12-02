/* ================= practice ================= */
function modeLabel(m){
  if (m === "quick") return "Quick 10"; if (m === "full") return "Full practice"; if (m === "mistakes") return "My mistakes"; if (m === "retry") return "Retry missed";
  if (/^d\d$/.test(m)) return dLong(parseInt(m.charAt(1), 10));
  if (/^o\d+\.\d+$/.test(m)) return "Check · " + m.slice(1); // a quick check on one objective, from the end of it in the notes
  return "Practice";
}
/* keyboard and screen-reader focus follows the screen: the question when a set starts or moves on,
   the score when it ends, the heading on the setup screen (as the flashcard summary already does) */
function focusQuiet(el){
  if (!el) return;
  if (!/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
function qzFocus(){
  focusQuiet(qzScreen === "run" ? (layoutOf("quiz") === "scroll" ? $("#qz-list .qz-item:not(.done) .qz-q") || $("#qz-list .qz-q") : $("#qz-q"))
    : qzScreen === "mock" ? $("#mk-q") : qzScreen === "results" ? $("#qz-results .score") : $("#qz-setup .tool-head h2"));
}
function loadAttempt(){
  var a = gget("attempt", null);
  if (!a || !Array.isArray(a.order) || !a.order.length || !Array.isArray(a.results)) return null;
  if (a.order.some(function(i){ return typeof i !== "number" || i < 0 || i >= QS.length; })) return null;
  if (a.results.length >= a.order.length) return null;
  return { mode: a.mode, label: modeLabel(a.mode), order: a.order, results: a.results, pos: qzOpen({ order: a.order, results: a.results }, 0), checked: false, sel: [] };
}
function inProgress(){ return !!(QZ && QZ.results.length < QZ.order.length); }
// a three-question check on one objective is never kept for later, so it doesn't replace an unfinished set
function saveAttempt(){ if (QZ && /^o\d/.test(QZ.mode || "")) return; gset("attempt", inProgress() ? { mode: QZ.mode, order: QZ.order, results: QZ.results } : null); }
function modeList(mode){
  var all = QS.map(function(q, i){ return i; });
  if (mode === "quick") return shuffle(all).slice(0, 10);
  if (mode === "mistakes") return shuffle(all.filter(function(i){ return qlast[QS[i].q] === 0; }));
  if (/^d\d$/.test(mode)) { var d = parseInt(mode.charAt(1), 10); return shuffle(all.filter(function(i){ return QS[i].d === d; })); }
  if (/^o\d+\.\d+$/.test(mode)) { var s = mode.slice(1); return shuffle(all.filter(function(i){ return QS[i].s === s; })).slice(0, 3); }
  return shuffle(all);
}
function qzView(s){ qzScreen = s; $("#qz-setup").hidden = s !== "setup"; $("#qz-run").hidden = s !== "run"; $("#qz-results").hidden = s !== "results"; $("#qz-mock").hidden = s !== "mock"; if (current === "practice") { paintCrumbs(); paintSession(); } }
function qzAnswered(set){ var m = {}; set.results.forEach(function(r){ m[r.i] = r; }); return m; }
/* first unanswered position at or after "from", wrapping round; -1 when every question is answered */
function qzOpen(set, from){
  var done = qzAnswered(set), n = set.order.length;
  for (var k = 0; k < n; k++) { var p = (from + k) % n; if (!done[set.order[p]]) return p; }
  return -1;
}
function qzShow(){
  var scroll = layoutOf("quiz") === "scroll";
  $("#qz-card").hidden = scroll; $("#qz-list").hidden = !scroll;
  if (scroll) qzRenderList(); else { QZ.pos = Math.max(0, qzOpen(QZ, QZ.pos)); $("#qz-list").innerHTML = ""; qzRenderQ(); }
}
function qzStartMode(mode, list){
  var order = list || modeList(mode);
  if (!order.length) return;
  QZ = { mode: mode, label: modeLabel(mode), order: order, results: [], pos: 0, checked: false, sel: [] };
  saveAttempt(); qzView("run"); qzShow();
  if (current === "practice") { toTop(); qzFocus(); }
}
function qzResume(){ if (!inProgress()) { qzView("setup"); paintSetup(); return; } QZ.pos = Math.max(0, qzOpen(QZ, 0)); qzView("run"); qzShow(); if (current === "practice") qzFocus(); }
function paintSetup(){
  // a mock exam (or any finished set) leaves QZ complete; the stored unfinished set may still be there
  if (!inProgress()) { var saved = loadAttempt(); if (saved) QZ = saved; }
  var ip = inProgress();
  $("#qz-resume").hidden = !ip; $("#qz-replace-note").hidden = !ip;
  if (ip) $("#qz-resume-text").textContent = QZ.label + " · question " + (QZ.results.length + 1) + " of " + QZ.order.length;
  var wrong = QS.filter(function(q){ return qlast[q.q] === 0; }).length;
  $("#mode-mistakes").setAttribute("aria-disabled", wrong ? "false" : "true");
  $("#mistakes-text").textContent = wrong ? wrong + (wrong === 1 ? " question" : " questions") + " you got wrong the last time you saw them." : "None yet. Questions you miss collect here so you can retry them.";
  paintMockSetup();
  $("#qz-best").textContent = best != null ? "Your best full practice score: " + best + "%." : "Tip: take the full practice once you've read the notes. Your best score is saved.";
}
function paintSeg(){
  var seg = $("#qz-seg"), done = qzAnswered(QZ), scroll = layoutOf("quiz") === "scroll"; seg.innerHTML = "";
  QZ.order.forEach(function(idx, k){ var i = mk("i"), r = done[idx]; if (r) i.className = r.ok ? "ok" : "no"; else if (!scroll && k === QZ.pos) i.className = "cur"; seg.appendChild(i); });
}
function paintRunning(){ var ok = QZ.results.filter(function(r){ return r.ok; }).length; $("#qz-running").textContent = "Score so far: " + ok + " / " + QZ.results.length; }
function qzHint(q){ return q.a.length > 1 ? "Choose " + q.a.length + ". You need every correct option to score." : "Choose one."; }
/* the answer options in a fresh random order; onPick receives the chosen original indexes */
function qzOptions(box, q, name, onPick){
  box.innerHTML = "";
  var multi = q.a.length > 1;
  shuffle(q.o.map(function(_, k){ return k; })).forEach(function(orig, k){
    var lab = mk("label", "opt"); lab.setAttribute("for", name + k);
    var inp = mk("input"); inp.type = multi ? "checkbox" : "radio"; inp.name = name; inp.id = name + k; inp.value = String(orig);
    lab.appendChild(inp); lab.appendChild(mk("span", "letter", "ABCDEF".charAt(k))); lab.appendChild(mk("span", "otext", q.o[orig])); lab.appendChild(mk("span", "mark"));
    inp.addEventListener("change", function(){
      if (inp.disabled) return;
      onPick($$("input", box).filter(function(el){ return el.checked; }).map(function(el){ return parseInt(el.value, 10); }));
    });
    box.appendChild(lab);
  });
}
function qzMark(box, q, sel){
  $$(".opt", box).forEach(function(lab){
    var inp = lab.querySelector("input"), k = parseInt(inp.value, 10);
    inp.disabled = true; lab.classList.add("locked");
    var mark = lab.querySelector(".mark"), isAns = q.a.indexOf(k) >= 0, picked = sel.indexOf(k) >= 0;
    inp.checked = picked;
    // green with ✓ is always a right answer, red with ✗ is always a wrong pick
    if (isAns) { lab.classList.add("is-correct"); mark.textContent = picked ? "✓ Correct" : "✓ Right answer"; }
    else if (picked) { lab.classList.add("is-wrong"); mark.textContent = "✗ Your answer"; }
  });
}
function qzExplain(fb, q, ok, box, guessed){
  fb.className = "feedback " + (ok ? "ok" : "no"); fb.innerHTML = "";
  // a wrong answer also names the right option's letter: on a short screen the explanation can sit over the options
  var right = box ? $$(".opt.is-correct .letter", box).map(function(l){ return l.textContent; }) : [];
  var verdict = ok ? (guessed ? "Correct, but you guessed: it comes back in My mistakes." : "Correct.") : right.length ? "Not quite: the answer" + (right.length > 1 ? "s are " + right.slice(0, -1).join(", ") + " and " + right[right.length - 1] : " is " + right[0]) + "." : "Not quite.";
  fb.appendChild(mk("b", null, verdict));
  fb.appendChild(mk("span", null, q.x));
  fb.appendChild(fbLinks("Question", q.q, q.o, q.s));
  fb.hidden = false;
  return verdict;
}
function qzRecord(idx, sel, guessed){
  var q = QS[idx], ok = sameSet(sel, q.a), r = { i: idx, ok: ok, sel: sel.slice() };
  if (guessed) r.g = 1;
  QZ.results.push(r);
  qlast[q.q] = ok && !guessed ? 1 : 0; gset("qlast", qlast); saveAttempt(); actAdd("qs");
  return ok;
}
function qzRenderQ(){
  var q = QS[QZ.order[QZ.pos]];
  QZ.sel = []; QZ.checked = false; say("qz-say", "");
  $("#qz-guess").checked = false; $("#qz-guess-l").classList.remove("used");
  $("#qz-mode").textContent = QZ.label;
  $("#qz-count").textContent = "Question " + (QZ.pos + 1) + " of " + QZ.order.length;
  paintSeg();
  var tag = $("#qz-dtag"); tag.textContent = dShort(q.d); tag.setAttribute("data-d", q.d);
  $("#qz-q").textContent = q.q;
  $("#qz-hint").textContent = qzHint(q);
  qzOptions($("#qz-opts"), q, "qz-o", function(sel){ if (QZ.checked) return; QZ.sel = sel; $("#qz-check").disabled = sel.length === 0; });
  var fb = $("#qz-feedback"); fb.hidden = true; fb.className = "feedback"; fb.innerHTML = "";
  var btn = $("#qz-check"); btn.textContent = "Check answer"; btn.disabled = true;
  paintRunning();
}
function qzRenderList(){
  var list = $("#qz-list"), done = qzAnswered(QZ), n = QZ.order.length;
  list.innerHTML = ""; $("#qz-mode").textContent = QZ.label;
  var finish = mk("button", "btn primary", "See results"); finish.type = "button"; finish.addEventListener("click", qzFinish);
  var left = mk("p", "small muted");
  function paintLeft(){
    var open = n - QZ.results.length;
    $("#qz-count").textContent = QZ.results.length + " of " + n + " answered";
    left.textContent = open ? open + (open === 1 ? " question" : " questions") + " left to answer." : "All answered.";
    finish.disabled = open > 0; paintSeg(); paintRunning();
  }
  QZ.order.forEach(function(idx, k){
    var q = QS[idx], card = mk("div", "qz-card qz-item"), sel = [];
    var tag = mk("span", "dtag", dShort(q.d)); tag.setAttribute("data-d", q.d);
    var text = mk("p", "qz-q", (k + 1) + ". " + q.q); text.id = "qzs-q" + k;
    var opts = mk("div", "opts"); opts.setAttribute("role", "group"); opts.setAttribute("aria-labelledby", text.id);
    var fb = mk("div", "feedback"); fb.hidden = true; // read out when it takes focus after checking
    var row = mk("div", "qz-actions"), check = mk("button", "btn primary", "Check answer"); check.type = "button"; check.disabled = true;
    qzOptions(opts, q, "qzs" + k + "-", function(s){ sel = s; check.disabled = !s.length; });
    check.addEventListener("click", function(){
      if (!sel.length) return;
      var ok = qzRecord(idx, sel, gi.checked); qzMark(opts, q, sel); qzExplain(fb, q, ok, opts, gi.checked); row.hidden = true; card.classList.add("done"); paintLeft();
      focusQuiet(fb); // the Check button goes; the explanation takes focus (and is read out)
    });
    var gl = mk("label", "guess"), gi = mk("input"); gi.type = "checkbox"; gl.appendChild(gi); gl.appendChild(document.createTextNode(" I guessed"));
    row.appendChild(gl); row.appendChild(check);
    [tag, text, mk("p", "qz-hint", qzHint(q)), opts, fb, row].forEach(function(x){ card.appendChild(x); });
    if (done[idx]) { qzMark(opts, q, done[idx].sel); qzExplain(fb, q, done[idx].ok, opts, done[idx].g); row.hidden = true; card.classList.add("done"); }
    list.appendChild(card);
  });
  var end = mk("div", "qz-end"); end.appendChild(left); end.appendChild(finish); list.appendChild(end);
  paintLeft();
}
function sameSet(a, b){ return a.length === b.length && a.slice().sort().join(",") === b.slice().sort().join(","); }
function qzCheck(){
  if (QZ.checked) {
    var nextAt = qzOpen(QZ, QZ.pos + 1);
    if (nextAt < 0) { qzFinish(); return; }
    QZ.pos = nextAt; qzRenderQ();
    underCover($("#qz-card"), true); // the next question starts just under the session bar
    qzFocus(); // "Check answer" is disabled until an answer is picked, so focus moves to the new question
    return;
  }
  if (!QZ.sel.length) return;
  var idx = QZ.order[QZ.pos], q = QS[idx];
  QZ.checked = true;
  var guessed = $("#qz-guess").checked, ok = qzRecord(idx, QZ.sel, guessed);
  $("#qz-guess-l").classList.add("used"); // its space stays, so "Next question" is where "Check answer" was
  qzMark($("#qz-opts"), q, QZ.sel);
  var fb = $("#qz-feedback"), verdict = qzExplain(fb, q, ok, $("#qz-opts"), guessed);
  var btn = $("#qz-check"); btn.textContent = qzOpen(QZ, 0) < 0 ? "See results" : "Next question"; btn.disabled = false; btn.focus({ preventScroll: true });
  say("qz-say", verdict + " " + q.x); // the explanation box appears with its text already in it, which screen readers don't read out
  paintSeg(); paintRunning();
  revealFeedback(fb);
}
/* the Next button is pinned to the bottom of the screen, so after checking, show as much of the
   explanation as fits without scrolling the question itself out of view */
function revealFeedback(fb){
  // on short screens the explanation rises above the pinned Next button (it is sticky that far from the bottom)
  $("#qz-card").style.setProperty("--qz-act", $("#qz-card .qz-actions").offsetHeight + "px");
  fb.style.maxHeight = "";
  var top = coverTop(), bottom = window.innerHeight - coverBottom(), qEl = $("#qz-q"), qr = qEl.getBoundingClientRect(), fr = fb.getBoundingClientRect();
  var room = qr.top - top - 8;                                 // scrolling further would hide the question
  var need = Math.min(fr.bottom, fr.top + 140) - bottom;       // the start of the explanation, where it isn't held up
  // where it is held up over the question, the question moves to the top, so both fit as well as they can
  var d = room < 0 ? room : qr.bottom + 8 > fr.top ? room : Math.max(0, Math.min(need, room));
  // one instant move: it lands exactly (and stops a scroll still under way, such as a flick just before
  // checking), so the explanation is then fitted to where the page really is
  var y = Math.round(Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, window.scrollY + d)));
  instant(function(){ window.scrollTo(0, y); });
  fitFeedback(fb);
}
function qLine(el){ return parseFloat(getComputedStyle(el).lineHeight) || 24; }
/* the held-up explanation fits under the whole question, or (a long question on a short screen) under its
   first line, and scrolls inside */
function fitFeedback(fb){
  fb.style.maxHeight = "";
  var held = window.innerHeight - $("#qz-card .qz-actions").offsetHeight - 8, fr = fb.getBoundingClientRect();
  if (fr.bottom < held - 1) return; // in its own place below the answers: nothing to fit
  var qEl = $("#qz-q"), qr = qEl.getBoundingClientRect(), line = qLine(qEl);
  var below = held - (qr.bottom + 8), underFirst = held - (qr.top + line + 8);
  var room = below >= 3 * qLine(fb) + 16 ? below : Math.max(underFirst, 2 * line + 24); // room for the verdict and two lines, or less question
  fb.style.maxHeight = Math.round(Math.min(window.innerHeight * 0.45, room)) + "px";
}
// fitted again when the page changes size after checking (a phone turned, or the fonts arriving)
function refitFeedback(){ var fb = $("#qz-feedback"); if (current === "practice" && qzScreen === "run" && QZ && QZ.checked && !fb.hidden) fitFeedback(fb); }
window.addEventListener("resize", refitFeedback);
/* missed questions grouped by exam area, a few at a time; "wrong" and "not answered" can be separated */
var MISS_FIRST = 5;
function missedCard(r){
  var q = QS[r.i], m = mk("div", "miss" + (r.ok ? " right" : "")), chose = r.sel.map(function(k){ return q.o[k]; }).join("; "); m.setAttribute("data-d", q.d);
  m.appendChild(mk("p", "q", q.q));
  m.appendChild(mk("p", r.ok ? "y ok" : "y", !r.sel.length ? "Not answered" : (r.ok ? "✓ You chose: " : "✗ You chose: ") + chose + (r.g ? " (a guess)" : "")));
  if (!r.ok) m.appendChild(mk("p", "a", "✓ Right answer: " + q.a.map(function(k){ return q.o[k]; }).join("; ")));
  m.appendChild(mk("p", "x", q.x));
  m.appendChild(fbLinks("Question", q.q, q.o, q.s));
  return m;
}
function paintMissed(missed){
  var ml = $("#qz-missed"), kind = "";
  var wrong = missed.filter(function(r){ return r.sel.length && !r.ok; }), skipped = missed.filter(function(r){ return !r.sel.length; }), guessed = missed.filter(function(r){ return r.ok; });
  function groups(){
    var list = ml.querySelector(".miss-groups"); list.innerHTML = "";
    var shown = kind === "wrong" ? wrong : kind === "skipped" ? skipped : kind === "guessed" ? guessed : missed, first = true;
    G.domains.forEach(function(dm, i){
      var items = shown.filter(function(r){ return QS[r.i].d === i + 1; }); if (!items.length) return;
      var box = mk("details", "miss-group"); box.setAttribute("data-d", i + 1); box.open = first; first = false;
      var head = mk("summary"); head.appendChild(mk("i")); head.appendChild(mk("span", null, dm.n)); head.appendChild(mk("b", null, String(items.length))); box.appendChild(head);
      var cards = items.map(missedCard);
      cards.forEach(function(c, k){ c.classList.toggle("pg-off", k >= MISS_FIRST); box.appendChild(c); });
      if (cards.length > MISS_FIRST) {
        var more = mk("button", "btn sm miss-more", "Show all " + cards.length); more.type = "button";
        more.addEventListener("click", function(){ cards.forEach(function(c){ c.classList.remove("pg-off"); }); box.removeChild(more); });
        box.appendChild(more);
      }
      list.appendChild(box);
    });
  }
  ml.innerHTML = "";
  if ([wrong, skipped, guessed].filter(function(l){ return l.length; }).length > 1) {
    var tabs = mk("div", "chips miss-kind"); tabs.setAttribute("role", "group"); tabs.setAttribute("aria-label", "Which questions");
    [["", "All " + missed.length], ["wrong", "Wrong " + wrong.length], ["guessed", "Guessed " + guessed.length], ["skipped", "Not answered " + skipped.length]].filter(function(x){ return x[0] === "" || /[1-9]/.test(x[1]); }).forEach(function(x){
      var b = mk("button", "chip", x[1]); b.type = "button"; b.setAttribute("data-kind", x[0]); b.setAttribute("aria-pressed", x[0] === "" ? "true" : "false");
      b.addEventListener("click", function(){ kind = x[0]; $$(".chip", tabs).forEach(function(c){ c.setAttribute("aria-pressed", c === b ? "true" : "false"); }); groups(); });
      tabs.appendChild(b);
    });
    ml.appendChild(tabs);
  }
  ml.appendChild(mk("div", "miss-groups"));
  groups();
}
function qzFinish(){
  var res = QZ.results, n = res.length, ok = res.filter(function(r){ return r.ok; }).length, pct = n ? Math.round(ok / n * 100) : 0;
  saveAttempt();
  if (QZ.mode === "full" && n === QS.length && (best == null || pct > best)) { best = pct; gset("best", best); }
  $("#qz-res-label").textContent = QZ.label + " · result";
  $("#qz-pct").textContent = pct + "%";
  // a quick check on one objective (a few questions) is judged on its own terms, not as exam readiness
  var om = /^o(\d+\.\d+)$/.exec(QZ.mode || ""), v = $("#qz-verdict");
  var guessed = res.filter(function(r){ return r.ok && r.g; }).length, sure = ok === n && !guessed;
  if (om) {
    v.textContent = sure ? "All right: you know this one." : ok === n ? "All right, but you guessed " + (guessed === 1 ? "one" : guessed) + ". Read it again first." : ok > 0 ? "Nearly. Reread the parts you missed." : "Reread " + om[1] + ", then check again.";
    v.className = "verdict " + (sure ? "ok" : ok > 0 ? "close" : "go");
  } else {
    v.textContent = pct >= 80 ? "Exam-ready on this set." : (pct >= 70 ? "Close. Review the misses below, then retry them." : "Keep going. Reread the notes for the areas below.");
    v.className = "verdict " + (pct >= 80 ? "ok" : pct >= 70 ? "close" : "go"); // green only for a pass; never red for "keep going"
  }
  $("#qz-scaled").hidden = $("#qz-bd-h").hidden = $("#qz-bd").hidden = !!om; // one objective: no exam score advice, no breakdown
  $("#qz-raw").textContent = ok + " of " + n + " correct" + (guessed ? " · " + guessed + " guessed" : "");
  var bd = $("#qz-bd"); bd.innerHTML = "";
  G.domains.forEach(function(dm, i){
    var d = i + 1, rs = res.filter(function(r){ return QS[r.i].d === d; }); if (!rs.length) return;
    var k = rs.filter(function(r){ return r.ok; }).length, row = mk("div", "bd-row"); row.setAttribute("data-d", d);
    row.appendChild(mk("span", null, dm.n));
    var tr = mk("div", "bd-track"), fill = mk("div", "bd-fill"); fill.style.width = (k / rs.length * 100) + "%"; tr.appendChild(fill);
    row.appendChild(tr); row.appendChild(mk("b", null, k + "/" + rs.length)); bd.appendChild(row);
  });
  var missed = res.filter(function(r){ return !r.ok || r.g; }); // a lucky guess is worth another look too
  QZ.missed = missed.map(function(r){ return r.i; });
  $("#qz-missed-h").textContent = missed.length ? "Review what you " + (guessed ? "missed or guessed" : "missed") + " (" + missed.length + ")" : "Nothing missed. Well done.";
  $("#qz-retry-missed").hidden = missed.length === 0; $("#qz-retry-missed").textContent = guessed ? "Retry the ones I missed or guessed" : "Retry the ones I missed";
  paintMissed(missed);
  // every answer, right ones too, with its explanation (closed at first)
  var all = $("#qz-all"), list = $("#qz-all-list"); list.innerHTML = ""; all.open = false; all.hidden = !n;
  $("#qz-all-h").textContent = "All " + n + " answers, with explanations";
  res.forEach(function(r){ list.appendChild(missedCard(r)); });
  // a quick check on one objective leads back to it (the first choice after a miss), and offers its tick when every answer was right
  var back = $("#qz-to-notes"), tick = $("#qz-tick");
  back.hidden = !om; tick.hidden = !om || !sure || !!got[om[1]];
  back.classList.toggle("primary", !!om && !sure); $("#qz-retry-missed").classList.toggle("primary", !om);
  back.parentNode.insertBefore(back, om && !sure ? $("#qz-retry-missed") : $("#qz-choose")); // the main choice comes first
  if (om) { back.href = objHash(om[1]); back.textContent = "Back to " + om[1] + " in the notes"; tick.setAttribute("data-obj-tick", om[1]); }
  qzView("results"); toTop(); qzFocus();
}
$("#qz-check").addEventListener("click", qzCheck);
function qzLayoutChanged(){ if (qzScreen === "run" && QZ) { qzShow(); keepInView($("#qz-run")); } }
$("#qz-lay-setup").appendChild(layToggle("quiz", qzLayoutChanged));
$("#qz-lay-run").appendChild(layToggle("quiz", qzLayoutChanged));
$("#qz-exit").addEventListener("click", function(){ saveAttempt(); qzView("setup"); paintSetup(); toTop(); qzFocus(); });
$("#qz-choose").addEventListener("click", function(){ qzView("setup"); paintSetup(); toTop(); qzFocus(); });
$("#qz-tick").addEventListener("click", function(){
  var id = this.getAttribute("data-obj-tick"); if (!id) return;
  setGot(id, true); this.hidden = true; $("#qz-verdict").textContent = "Ticked: you can explain " + id + "."; $("#qz-to-notes").focus();
});
$("#qz-retry-missed").addEventListener("click", function(){ if (QZ && QZ.missed && QZ.missed.length) qzStartMode("retry", shuffle(QZ.missed)); });
function qzKey(e, tag){
  if (layoutOf("quiz") === "scroll") return;
  var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  var idx = "abcdef".indexOf(k); if (idx < 0 && /^[1-6]$/.test(k)) idx = parseInt(k, 10) - 1;
  if (k.length === 1 && idx >= 0) {
    var inp = $$("#qz-opts input")[idx];
    if (!QZ.checked && inp) { inp.checked = inp.type === "checkbox" ? !inp.checked : true; inp.dispatchEvent(new Event("change", { bubbles: true })); inp.focus({ preventScroll: true }); }
    e.preventDefault(); return;
  }
  if (k === "g") { if (!QZ.checked) { var gt = $("#qz-guess"); gt.checked = !gt.checked; } e.preventDefault(); return; }
  if (k === "Enter") { if (tag === "BUTTON" || tag === "A") return; var b = $("#qz-check"); if (!b.disabled) { b.click(); e.preventDefault(); } }
}

