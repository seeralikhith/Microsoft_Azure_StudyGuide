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
  inputs.forEach(function(el){ el.checked = !!planDone[el.getAttribute("data-plan")]; });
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
sheetBox.addEventListener("input", function(e){
  var csIn = e.target; if (!csIn || csIn.id !== "cs-filter") return;
  var q = csIn.value.trim().toLowerCase(), sep = null, shown = 0, total = 0;
  function close(){ if (sep) sep.hidden = shown === 0; }
  $$("#cs-table tbody tr", sheetBox).forEach(function(r){
    if (r.classList.contains("sep")) { close(); sep = r; shown = 0; return; }
    var ok = !q || r.textContent.toLowerCase().indexOf(q) >= 0; r.hidden = !ok; if (ok) { shown++; total++; }
  });
  close(); var none = $("#cs-none", sheetBox); if (none) none.hidden = total > 0;
});

