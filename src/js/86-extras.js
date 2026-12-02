/* ================= resume, reading settings, printing, reporting a mistake ================= */

/* the exact page you were on, offered on the home screen */
var jumpY = null, resumeTimer = null;
function saveResume(){
  var r = parseHash(rawHash());
  if (!r.slug || r.view === "home" || r.view === "exam" || current === "loading" || !G || G.slug !== r.slug) return;
  store.set("hub:resume", { hash: rawHash(), y: Math.round(window.scrollY), title: document.title.replace(" · Study Guides", "") });
}
window.addEventListener("scroll", function(){ clearTimeout(resumeTimer); resumeTimer = setTimeout(saveResume, 250); }, { passive: true });
function paintResume(){
  var r = store.get("hub:resume", null), ok = !!r && typeof r.hash === "string" && typeof r.title === "string" && !!parseHash(r.hash).slug;
  $("#g-resume").hidden = !ok; if (!ok) return;
  $("#g-cont-btn").href = "#" + r.hash; $("#g-cont-where").textContent = r.title;
}
$("#g-cont-btn").addEventListener("click", function(){
  var r = store.get("hub:resume", null);
  if (r && this.getAttribute("href") === "#" + r.hash) jumpY = r.y || 0;
});

/* text size (the whole site) and line width (the study notes) */
var READ_SIZES = { s: 0.9, m: 1, l: 1.15, xl: 1.3 };
function readPrefs(){
  var p = store.get("hub:read", {}); if (!p || typeof p !== "object") p = {};
  return { size: has(READ_SIZES, p.size) ? p.size : "m", width: p.width === "narrow" || p.width === "wide" ? p.width : "standard" };
}
function applyReading(){
  var p = readPrefs();
  if (p.size === "m") document.documentElement.style.removeProperty("--ts"); else document.documentElement.style.setProperty("--ts", String(READ_SIZES[p.size]));
  article.setAttribute("data-width", p.width);
  $$("[data-rs]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-rs") === p.size ? "true" : "false"); });
  $$("#read-panel [data-rw]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-rw") === p.width ? "true" : "false"); });
}
(function(){
  var tools = $(".notes-tools"), open = mk("button", "btn sm", "Aa Text"); open.type = "button"; open.id = "read-open";
  open.setAttribute("aria-expanded", "false"); open.setAttribute("aria-controls", "read-panel");
  var panel = mk("div", "read-panel"); panel.id = "read-panel"; panel.hidden = true;
  function group(label, attr, key, options){
    var row = mk("div", "read-row"), seg = mk("div", "seg read"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", label);
    row.appendChild(mk("span", "small muted", label));
    options.forEach(function(o){
      var b = mk("button", null, o[1]); b.type = "button"; b.setAttribute(attr, o[0]);
      b.addEventListener("click", function(){ var p = readPrefs(); p[key] = o[0]; store.set("hub:read", p); applyReading(); });
      seg.appendChild(b);
    });
    row.appendChild(seg); panel.appendChild(row);
  }
  group("Text size", "data-rs", "size", [["s", "Small"], ["m", "Normal"], ["l", "Large"], ["xl", "Larger"]]);
  group("Line width", "data-rw", "width", [["narrow", "Narrow"], ["standard", "Standard"], ["wide", "Wide"]]);
  var print = mk("button", "btn sm", "Print notes"); print.type = "button"; print.addEventListener("click", printPage); panel.appendChild(print);
  open.addEventListener("click", function(){ panel.hidden = !panel.hidden; open.setAttribute("aria-expanded", panel.hidden ? "false" : "true"); });
  tools.appendChild(open); tools.appendChild(panel);
  // the same text size from the settings menu
  $$("#set-pop [data-rs]").forEach(function(b){ b.addEventListener("click", function(){ var p = readPrefs(); p.size = b.getAttribute("data-rs"); store.set("hub:read", p); applyReading(); }); });
  applyReading();
})();

function printPage(){ window.print(); }
function addSheetPrint(){
  var head = $(".tool-head", sheetBox) || sheetBox, row = mk("div", "print-row"), b = mk("button", "btn sm", "Print cheat sheet");
  b.type = "button"; b.id = "sheet-print"; b.addEventListener("click", printPage); row.appendChild(b); head.appendChild(row);
}

/* opens a pre-filled issue; nothing is sent unless the person submits it on GitHub */
var REPO_ISSUES = "https://github.com/seeralikhith/Microsoft_Azure_StudyGuide/issues/new";
/* "Review in the notes" and "Report a mistake" share one line */
function fbLinks(kind, text, options, objective){
  var row = mk("span", "fb-links"), read = mk("a", "review-link", "Review " + objName(objective) + " in the notes →"); read.href = objHash(objective);
  row.appendChild(read); row.appendChild(reportLink(kind, text, options));
  return row;
}
function reportLink(kind, text, options){
  var title = "[" + G.code + "] " + kind + ": " + text.slice(0, 70);
  var body = kind + " in " + G.code + ":\n\n" + text + "\n\n" + options.map(function(o){ return "- " + o; }).join("\n") + "\n\nWhat is wrong:\n";
  var a = mk("a", "review-link report-link", "Report a mistake");
  a.href = REPO_ISSUES + "?title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
  a.target = "_blank"; a.rel = "noopener noreferrer";
  return a;
}
