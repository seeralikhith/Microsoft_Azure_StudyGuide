/* ================= breadcrumbs: Back to home ← Back to the guide ← … ← this page ================= */
var VIEW_NAME = { notes: "Study notes", flashcards: "Flashcards", memory: "Memory aids", practice: "Practice", cheatsheet: "Cheat sheet", plan: "Study plan" };
var MEM_SUBS = [["hooks", "m-hooks"], ["sorts", "m-sort"], ["path", "m-path"], ["scen", "m-scen"]];
var memSub = "", memNames = {};
function paintCrumbs(){
  var bar = $("#backbar"), view = current;
  bar.hidden = !view || view === "guides" || view === "loading";
  if (view === "guides") document.title = SITE_TITLE;
  if (bar.hidden) return;
  var trail = [{ n: "home", h: "#guides" }], here = "";
  if (view === "services") here = "Azure atlas";
  else if (view === "exam") here = (guideBySlug(parseHash(rawHash()).slug) || {}).code || "Exam";
  else if (G) {
    if (view === "home") here = G.code + " overview";
    else {
      trail.push({ n: G.code, h: vHref("home") });
      here = VIEW_NAME[view] || view;
      if (view === "memory" && memSub) { trail.push({ n: "memory aids", h: vHref("memory") }); here = memNames[memSub] || here; }
      if (view === "practice" && qzScreen !== "setup") { trail.push({ n: "practice", h: vHref("practice"), qz: true }); here = qzScreen === "results" ? "Results" : qzScreen === "mock" ? "Mock exam" : (QZ ? QZ.label : "Questions"); }
    }
  }
  var named = view === "services" || view === "exam" || view === "home" || !G ? here : G.code + " · " + here;
  document.title = named + " · Study Guides";
  var ol = mk("ol");
  /* "Back to home" is always a button; on wider screens the levels between read as plain links
     ("DP-300 / Practice / Results"), while phones show only the level above as a "Back to …" button */
  trail.forEach(function(c, i){
    var li = mk("li", (i ? "crumb-mid" : "crumb-home") + (i === trail.length - 1 ? " crumb-parent" : "")), a = mk("a", i ? "crumb-back" : "crumb-back back-home"); a.href = c.h;
    a.appendChild(mk("span", "crumb-ar", "←")); a.firstChild.setAttribute("aria-hidden", "true");
    var t = mk("span", "cb-t"); t.appendChild(mk("span", "cb-pre", "Back to ")); t.appendChild(mk("span", "cb-name", c.n)); a.appendChild(t);
    a.addEventListener("click", function(){ crumbBack = true; });
    if (c.qz) a.addEventListener("click", function(){ if (qzScreen === "mock") { mockSave(); mockStop(); } else saveAttempt(); qzView("setup"); paintSetup(); toTop(); });
    li.appendChild(a); ol.appendChild(li);
  });
  var cur = mk("li", "crumb-here"), s = mk("span", null, here); s.setAttribute("aria-current", "page");
  var ar = mk("span", "crumb-ar"); ar.setAttribute("aria-hidden", "true"); cur.appendChild(ar); cur.appendChild(s); ol.appendChild(cur); // the slash is drawn by the style sheet
  bar.innerHTML = ""; bar.appendChild(ol);
}

