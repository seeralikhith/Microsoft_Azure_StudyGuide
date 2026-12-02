/* ================= active guide state ================= */
var G = null, DATA = {};
var CARDS = [], QS = [], objs = [], OBJ_IDS = [], SHORT = {};
var got = {}, known = {}, planDone = {}, qlast = {}, best = null, QZ = null, qzScreen = "setup";
var article = $("#notes-article"), sheetBox = $("#sheet-box"), planBox = $("#plan-box");
function sk(k){ return G.key + ":" + k; }
function gget(k, d){ return store.get(sk(k), d); }
function gset(k, v){ store.set(sk(k), v); }
function dShort(d){ var x = G.domains[d - 1]; return x ? x.short : "Area " + d; }
function dLong(d){ var x = G.domains[d - 1]; return x ? x.n : "Area " + d; }
function vHref(view){ return "#" + G.slug + (view && view !== "home" ? "-" + view : ""); }
function objHash(s){ return "#" + G.slug + "-o-" + String(s).replace(".", "-"); }
function domHash(d){ return "#" + G.slug + "-d" + d; }
function objName(s){ return s + " " + (SHORT[s] || ""); }
function knownCount(list){ return (list || CARDS).filter(function(c){ return known[c.t]; }).length; }
function answered(q){ return has(qlast, q.q); }

var LOADING = {}; // requests still in flight, by file name
function loadJSON(name){
  if (!LOADING[name]) LOADING[name] = fetch("guides/" + name + ".json", { cache: "no-cache" }).then(function(r){
    if (!r.ok) throw new Error("the server answered " + r.status);
    return r.json();
  }).then(function(d){ delete LOADING[name]; return d; }, function(e){ delete LOADING[name]; throw e; });
  return LOADING[name];
}
function loadGuide(slug){
  if (DATA[slug]) return Promise.resolve(DATA[slug]);
  return loadJSON(slug).then(function(d){ DATA[slug] = d; return d; });
}

function activate(slug){
  var g = guideBySlug(slug), d = DATA[slug];
  G = g; CARDS = d.cards; QS = d.qs;
  syncPlan(g, d); // plan days whose objectives were all ticked before (or elsewhere) count as done
  $$(".foldable").forEach(function(x){ x.classList.remove("open"); }); $$(".fold-t").forEach(function(x){ x.setAttribute("aria-expanded", "false"); });
  got = toSet(gget("got", [])); known = toSet(gget("known", [])); planDone = toSet(gget("plan", []));
  qlast = gget("qlast", {}); if (!qlast || typeof qlast !== "object" || Array.isArray(qlast)) qlast = {};
  best = gget("best", null); if (typeof best !== "number") best = null;
  QZ = loadAttempt(); MK = null; mockStop(); qzView("setup");
  store.set("hub:last", slug);
  var seen = store.get("hub:seen", {}); if (!seen || typeof seen !== "object" || Array.isArray(seen)) seen = {}; seen[slug] = Date.now(); store.set("hub:seen", seen);
  var crumb = $(".crumb"); crumb.textContent = g.code; crumb.setAttribute("href", vHref("home"));
  $$(".tab[data-view]").forEach(function(t){ t.setAttribute("href", vHref(t.getAttribute("data-view"))); });
  $("#h-notes").href = vHref("notes"); $("#h-fc").href = vHref("flashcards"); $("#h-pr").href = vHref("practice");
  $("#fc-exit").href = vHref("home"); $("#fc-exit").setAttribute("aria-label", "Exit flashcards, back to the " + g.code + " overview");
  $("#notes-eyebrow").textContent = "Step 1 · Learn · " + g.code;
  article.innerHTML = d.notes; buildNotes();
  sheetBox.innerHTML = d.sheet; stackTables(sheetBox);
  addSheetPrint(); addSheetNav();
  var cs = $("#cs-filter", sheetBox); if (cs) cs.setAttribute("aria-label", "Filter the cheat sheet");
  planBox.innerHTML = d.plan;
  var ph = $(".tool-head", planBox); // how the plan and Today's study fit together
  if (ph) ph.appendChild(mk("p", "small muted plan-note", "A day ticks itself once you tick all its objectives in the notes. Today's study, on the overview and the home page, starts with the day marked Up next."));
  paintPlan();
  $(".tab[data-view=\"memory\"]").hidden = !d.memory; document.body.classList.toggle("has-memory", !!d.memory); resetMemory();
  var hm = $("#h-mem"); hm.hidden = !d.memory; hm.href = vHref("memory");
  $("#gsvc").removeAttribute("data-open"); paintGuideServices();
  if (typeof fitChrome === "function") queueFit();  // tab count may have changed (DP-900 has seven)
  buildChips();
  // known cards come back through "Due today", so once there are any, rounds skip them unless you say otherwise
  FC.d = 0; FC.hide = knownCount() > 0; $("#fc-hide").checked = FC.hide; fcChips(); fcNewRound();
  $("#full-text").textContent = "All " + QS.length + " questions, shuffled. About " + Math.max(10, Math.round(QS.length / 2)) + " minutes. Your best score is saved.";
  qzView("setup"); paintSetup();
  buildSearchIndex(); closeSearch();
  paintOverviewStatic();
  resetIdle();
  currentKey = null;
}

