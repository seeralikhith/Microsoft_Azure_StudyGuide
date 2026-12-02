/* ================= reset (current guide) ================= */
var resetWrap = $("#reset-wrap");
function resetIdle(){ resetWrap.innerHTML = ""; var b = mk("button", "linkish", "Reset progress for " + (G ? G.code : "this guide")); b.type = "button"; b.addEventListener("click", resetAsk); resetWrap.appendChild(b); }
function resetAsk(){
  resetWrap.innerHTML = "";
  var box = mk("span", "confirm"); box.appendChild(mk("span", null, "Erase " + G.code + " ticks, known cards, scores and plan progress?"));
  var yes = mk("button", "btn sm", "Erase " + G.code + " progress"); yes.type = "button"; yes.addEventListener("click", resetAll);
  var no = mk("button", "btn ghost sm", "Cancel"); no.type = "button"; no.addEventListener("click", resetIdle);
  box.appendChild(yes); box.appendChild(no); resetWrap.appendChild(box); no.focus();
}
function resetAll(){
  got = {}; known = {}; planDone = {}; qlast = {}; best = null; QZ = null;
  ["got", "known", "plan", "planoff", "act", "qlast", "best", "attempt", "last", "scen", "scenmiss", "srs", "mock", "mockbest", "mockhist", "examdate", "openobj"].forEach(function(k){ gset(k, null); });
  var res = store.get("hub:resume", null); if (res && parseHash(res.hash).slug === G.slug) store.set("hub:resume", null);
  MK = null; mockStop();
  resetMemory();
  FC.hide = false; $("#fc-hide").checked = false;
  paintObjectives(); paintPlan(); fcNewRound(); qzView("setup"); paintSetup(); paintHome(); resetIdle();
}

/* ================= plan + cheat sheet ================= */
function paintPlan(){
  var inputs = $$("[data-plan]", planBox);
  // a finished day folds to its title, so the day marked Up next is near the top
  inputs.forEach(function(el){ el.checked = !!planDone[el.getAttribute("data-plan")]; var day = el.closest(".day"); if (day) day.classList.toggle("done", el.checked); });
  var n = $("#plan-n", planBox); if (n) n.textContent = inputs.filter(function(el){ return el.checked; }).length;
  $$(".day .up", planBox).forEach(function(u){ u.parentNode.removeChild(u); });
  var first = inputs.filter(function(el){ return !el.checked; })[0];
  if (first) { var dn = first.parentNode.querySelector(".dn"); if (dn) dn.appendChild(mk("span", "up", "Up next")); }
  paintPlanDates();
}
planBox.addEventListener("change", function(e){
  var el = e.target; if (!el.matches || !el.matches("[data-plan]")) return;
  var id = el.getAttribute("data-plan"), off = toSet(gget("planoff", []));
  if (el.checked) { planDone[id] = true; delete off[id]; } else { delete planDone[id]; off[id] = true; } // a day you untick stays unticked
  gset("plan", Object.keys(planDone)); gset("planoff", Object.keys(off)); paintPlan();
});
/* the cheat sheet's table: the words typed in its filter, and the group chosen with its chips */
var sheetGroup = "";
function sheetFilter(){
  var inp = $("#cs-filter", sheetBox), q = inp ? inp.value.trim().toLowerCase() : "", sep = null, group = "", shown = 0, total = 0;
  function close(){ if (sep) sep.hidden = shown === 0; }
  $$("#cs-table tbody tr", sheetBox).forEach(function(r){
    if (r.classList.contains("sep")) { close(); sep = r; group = r.textContent.trim(); shown = 0; return; }
    var ok = (!sheetGroup || group === sheetGroup) && (!q || r.textContent.toLowerCase().indexOf(q) >= 0); r.hidden = !ok; if (ok) { shown++; total++; }
  });
  close(); var none = $("#cs-none", sheetBox); if (none) none.hidden = total > 0;
}
sheetBox.addEventListener("input", function(e){ if (e.target && e.target.id === "cs-filter") sheetFilter(); });
/* a long page on phones: chips to jump to each section, and chips that show one group of the table */
function addSheetNav(){
  sheetGroup = "";
  var heads = $$(".tool > h2", sheetBox), head = $(".tool-head", sheetBox);
  if (heads.length > 1 && head) {
    var nav = mk("nav", "chips sheet-jump"); nav.setAttribute("aria-label", "Sections of the cheat sheet"); // a few short names: they wrap, all in view
    // a visible label, so these read as places to go, unlike the filter chips further down
    var lbl = mk("span", "chip-lab small muted", "Jump to"); lbl.setAttribute("aria-hidden", "true"); nav.appendChild(lbl);
    heads.forEach(function(h){
      var b = mk("button", "chip", h.textContent); b.type = "button";
      b.addEventListener("click", function(){ h.scrollIntoView({ behavior: smooth(), block: "start" }); focusQuiet(h); });
      nav.appendChild(b);
    });
    head.parentNode.insertBefore(nav, head.nextSibling);
  }
  var table = $("#cs-table", sheetBox), seps = table ? $$("tbody tr.sep", table) : [], filt = $("#cs-filter", sheetBox), lab = filt && filt.closest("label");
  if (seps.length > 1 && lab) {
    var row = mk("div", "chips chip-row sheet-groups"); row.setAttribute("role", "group"); row.setAttribute("aria-label", "Show one group");
    [""].concat(seps.map(function(s){ return s.textContent.trim(); })).forEach(function(g){
      var b = mk("button", "chip", g || "All"); b.type = "button"; b.setAttribute("aria-pressed", g ? "false" : "true");
      b.addEventListener("click", function(){ sheetGroup = g; $$(".chip", row).forEach(function(c){ c.setAttribute("aria-pressed", c === b ? "true" : "false"); }); sheetFilter(); rowShow(row, b); });
      row.appendChild(b);
    });
    lab.parentNode.insertBefore(row, lab.nextSibling);
  }
}

