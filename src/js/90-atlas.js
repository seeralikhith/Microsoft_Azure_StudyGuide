/* ================= Azure services atlas (#services, #services-<id>) ================= */
var SVC_N = /*@SVCN@*/0;
var ATLAS = null, atlasEl = $("#atlas"), atlasBuilt = false, atlasLastId = null;
var AT = { q: "", cat: "", st: "", ex: "", show: false, open: {}, unfold: {}, view: store.get("atlas:view", "cards") };
var atPhone = window.matchMedia ? window.matchMedia("(max-width: 40em)") : { matches: false };
if (["cards", "timeline", "lineage"].indexOf(AT.view) < 0) AT.view = "cards";
var ST_LABEL = { ga: "Current", preview: "Preview", retiring: "Retiring", retired: "Retired" };
var ST_HELP = { ga: "Generally available", preview: "In preview or newly announced", retiring: "Retirement announced", retired: "No longer available" };
var CAT_COLOR = { compute: "--d2", containers: "--d1", storage: "--d5", databases: "--d3", analytics: "--d4", ai: "--accent", integration: "--tip", networking: "--d1", security: "--bad", management: "--ink-2", devops: "--d2", web: "--d4", iot: "--trap", hybrid: "--d3", migration: "--tip", mr: "--d5" };
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function atDate(r){ var p = String(r).split("-").map(Number); if (p.length === 1) return new Date(p[0], 11, 31); if (p.length === 2) return new Date(p[0], p[1], 0); return new Date(p[0], p[1] - 1, p[2]); }
function atFmt(r){ var p = String(r).split("-").map(Number); if (p.length === 1) return String(p[0]); if (p.length === 2) return MONTHS[p[1] - 1] + " " + p[0]; return MONTHS[p[1] - 1] + " " + p[2] + ", " + p[0]; }
function atPrep(a){
  var now = new Date(); a.byId = {}; a.catName = {};
  a.cats.forEach(function(c){ a.catName[c[0]] = c[1]; });
  a.services.forEach(function(v){ a.byId[v.id] = v; v.preds = []; v.es = v.s === "retiring" && v.r && atDate(v.r) < now ? "retired" : v.s; v.hay = (v.n + " " + v.d + " " + (v.f || []).map(function(f){ return f[0]; }).join(" ") + " " + v.id + " " + (v.note || "")).toLowerCase(); });
  a.services.forEach(function(v){ if (v.to && a.byId[v.to]) a.byId[v.to].preds.push(v.id); v.u = (a.uses || {})[v.id] || ""; v.ex = []; });
  var order = GUIDES.map(function(g){ return g.slug; });
  Object.keys(a.exams || {}).forEach(function(slug){ a.exams[slug].forEach(function(id){ if (a.byId[id]) a.byId[id].ex.push(slug); }); });
  a.services.forEach(function(v){ (v.x || []).forEach(function(code){ var sl = code.toLowerCase(); if (v.ex.indexOf(sl) < 0) v.ex.push(sl); }); v.ex.sort(function(p, q){ return order.indexOf(p) - order.indexOf(q); }); });
  ATLAS = a; return a;
}
function loadAtlas(){
  if (ATLAS) return Promise.resolve(ATLAS);
  return loadJSON("services").then(function(a){ return ATLAS || atPrep(a); }); // prepare the shared data once
}
function atColor(c){ return "var(" + (CAT_COLOR[c] || "--accent") + ")"; }
/* original icon set: a category pictogram (24x24 stroke paths) plus a short monogram per service */
var CAT_ICON = {
  compute: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  containers: '<path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M12 21.5V12M20.5 7.3L12 12 3.5 7.3"/>',
  storage: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  databases: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  analytics: '<path d="M3 21h18M7 17v-5M12 17V6M17 17v-8"/>',
  ai: '<path d="M11 3l1.8 4.9L17.7 9.7l-4.9 1.8L11 16.4l-1.8-4.9-4.9-1.8 4.9-1.8z"/><path d="M18.5 14.5l.8 2.1 2.2.9-2.2.8-.8 2.2-.9-2.2-2.1-.8 2.1-.9z"/>',
  integration: '<path d="M4 8h13M14 4.5L17.5 8 14 11.5M20 16H7M10 12.5L6.5 16l3.5 3.5"/>',
  networking: '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2V12M12 12l-5.4 5.4M12 12l5.4 5.4"/>',
  security: '<path d="M12 3l7.5 3v5.8c0 4.6-3.2 7.9-7.5 9.2-4.3-1.3-7.5-4.6-7.5-9.2V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  management: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  devops: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/>',
  iot: '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  hybrid: '<path d="M7 18.5a4 4 0 0 1-.6-8A6 6 0 0 1 17.8 9a4.5 4.5 0 0 1-.3 9.5z"/><path d="M12 13v8M9 21h6"/>',
  migration: '<path d="M3 12h12M11 7.5L15.5 12 11 16.5M20 4v16"/>',
  mr: '<path d="M2.5 9a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4.5l-3-3-3 3H4.5a2 2 0 0 1-2-2z"/>'
};
var AB = { vm: "VM", vmss: "VMSS", spot: "Spot", dedicatedhost: "DH", functions: "Fn", appservice: "App", cloudclassic: "CS", cloudes: "CSe", classicvm: "VMc", quantum: "Q", avs: "AVS", avd: "AVD", labservices: "Lab", devtestlabs: "DTL", batch: "Bat", cyclecloud: "CC", springapps: "Spr", servicefabric: "SF",
  aks: "AKS", acs: "ACS", aci: "ACI", acr: "ACR", containerapps: "CA", aro: "ARO", fleet: "Flt",
  blob: "Blob", adls2: "DL2", adls1: "DL1", files: "File", filesync: "Sync", queue: "Qu", table: "Tbl", disks: "Disk", elasticsan: "SAN", netappfiles: "ANF", lustre: "Lus", hpccache: "HPC", avere: "Av", storsimple: "SS", databox: "Box", importexport: "I/E", containerstorage: "CSt",
  sqldb: "SQL", sqlmi: "MI", sqlvm: "SQV", sqledge: "SQE", pg: "PG", pgsingle: "PG1", mysql: "My", mysqlsingle: "My1", mariadb: "Ma", cosmos: "Cos", documentdb: "Doc", cosmospg: "CPG", cassandrami: "Cas", redis: "Rd", managedredis: "MR", horizondb: "HDB",
  fabric: "Fab", synapse: "Syn", pbi: "BI", pbiembedded: "BIe", pbiwc: "BIw", aas: "AAS", adf: "ADF", databricks: "Dbx", hdinsight: "HDI", hdiaks: "HDK", adla: "DLA", asa: "ASA", adx: "ADX", tsi: "TSI", datashare: "Shr", purview: "Pv", datacatalog: "Cat",
  foundry: "F", aoai: "OAI", agentservice: "Ag", aisearch: "Srch", aml: "ML", mlclassic: "MLc", foundrytools: "FT", language: "Lng", speech: "Spk", vision: "Vis", translator: "Tr", docintel: "DI", contentunderstanding: "CU", contentsafety: "Saf", contentmoderator: "Mod", face: "Face", videoindexer: "VI", customvision: "CV", immersivereader: "IR", luis: "LUIS", qnamaker: "QnA", personalizer: "Pz", anomaly: "AD", metricsadvisor: "MA", botservice: "Bot", healthbot: "HB", bingsearch: "Bing", sreagent: "SRE", copilotazure: "Cop", discovery: "Dsc",
  logicapps: "Lgc", biztalkservices: "BTS", servicebus: "SB", eventgrid: "EG", eventhubs: "EH", apim: "APIM", apicenter: "APIc", relay: "Rly",
  vnet: "VN", lb: "LB", appgw: "AGW", frontdoor: "FD", fdclassic: "FDc", cdnedgio: "CDNe", cdnakamai: "CDNa", cdnclassic: "CDN", trafficmanager: "TM", vpngw: "VPN", expressroute: "ER", vwan: "WAN", firewall: "FW", firewallmanager: "FWM", waf: "WAF", ddos: "DDoS", privatelink: "PL", dns: "DNS", dnsresolver: "DNSr", natgw: "NAT", bastion: "Bas", networkwatcher: "NW", routeserver: "RS", avnm: "VNM",
  entra: "ID", entraexternal: "ExID", b2c: "B2C", entrads: "DS", entrapm: "PM", keyvault: "KV", managedhsm: "HSM", paymenthsm: "PHSM", defender: "Def", sentinel: "Sen", aip: "AIP", attestation: "Att", confidentialledger: "CL", blockchain: "BC",
  arm: "ARM", asm: "ASM", bicep: "Bi", policy: "Pol", blueprints: "BP", deploymentstacks: "Stk", mgmtgroups: "MG", lighthouse: "LH", costmgmt: "$", cloudyn: "Cy", advisor: "Adv", monitor: "Mon", appinsights: "AppI", loganalytics: "Log", ama: "AMA", mma: "MMA", grafana: "Gf", prometheus: "Prm", automation: "Aut", updatemgmt: "UM", updatemanager: "Upd", backup: "Bak", siterecovery: "ASR", servicehealth: "SH", chaosstudio: "Chs", resourcegraph: "RG", cloudshell: ">_",
  devops: "DO", appcenter: "AC", loadtesting: "LT", deployenv: "ADE", devbox: "Dev", appconfig: "Cfg", notebooks: "Nb", mobileengagement: "ME",
  staticwebapps: "SWA", signalr: "SR", webpubsub: "WPS", acscomm: "Com", notificationhubs: "NH", maps: "Map", bingmaps: "BMap", mediaservices: "AMS", videoanalyzer: "AVA",
  iothub: "IoT", dps: "DPS", iotedge: "Edge", iotcentral: "IoTC", iotops: "IoTO", digitaltwins: "DT", sphere: "Sph", percept: "Pct", rtos: "RTOS", kinect: "Kin",
  arc: "Arc", local: "Loc", stackhub: "Hub", stackedge: "SE", migrate: "Mig", dms: "DMS", spatialanchors: "SpA", objectanchors: "AOA", remoterendering: "ARR" };
