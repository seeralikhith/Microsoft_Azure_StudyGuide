/* ================= one study plan: the home page's Today card and each guide's overview =================
   The same steps, worked out the same way and worded the same way in both places. First what is
   already under way (a mock exam or a practice set), then due flashcards, the objective missed most,
   the next objective to read and new flashcards (both at the exam-date pace), and last some practice.
   "Start today's study" opens the first step. The home page shows the plan for one guide: the nearest
   exam, else the one with most cards due, else the last one studied. */
var todayAsk = 0, pendingNew = null, PLAN_OBJS = {};
function todayGuide(){
  var exam = upcomingExams()[0]; if (exam) return exam.g;
  var due = GUIDES.map(function(g){ return { g: g, n: srsDueCount(g) }; }).filter(function(x){ return x.n > 0; }).sort(function(a, b){ return b.n - a.n; })[0];
  if (due) return due.g;
  var last = guideBySlug(store.get("hub:last", ""));
  if (last && last.status === "ready" && hasProgress(rawProgress(last))) return last;
  return GUIDES.filter(function(g){ return g.status === "ready" && hasProgress(rawProgress(g)); })[0] || null;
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
/* the area with the lowest share right (at least three answered, under 80%) */
function weakArea(g, d, ql){
  var low = null;
  g.domains.forEach(function(dm, i){
    var qs = d.qs.filter(function(q){ return q.d === i + 1 && has(ql, q.q); }); if (qs.length < 3) return;
    var right = qs.filter(function(q){ return ql[q.q] === 1; }).length, pct = Math.round(right / qs.length * 100);
    if (pct < 80 && (!low || pct < low.pct)) low = { d: i + 1, pct: pct, right: right, n: qs.length };
  });
  return low;
}
/* objective numbers and short names, read from the guide's notes */
function planObjectives(g, d){
  if (PLAN_OBJS[g.slug]) return PLAN_OBJS[g.slug];
  var out = [], re = /<div class="obj" id="o-(\d+)-(\d+)" data-short="([^"]*)"/g, m, t = document.createElement("textarea");
  while ((m = re.exec(d.notes || ""))) { t.innerHTML = m[3]; out.push({ id: m[1] + "." + m[2], short: t.value }); }
  return (PLAN_OBJS[g.slug] = out);
}
/* the study plan's days and the objectives each one reads, from its first words ("Notes 1.2–1.3. …",
   "Study notes 1.1–1.2. …", "Notes 3.3 and 3.4. …"); mock exam and review days read none */
var PLAN_DAYS = {}, pendingPlanDay = null;
function planDays(g, d){
  if (PLAN_DAYS[g.slug]) return PLAN_DAYS[g.slug];
  var ids = planObjectives(g, d).map(function(o){ return o.id; }), out = [], t = document.createElement("textarea"), m;
  var re = /data-plan="([^"]+)"[\s\S]*?<span class="dn">([^<]*)<\/span><b>([^<]*)<\/b><span class="t">([\s\S]*?)<\/span>/g;
  while ((m = re.exec(d.plan || ""))) {
    t.innerHTML = m[3]; var title = t.value; t.innerHTML = m[4].replace(/<[^>]+>/g, ""); var text = t.value, objs = [];
    var lead = /^(?:study )?notes ([\d.\s–,and-]+?)\.(?:\s|$)/i.exec(text);
    if (lead) lead[1].split(/\s*(?:,|\band\b)\s*/).forEach(function(part){
      var r = part.split(/\s*[–-]\s*/), a = ids.indexOf((r[0] || "").trim()), b = r[1] ? ids.indexOf(r[1].trim()) : a;
      for (var i = a; a >= 0 && i <= b; i++) if (objs.indexOf(ids[i]) < 0) objs.push(ids[i]);
    });
    out.push({ id: m[1], name: m[2].split(" · ")[0], title: title, objs: objs });
  }
  return (PLAN_DAYS[g.slug] = out);
}
/* a day ticks itself once every objective it reads is ticked in the notes, unless you untick it
   yourself; a day that only repeats objectives an earlier day read (a practical day) waits for your tick */
