/* ================= exam date: countdown and pace ================= */
function dayNumber(iso){
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "")); if (!m || +m[1] < 2000) return null; // years like 0002 are still being typed
  return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000);
}
function daysToExam(key){ var n = dayNumber(store.get(key + ":examdate", null)); return n == null ? null : n - today(); }
function dayLabel(offset){ var d = new Date(); d.setDate(d.getDate() + offset); return d.getDate() + " " + MONTHS[d.getMonth()]; }
function plural(n, one){ return n + " " + one + (n === 1 ? "" : "s"); }
/* what is left, shared out over the days before the last few, which are kept for mock exams */
function paceText(days, objectives, cards){
  if (days < 0) return "That date has passed. Pick a new one, or clear it.";
  if (days === 0) return "Exam day. Skim the cheat sheet, then trust your preparation.";
  var reserve = Math.min(3, Math.floor(days / 4)), study = Math.max(1, days - reserve), parts = [];
  if (objectives) parts.push(plural(Math.ceil(objectives / study), "objective"));
  if (cards) parts.push(plural(Math.ceil(cards / study), "new flashcard"));
  var text = parts.length ? "To finish in time, cover " + parts.join(" and ") + " a day." : "Everything is ticked and known: practise with mock exams and review your misses.";
  return reserve ? text + " The last " + plural(reserve, "day") + " are kept for mock exams and review." : text;
}
function paintExamDate(){
  var input = $("#ex-date"), days = daysToExam(G.key), set = days != null;
  var saved = set ? store.get(G.key + ":examdate", "") : "";
  if (input.value !== saved) input.value = saved; // rewriting an unchanged value would disturb typing
  $("#ex-clear").hidden = !set;
  $("#ex-count").textContent = !set ? "Add your exam date to get a countdown and a daily pace." : days < 0 ? "Exam date passed" : days === 0 ? "Your exam is today" : plural(days, "day") + " to your exam";
  var left = OBJ_IDS.filter(function(id){ return !got[id]; }).length;
  $("#ex-pace").textContent = set ? paceText(days, left, CARDS.length - knownCount()) : "";
}
/* dates for the plan days still to do, spread over the time left */
function paintPlanDates(){
  $$(".day .when", planBox).forEach(function(x){ x.parentNode.removeChild(x); });
  var days = daysToExam(G.key); if (days == null || days <= 0) return;
  var open = $$("[data-plan]", planBox).filter(function(el){ return !el.checked; });
  open.forEach(function(el, k){
    var dn = el.parentNode.querySelector(".dn"); if (!dn) return;
    var by = Math.max(0, Math.floor((k + 1) * days / open.length) - 1); // the exam day itself is never a study day
    dn.appendChild(mk("span", "when", "by " + dayLabel(by)));
  });
}
function upcomingExams(){
  return GUIDES.map(function(g){ return { g: g, days: daysToExam(g.key) }; }).filter(function(x){ return x.days != null && x.days >= 0; })
    .sort(function(a, b){ return a.days - b.days; });
}
function paintExamsHome(){
  var box = $("#g-exams"), list = upcomingExams(), row = $("#g-exams-list");
  box.hidden = !list.length; row.innerHTML = "";
  list.forEach(function(x){ var a = mk("a", "chip", x.g.code + " · " + (x.days ? plural(x.days, "day") : "today")); a.href = "#" + x.g.slug; row.appendChild(a); });
}
$("#ex-date").addEventListener("change", function(){
  if (!G) return;
  if (this.value && dayNumber(this.value) == null) return; // wait for the whole year
  gset("examdate", this.value || null); paintExamDate(); paintPlanDates(); paintPlanOverview();
});
$("#ex-clear").addEventListener("click", function(){ gset("examdate", null); paintExamDate(); paintPlanDates(); paintPlanOverview(); $("#ex-date").focus(); });