function atAbbr(v){
  if (AB[v.id]) return AB[v.id];
  var m = v.n.match(/\(([A-Z][A-Za-z0-9]{1,4})\)/); if (m) return m[1];
  var stop = { Azure: 1, Microsoft: 1, for: 1, and: 1, the: 1, of: 1, "in": 1, on: 1, with: 1 };
  var w = v.n.replace(/\(.*?\)|–.*$/g, "").split(/[\s\/-]+/).filter(function(x){ return x && !stop[x]; });
  if (w.length === 1) return w[0].charAt(0).toUpperCase() + w[0].charAt(1);
  return w.slice(0, 3).map(function(x){ return x.charAt(0).toUpperCase(); }).join("");
}
function atIcon(v, size){
  var t = mk("span", "svc-ic" + (size ? " " + size : "") + (v.es === "retired" ? " is-retired" : ""));
  t.style.setProperty("--cc", atColor(v.c)); t.setAttribute("aria-hidden", "true");
  var ab = atAbbr(v); t.setAttribute("data-len", Math.min(ab.length, 4));
  t.appendChild(mk("b", null, ab));
  var g = mk("span", "svc-glyph"); g.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (CAT_ICON[v.c] || "") + "</svg>";
  t.appendChild(g);
  return t;
}
function atBadge(es){ return mk("span", "svc-st st-" + es, ST_LABEL[es]); }
function atMatch(v){
  if (AT.cat && v.c !== AT.cat) return false;
  if (AT.st && v.es !== AT.st) return false;
  if (AT.ex && v.ex.indexOf(AT.ex) < 0) return false;
  if (AT.q) { var words = AT.q.toLowerCase().split(/\s+/).filter(Boolean); for (var i = 0; i < words.length; i++) if (v.hay.indexOf(words[i]) < 0) return false; }
  return true;
}
function atLineLine(v){
  if ((v.es === "retired" || v.es === "retiring") && v.r) return (v.es === "retired" ? "Retired " : "Retiring ") + atFmt(v.r) + (v.to ? " → " + ATLAS.byId[v.to].n : "");
  if (v.es === "retiring") return "Retirement announced" + (v.to ? " → " + ATLAS.byId[v.to].n : "");
  if (v.f && v.f.length) { var last = v.f[v.f.length - 1]; return "Formerly " + last[0] + " (renamed " + last[1] + ")"; }
  if (v.preds.length) return "Successor to " + v.preds.map(function(p){ return ATLAS.byId[p].n; }).join(", ");
  return "";
}
function atCard(v){
  var b = mk("button", "svc"); b.type = "button"; b.setAttribute("data-id", v.id); b.style.setProperty("--cc", atColor(v.c));
  if (v.es === "retired") b.classList.add("is-retired");
  var head = mk("span", "svc-head"), hd = mk("span", "svc-hd"), meta = mk("span", "svc-top");
  head.appendChild(atIcon(v)); hd.appendChild(mk("b", "svc-n", v.n));
  meta.appendChild(atBadge(v.es)); meta.appendChild(mk("span", "svc-cat", ATLAS.catName[v.c])); hd.appendChild(meta);
  head.appendChild(hd); b.appendChild(head); b.appendChild(mk("span", "svc-d", v.d));
  var ln = atLineLine(v); if (ln) b.appendChild(mk("span", "svc-lin", ln));
  return b;
}
function atBuild(){
  atlasEl.innerHTML = ""; var a = ATLAS, wrap = mk("div", "atlas");
  var head = mk("header", "at-head");
  head.appendChild(mk("p", "eyebrow", "Azure services atlas · " + a.services.length + " services"));
  head.appendChild(mk("h1", null, "Every Azure service at a glance"));
  head.appendChild(mk("p", "lead", "A short glossary for each service with its status, renames and successors. Select a service to see its lineage."));
  var note = mk("p", "small muted"); // phones get the short version
  note.appendChild(mk("span", "at-note-l", "Statuses and dates reflect Microsoft announcements known as of " + a.asOf + "; a service marked retiring shows as retired once its date passes. Confirm current details on Azure Updates and Microsoft Learn."));
  note.appendChild(mk("span", "at-note-s", "Statuses and dates as of " + a.asOf + ". Confirm them on Azure Updates."));
  head.appendChild(note);
  wrap.appendChild(head);
  var filters = mk("div", "at-filters"); filters.id = "at-filters";
  var stats = mk("div", "at-stats");
  ["ga", "preview", "retiring", "retired"].forEach(function(k){
    var n = a.services.filter(function(v){ return v.es === k; }).length;
    var b = mk("button", "at-stat st-" + k); b.type = "button"; b.setAttribute("data-st", k); b.setAttribute("aria-pressed", "false");
    b.appendChild(mk("b", null, String(n))); b.appendChild(mk("span", "at-sl", ST_LABEL[k])); b.appendChild(mk("span", "at-sh", ST_HELP[k]));
    b.addEventListener("click", function(){ AT.st = AT.st === k ? "" : k; atRender(); });
    if (!n) b.disabled = true; // none in this state right now: the count says so, and there is nothing to filter to
    stats.appendChild(b);
  });
  filters.appendChild(stats);
  var tools = mk("div", "at-tools");
  var lab = mk("label", "filter"); lab.setAttribute("for", "at-q");
  lab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  var inp = mk("input"); inp.id = "at-q"; inp.type = "search"; inp.autocomplete = "off"; inp.placeholder = "Search names, former names or descriptions"; inp.setAttribute("aria-label", "Search Azure services"); inp.value = AT.q;
  var tmr = null; inp.addEventListener("input", function(){ clearTimeout(tmr); tmr = setTimeout(function(){ AT.q = inp.value.trim(); atRender(); }, 90); });
  lab.appendChild(inp); tools.appendChild(lab);
  var seg = mk("div", "seg at-views"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "View");
  [["cards", "Cards"], ["timeline", "Timeline"], ["lineage", "Family trees"]].forEach(function(vw){
    var b = mk("button", null, vw[1]); b.type = "button"; b.setAttribute("data-v", vw[0]);
    b.addEventListener("click", function(){ AT.view = vw[0]; store.set("atlas:view", vw[0]); atRender(); });
    seg.appendChild(b);
  });
  var more = mk("button", "btn at-filter-btn", "Filters"); more.type = "button"; more.id = "at-filter-btn"; more.setAttribute("aria-controls", "at-filters");
  more.addEventListener("click", function(){ AT.show = !AT.show; atRender(); });
  tools.appendChild(more); tools.appendChild(seg); wrap.appendChild(tools); wrap.appendChild(filters);
  var cats = mk("div", "chips at-cats"); cats.setAttribute("role", "group"); cats.setAttribute("aria-label", "Category");
  [["", "All categories"]].concat(a.cats).forEach(function(c){
    var n = c[0] ? a.services.filter(function(v){ return v.c === c[0]; }).length : a.services.length;
    var b = mk("button", "chip"); b.type = "button"; b.setAttribute("data-cat", c[0]);
    if (c[0]) { var dot = mk("i"); dot.style.background = atColor(c[0]); b.appendChild(dot); }
    b.appendChild(document.createTextNode(c[1])); b.appendChild(mk("span", "at-n", String(n)));
    b.addEventListener("click", function(){ AT.cat = c[0]; atRender(); });
    cats.appendChild(b);
  });
  filters.appendChild(cats);
  var exr = mk("div", "chips at-exams"); exr.setAttribute("role", "group"); exr.setAttribute("aria-label", "Exam");
  exr.appendChild(mk("span", "at-exl", "Exam:"));
  [["", "All"]].concat(GUIDES.filter(function(g){ return (a.exams || {})[g.slug]; }).map(function(g){ return [g.slug, g.code]; })).forEach(function(e){
    var b = mk("button", "chip", e[1]); b.type = "button"; b.setAttribute("data-ex", e[0]);
    if (e[0]) b.appendChild(mk("span", "at-n", String(a.exams[e[0]].length)));
    b.addEventListener("click", function(){ AT.ex = e[0]; atRender(); });
    exr.appendChild(b);
  });
  filters.appendChild(exr);
  var count = mk("p", "at-count"); count.setAttribute("aria-live", "polite"); wrap.appendChild(count);
  wrap.appendChild(mk("div", "at-body"));
  wrap.addEventListener("click", function(e){ var n = e.target.closest && e.target.closest("[data-id]"); if (n && !n.closest(".at-sheet")) { atlasLastId = n.getAttribute("data-id"); location.hash = "services-" + atlasLastId; } });
  atlasEl.appendChild(wrap);
  var sw = mk("div", "at-sheet-wrap"); sw.hidden = true;
  var scrim = mk("div", "at-scrim"); scrim.addEventListener("click", atClose); sw.appendChild(scrim);
  var sh = mk("div", "at-sheet"); sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-label", "Service details"); sh.tabIndex = -1;
  sw.appendChild(sh); atlasEl.appendChild(sw);
  atlasBuilt = true;
  fitPlaceholders(); // the new search box gets a placeholder that fits it right away (and again next frame, once laid out)
  requestAnimationFrame(fitPlaceholders);
}
function atRender(){
  var a = ATLAS, root = $(".atlas", atlasEl), body = $(".at-body", root);
  $$(".at-stat", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-st") === AT.st ? "true" : "false"); });
  $$(".at-cats .chip", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-cat") === AT.cat ? "true" : "false"); });
  $$(".at-exams .chip", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-ex") === AT.ex ? "true" : "false"); });
  var used = (AT.st ? 1 : 0) + (AT.cat ? 1 : 0) + (AT.ex ? 1 : 0), toggle = $(".at-filter-btn", root);
  $(".at-filters", root).hidden = !AT.show;
  toggle.textContent = used ? "Filters · " + used : "Filters"; toggle.setAttribute("aria-expanded", AT.show ? "true" : "false");
  $$(".at-views button", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-v") === AT.view ? "true" : "false"); });
  var list = a.services.filter(atMatch);
  var parts = []; if (AT.st) parts.push(ST_LABEL[AT.st].toLowerCase()); if (AT.cat) parts.push(a.catName[AT.cat]); if (AT.ex) parts.push(guideBySlug(AT.ex).code); if (AT.q) parts.push("“" + AT.q + "”");
  $(".at-count", root).textContent = "Showing " + list.length + " of " + a.services.length + " services" + (parts.length ? " · " + parts.join(" · ") : "");
  body.innerHTML = "";
  if (!list.length) {
    var em = mk("div", "at-empty"); em.appendChild(mk("p", null, "No services match these filters."));
    var cl = mk("button", "btn", "Clear filters"); cl.type = "button"; cl.addEventListener("click", function(){ AT.q = ""; AT.cat = ""; AT.st = ""; AT.ex = ""; $("#at-q").value = ""; atRender(); });
    em.appendChild(cl); body.appendChild(em); return;
  }
  if (AT.view === "timeline") atTimeline(body, list);
  else if (AT.view === "lineage") atLineage(body, list);
  else atCards(body, list);
}
function atCards(body, list){
  var a = ATLAS;
  if (AT.q || AT.cat || AT.ex) { var g = mk("div", "at-grid"); list.slice().sort(function(x, y){ return x.n.localeCompare(y.n); }).forEach(function(v){ g.appendChild(atCard(v)); }); body.appendChild(g); return; }
  // what changes soonest comes first: services being retired, by date (only in the unfiltered view)
  var groups = [];
  if (!AT.st) {
    var soon = list.filter(function(v){ return v.es === "retiring" && v.r; }).sort(function(x, y){ return atDate(x.r) - atDate(y.r); });
    if (soon.length) groups.push(["_retiring", "Retiring soon", "var(--trap)", soon]);
  }
  a.cats.forEach(function(c){
    var items = list.filter(function(v){ return v.c === c[0]; }).sort(function(x, y){ return x.n.localeCompare(y.n); });
    if (items.length) groups.push([c[0], c[1], atColor(c[0]), items]);
  });
  // phones: each group folds to a heading with its count (Retiring soon starts open); larger screens show them all
  var phone = atPhone.matches, cols = 0;
  groups.forEach(function(gr){
    var key = gr[0], name = gr[1], items = gr[3], c = [key, name];
    var shown = !phone || (has(AT.unfold, key) ? AT.unfold[key] : key === "_retiring");
    var sec = mk("section", "at-sec"), h = mk("h2", "at-sec-h"); h.style.setProperty("--cc", gr[2]); sec.setAttribute("data-cat", key);
    var hl = h;
    if (phone) {
      hl = mk("button", "at-sec-t"); hl.type = "button"; hl.setAttribute("aria-expanded", shown ? "true" : "false");
      hl.addEventListener("click", function(){ AT.unfold[key] = !shown; atRender(); var nb = $('[data-cat="' + key + '"] .at-sec-t', atlasEl); if (nb) nb.focus({ preventScroll: true }); });
      h.appendChild(hl);
    }
    hl.appendChild(mk("i")); hl.appendChild(document.createTextNode(name)); hl.appendChild(mk("span", "at-n", String(items.length)));
    sec.appendChild(h);
    body.appendChild(sec);
    if (!shown) return;
    var g = mk("div", "at-grid"), open = !!AT.open[c[0]];
    sec.appendChild(g);
    // two full rows at first (at least six cards); if the rest would fit in one more row, everything
    cols = cols || atCols(g); var FIRST = Math.max(6, cols * 2); // every group is as wide as the first
    if (items.length - FIRST <= cols) FIRST = items.length;
    (open ? items : items.slice(0, FIRST)).forEach(function(v){ g.appendChild(atCard(v)); });
    if (items.length > FIRST) {
      var b = mk("button", "btn sm at-more", open ? "Show fewer" : "Show all " + items.length + " in " + c[1]); b.type = "button";
      b.setAttribute("aria-expanded", open ? "true" : "false"); b.setAttribute("data-cat-more", c[0]);
      b.addEventListener("click", function(){
        AT.open[c[0]] = !open; atRender();
        var nb = $('[data-cat-more="' + c[0] + '"]', atlasEl); if (nb) { nb.focus({ preventScroll: true }); if (open) nb.scrollIntoView({ block: "center" }); }
      });
      sec.appendChild(b);
    }
  });
}
/* how many cards fit across a grid as it is laid out now (three if it isn't laid out yet) */
function atCols(grid){
  var t = getComputedStyle(grid).gridTemplateColumns, n = t && t !== "none" ? t.split(" ").filter(Boolean).length : 0;
  return n || 3;
}
function atTimeline(body, list){
  var a = ATLAS, ev = [], now = new Date();
  list.forEach(function(v){
    (v.f || []).forEach(function(f){ ev.push({ t: new Date(f[1], 6, 1), y: f[1], when: String(f[1]), k: "renamed", v: v, txt: f[0] + " → " + v.n }); });
    if (v.r && (v.es === "retired" || v.es === "retiring")) { var d = atDate(v.r); ev.push({ t: d, y: d.getFullYear(), when: atFmt(v.r), k: d < now ? "retired" : "retiring", v: v, txt: v.n + (v.to ? " → " + a.byId[v.to].n : "") }); }
  });
  if (!ev.length) { body.appendChild(mk("p", "muted at-empty", "None of these services have a rename or retirement on record. Try another filter.")); return; }
  ev.sort(function(x, y){ return x.t - y.t; });
  var legend = mk("div", "tl-legend");
  [["renamed", "Renamed"], ["retired", "Retired"], ["retiring", "Retirement planned"]].forEach(function(l){ var s = mk("span", "tl-k k-" + l[0]); s.appendChild(mk("i")); s.appendChild(document.createTextNode(l[1])); legend.appendChild(s); });
  body.appendChild(legend);
  var tl = mk("div", "at-tl"), year = null, ul = null, todayShown = false;
  ev.forEach(function(e){
    if (!todayShown && e.t > now) { todayShown = true; var td = mk("div", "tl-today"); td.appendChild(mk("span", null, "Today · " + MONTHS[now.getMonth()] + " " + now.getFullYear())); tl.appendChild(td); year = null; }
    if (e.y !== year) { year = e.y; var yh = mk("div", "tl-year"); yh.appendChild(mk("h3", null, String(year))); ul = mk("ul", "tl-list"); yh.appendChild(ul); tl.appendChild(yh); }
    var li = mk("li", "tl-ev k-" + e.k + (e.when === String(e.y) ? " same-year" : "")), btn = mk("button", "tl-btn"); btn.type = "button"; btn.setAttribute("data-id", e.v.id);
    btn.appendChild(mk("span", "tl-when", e.when)); btn.appendChild(mk("span", "tl-kind", e.k === "renamed" ? "Renamed" : e.k === "retired" ? "Retired" : "Retiring"));
    var txw = mk("span", "tl-txt"); txw.appendChild(atIcon(e.v, "sm")); txw.appendChild(mk("span", null, e.txt)); btn.appendChild(txw); li.appendChild(btn); ul.appendChild(li);
  });
  if (!todayShown) { var td2 = mk("div", "tl-today"); td2.appendChild(mk("span", null, "Today · " + MONTHS[now.getMonth()] + " " + now.getFullYear())); tl.appendChild(td2); }
  body.appendChild(tl);
}
function atFamilies(){
  var a = ATLAS, seen = {}, fams = [];
  a.services.forEach(function(v){
    if (seen[v.id] || (!v.to && !v.preds.length && !(v.f && v.f.length))) return;
    var comp = [], stack = [v.id];
    while (stack.length) { var id = stack.pop(); if (seen[id]) continue; seen[id] = true; var s = a.byId[id]; comp.push(s); if (s.to) stack.push(s.to); s.preds.forEach(function(p){ stack.push(p); }); }
    var depth = {}; function dep(s){ if (depth[s.id] != null) return depth[s.id]; depth[s.id] = 0; var d = 0; s.preds.forEach(function(p){ d = Math.max(d, dep(a.byId[p]) + 1); }); depth[s.id] = d; return d; }
    comp.forEach(dep);
    var heads = comp.filter(function(s){ return !s.to; }), head = heads.filter(function(s){ return s.es === "ga"; })[0] || heads[0] || comp[0];
    fams.push({ head: head, nodes: comp, depth: depth });
  });
  fams.sort(function(x, y){ return x.head.n.localeCompare(y.head.n); });
  return fams;
}
function atNode(s, here){
  var n = mk("button", "lin-node st-" + s.es + (here ? " here" : "")), tx = mk("span", "lin-tx"); n.type = "button"; n.setAttribute("data-id", s.id);
  n.appendChild(atIcon(s, "sm"));
  (s.f || []).forEach(function(f){ tx.appendChild(mk("span", "lin-was", "was " + f[0] + " · until " + f[1])); });
  tx.appendChild(mk("b", null, s.n));
  tx.appendChild(mk("span", "lin-meta", ST_LABEL[s.es] + (s.r ? " · " + atFmt(s.r) : "")));
  n.appendChild(tx); return n;
}
function atLineage(body, list){
  var ok = {}; list.forEach(function(v){ ok[v.id] = true; });
  var fams = atFamilies().filter(function(f){ return f.nodes.some(function(s){ return ok[s.id]; }); });
  if (!fams.length) { body.appendChild(mk("p", "muted at-empty", "None of these services have recorded renames or successors. Try another filter.")); return; }
  body.appendChild(mk("p", "small muted", fams.length + " families · older services at the top, successors below. Tap any service for details."));
  var grid = mk("div", "fam-list");
  fams.forEach(function(f){
    var card = mk("div", "fam"); card.style.setProperty("--cc", atColor(f.head.c));
    var hd = mk("div", "fam-h"), hdt = mk("span", "fam-ht"); hd.appendChild(atIcon(f.head)); hdt.appendChild(mk("span", "svc-cat", ATLAS.catName[f.head.c])); hdt.appendChild(mk("b", null, f.head.n)); hd.appendChild(hdt); card.appendChild(hd);
    var chain = mk("ol", "lin-chain"), max = 0;
    f.nodes.forEach(function(s){ max = Math.max(max, f.depth[s.id]); });
    for (var d = 0; d <= max; d++) {
      var col = mk("li", "lin-step");
      f.nodes.filter(function(s){ return f.depth[s.id] === d; }).sort(function(x, y){ return x.n.localeCompare(y.n); }).forEach(function(s){ col.appendChild(atNode(s, s === f.head && f.nodes.length > 1)); });
      chain.appendChild(col);
    }
    card.appendChild(chain); grid.appendChild(card);
  });
  body.appendChild(grid);
}
function atOpen(id){
  var a = ATLAS, v = a.byId[id], sw = $(".at-sheet-wrap", atlasEl), sh = $(".at-sheet", atlasEl);
  if (!v) { atClose(true); return; }
  sh.innerHTML = ""; sh.style.setProperty("--cc", atColor(v.c));
  var top = mk("div", "sh-top"); top.appendChild(mk("span", "svc-cat", a.catName[v.c]));
  var x = mk("button", "sh-x"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.textContent = "×"; x.addEventListener("click", function(){ atClose(); }); top.appendChild(x);
  sh.appendChild(top);
  var tr = mk("div", "sh-title"), h = mk("h2", null, v.n); h.id = "at-sh-title"; sh.removeAttribute("aria-label"); sh.setAttribute("aria-labelledby", "at-sh-title"); tr.appendChild(atIcon(v, "lg")); tr.appendChild(h); sh.appendChild(tr);
  var bd = mk("div", "sh-badges"); bd.appendChild(atBadge(v.es));
  if (v.r) bd.appendChild(mk("span", "sh-date", (v.es === "retired" ? "Retired " : "Retiring ") + atFmt(v.r)));
  v.ex.forEach(function(sl){ var g = guideBySlug(sl); if (!g) return; var ea = mk("a", "sh-exam", g.code); ea.href = "#" + sl; ea.title = "Open the " + g.code + " guide"; bd.appendChild(ea); });
  sh.appendChild(bd);
  sh.appendChild(mk("p", "sh-d", v.d));
  if (v.u) { var uc = mk("p", "sh-use"); uc.appendChild(mk("b", null, "Use it when ")); uc.appendChild(document.createTextNode(v.u)); sh.appendChild(uc); }
  if (v.note) sh.appendChild(mk("p", "sh-note", v.note));
  // lineage: predecessors (by level) -> this service (with former names) -> successors
  var levels = [], cur = v.preds.slice(), guard = 0;
  while (cur.length && guard++ < 6) { levels.unshift(cur.map(function(p){ return a.byId[p]; })); var nx = []; cur.forEach(function(p){ a.byId[p].preds.forEach(function(q){ nx.push(q); }); }); cur = nx; }
  var succ = [], s = v; guard = 0; while (s.to && guard++ < 6) { s = a.byId[s.to]; succ.push(s); }
  sh.appendChild(mk("h3", "sh-h", "Lineage"));
  if (!levels.length && !succ.length && !(v.f && v.f.length)) sh.appendChild(mk("p", "muted sh-none", "No renames or successor on record: this service has kept its name."));
  else {
    var chain = mk("ol", "lin-chain sheet-chain");
    levels.forEach(function(lv){ var li = mk("li", "lin-step"); lv.forEach(function(p){ li.appendChild(atNode(p)); }); chain.appendChild(li); });
    var me = mk("li", "lin-step"); me.appendChild(atNode(v, true)); chain.appendChild(me);
    succ.forEach(function(n){ var li = mk("li", "lin-step"); li.appendChild(atNode(n)); chain.appendChild(li); });
    sh.appendChild(chain);
  }
  var row = mk("div", "row sh-links");
  var l1 = mk("a", "btn", "Search Microsoft Learn ↗"); l1.href = "https://learn.microsoft.com/en-us/search/?terms=" + encodeURIComponent(v.n); l1.target = "_blank"; l1.rel = "noopener"; row.appendChild(l1);
  var l2 = mk("a", "btn ghost", "Azure Updates ↗"); l2.href = "https://azure.microsoft.com/updates/"; l2.target = "_blank"; l2.rel = "noopener"; row.appendChild(l2);
  sh.appendChild(row);
  sh.addEventListener("click", function(e){ var n = e.target.closest && e.target.closest(".lin-node[data-id]"); if (n && n.getAttribute("data-id") !== id) location.hash = "services-" + n.getAttribute("data-id"); });
  var wasHidden = sw.hidden; sw.hidden = false; document.body.classList.add("sheet-open");
  if (wasHidden) atlasLastId = atlasLastId || id;
  sh.scrollTop = 0; sh.focus({ preventScroll: true });
}
function atClose(fromRoute){
  var sw = $(".at-sheet-wrap", atlasEl); if (!sw || sw.hidden) return;
  sw.hidden = true; document.body.classList.remove("sheet-open");
  if (fromRoute !== true && atlasReturn) { var ret = atlasReturn; atlasReturn = null; pendingY = atlasReturnY; location.hash = ret; return; }
  if (fromRoute !== true && /^services-/.test(rawHash())) location.hash = "services";
  var back = atlasLastId && atlasEl.querySelector('.at-body [data-id="' + atlasLastId + '"]'); if (back) back.focus({ preventScroll: true });
}
/* the same loading screen as a guide: pulsing tiles, title and the sliding bar along the top */
function atlasLoading(failed){
  atlasEl.innerHTML = "";
  var box = mk("div", "loading-box" + (failed ? " failed" : "")); box.setAttribute("aria-live", "polite");
  var spin = mk("div", "ld-spin"); spin.setAttribute("aria-hidden", "true"); for (var i = 0; i < 4; i++) spin.appendChild(mk("i"));
  box.appendChild(spin);
  box.appendChild(mk("p", "eyebrow", "Azure services atlas"));
  box.appendChild(mk("h2", null, failed ? "The atlas didn't load" : "Loading the atlas…"));
  box.appendChild(mk("p", "muted", failed ? "Check your connection and try again." : "This takes a moment the first time."));
  atlasEl.appendChild(box);
  document.body.classList.toggle("is-loading", !failed);
  return box;
}
function showAtlas(svc, exam){
  if (exam != null) AT.ex = exam;
  if (!ATLAS) {
    atlasLoading(false);
    loadAtlas().then(function(){ if (current === "services") { document.body.classList.remove("is-loading"); atBuild(); atRender(); if (svc) atOpen(svc); } })["catch"](function(){
      if (current !== "services") return;
      var box = atlasLoading(true), row = mk("div", "row"), b = mk("button", "btn primary", "Try again"), home = mk("a", "btn", "All study guides");
      b.type = "button"; b.addEventListener("click", function(){ showAtlas(svc, exam); }); home.href = "#guides";
      row.appendChild(b); row.appendChild(home); box.appendChild(row);
    });
    return;
  }
  if (!atlasBuilt) atBuild();
  atRender();
  if (svc) atOpen(svc); else atClose(true);
}
document.addEventListener("keydown", function(e){
  if (current !== "services" || e.key !== "Escape") return;
  var sw = $(".at-sheet-wrap", atlasEl); if (sw && !sw.hidden) { e.preventDefault(); atClose(); }
});
if (SVC_N) { var gsn = $("#g-svcn"); if (gsn) gsn.textContent = SVC_N; }

/* ================= guide overview: Azure services for this exam ================= */
function paintGuideServices(){
  var sec = $("#gsvc"); if (!sec || !G) return; var slug = G.slug, code = G.code;
  loadAtlas().then(function(a){
    if (!G || G.slug !== slug) return;
    var ids = (a.exams || {})[slug] || []; sec.hidden = !ids.length; if (!ids.length) return;
    var LIM = 6, open = sec.getAttribute("data-open") === slug;
    $("#gsvc-h").textContent = "Azure services for " + code;
    $("#gsvc-sub").textContent = ids.length + " services this exam expects you to recognize, most central first. Tap one for its lineage in the atlas.";
    $("#gsvc-all").href = "#services-exam-" + slug;
    var grid = $("#gsvc-grid"); grid.innerHTML = "";
    ids.forEach(function(id, i){
      var v = a.byId[id], c = mk("a", "gsv"); c.href = "#services-" + id; c.style.setProperty("--cc", atColor(v.c)); if (!open && i >= LIM) c.hidden = true;
      var hd = mk("span", "gsv-h"), t = mk("span", "gsv-t"), meta = mk("span", "svc-top");
      hd.appendChild(atIcon(v)); t.appendChild(mk("b", null, v.n));
      meta.appendChild(atBadge(v.es)); meta.appendChild(mk("span", "svc-cat", a.catName[v.c])); t.appendChild(meta); hd.appendChild(t); c.appendChild(hd);
      c.appendChild(mk("span", "gsv-d", v.d));
      var u = mk("span", "gsv-u"); u.appendChild(mk("b", null, "Use it when ")); u.appendChild(document.createTextNode(v.u)); c.appendChild(u);
      grid.appendChild(c);
    });
    var more = $("#gsvc-more"); more.hidden = ids.length <= LIM;
    more.textContent = open ? "Show fewer" : "Show all " + ids.length + " services";
    more.onclick = function(){ sec.setAttribute("data-open", open ? "" : slug); paintGuideServices(); if (open) sec.scrollIntoView({ block: "start" }); };
  })["catch"](function(){ sec.hidden = true; });
}

