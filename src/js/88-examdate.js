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
  // a calendar file for a date still to come (and a daily study time if there are days left to study)
  $("#ex-cal").hidden = !set || days < 1 || !canSave(); $("#ex-cal-d").hidden = !set || days < 2;
}
/* the exam day and a daily study time as calendar events: the only reminder a website can leave on any device */
function icsDay(dn){ var d = new Date(dn * 86400000); return d.getUTCFullYear() + ("0" + (d.getUTCMonth() + 1)).slice(-2) + ("0" + d.getUTCDate()).slice(-2); }
function icsEsc(s){ return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n"); }
function icsFile(events){
  var stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Study Guides//Exam calendar//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  events.forEach(function(ev){ lines.push("BEGIN:VEVENT", "DTSTAMP:" + stamp); lines = lines.concat(ev); lines.push("END:VEVENT"); });
  lines.push("END:VCALENDAR");
  // lines over 75 characters are folded, as the format asks
  return lines.map(function(l){ var out = []; while (l.length > 74) { out.push(l.slice(0, 74)); l = " " + l.slice(74); } out.push(l); return out.join("\r\n"); }).join("\r\n") + "\r\n";
}
function guideUrl(view){ return location.href.split("#")[0] + "#" + G.slug + (view ? "-" + view : ""); }
function calSave(name, text, what){
  saveFile(name, text, "text/calendar").then(function(){ $("#ex-cal-msg").textContent = what + " Open the file to add it to your calendar."; },
    function(){ $("#ex-cal-msg").textContent = "The calendar file couldn't be saved here."; });
}
function calExam(){
  var dn = dayNumber(store.get(G.key + ":examdate", null)); if (dn == null) return;
  calSave(G.slug + "-exam.ics", icsFile([[
    "UID:" + G.slug + "-exam@study-guides", "DTSTART;VALUE=DATE:" + icsDay(dn), "DTEND;VALUE=DATE:" + icsDay(dn + 1),
    "SUMMARY:" + icsEsc(G.code + " exam"), "DESCRIPTION:" + icsEsc((G.cert || G.title) + ". On the day, skim the cheat sheet, then trust your preparation: " + guideUrl("cheatsheet")),
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEsc(G.code + " exam tomorrow"), "TRIGGER:-PT15H", "END:VALARM"
  ]]), "The exam day is ready.");
}
function calDaily(){
  var dn = dayNumber(store.get(G.key + ":examdate", null)), t = /^(\d{2}):(\d{2})/.exec($("#ex-cal-time").value || "") || [0, "19", "00"];
  if (dn == null || dn - today() < 2) return;
  calSave(G.slug + "-study.ics", icsFile([[
    "UID:" + G.slug + "-study@study-guides", "DTSTART:" + icsDay(today() + 1) + "T" + t[1] + t[2] + "00", "DURATION:PT45M",
    "RRULE:FREQ=DAILY;UNTIL=" + icsDay(dn - 1) + "T235959", "SUMMARY:" + icsEsc("Study " + G.code),
    "DESCRIPTION:" + icsEsc("Today's study, about 45 minutes: " + guideUrl()),
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEsc("Time to study " + G.code), "TRIGGER:PT0M", "END:VALARM"
  ]]), "Your daily study time is ready (every day until the day before the exam).");
}
$("#ex-cal-exam").addEventListener("click", calExam);
$("#ex-cal-daily").addEventListener("click", calDaily);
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