function syncPlan(g, d){
  var days = planDays(g, d); if (!days.length) return false;
  var got = toSet(store.get(g.key + ":got", [])), off = toSet(store.get(g.key + ":planoff", [])), done = store.get(g.key + ":plan", []);
  if (!Array.isArray(done)) done = [];
  var doneSet = toSet(done), seen = {}, changed = false;
  days.forEach(function(day){
    var fresh = day.objs.some(function(o){ return !seen[o]; });
    day.objs.forEach(function(o){ seen[o] = true; });
    if (!fresh || doneSet[day.id] || off[day.id] || !day.objs.every(function(o){ return got[o]; })) return;
    doneSet[day.id] = true; done.push(day.id); changed = true;
  });
  if (changed) { store.set(g.key + ":plan", done); if (G && G.slug === g.slug) planDone = toSet(done); }
  return changed;
}
function planModeLabel(g, m){
  if (m === "quick") return "Quick 10"; if (m === "full") return "full practice"; if (m === "mistakes") return "My mistakes"; if (m === "retry") return "retry";
  if (/^o\d+\.\d+$/.test(m || "")) return m.slice(1) + " check";
  var a = /^d(\d)$/.exec(m || ""); return a && g.domains[a[1] - 1] ? g.domains[a[1] - 1].short : "practice";
}
/* everything the plan needs, from what is saved in this browser (the guide's data is optional) */
function planState(g, d){
  if (d) syncPlan(g, d);
  var ql = store.get(g.key + ":qlast", {}); if (!ql || typeof ql !== "object" || Array.isArray(ql)) ql = {};
  var att = store.get(g.key + ":attempt", null);
  if (!att || !Array.isArray(att.order) || !Array.isArray(att.results) || att.results.length >= att.order.length) att = null;
  var m = store.get(g.key + ":mock", null), mock = null;
  if (m && Array.isArray(m.order) && m.order.length) {
    if (m.timing === "none" && typeof m.started === "number") mock = { left: null };
    else if (typeof m.ends === "number") mock = m.ends > Date.now() ? { left: Math.round((m.ends - Date.now()) / 1000) } : { done: true };
  }
  var bs = store.get(g.key + ":best", null);
  return { g: g, d: d, ql: ql, att: att, mock: mock, got: toSet(store.get(g.key + ":got", [])), known: toSet(store.get(g.key + ":known", [])),
    best: typeof bs === "number" ? bs : null, last: store.get(g.key + ":last", null), days: daysToExam(g.key), due: srsDueCount(g), objs: d ? planObjectives(g, d) : [],
    plan: toSet(store.get(g.key + ":plan", [])), route: d ? planDays(g, d) : [] };
}
function planSteps(st){
  var g = st.g, d = st.d, lead = [], prac = null, busy = !!(st.mock || st.att);
  function href(v){ return "#" + g.slug + (v ? "-" + v : ""); }
  function objLink(id){ return "#" + g.slug + "-o-" + String(id).replace(".", "-"); }
  function objText(id){ var o = st.objs.filter(function(x){ return x.id === id; })[0]; return id + (o ? " " + o.short : ""); }
  if (st.mock) lead.push(st.mock.done ? { t: "See your mock exam result", href: href("practice"), qmode: "mock", min: 1 }
    : { t: "Finish your mock exam" + (st.mock.left != null ? " (" + mockClock(st.mock.left) + " left)" : ""), href: href("practice"), qmode: "mock", min: st.mock.left != null ? Math.ceil(st.mock.left / 60) : 20 });
  if (st.att) lead.push({ t: "Finish your " + planModeLabel(g, st.att.mode) + " set: question " + (st.att.results.length + 1) + " of " + st.att.order.length, href: href("practice"), qmode: "resume", min: Math.max(2, Math.ceil((st.att.order.length - st.att.results.length) / 2)) });
  if (st.due) lead.push({ t: "Review " + plural(st.due, "flashcard") + " due", href: href("flashcards"), due: true, min: Math.max(2, Math.ceil(st.due / 4)) });
  if (d) {
    var untick = st.objs.filter(function(o){ return !st.got[o.id]; });
    var unknown = d.cards.filter(function(c){ return !st.known[c.t]; }).length, mostKnown = unknown <= Math.round(d.cards.length * 0.25);
    // the pace matches the exam-date panel: what is left, shared over the days before the last few
    var reserve = st.days != null && st.days > 0 ? Math.min(3, Math.floor(st.days / 4)) : 0;
    var studyDays = st.days != null && st.days > 0 ? Math.max(1, st.days - reserve) : null;
    var weak = weakestObjective(g, d.qs);
    if (weak) lead.push({ t: (st.got[weak.s] ? "Reread " : "Read ") + objText(weak.s) + ": you missed " + weak.miss + " of " + plural(weak.n, "question"), href: objLink(weak.s), min: 10 });
    // the study plan's next day sets what to read; its date matches the one on the plan page
    var open = st.route.filter(function(day){ return !st.plan[day.id]; }), next = open[0];
    if (next) {
      var unread = next.objs.filter(function(o){ return !st.got[o]; });
      var by = st.days != null && st.days > 0 ? " (by " + dayLabel(Math.max(0, Math.floor(st.days / open.length) - 1)) + ")" : "";
      lead.push({ t: next.name + " of your plan" + by + ": " + next.title, href: unread.length ? objLink(unread[0]) : href("plan"), planDay: unread.length ? null : next.id, min: unread.length ? 15 * unread.length + 10 : 45 });
    } else if (untick.length) { // every plan day is ticked, yet some objectives are not
      var s = st.last && untick.some(function(o){ return o.id === st.last; }) ? st.last : untick[0].id, per = studyDays ? Math.ceil(untick.length / studyDays) : 1;
      if (!weak || weak.s !== s) lead.push({ t: "Read " + objText(s) + (per > 1 ? " and " + plural(per - 1, "more objective") : ""), href: objLink(s), min: 15 * per });
    }
    if (!st.due && unknown && (studyDays || !untick.length)) {
      var n = studyDays ? Math.ceil(unknown / studyDays) : Math.min(unknown, 10);
      lead.push({ t: "Learn " + plural(n, "new flashcard"), href: href("flashcards"), fresh: n, min: Math.max(2, Math.ceil(n / 4)) });
    }
    if (!untick.length && mostKnown && st.best != null && st.best >= 80 && !st.due && !weak) lead.unshift({ t: "Skim the cheat sheet", href: href("cheatsheet"), min: 10 });
    if (!busy) {
      var size = Math.min(MOCK_MAX, d.qs.length), w = weakArea(g, d, st.ql);
      if (!untick.length && st.days != null && st.days >= 0 && st.days <= Math.max(1, reserve)) prac = { t: "Take a mock exam", href: href("practice"), qmode: "mock", min: Math.max(5, Math.round((g.level === "Fundamentals" ? 45 : 100) * size / MOCK_MAX)) };
      else if (!untick.length && mostKnown && st.best == null) prac = { t: "Take the full practice: " + d.qs.length + " questions", href: href("practice"), qmode: "full", min: Math.max(10, Math.round(d.qs.length / 2)) };
      else if (w) prac = { t: "Practise the " + g.domains[w.d - 1].short + " area: " + w.right + " of " + w.n + " right so far", href: href("practice"), qmode: "d" + w.d, min: 10 };
    }
  }
  if (!busy && !prac) prac = { t: "Answer 10 practice questions", href: href("practice"), qmode: "quick", min: 5 };
  var steps = lead.slice(0, prac ? 2 : 3); // practice always ends the plan when there is one
  if (prac) steps.push(prac);
  return steps;
}
/* ---- what was studied today (per guide), the days studied, and "done for today" ---- */
function actGet(g){ var a = store.get(g.key + ":act", null); return a && a.d === today() ? a : { d: today(), obj: 0, cards: 0, qs: 0 }; }
function actAdd(kind, n){
  if (!G || !(n === undefined || n > 0)) return;
  var a = actGet(G); a[kind] = (a[kind] || 0) + (n || 1); store.set(G.key + ":act", a);
  var days = store.get("hub:days", []); if (!Array.isArray(days)) days = [];
  if (days.indexOf(a.d) < 0) { days.push(a.d); store.set("hub:days", days.slice(-120)); }
}
/* days in a row, ending today (or yesterday, while today is still open) */
function studyStreak(){
  var days = toSet(store.get("hub:days", [])), t = today(), n = 0, d = days[t] ? t : t - 1;
  while (days[d]) { n++; d--; }
  return { n: n, today: !!days[t] };
}
/* today's study is done once nothing is due, something was read (unless all is read) and ten questions were answered */
function doneToday(g, st){
  if (!st.d || st.due || st.att || st.mock) return null;
  var a = actGet(g), allRead = st.objs.length > 0 && st.objs.every(function(o){ return st.got[o.id]; });
  if (!(a.obj > 0 || allRead) || a.qs < 10) return null;
  var parts = [];
  if (a.obj) parts.push("ticked " + plural(a.obj, "objective"));
  if (a.cards) parts.push("reviewed " + plural(a.cards, "flashcard"));
  parts.push("answered " + plural(a.qs, "question"));
  return "Done for today: you " + parts.slice(0, -1).join(", ") + (parts.length > 1 ? " and " : "") + parts[parts.length - 1] + ".";
}
/* the done state folds the plan behind "Keep going" */
function paintDone(card, note, more, text){
  card.classList.toggle("done-today", !!text); card.classList.remove("show-more");
  note.hidden = !text; note.textContent = text || ""; more.hidden = !text; more.setAttribute("aria-expanded", "false");
}
$$("#g-more, #next-more").forEach(function(b){ b.addEventListener("click", function(){
  var card = b.closest(".cont, .next"), open = card.classList.toggle("show-more"); b.setAttribute("aria-expanded", open ? "true" : "false");
}); });
function planTime(min){
  if (min < 60) return plural(min, "minute");
  var h = Math.floor(min / 60), m = min % 60; return plural(h, "hour") + (m ? " " + plural(m, "minute") : "");
}
function drawPlan(g, steps, list, time){
  list.innerHTML = "";
  steps.forEach(function(s){
    var li = mk("li"), a = mk("a", null, s.t); a.href = s.href;
    if (s.qmode) { a.setAttribute("data-qmode", s.qmode); a.setAttribute("data-qslug", g.slug); }
    if (s.due || s.fresh || s.planDay) a.addEventListener("click", function(){
      if (s.due) pendingDue = g.slug; else if (s.fresh) pendingNew = { slug: g.slug, n: s.fresh }; else pendingPlanDay = { slug: g.slug, id: s.planDay };
      if (location.hash === a.getAttribute("href")) route(true);
    });
    li.appendChild(a); list.appendChild(li);
  });
  var min = steps.reduce(function(n, s){ return n + (s.min || 0); }, 0);
  time.textContent = min ? "About " + planTime(min) + " in all." : "";
}
/* the home page: a starter card on a first visit, otherwise today's plan for one guide */
function paintToday(){
  var g = todayGuide(), ask = ++todayAsk, starter = !g;
  $(".cont").classList.toggle("starter", starter);
  paintStreak(); paintDone($(".cont"), $("#g-done"), $("#g-more"), null);
  $("#g-plan").hidden = $("#g-study").hidden = starter;
  $("#g-start").hidden = $("#g-pick").hidden = $("#g-tour-row").hidden = !starter;
  // the starter card asks "Not sure which exam?" itself; the picker under Your guides waits until that is pressed
  var ch = $("#chooser"); ch.hidden = starter && !ch.classList.contains("open");
  paintResume();
  if (starter) {
    $("#g-cont-eyebrow").textContent = "Start here";
    $("#g-cont-title").textContent = "New here? Start with AZ-900";
    $("#g-cont-text").textContent = "It covers the cloud basics behind every Azure exam. Prefer data or AI? DP-900 and AI-901 are Fundamentals exams too.";
    return;
  }
  var days = daysToExam(g.key);
  $("#g-cont-eyebrow").textContent = days != null && days >= 0 ? (days ? plural(days, "day") + " to your " + g.code + " exam" : "Your " + g.code + " exam is today") : "Today's study";
  $("#g-cont-title").textContent = "Today in " + g.code;
  $("#g-cont-text").textContent = progressText(g, rawProgress(g));
  // the plan already lists this guide's due cards; the separate row is for cards due elsewhere
  if (!GUIDES.some(function(x){ return x !== g && srsDueCount(x) > 0; })) $("#g-due").hidden = true;
  var list = $("#g-plan-steps"), time = $("#g-plan-time");
  function draw(d){ var st = planState(g, d); drawPlan(g, planSteps(st), list, time); paintDone($(".cont"), $("#g-done"), $("#g-more"), doneToday(g, st)); }
  draw(DATA[g.slug] || null);
  if (!DATA[g.slug]) loadGuide(g.slug).then(function(d){ if (ask === todayAsk) draw(d); })["catch"](function(){});
}
/* days in a row, under the Today card */
function paintStreak(){
  var s = studyStreak(), el = $("#g-streak");
  el.hidden = s.n < 2 && !s.today;
  el.textContent = s.today ? (s.n > 1 ? "Studied today · " + s.n + " days in a row" : "Studied today") : "Study today to make it " + (s.n + 1) + " days in a row";
}
/* the guide overview: the same plan for the guide that is open */
function paintPlanOverview(){
  $("#next-title").textContent = "Today in " + G.code;
  var st = planState(G, DATA[G.slug]);
  drawPlan(G, planSteps(st), $("#next-steps"), $("#next-time"));
  paintDone($(".next"), $("#next-done"), $("#next-more"), doneToday(G, st));
}
$("#g-study").addEventListener("click", function(){ var first = $("#g-plan-steps a"); if (first) first.click(); });
$("#next-btn").addEventListener("click", function(){ var first = $("#next-steps a"); if (first) first.click(); });
