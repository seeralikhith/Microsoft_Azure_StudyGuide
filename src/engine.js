(function(){
"use strict";
/* ================= helpers ================= */
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var store = {
  get: function(k, d){ try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function(k, v){ try { if (v === null || v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var narrow = window.matchMedia ? window.matchMedia("(max-width: 56.25em)") : { matches: false };
function mk(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function smooth(){ return reduceMotion ? "auto" : "smooth"; }
function has(o, k){ return Object.prototype.hasOwnProperty.call(o, k); }
function instant(fn){ var root = document.documentElement, st = root.style, prev = st.scrollBehavior; st.scrollBehavior = "auto"; void getComputedStyle(root).scrollBehavior; try { fn(); } finally { st.scrollBehavior = prev; } }
function toTop(){ instant(function(){ window.scrollTo({ top: 0, left: 0 }); }); }
function toSet(arr){ var o = {}; (Array.isArray(arr) ? arr : []).forEach(function(k){ o[k] = true; }); return o; }
function midW(r){ var m = String(r).match(/(\d+)\D+(\d+)/); return m ? (parseInt(m[1], 10) + parseInt(m[2], 10)) / 2 : 1; }

/* ================= catalogue ================= */
var READY = /*@READY@*/["dp-900"];
var COUNTS = /*@COUNTS@*/{};
var SG_URL = "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/";
var ASSOC_FACTS = [["700", "score needed to pass, on a 1–1,000 scale"], ["~100 min", "typical answering time; confirm when you book"], ["Case studies", "associate exams can include scenario-based case studies"], ["Renew yearly", "free online renewal assessment on Microsoft Learn"]];
var GUIDES = [
 { slug: "az-900", key: "az900", code: "AZ-900", level: "Fundamentals", title: "Microsoft Azure Fundamentals", cert: "Microsoft Certified: Azure Fundamentals", role: "For anyone starting with cloud concepts and Microsoft Azure.", asOf: "July 20, 2026", tags: ["Cloud concepts", "Azure services", "Governance"],
   audience: "You're starting an Azure career and want to show foundational knowledge of cloud concepts and Azure: architecture, core compute, networking and storage services, and the tools for securing, governing and managing Azure. Some IT experience helps.",
   why: "Start with AZ-900. It covers cloud concepts and the core Azure services, security and governance that every other Azure exam assumes.",
   facts: [["700", "score needed to pass, on a 1–1,000 scale"], ["~45 min", "typical answering time; confirm when you book"], ["No labs", "multiple choice, matching, yes/no and drag-and-drop items"], ["No expiry", "Fundamentals certifications don't need renewing"]],
   sugg: ["Availability zone", "Resource group", "Management group", "Azure Policy", "RBAC", "Conditional Access", "ExpressRoute", "Storage tiers", "Pricing calculator", "Azure Advisor"],
   domains: [
     { n: "Describe cloud concepts", short: "Cloud concepts", w: "25–30%", s: ["Describe cloud computing", "Describe the benefits of using cloud services", "Describe cloud service types"] },
     { n: "Describe Azure architecture and services", short: "Architecture and services", w: "35–40%", s: ["Describe the core architectural components of Azure", "Describe Azure compute and networking services", "Describe Azure storage services", "Describe Azure identity, access, and security"] },
     { n: "Describe Azure management and governance", short: "Management and governance", w: "30–35%", s: ["Describe cost management in Azure", "Describe features and tools in Azure for governance and compliance", "Describe features and tools for managing and deploying Azure resources", "Describe monitoring tools in Azure"] } ] },
 { slug: "dp-900", key: "dp900", code: "DP-900", level: "Fundamentals", title: "Microsoft Azure Data Fundamentals", cert: "Microsoft Certified: Azure Data Fundamentals", role: "For anyone starting out with data in the cloud.", asOf: "July 21, 2026", tags: ["Data concepts", "SQL basics", "Azure data services"],
   why: "Start with DP-900. It covers the core data concepts the other four exams assume.",
   facts: [["700", "score needed to pass, on a 1–1,000 scale"], ["~45 min", "typical answering time; confirm when you book"], ["No labs", "multiple choice, matching, yes/no and drag-and-drop items"], ["No expiry", "Fundamentals certifications don't need renewing"]],
   sugg: ["Parquet", "ACID", "Managed Instance", "Cosmos DB", "Archive", "Delta Lake", "Star schema", "Power BI", "KQL", "Normalization"],
   domains: [ { n: "Core data concepts", short: "Core concepts", w: "25–30%" }, { n: "Relational data on Azure", short: "Relational", w: "20–25%" }, { n: "Non-relational data on Azure", short: "Non-relational", w: "15–20%" }, { n: "Analytics workloads on Azure", short: "Analytics", w: "25–30%" } ] },
 { slug: "ai-901", key: "ai901", code: "AI-901", level: "Fundamentals", title: "Microsoft Azure AI Fundamentals", cert: "Microsoft Certified: Azure AI Fundamentals", role: "For beginners building generative AI, agents and AI apps with Microsoft Foundry.", asOf: "April 15, 2026", tags: ["Generative AI", "Agents", "Python"],
   audience: "You're at the start of a career in AI solution development. You understand AI concepts and Azure resources, and you can write basic Python and work with REST APIs, SDKs and CLIs to build lightweight AI apps in Microsoft Foundry.",
   why: "AI-901 fits. It's the Azure AI Fundamentals exam (it replaced AI-900): AI concepts plus hands-on generative AI, agents, speech, vision and information extraction with Microsoft Foundry.",
   facts: [["700", "score needed to pass, on a 1–1,000 scale"], ["Replaces AI-900", "retired June 30, 2026; same Azure AI Fundamentals certification"], ["Python", "basic Python, REST APIs and SDKs are expected"], ["No expiry", "Fundamentals certifications don't need renewing"]],
   sugg: ["Responsible AI", "Token", "Temperature", "System prompt", "Agent", "Content Understanding", "Speech", "Multimodal", "Model catalog", "Deployment"],
   domains: [
     { n: "Identify AI concepts and capabilities", short: "AI concepts", w: "40–45%", s: ["Describe principles of responsible AI", "Identify AI model components and configurations", "Identify AI workloads"] },
     { n: "Implement AI solutions by using Microsoft Foundry", short: "Foundry solutions", w: "55–60%", s: ["Implement generative AI apps and agents by using Foundry", "Implement AI solutions for text and speech by using Foundry", "Implement AI solutions with computer vision and image-generation capabilities by using Foundry", "Implement AI solutions for information extraction by using Foundry"] } ] },
 { slug: "pl-300", key: "pl300", code: "PL-300", level: "Associate", title: "Microsoft Power BI Data Analyst", cert: "Microsoft Certified: Power BI Data Analyst Associate", role: "For analysts who turn data into Power BI reports and dashboards.", asOf: "April 20, 2026", tags: ["Power Query", "DAX", "Power BI"],
   audience: "You turn data into business insight with clear visuals and help others analyze data for themselves. You work with business stakeholders, analytics engineers and data engineers, and you're expected to be comfortable with Power Query and DAX.",
   why: "PL-300 fits. It's the Power BI Data Analyst exam: preparing, modeling and visualizing data, then managing and securing Power BI.",
   facts: ASSOC_FACTS, sugg: ["CALCULATE", "Storage mode", "Merge", "Unpivot", "Star schema", "Row-level security", "Bookmark", "Drillthrough", "Workspace roles", "Incremental refresh"],
   domains: [
     { n: "Prepare the data", short: "Prepare", w: "25–30%", s: ["Get or connect to data", "Profile and clean the data", "Transform and load the data"] },
     { n: "Model the data", short: "Model", w: "25–30%", s: ["Design and implement a data model", "Create model calculations by using DAX", "Optimize model performance"] },
     { n: "Visualize and analyze the data", short: "Visualize", w: "25–30%", s: ["Create reports", "Enhance reports for usability and storytelling", "Identify patterns and trends"] },
     { n: "Manage and secure Power BI", short: "Manage", w: "15–20%", s: ["Create and manage workspaces and assets", "Secure and govern Power BI items"] } ] },
 { slug: "dp-600", key: "dp600", code: "DP-600", level: "Associate", title: "Implementing Analytics Solutions Using Microsoft Fabric", cert: "Microsoft Certified: Fabric Analytics Engineer Associate", role: "For analytics engineers who prepare data and build semantic models in Fabric.", asOf: "October 19, 2026", tags: ["SQL", "KQL", "DAX"],
   audience: "You build and manage analytics assets such as semantic models, warehouses and lakehouses: preparing and enriching data, securing and maintaining those assets, and managing semantic models. You work with architects, analysts, engineers and administrators, and query data with SQL, KQL and DAX.",
   why: "DP-600 fits. It's for analytics engineers who prepare data and build semantic models, warehouses and lakehouses in Microsoft Fabric.",
   facts: ASSOC_FACTS, sugg: ["Direct Lake", "Lakehouse", "Warehouse", "Shortcut", "Deployment pipeline", "Dataflow Gen2", "V-Order", "KQL", "Calculation group", "XMLA"],
   domains: [
     { n: "Maintain a data analytics solution", short: "Maintain", w: "25–30%", s: ["Implement security and governance", "Maintain the analytics development lifecycle"] },
     { n: "Prepare data", short: "Prepare", w: "45–50%", s: ["Get data", "Transform data", "Query and analyze data"] },
     { n: "Implement and manage semantic models", short: "Semantic models", w: "25–30%", s: ["Design and build semantic models", "Optimize enterprise-scale semantic models"] } ] },
 { slug: "dp-700", key: "dp700", code: "DP-700", level: "Associate", title: "Implementing Data Engineering Solutions Using Microsoft Fabric", cert: "Microsoft Certified: Fabric Data Engineer Associate", role: "For data engineers who build and run ingestion pipelines in Fabric.", asOf: null, tags: ["SQL", "PySpark", "KQL"],
   audience: "You know data loading patterns, data architectures and orchestration. You ingest and transform data, secure and manage an analytics solution, and monitor and optimize it, working with analytics engineers, architects, analysts and administrators. You should be comfortable with SQL, PySpark and KQL.",
   why: "DP-700 fits. It's for data engineers: loading patterns, batch and streaming ingestion, orchestration and monitoring in Microsoft Fabric.",
   facts: ASSOC_FACTS, sugg: ["Pipeline", "Notebook", "Eventstream", "Mirroring", "SCD Type 2", "OPTIMIZE", "Capacity Metrics", "Workspace roles", "Spark pool", "KQL"],
   domains: [
     { n: "Implement and manage an analytics solution", short: "Implement and manage", w: "30–35%", s: ["Configure Microsoft Fabric workspace settings", "Implement lifecycle management in Fabric", "Configure security and governance", "Orchestrate processes"] },
     { n: "Ingest and transform data", short: "Ingest and transform", w: "30–35%", s: ["Design and implement loading patterns", "Ingest and transform batch data", "Ingest and transform streaming data"] },
     { n: "Monitor and optimize an analytics solution", short: "Monitor and optimize", w: "30–35%", s: ["Monitor Fabric items", "Identify and resolve errors", "Optimize performance"] } ] },
 { slug: "dp-750", key: "dp750", code: "DP-750", level: "Associate", title: "Implementing Data Engineering Solutions Using Azure Databricks", cert: "Microsoft Certified: Azure Databricks Data Engineer Associate", role: "For data engineers building governed pipelines on Azure Databricks and Unity Catalog.", asOf: "March 11, 2026", tags: ["PySpark", "SQL", "Unity Catalog"],
   audience: "You integrate and model data, build optimized pipelines and troubleshoot workloads on Azure Databricks. You know SQL and Python, use Git and a development lifecycle, and are familiar with Microsoft Entra, Azure Data Factory and Azure Monitor.",
   why: "DP-750 fits. It's for data engineers on Azure Databricks: Unity Catalog security and governance, ingestion and transformation, Lakeflow pipelines and jobs, and operations.",
   facts: ASSOC_FACTS, sugg: ["Unity Catalog", "Auto Loader", "Liquid clustering", "Row filter", "Delta Sharing", "Lakeflow Jobs", "Asset Bundles", "Expectations", "Photon", "Serverless"],
   domains: [
     { n: "Set up and configure an Azure Databricks environment", short: "Set up", w: "15–20%", s: ["Select and configure compute in a workspace", "Create and organize objects in Unity Catalog"] },
     { n: "Secure and govern Unity Catalog objects", short: "Secure and govern", w: "15–20%", s: ["Secure Unity Catalog objects", "Govern Unity Catalog objects"] },
     { n: "Prepare and process data", short: "Prepare and process", w: "30–35%", s: ["Design and implement data modeling in Unity Catalog", "Ingest data into Unity Catalog", "Cleanse, transform, and load data into Unity Catalog", "Implement and manage data quality constraints in Unity Catalog"] },
     { n: "Deploy and maintain data pipelines and workloads", short: "Deploy and maintain", w: "30–35%", s: ["Design and implement data pipelines", "Implement Lakeflow Jobs", "Implement development lifecycle processes in Azure Databricks", "Monitor, troubleshoot, and optimize workloads in Azure Databricks"] } ] },
 { slug: "dp-300", key: "dp300", code: "DP-300", level: "Associate", title: "Administering Microsoft Azure SQL Solutions", cert: "Microsoft Certified: Azure Database Administrator Associate", role: "For database administrators running Azure SQL and SQL Server in the cloud and hybrid.", asOf: "October 27, 2026", tags: ["T-SQL", "HA/DR", "Performance tuning"],
   audience: "You manage cloud and on-premises databases built on Azure SQL services and SQL Server: availability, security and performance, plus migrations between on-premises and Azure. You know Azure SQL Database, Azure SQL Managed Instance, SQL Server on Azure VMs and T-SQL.",
   why: "DP-300 fits. It's the Azure database administrator exam: deploying, securing, monitoring, automating and protecting Azure SQL and SQL Server.",
   facts: ASSOC_FACTS, sugg: ["Failover group", "Query Store", "Always Encrypted", "TDE", "Elastic job", "Point-in-time restore", "Log shipping", "DMV", "Index maintenance", "Migration"],
   domains: [
     { n: "Plan and implement data platform resources", short: "Platform", w: "15–20%", s: ["Plan and deploy Azure SQL solutions", "Configure resources for scale and performance", "Plan and implement a migration strategy"] },
     { n: "Implement a secure environment", short: "Security", w: "20–25%", s: ["Configure database authentication and authorization", "Implement security for data at rest and data in transit", "Implement compliance controls for sensitive data"] },
     { n: "Monitor, configure, and optimize database resources", short: "Monitor and optimize", w: "20–25%", s: ["Monitor resource activity and performance", "Monitor and optimize query performance", "Configure database solutions for optimal performance"] },
     { n: "Configure and manage automation of tasks", short: "Automation", w: "15–20%", s: ["Create and manage SQL Server Agent jobs", "Automate deployment of database resources", "Create and manage database tasks in Azure"] },
     { n: "Plan and configure a high availability and disaster recovery (HA/DR) environment", short: "HA/DR", w: "20–25%", s: ["Plan an HA/DR strategy for database solutions", "Plan and perform backup and restore of a database", "Configure HA/DR for database solutions"] } ] },
 { slug: "dp-800", key: "dp800", code: "DP-800", level: "Associate", title: "Developing AI-Enabled Database Solutions", cert: "Microsoft Certified: SQL AI Developer Associate", role: "For developers who build AI features into SQL Server, Azure SQL and Fabric databases.", asOf: "March 12, 2026", tags: ["T-SQL", "Vectors and embeddings", "CI/CD"],
   audience: "You design and build AI-enabled database solutions on SQL Server, Azure SQL and SQL databases in Microsoft Fabric. You write T-SQL, use GitHub CI/CD and AI-assisted development tools, and understand embeddings, vectors and models. You work with app developers, DBAs, architects, AI engineers and security teams.",
   why: "DP-800 fits. It's for developers adding AI to SQL databases with T-SQL, embeddings, intelligent search and retrieval-augmented generation (RAG).",
   facts: ASSOC_FACTS, sugg: ["VECTOR", "Embedding", "RAG", "JSON", "Columnstore", "Always Encrypted", "SQL Database Projects", "Query Store", "Hybrid search", "Copilot"],
   domains: [
     { n: "Design and develop database solutions", short: "Develop", w: "35–40%", s: ["Design and implement database objects", "Implement programmability objects", "Write advanced T-SQL code", "Design and implement SQL solutions by using AI-assisted tools"] },
     { n: "Secure, optimize, and deploy database solutions", short: "Secure and deploy", w: "35–40%", s: ["Implement data security and compliance", "Optimize database performance", "Implement CI/CD by using SQL Database Projects", "Integrate SQL solutions with Azure services"] },
     { n: "Implement AI capabilities in database solutions", short: "AI capabilities", w: "25–30%", s: ["Design and implement models and embeddings", "Design and implement intelligent search", "Design and implement retrieval-augmented generation (RAG)"] } ] }
];
GUIDES.forEach(function(g){ g.status = READY.indexOf(g.slug) >= 0 ? "ready" : "soon"; g.counts = COUNTS[g.slug] || { obj: 0, cards: 0, qs: 0 }; });
function guideBySlug(s){ for (var i = 0; i < GUIDES.length; i++) if (GUIDES[i].slug === s) return GUIDES[i]; return null; }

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

function loadGuide(slug){
  if (DATA[slug]) return Promise.resolve(DATA[slug]);
  return fetch("guides/" + slug + ".json", { cache: "no-cache" }).then(function(r){
    if (!r.ok) throw new Error("the server answered " + r.status);
    return r.json();
  }).then(function(d){ DATA[slug] = d; return d; });
}

function activate(slug){
  var g = guideBySlug(slug), d = DATA[slug];
  G = g; CARDS = d.cards; QS = d.qs;
  got = toSet(gget("got", [])); known = toSet(gget("known", [])); planDone = toSet(gget("plan", []));
  qlast = gget("qlast", {}); if (!qlast || typeof qlast !== "object" || Array.isArray(qlast)) qlast = {};
  best = gget("best", null); if (typeof best !== "number") best = null;
  QZ = loadAttempt(); qzScreen = "setup";
  store.set("hub:last", slug);
  var crumb = $(".crumb"); crumb.textContent = g.code; crumb.setAttribute("href", vHref("home"));
  $$(".tab").forEach(function(t){ t.setAttribute("href", vHref(t.getAttribute("data-view"))); });
  $("#h-notes").href = vHref("notes"); $("#h-fc").href = vHref("flashcards"); $("#h-pr").href = vHref("practice");
  $("#notes-eyebrow").textContent = "Step 1 · Learn · " + g.code;
  article.innerHTML = d.notes; buildNotes();
  sheetBox.innerHTML = d.sheet; stackTables(sheetBox); planBox.innerHTML = d.plan; paintPlan();
  $(".tab[data-view=\"memory\"]").hidden = !d.memory; document.body.classList.toggle("has-memory", !!d.memory); buildMemory(d);
  var hm = $("#h-mem"); hm.hidden = !d.memory; hm.href = vHref("memory");
  $("#gsvc").removeAttribute("data-open"); paintGuideServices();
  if (typeof fitChrome === "function") queueFit();  // tab count may have changed (DP-900 has seven)
  buildChips();
  FC.d = 0; FC.hide = false; $("#fc-hide").checked = false; fcChips(); fcNewRound();
  $("#full-text").textContent = "All " + QS.length + " questions, shuffled. About " + Math.max(10, Math.round(QS.length / 2)) + " minutes. Your best score is saved.";
  qzView("setup"); paintSetup();
  buildSearchIndex(); closeSearch();
  paintOverviewStatic();
  resetIdle();
  currentKey = null;
}

/* ================= routing ================= */
var GVIEWS = ["notes", "flashcards", "memory", "practice", "cheatsheet", "plan"];
var LEGACY = { home: "home", notes: "notes", flashcards: "flashcards", practice: "practice", cheatsheet: "cheatsheet", plan: "plan" };
var TARGET_RE = /^(o-\d+-\d+|d\d+)$/;
function parseHash(h){
  if (!h || h === "guides") return { view: "guides" };
  if (h === "services") return { view: "services" };
  if (h.indexOf("services-exam-") === 0) return { view: "services", exam: h.slice(14) };
  if (h.indexOf("services-") === 0) return { view: "services", svc: h.slice(9) };
  if (has(LEGACY, h)) return { slug: "dp-900", view: LEGACY[h] };
  if (TARGET_RE.test(h)) return { slug: "dp-900", view: "notes", target: h };
  for (var i = 0; i < GUIDES.length; i++) {
    var g = GUIDES[i];
    if (h === g.slug) return { slug: g.slug, view: g.status === "ready" ? "home" : "exam" };
    if (h.indexOf(g.slug + "-") === 0) {
      if (g.status !== "ready") return { slug: g.slug, view: "exam" };
      var rest = h.slice(g.slug.length + 1);
      if (GVIEWS.indexOf(rest) >= 0) return { slug: g.slug, view: rest };
      if (TARGET_RE.test(rest)) return { slug: g.slug, view: "notes", target: rest };
      return { slug: g.slug, view: "home" };
    }
  }
  return { view: "guides" };
}
function rawHash(){ var h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) {} return h; }
var current = null, currentKey = null, pending = null;
function show(view, scrollTop, key){
  var changed = currentKey !== key;
  $$(".view").forEach(function(v){ v.hidden = v.getAttribute("data-view") !== view; });
  $$(".tab").forEach(function(t){ if (t.getAttribute("data-view") === view) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current"); });
  document.body.classList.toggle("hub", view === "guides" || view === "exam" || view === "loading" || view === "services");
  current = view; currentKey = key;
  if (view !== "services") document.body.classList.remove("sheet-open");
  if (chromeTop) fitChrome();  // the bottom bar may have just appeared: measure it now, not next frame
  if (scrollTop && changed) toTop();
}
var routeFrom = "", atlasReturn = null, atlasReturnY = 0, pendingY = null;
function route(scrollTop){
  var from = routeFrom; routeFrom = rawHash();
  var r = parseHash(rawHash());
  if (r.view === "guides") { closeSearch(); show("guides", scrollTop, "guides"); paintGuides(); return; }
  if (r.view === "services") {
    if (r.svc && current !== "services" && from && from.indexOf("services") !== 0) { atlasReturn = from; atlasReturnY = window.scrollY; }
    else if (!r.svc) atlasReturn = null;
    closeSearch(); show("services", scrollTop, "services"); showAtlas(r.svc, r.exam); return;
  }
  if (r.view === "exam") { closeSearch(); renderExam(r.slug); show("exam", scrollTop, "exam:" + r.slug); return; }
  var g = guideBySlug(r.slug);
  if (!G || G.slug !== g.slug) {
    if (!DATA[g.slug]) {
      showLoading(g, null); show("loading", true, "loading:" + g.slug);
      loadGuide(g.slug).then(function(){ var now = parseHash(rawHash()); if (now.slug === g.slug && now.view !== "exam") { activate(g.slug); route(true); } })
        ["catch"](function(err){ if (parseHash(rawHash()).slug === g.slug) showLoading(g, err); });
      return;
    }
    activate(g.slug);
  }
  if (r.view === "memory" && !DATA[G.slug].memory) r.view = "home";
  show(r.view, scrollTop, G.slug + ":" + r.view);
  if (r.view === "home") paintHome();
  if (r.view === "practice") {
    if (pending && pending.slug === G.slug) { var pm = pending.mode; pending = null; qzStartMode(pm); }
    else if (qzScreen === "setup") paintSetup();
  }
  if (pendingY != null) { var py = pendingY; pendingY = null; instant(function(){ window.scrollTo(0, py); }); }
  if (r.target) { var el = document.getElementById(r.target); if (el) { fitChrome(); instant(function(){ el.scrollIntoView({ block: "start" }); }); } }
}
function go(name){ if (rawHash() === name) route(true); else location.hash = name; }
window.addEventListener("hashchange", function(){ route(true); });
function showLoading(g, err){
  $("#ld-code").textContent = g.code + " study guide";
  $("#ld-title").textContent = err ? "This guide didn't load" : "Loading the " + g.code + " guide…";
  $("#ld-text").textContent = err ? "Check your connection and try again (" + (err.message || "unknown error") + ")." : "This takes a moment the first time.";
  $("#ld-actions").hidden = !err;
}
$("#ld-retry").addEventListener("click", function(){ route(true); });

/* ================= landing ================= */
function rawProgress(g){
  var gt = store.get(g.key + ":got", []), kn = store.get(g.key + ":known", []), bs = store.get(g.key + ":best", null), at = store.get(g.key + ":attempt", null), ql = store.get(g.key + ":qlast", {});
  var c = g.counts;
  return {
    obj: Math.min(Array.isArray(gt) ? gt.length : 0, c.obj || 999),
    known: Math.min(Array.isArray(kn) ? kn.length : 0, c.cards || 9999),
    best: typeof bs === "number" ? bs : null,
    att: at && Array.isArray(at.order) && Array.isArray(at.results) && at.results.length < at.order.length ? at : null,
    ans: ql && typeof ql === "object" ? Object.keys(ql).length : 0
  };
}
function hasProgress(p){ return p.obj > 0 || p.known > 0 || p.best != null || !!p.att || p.ans > 0; }
function progressText(g, p){
  var parts = [];
  if (p.obj) parts.push(p.obj + " of " + g.counts.obj + " objectives ticked");
  if (p.known) parts.push(p.known + " of " + g.counts.cards + " cards known");
  if (p.best != null) parts.push("best practice score " + p.best + "%");
  if (p.att) parts.push("a practice set waiting at question " + (p.att.results.length + 1) + " of " + p.att.order.length);
  else if (p.ans && p.best == null) parts.push(p.ans + " practice questions answered");
  var s = parts.join(", ");
  return s ? s.charAt(0).toUpperCase() + s.slice(1) + "." : "Not started yet.";
}
function weightBar(g, cls){
  var bar = mk("div", cls || "gbar"); bar.setAttribute("aria-hidden", "true");
  g.domains.forEach(function(d, i){ var s = mk("span"); s.setAttribute("data-d", i + 1); s.style.flex = String(midW(d.w)); bar.appendChild(s); });
  return bar;
}
function tagList(g){ var t = mk("div", "gtags"); g.tags.forEach(function(x){ t.appendChild(mk("span", null, x)); }); return t; }
function outlineNote(g){ return g.domains.length + " skill areas · " + (g.asOf ? "outline of " + g.asOf : "outline checked Nov 2026"); }
function guideTop(g){
  var top = mk("div", "gtop"), l = mk("div", "gtl");
  l.appendChild(mk("span", "gcode", g.code)); l.appendChild(mk("span", "lvl", g.level)); top.appendChild(l);
  top.appendChild(mk("span", "gstatus " + (g.status === "ready" ? "ready" : "soon"), g.status === "ready" ? "Guide ready" : "Guide coming soon"));
  return top;
}
function guideCard(g){
  var p = rawProgress(g), ready = g.status === "ready";
  var c = mk("article", "gcard feature"); c.id = "g-" + g.slug;
  var info = mk("div", "ginfo");
  info.appendChild(guideTop(g)); info.appendChild(mk("h3", null, g.title)); info.appendChild(mk("p", "grole", g.role));
  info.appendChild(weightBar(g)); info.appendChild(mk("p", "gmeta", outlineNote(g))); info.appendChild(tagList(g));
  var side = mk("div", "gside"), prog = mk("div", "gprog");
  [[ready ? p.obj + "/" + g.counts.obj : "–", "Objectives ticked"], [ready ? p.known + "/" + g.counts.cards : "–", "Cards known"], [ready && p.best != null ? p.best + "%" : "–", "Best score"]].forEach(function(x){
    var b = mk("div", "gstat"); b.appendChild(mk("b", null, x[0])); b.appendChild(mk("span", null, x[1])); prog.appendChild(b);
  });
  side.appendChild(prog);
  var row = mk("div", "row");
  if (ready) {
    var open = mk("a", "btn primary", hasProgress(p) ? "Continue the guide" : "Open the guide"); open.href = "#" + g.slug;
    var quiz = mk("a", "btn", "Quick 10-question quiz"); quiz.href = "#" + g.slug + "-practice"; quiz.setAttribute("data-qmode", "quick"); quiz.setAttribute("data-qslug", g.slug);
    row.appendChild(open); row.appendChild(quiz);
  } else {
    var see = mk("a", "btn primary", "See what's covered →"); see.href = "#" + g.slug;
    row.appendChild(see);
  }
  side.appendChild(row);
  c.appendChild(info); c.appendChild(side);
  return c;
}
function renderHub(){
  var fund = $("#g-fund"), assoc = $("#g-assoc"); fund.innerHTML = ""; assoc.innerHTML = "";
  GUIDES.forEach(function(g){ (g.level === "Fundamentals" ? fund : assoc).appendChild(guideCard(g)); });
}
function paintGuides(){
  renderHub();
  var last = guideBySlug(store.get("hub:last", "")), cand = null;
  if (last && last.status === "ready" && hasProgress(rawProgress(last))) cand = last;
  GUIDES.forEach(function(g){ if (!cand && g.status === "ready" && hasProgress(rawProgress(g))) cand = g; });
  if (cand) {
    $("#g-cont-title").textContent = "Continue " + cand.code;
    $("#g-cont-text").textContent = progressText(cand, rawProgress(cand));
    var b = $("#g-cont-btn"); b.textContent = "Continue studying"; b.href = "#" + cand.slug;
  } else {
    $("#g-cont-title").textContent = "New here? Start with AZ-900";
    $("#g-cont-text").textContent = "It covers the cloud basics behind every Azure exam. Prefer data or AI? DP-900 and AI-901 are Fundamentals exams too.";
    var b2 = $("#g-cont-btn"); b2.textContent = "Start AZ-900"; b2.href = "#az-900";
  }
  var picked = $("#pick .chip[aria-pressed='true']");
  if (picked) { var gc = document.getElementById("g-" + picked.getAttribute("data-pick")); if (gc) gc.classList.add("picked"); }
}
$$("#pick .chip").forEach(function(ch){
  ch.addEventListener("click", function(){
    var slug = ch.getAttribute("data-pick"), g = guideBySlug(slug);
    if (!g) return;
    $$("#pick .chip").forEach(function(o){ o.setAttribute("aria-pressed", o === ch ? "true" : "false"); });
    $$(".gcard").forEach(function(c){ c.classList.toggle("picked", c.id === "g-" + slug); });
    var why = $("#pick-why"); why.innerHTML = "";
    why.appendChild(document.createTextNode(g.why + " "));
    var a = mk("a", null, g.status === "ready" ? "Open the " + g.code + " guide →" : "See what " + g.code + " covers →"); a.href = "#" + g.slug;
    why.appendChild(a);
    var card = document.getElementById("g-" + slug);
    if (card) card.scrollIntoView({ behavior: smooth(), block: "nearest" });
  });
});
function renderExam(slug){
  var idx = -1; GUIDES.forEach(function(g, i){ if (g.slug === slug) idx = i; });
  var g = GUIDES[idx]; if (!g) return;
  $("#ex-code").textContent = g.code; $("#ex-level").textContent = g.level;
  $("#ex-title").textContent = g.title; $("#ex-role").textContent = g.role;
  $("#ex-asof").textContent = g.asOf ? "Skills outline as of " + g.asOf + ", from Microsoft's official study guide." : "Microsoft's study guide doesn't show an outline date for this exam; checked November 2026.";
  var bw = $("#ex-bar"); bw.innerHTML = ""; bw.appendChild(weightBar(g, "wbar"));
  var list = $("#ex-doms"); list.innerHTML = "";
  g.domains.forEach(function(d, i){
    var li = mk("li", "ex-dom"); li.setAttribute("data-d", i + 1);
    var h = mk("div", "ex-dom-h"); h.appendChild(mk("b", null, d.n)); h.appendChild(mk("span", null, d.w)); li.appendChild(h);
    if (d.s) { var ul = mk("ul"); d.s.forEach(function(s){ ul.appendChild(mk("li", null, s)); }); li.appendChild(ul); }
    list.appendChild(li);
  });
  var kv = $("#ex-kv"); kv.innerHTML = "";
  [["Certification", g.cert], ["Level", g.level], ["Passing score", "700 out of 1,000"], ["Renewal", g.level === "Fundamentals" ? "Doesn't expire" : "Yearly, with a free online assessment"]].forEach(function(p){
    var row = mk("div"); row.appendChild(mk("dt", null, p[0])); row.appendChild(mk("dd", null, p[1])); kv.appendChild(row);
  });
  $("#ex-aud").textContent = g.audience || "";
  var tg = $("#ex-tags"); tg.innerHTML = ""; tg.appendChild(tagList(g));
  var sg = $("#ex-sg"); sg.href = SG_URL + g.slug; sg.querySelector("b").textContent = g.code + " study guide on Microsoft Learn";
  var nav = $("#ex-nav"); nav.innerHTML = "";
  var prev = GUIDES[idx - 1], next = GUIDES[idx + 1];
  var pa = mk("a", "nextlink", prev ? "← " + prev.code : "← All study guides"); pa.href = prev ? "#" + prev.slug : "#guides";
  var na = mk("a", "nextlink", next ? next.code + " →" : "All study guides →"); na.href = next ? "#" + next.slug : "#guides";
  nav.appendChild(pa); nav.appendChild(na);
}

/* ================= overview ================= */
function paintOverviewStatic(){
  $("#ov-eyebrow").textContent = "Exam " + G.code + " · " + G.title;
  $("#ov-title").textContent = G.code + " Study Guide";
  var bar = $("#ov-wbar"); bar.innerHTML = "";
  G.domains.forEach(function(d, i){ var s = mk("span"); s.setAttribute("data-d", i + 1); s.style.flex = String(midW(d.w)); bar.appendChild(s); });
  var lg = $("#ov-legend"); lg.innerHTML = "";
  G.domains.forEach(function(d, i){ var li = mk("li"); li.setAttribute("data-d", i + 1); li.appendChild(mk("i")); li.appendChild(mk("span", null, d.n)); li.appendChild(mk("b", null, d.w)); lg.appendChild(li); });
  $("#ov-wnote").textContent = "Bar widths use the midpoint of each range. " + (G.asOf ? "Skills outline dated " + G.asOf + "." : "Microsoft's page shows no outline date; checked November 2026.");
  var f = $("#ov-facts"); f.innerHTML = "";
  G.facts.forEach(function(x){ var d = mk("div", "fact"); d.appendChild(mk("b", null, x[0])); d.appendChild(mk("span", null, x[1])); f.appendChild(d); });
}
function areaStats(d){
  var qs = QS.filter(function(q){ return q.d === d; }), ans = qs.filter(answered);
  var right = ans.filter(function(q){ return qlast[q.q] === 1; }).length;
  return { n: ans.length, right: right, pct: ans.length ? Math.round(right / ans.length * 100) : null };
}
function mini(text, frac){
  var w = mk("div", "mini"); w.appendChild(mk("span", null, text));
  var t = mk("div", "t"), f = mk("div", "f"); f.style.width = Math.round(frac * 100) + "%"; t.appendChild(f); w.appendChild(t);
  return w;
}
function paintAreas(){
  var box = $("#areas"); box.innerHTML = "";
  G.domains.forEach(function(dm, i){
    var d = i + 1;
    var ids = OBJ_IDS.filter(function(id){ return id.split(".")[0] === String(d); });
    var oDone = ids.filter(function(id){ return got[id]; }).length;
    var cards = CARDS.filter(function(c){ return c.d === d; }), cK = knownCount(cards);
    var st = areaStats(d);
    var row = mk("div", "area"); row.setAttribute("data-d", d);
    var nm = mk("div", "area-name"); nm.appendChild(mk("b", null, dm.n)); nm.appendChild(mk("span", null, dm.w + " of the exam")); row.appendChild(nm);
    row.appendChild(mini("Notes " + oDone + "/" + ids.length, ids.length ? oDone / ids.length : 0));
    row.appendChild(mini("Cards " + cK + "/" + cards.length, cards.length ? cK / cards.length : 0));
    row.appendChild(mini(st.n ? "Practice " + st.pct + "% right" : "Not practiced yet", st.n ? st.right / st.n : 0));
    var acts = mk("div", "acts");
    var a1 = mk("a", "btn sm", "Read"); a1.href = domHash(d);
    var a2 = mk("a", "btn sm", "Cards"); a2.href = vHref("flashcards"); a2.setAttribute("data-cards", d);
    var a3 = mk("a", "btn sm", "Quiz"); a3.href = vHref("practice"); a3.setAttribute("data-qmode", "d" + d);
    acts.appendChild(a1); acts.appendChild(a2); acts.appendChild(a3); row.appendChild(acts);
    box.appendChild(row);
  });
}
function computeNext(){
  if (inProgress()) return { title: "Finish your practice set", text: QZ.label + ": you're on question " + (QZ.results.length + 1) + " of " + QZ.order.length + ". Your answers so far are saved.", btn: "Resume practice", href: vHref("practice"), qmode: "resume" };
  var untick = OBJ_IDS.filter(function(id){ return !got[id]; });
  var nK = knownCount(), nAns = QS.filter(answered).length;
  if (untick.length === OBJ_IDS.length && !nK && !nAns) return { title: "Start with the basics", text: "Begin with " + objName(OBJ_IDS[0]) + ". Each objective takes about 10 to 15 minutes to read.", btn: "Start reading", href: objHash(OBJ_IDS[0]), alt: { label: "Or see what you already know", href: vHref("practice"), qmode: "quick" } };
  if (untick.length) {
    var last = gget("last", null), s = (last && untick.indexOf(last) >= 0) ? last : untick[0];
    return { title: "Continue with " + objName(s), text: (OBJ_IDS.length - untick.length) + " of " + OBJ_IDS.length + " objectives ticked. Read the key points, then tick “I can explain this” when it's clear.", btn: "Continue reading", href: objHash(s), alt: { label: "Review flashcards", href: vHref("flashcards") } };
  }
  var unknown = CARDS.length - nK;
  if (unknown > Math.round(CARDS.length * 0.25)) return { title: "Lock it in with flashcards", text: "You've ticked every objective. " + unknown + " cards aren't marked as known yet; aim for at least three quarters.", btn: "Study flashcards", href: vHref("flashcards"), alt: { label: "Practice questions", href: vHref("practice") } };
  if (best == null) return { title: "Take the full practice", text: "Answer all " + QS.length + " questions to see where you stand in each exam area.", btn: "Start full practice", href: vHref("practice"), qmode: "full" };
  var weak = null;
  G.domains.forEach(function(dm, i){ var st = areaStats(i + 1); if (st.n >= 3 && st.pct < 80 && (!weak || st.pct < weak.pct)) weak = { d: i + 1, pct: st.pct }; });
  if (weak) return { title: "Strengthen " + dLong(weak.d).toLowerCase(), text: "You're getting " + weak.pct + "% right in this area. Reread its key points, then practice it on its own.", btn: "Practice this area", href: vHref("practice"), qmode: "d" + weak.d, alt: { label: "Reread the notes", href: domHash(weak.d) } };
  if (best < 80) return { title: "Retake the full practice", text: "Your best score is " + best + "%. Aim for 80% or more before you book the exam.", btn: "Start full practice", href: vHref("practice"), qmode: "full" };
  return { title: "You look ready", text: "Best full practice score: " + best + "%. Skim the cheat sheet, try Microsoft's exam sandbox, then book the exam.", btn: "Open the cheat sheet", href: vHref("cheatsheet"), alt: { label: "Official resources", href: vHref("plan") } };
}
function setLink(a, label, href, qmode){ a.textContent = label; a.setAttribute("href", href); if (qmode) a.setAttribute("data-qmode", qmode); else a.removeAttribute("data-qmode"); }
function paintHome(){
  var nObj = OBJ_IDS.filter(function(id){ return got[id]; }).length;
  $("#h-obj").textContent = nObj; $("#h-obj-t").textContent = OBJ_IDS.length; $("#h-obj-bar").style.width = (OBJ_IDS.length ? nObj / OBJ_IDS.length * 100 : 0) + "%";
  var nK = knownCount();
  $("#h-cards").textContent = nK; $("#h-cards-t").textContent = CARDS.length; $("#h-cards-bar").style.width = (CARDS.length ? nK / CARDS.length * 100 : 0) + "%";
  var nAns = QS.filter(answered).length;
  $("#h-quiz").textContent = best != null ? "Best full practice score: " + best + "%" : (nAns ? nAns + " of " + QS.length + " questions tried" : "No questions answered yet");
  $("#h-quiz-bar").style.width = (best != null ? best : (QS.length ? nAns / QS.length * 100 : 0)) + "%";
  paintAreas();
  var n = computeNext();
  $("#next-title").textContent = n.title; $("#next-text").textContent = n.text;
  setLink($("#next-btn"), n.btn, n.href, n.qmode);
  var alt = $("#next-alt");
  if (n.alt) { alt.hidden = false; setLink(alt, n.alt.label, n.alt.href, n.alt.qmode); } else alt.hidden = true;
}

/* ================= notes ================= */
var notesModeSet = function(m){
  article.classList.toggle("quick", m === "quick");
  $$(".seg button").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-mode") === m ? "true" : "false"); });
  store.set("hub:mode", m);
};
$$(".seg button").forEach(function(b){ b.addEventListener("click", function(){ notesModeSet(b.getAttribute("data-mode")); }); });
notesModeSet(store.get("hub:mode", "full") === "quick" ? "quick" : "full");
var spy = null;
function buildNotes(){
  objs = $$(".obj", article);
  OBJ_IDS = objs.map(function(o){ return o.querySelector(".onum").textContent.trim(); });
  SHORT = {};
  objs.forEach(function(o, i){ var h = o.querySelector("h3").textContent.trim(); SHORT[OBJ_IDS[i]] = o.getAttribute("data-short") || h; });
  var toc = $("#toc-body"); toc.innerHTML = "";
  $$(".domain", article).forEach(function(dom){
    var d = dom.getAttribute("data-d"), wrap = mk("div", "toc-d"); wrap.setAttribute("data-d", d);
    var dh = mk("div", "toc-dh"), b = mk("button", null, dShort(parseInt(d, 10))); b.type = "button"; b.setAttribute("data-jump", "d" + d);
    var p = mk("span"); p.id = "toc-p" + d; dh.appendChild(b); dh.appendChild(p); wrap.appendChild(dh);
    var ul = mk("ul");
    $$(".obj", dom).forEach(function(o){
      var s = o.querySelector(".onum").textContent.trim(), li = mk("li"), bt = mk("button");
      li.setAttribute("data-toc-obj", s); bt.type = "button"; bt.setAttribute("data-jump", o.id);
      bt.appendChild(mk("b", null, s)); bt.appendChild(document.createTextNode(SHORT[s])); li.appendChild(bt); ul.appendChild(li);
    });
    wrap.appendChild(ul); toc.appendChild(wrap);
  });
  objs.forEach(function(o, i){
    var dom = o.closest(".domain"), d = dom.getAttribute("data-d");
    var foot = mk("div", "ofoot"), gl = o.querySelector(".gotit"); if (gl) foot.appendChild(gl);
    var next = objs[i + 1];
    if (next) {
      var a = mk("a", "nextlink", "Next: " + objName(OBJ_IDS[i + 1]) + " →"); a.href = objHash(OBJ_IDS[i + 1]);
      a.addEventListener("click", function(e){ e.preventDefault(); next.scrollIntoView({ behavior: smooth(), block: "start" }); });
      foot.appendChild(a);
    }
    o.appendChild(foot);
    if (!next || next.closest(".domain") !== dom) {
      var cta = mk("div", "dcta"), row = mk("div", "row"), q, c; cta.setAttribute("data-d", d);
      if (!next) { cta.appendChild(mk("p", null, "That's the whole outline. Ready for a full practice run?")); q = mk("a", "btn primary sm", "Start full practice"); q.href = vHref("practice"); q.setAttribute("data-qmode", "full"); }
      else { cta.appendChild(mk("p", null, "Finished domain " + d + "? Check what stuck before moving on.")); q = mk("a", "btn primary sm", "Quiz me on this area"); q.href = vHref("practice"); q.setAttribute("data-qmode", "d" + d); }
      c = mk("a", "btn sm", "Flashcards for this area"); c.href = vHref("flashcards"); c.setAttribute("data-cards", d);
      row.appendChild(q); row.appendChild(c); cta.appendChild(row); dom.appendChild(cta);
    }
  });
  var td = $("#toc-details"); if (td) td.open = !narrow.matches;
  if (spy) spy.disconnect();
  if ("IntersectionObserver" in window) {
    spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        var s = en.target.querySelector(".onum").textContent.trim();
        $$("[data-toc-obj]").forEach(function(li){ li.classList.toggle("current", li.getAttribute("data-toc-obj") === s); });
        gset("last", s);
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    objs.forEach(function(o){ spy.observe(o); });
  }
  stackTables(article);
  paintObjectives();
}
function paintObjectives(){
  var n = OBJ_IDS.filter(function(id){ return got[id]; }).length;
  $("#toc-total").textContent = n + "/" + OBJ_IDS.length + " ticked";
  G.domains.forEach(function(dm, i){
    var d = i + 1, ids = OBJ_IDS.filter(function(id){ return id.split(".")[0] === String(d); });
    var el = $("#toc-p" + d); if (el) el.textContent = ids.filter(function(id){ return got[id]; }).length + "/" + ids.length;
  });
  $$("[data-toc-obj]").forEach(function(li){ li.classList.toggle("done", !!got[li.getAttribute("data-toc-obj")]); });
  $$("[data-obj]", article).forEach(function(el){ el.checked = !!got[el.getAttribute("data-obj")]; });
}
article.addEventListener("change", function(e){
  var el = e.target; if (!el.matches || !el.matches("[data-obj]")) return;
  var id = el.getAttribute("data-obj");
  if (el.checked) got[id] = true; else delete got[id];
  gset("got", Object.keys(got)); paintObjectives();
});
$("#toc-body").addEventListener("click", function(e){
  var b = e.target.closest && e.target.closest("[data-jump]"); if (!b) return;
  var el = document.getElementById(b.getAttribute("data-jump")); if (!el) return;
  el.scrollIntoView({ behavior: smooth(), block: "start" });
  var td = $("#toc-details"); if (narrow.matches && td) td.open = false;
});

/* ================= flashcards ================= */
var FC = { d: 0, hide: false, deck: [], pos: 0, flipped: false, marks: {}, learning: [] };
var fcCard = $("#fc-card");
function buildChips(){
  var f = $("#fc-filter"); f.innerHTML = "";
  var all = mk("button", "chip", "All cards"); all.type = "button"; all.setAttribute("data-fd", "0"); f.appendChild(all);
  G.domains.forEach(function(dm, i){
    var b = mk("button", "chip"); b.type = "button"; b.setAttribute("data-fd", i + 1); b.setAttribute("data-d", i + 1);
    b.appendChild(mk("i")); b.appendChild(document.createTextNode(dm.short)); f.appendChild(b);
  });
  var a = $("#area-btns"); a.innerHTML = "";
  G.domains.forEach(function(dm, i){
    var b = mk("button", "chip"); b.type = "button"; b.setAttribute("data-qmode", "d" + (i + 1)); b.setAttribute("data-d", i + 1);
    b.appendChild(mk("i")); b.appendChild(document.createTextNode(dm.short)); a.appendChild(b);
  });
}
$("#fc-filter").addEventListener("click", function(e){ var ch = e.target.closest && e.target.closest(".chip"); if (ch) fcSetDomain(parseInt(ch.getAttribute("data-fd"), 10)); });
function fcChips(){ $$("#fc-filter .chip").forEach(function(o){ o.setAttribute("aria-pressed", parseInt(o.getAttribute("data-fd"), 10) === FC.d ? "true" : "false"); }); }
function fcSetDomain(d){ FC.d = d; fcChips(); fcNewRound(); }
function fcNewRound(list){
  FC.deck = list || CARDS.map(function(c, i){ return i; }).filter(function(i){ return (FC.d === 0 || CARDS[i].d === FC.d) && (!FC.hide || !known[CARDS[i].t]); });
  FC.pos = 0; FC.marks = {}; FC.flipped = false;
  fcRender(true);
}
function fcRender(instantFlip){
  var empty = FC.deck.length === 0, done = !empty && FC.pos >= FC.deck.length;
  $("#fc-empty").hidden = !empty; $("#fc-run").hidden = empty || done; $("#fc-done").hidden = !done;
  $("#fc-shuffle").disabled = empty || done;
  $("#fc-known-n").textContent = knownCount() + " of " + CARDS.length + " cards known overall.";
  if (done) { fcSummary(); return; }
  if (empty) return;
  var c = CARDS[FC.deck[FC.pos]];
  if (instantFlip) fcCard.classList.add("instant");
  fcCard.classList.toggle("flipped", FC.flipped);
  $("#fc-term").textContent = c.t; $("#fc-term2").textContent = c.t; $("#fc-def").textContent = c.a;
  if (instantFlip) { void fcCard.offsetWidth; fcCard.classList.remove("instant"); }
  var tag = $("#fc-dtag"); tag.textContent = dShort(c.d); tag.setAttribute("data-d", c.d);
  $("#fc-ktag").hidden = !known[c.t];
  $("#fc-count").textContent = "Card " + (FC.pos + 1) + " of " + FC.deck.length;
  $("#fc-fill").style.width = (FC.pos / FC.deck.length * 100) + "%";
  var k = 0, l = 0; Object.keys(FC.marks).forEach(function(p){ if (FC.marks[p] === "k") k++; else l++; });
  $("#fc-k").textContent = k + " knew"; $("#fc-l").textContent = l + " still learning";
  $("#fc-front-actions").hidden = FC.flipped; $("#fc-back-actions").hidden = !FC.flipped;
  $("#fc-prev").disabled = FC.pos === 0;
  var nl = $("#fc-notes"); nl.href = objHash(c.s); nl.textContent = "Read " + c.s + " in the notes →";
  fcCard.setAttribute("aria-label", FC.flipped ? c.t + ": " + c.a + " Press to flip back." : c.t + ". Press to show the answer.");
}
function keepFocus(){ var a = document.activeElement; if (a && a !== document.body && a.offsetParent === null && fcCard.offsetParent !== null) fcCard.focus({ preventScroll: true }); }
function fcFlip(){ if (!FC.deck.length || FC.pos >= FC.deck.length) return; FC.flipped = !FC.flipped; fcRender(false); keepFocus(); }
function fcGo(p){ FC.pos = Math.max(0, p); FC.flipped = false; fcRender(true); keepFocus(); }
function fcMark(kind){
  if (!FC.flipped || FC.pos >= FC.deck.length) return;
  var c = CARDS[FC.deck[FC.pos]]; FC.marks[FC.pos] = kind;
  if (kind === "k") known[c.t] = true; else delete known[c.t];
  gset("known", Object.keys(known)); fcGo(FC.pos + 1);
}
function fcSummary(){
  var k = 0, l = 0; FC.learning = [];
  Object.keys(FC.marks).forEach(function(p){ if (FC.marks[p] === "k") k++; else { l++; FC.learning.push(FC.deck[p]); } });
  $("#fc-done-title").textContent = l === 0 ? "You knew all " + k + " cards in this round." : "Round complete.";
  $("#fc-done-text").textContent = l === 0 ? "Try another area, or check yourself with practice questions." : "You knew " + k + " and are still learning " + l + ". Go through those " + l + " again while they're fresh.";
  var again = $("#fc-again"); again.hidden = l === 0; again.textContent = "Review the " + l + " I'm still learning";
  var qz = $("#fc-quiz"); qz.setAttribute("data-qmode", FC.d ? "d" + FC.d : "quick"); qz.href = vHref("practice");
  var a = document.activeElement; if (!a || a === document.body || a.offsetParent === null) (l ? again : $("#fc-restart")).focus({ preventScroll: true });
}
fcCard.addEventListener("click", fcFlip);
$("#fc-show").addEventListener("click", fcFlip);
$("#fc-prev").addEventListener("click", function(){ if (FC.pos > 0) fcGo(FC.pos - 1); });
$("#fc-learn").addEventListener("click", function(){ fcMark("l"); });
$("#fc-knew").addEventListener("click", function(){ fcMark("k"); });
$("#fc-again").addEventListener("click", function(){ fcNewRound(FC.learning.slice()); });
$("#fc-restart").addEventListener("click", function(){ fcNewRound(); });
$("#fc-shuffle").addEventListener("click", function(){ FC.deck = shuffle(FC.deck); FC.pos = 0; FC.marks = {}; FC.flipped = false; fcRender(true); });
$("#fc-hide").addEventListener("change", function(e){ FC.hide = e.target.checked; fcNewRound(); });
$("#fc-show-all").addEventListener("click", function(){ $("#fc-hide").checked = false; FC.hide = false; fcNewRound(); });
function fcKey(e, tag){
  if ($("#fc-run").hidden) return;
  var k = e.key;
  if (k === " " || k === "Enter") { if (tag === "BUTTON" || tag === "A" || tag === "INPUT") return; fcFlip(); e.preventDefault(); }
  else if (k === "1") fcMark("l");
  else if (k === "2") fcMark("k");
  else if (k === "ArrowLeft") { if (FC.pos > 0) fcGo(FC.pos - 1); e.preventDefault(); }
  else if (k === "ArrowRight") { if (!FC.flipped) fcFlip(); e.preventDefault(); }
}

/* ================= practice ================= */
function modeLabel(m){
  if (m === "quick") return "Quick 10"; if (m === "full") return "Full practice"; if (m === "mistakes") return "My mistakes"; if (m === "retry") return "Retry missed";
  if (/^d\d$/.test(m)) return dLong(parseInt(m.charAt(1), 10));
  return "Practice";
}
function loadAttempt(){
  var a = gget("attempt", null);
  if (!a || !Array.isArray(a.order) || !a.order.length || !Array.isArray(a.results)) return null;
  if (a.order.some(function(i){ return typeof i !== "number" || i < 0 || i >= QS.length; })) return null;
  if (a.results.length >= a.order.length) return null;
  return { mode: a.mode, label: modeLabel(a.mode), order: a.order, results: a.results, pos: a.results.length, checked: false, sel: [] };
}
function inProgress(){ return !!(QZ && QZ.results.length < QZ.order.length); }
function saveAttempt(){ gset("attempt", inProgress() ? { mode: QZ.mode, order: QZ.order, results: QZ.results } : null); }
function modeList(mode){
  var all = QS.map(function(q, i){ return i; });
  if (mode === "quick") return shuffle(all).slice(0, 10);
  if (mode === "mistakes") return shuffle(all.filter(function(i){ return qlast[QS[i].q] === 0; }));
  if (/^d\d$/.test(mode)) { var d = parseInt(mode.charAt(1), 10); return shuffle(all.filter(function(i){ return QS[i].d === d; })); }
  return shuffle(all);
}
function qzView(s){ qzScreen = s; $("#qz-setup").hidden = s !== "setup"; $("#qz-run").hidden = s !== "run"; $("#qz-results").hidden = s !== "results"; }
function qzStartMode(mode, list){
  var order = list || modeList(mode);
  if (!order.length) return;
  QZ = { mode: mode, label: modeLabel(mode), order: order, results: [], pos: 0, checked: false, sel: [] };
  saveAttempt(); qzView("run"); qzRenderQ();
  if (current === "practice") toTop();
}
function qzResume(){ if (!inProgress()) { qzView("setup"); paintSetup(); return; } QZ.pos = QZ.results.length; qzView("run"); qzRenderQ(); }
function paintSetup(){
  var ip = inProgress();
  $("#qz-resume").hidden = !ip; $("#qz-replace-note").hidden = !ip;
  if (ip) $("#qz-resume-text").textContent = QZ.label + " · question " + (QZ.results.length + 1) + " of " + QZ.order.length;
  var wrong = QS.filter(function(q){ return qlast[q.q] === 0; }).length;
  $("#mode-mistakes").setAttribute("aria-disabled", wrong ? "false" : "true");
  $("#mistakes-text").textContent = wrong ? wrong + (wrong === 1 ? " question" : " questions") + " you got wrong the last time you saw them." : "None yet. Questions you miss collect here so you can retry them.";
  $("#qz-best").textContent = best != null ? "Your best full practice score: " + best + "%." : "Tip: take the full practice once you've read the notes. Your best score is saved.";
}
function paintSeg(){
  var seg = $("#qz-seg"); seg.innerHTML = "";
  QZ.order.forEach(function(_, k){ var i = mk("i"), r = QZ.results[k]; if (r) i.className = r.ok ? "ok" : "no"; else if (k === QZ.pos) i.className = "cur"; seg.appendChild(i); });
}
function paintRunning(){ var ok = QZ.results.filter(function(r){ return r.ok; }).length; $("#qz-running").textContent = "Score so far: " + ok + " / " + QZ.results.length; }
function qzRenderQ(){
  var q = QS[QZ.order[QZ.pos]], multi = q.a.length > 1;
  QZ.sel = []; QZ.checked = false;
  $("#qz-mode").textContent = QZ.label;
  $("#qz-count").textContent = "Question " + (QZ.pos + 1) + " of " + QZ.order.length;
  paintSeg();
  var tag = $("#qz-dtag"); tag.textContent = dShort(q.d); tag.setAttribute("data-d", q.d);
  $("#qz-q").textContent = q.q;
  $("#qz-hint").textContent = multi ? "Choose " + q.a.length + ". You need every correct option to score." : "Choose one.";
  var box = $("#qz-opts"); box.innerHTML = "";
  var perm = shuffle(q.o.map(function(_, k){ return k; }));   // show options in a fresh random order
  perm.forEach(function(orig, k){
    var text = q.o[orig];
    var lab = mk("label", "opt"); lab.setAttribute("for", "qz-o" + k);
    var inp = mk("input"); inp.type = multi ? "checkbox" : "radio"; inp.name = "qz-opt"; inp.id = "qz-o" + k; inp.value = String(orig);
    lab.appendChild(inp); lab.appendChild(mk("span", "letter", "ABCDEF".charAt(k))); lab.appendChild(mk("span", "otext", text)); lab.appendChild(mk("span", "mark"));
    inp.addEventListener("change", function(){
      if (QZ.checked) return;
      QZ.sel = $$("#qz-opts input").filter(function(el){ return el.checked; }).map(function(el){ return parseInt(el.value, 10); });
      $("#qz-check").disabled = QZ.sel.length === 0;
    });
    box.appendChild(lab);
  });
  var fb = $("#qz-feedback"); fb.hidden = true; fb.className = "feedback"; fb.innerHTML = "";
  var btn = $("#qz-check"); btn.textContent = "Check answer"; btn.disabled = true;
  paintRunning();
}
function sameSet(a, b){ return a.length === b.length && a.slice().sort().join(",") === b.slice().sort().join(","); }
function qzCheck(){
  if (QZ.checked) {
    QZ.pos++;
    if (QZ.pos >= QZ.order.length) { qzFinish(); return; }
    qzRenderQ();
    var top = $("#qz-run").getBoundingClientRect().top + window.scrollY - 120;
    if (top < window.scrollY) window.scrollTo({ top: Math.max(0, top), behavior: smooth() });
    return;
  }
  if (!QZ.sel.length) return;
  var idx = QZ.order[QZ.pos], q = QS[idx], ok = sameSet(QZ.sel, q.a);
  QZ.checked = true;
  QZ.results.push({ i: idx, ok: ok, sel: QZ.sel.slice() });
  qlast[q.q] = ok ? 1 : 0; gset("qlast", qlast); saveAttempt();
  $$("#qz-opts .opt").forEach(function(lab){
    var inp = lab.querySelector("input"), k = parseInt(inp.value, 10);
    inp.disabled = true; lab.classList.add("locked");
    var mark = lab.querySelector(".mark"), isAns = q.a.indexOf(k) >= 0, picked = QZ.sel.indexOf(k) >= 0;
    if (isAns) { lab.classList.add("is-correct"); mark.textContent = picked ? "Correct" : "Answer"; }
    else if (picked) { lab.classList.add("is-wrong"); mark.textContent = "Your pick"; }
  });
  var fb = $("#qz-feedback"); fb.className = "feedback " + (ok ? "ok" : "no"); fb.innerHTML = "";
  fb.appendChild(mk("b", null, ok ? "Correct." : "Not quite.")); fb.appendChild(mk("span", null, q.x));
  var rl = mk("a", "review-link", "Review " + objName(q.s) + " in the notes →"); rl.href = objHash(q.s); fb.appendChild(rl);
  fb.hidden = false;
  var btn = $("#qz-check"); btn.textContent = QZ.pos === QZ.order.length - 1 ? "See results" : "Next question"; btn.disabled = false; btn.focus({ preventScroll: true });
  paintSeg(); paintRunning();
  revealFeedback(fb, btn);
}
/* on short screens, bring the explanation and the Next button into view (above a phone's bottom bar),
   without pushing the start of the explanation under the sticky header */
function revealFeedback(fb, btn){
  var nav = $(".tabs"), ncs = getComputedStyle(nav), hdr = $(".topbar");
  var navH = ncs.position === "fixed" && ncs.display !== "none" ? nav.getBoundingClientRect().height : 0;
  var hdrB = getComputedStyle(hdr).position === "sticky" ? hdr.getBoundingClientRect().bottom : 0;
  var need = btn.getBoundingClientRect().bottom - (window.innerHeight - navH - 12);
  var room = fb.getBoundingClientRect().top - hdrB - 8;
  var d = Math.min(need, room);
  if (d > 0) window.scrollBy({ top: d, behavior: smooth() });
}
function qzFinish(){
  var res = QZ.results, n = res.length, ok = res.filter(function(r){ return r.ok; }).length, pct = n ? Math.round(ok / n * 100) : 0;
  saveAttempt();
  if (QZ.mode === "full" && n === QS.length && (best == null || pct > best)) { best = pct; gset("best", best); }
  $("#qz-res-label").textContent = QZ.label + " · result";
  $("#qz-pct").textContent = pct + "%";
  var v = $("#qz-verdict");
  v.textContent = pct >= 80 ? "Exam-ready on this set." : (pct >= 70 ? "Close. Review the misses below, then retry them." : "Keep going. Reread the notes for the areas below.");
  v.className = "verdict " + (pct >= 80 ? "ok" : "no");
  $("#qz-raw").textContent = ok + " of " + n + " correct";
  var bd = $("#qz-bd"); bd.innerHTML = "";
  G.domains.forEach(function(dm, i){
    var d = i + 1, rs = res.filter(function(r){ return QS[r.i].d === d; }); if (!rs.length) return;
    var k = rs.filter(function(r){ return r.ok; }).length, row = mk("div", "bd-row"); row.setAttribute("data-d", d);
    row.appendChild(mk("span", null, dm.n));
    var tr = mk("div", "bd-track"), fill = mk("div", "bd-fill"); fill.style.width = (k / rs.length * 100) + "%"; tr.appendChild(fill);
    row.appendChild(tr); row.appendChild(mk("b", null, k + "/" + rs.length)); bd.appendChild(row);
  });
  var missed = res.filter(function(r){ return !r.ok; });
  QZ.missed = missed.map(function(r){ return r.i; });
  $("#qz-missed-h").textContent = missed.length ? "Review what you missed (" + missed.length + ")" : "Nothing missed. Well done.";
  $("#qz-retry-missed").hidden = missed.length === 0;
  var ml = $("#qz-missed"); ml.innerHTML = "";
  missed.forEach(function(r){
    var q = QS[r.i], m = mk("div", "miss"); m.setAttribute("data-d", q.d);
    m.appendChild(mk("span", "dtag", dShort(q.d)));
    m.appendChild(mk("p", "q", q.q));
    m.appendChild(mk("p", "y", "You chose: " + r.sel.map(function(k){ return q.o[k]; }).join("; ")));
    m.appendChild(mk("p", "a", "Answer: " + q.a.map(function(k){ return q.o[k]; }).join("; ")));
    m.appendChild(mk("p", "x", q.x));
    var rl = mk("a", "review-link", "Review " + objName(q.s) + " in the notes →"); rl.href = objHash(q.s); m.appendChild(rl);
    ml.appendChild(m);
  });
  qzView("results"); toTop();
}
$("#qz-check").addEventListener("click", qzCheck);
$("#qz-exit").addEventListener("click", function(){ saveAttempt(); qzView("setup"); paintSetup(); toTop(); });
$("#qz-choose").addEventListener("click", function(){ qzView("setup"); paintSetup(); toTop(); });
$("#qz-retry-missed").addEventListener("click", function(){ if (QZ && QZ.missed && QZ.missed.length) qzStartMode("retry", shuffle(QZ.missed)); });
function qzKey(e, tag){
  var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  var idx = "abcdef".indexOf(k); if (idx < 0 && /^[1-6]$/.test(k)) idx = parseInt(k, 10) - 1;
  if (k.length === 1 && idx >= 0) {
    var inp = $$("#qz-opts input")[idx];
    if (!QZ.checked && inp) { inp.checked = inp.type === "checkbox" ? !inp.checked : true; inp.dispatchEvent(new Event("change", { bubbles: true })); inp.focus({ preventScroll: true }); }
    e.preventDefault(); return;
  }
  if (k === "Enter") { if (tag === "BUTTON" || tag === "A") return; var b = $("#qz-check"); if (!b.disabled) { b.click(); e.preventDefault(); } }
}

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
  ["got", "known", "plan", "qlast", "best", "attempt", "last", "scen", "scenmiss"].forEach(function(k){ gset(k, null); });
  buildMemory(DATA[G.slug]);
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
}
planBox.addEventListener("change", function(e){
  var el = e.target; if (!el.matches || !el.matches("[data-plan]")) return;
  var id = el.getAttribute("data-plan"); if (el.checked) planDone[id] = true; else delete planDone[id];
  gset("plan", Object.keys(planDone)); paintPlan();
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

/* ================= search ================= */
var IDX = [];
function buildSearchIndex(){
  IDX = CARDS.map(function(c){ return { kind: "card", t: c.t, a: c.a, s: c.s, d: c.d }; });
  objs.forEach(function(o, i){
    var keys = o.querySelector(".keys");
    IDX.push({ kind: "obj", t: OBJ_IDS[i] + " " + o.querySelector("h3").textContent, a: keys ? keys.textContent.replace(/^\s*Key points/, "").replace(/\s+/g, " ").trim() : "", s: OBJ_IDS[i], d: parseInt(o.closest(".domain").getAttribute("data-d"), 10) });
  });
}
function runSearch(raw){
  var q = raw.trim().toLowerCase(); if (!q) return [];
  var words = q.split(/\s+/), out = [];
  IDX.forEach(function(it){
    var t = it.t.toLowerCase(), a = it.a.toLowerCase(), sc = 0;
    if (t === q) sc = 10; else if (t.indexOf(q) === 0) sc = 6; else if (t.indexOf(q) >= 0) sc = 4; else if (a.indexOf(q) >= 0) sc = 2;
    else if (words.every(function(w){ return t.indexOf(w) >= 0 || a.indexOf(w) >= 0; })) sc = 1;
    if (sc) out.push({ it: it, sc: sc - (it.kind === "obj" ? 0.5 : 0) });
  });
  out.sort(function(x, y){ return y.sc - x.sc; });
  return out.slice(0, 14).map(function(o){ return o.it; });
}
function hl(parent, text, q){
  var lower = text.toLowerCase(), i = 0;
  if (q) { for (;;) { var j = lower.indexOf(q, i); if (j < 0) break; if (j > i) parent.appendChild(document.createTextNode(text.slice(i, j))); parent.appendChild(mk("mark", null, text.slice(j, j + q.length))); i = j + q.length; } }
  if (i < text.length) parent.appendChild(document.createTextNode(text.slice(i)));
}
function renderSearch(){
  var raw = $("#search-q").value, q = raw.trim().toLowerCase(), box = $("#search-res"); box.innerHTML = "";
  if (!q) {
    box.appendChild(mk("p", "sr-h", "Try one of these in " + G.code));
    var sg = mk("div", "sugg");
    (G.sugg || []).forEach(function(w){ var b = mk("button", "chip", w); b.type = "button"; b.addEventListener("click", function(){ $("#search-q").value = w; renderSearch(); $("#search-q").focus(); }); sg.appendChild(b); });
    box.appendChild(sg); return;
  }
  var res = runSearch(raw);
  if (!res.length) { box.appendChild(mk("p", "sr-none", "No matches for “" + raw.trim() + "” in " + G.code + ". Try a shorter word.")); return; }
  box.appendChild(mk("p", "sr-h", res.length + (res.length === 1 ? " match" : " matches") + " in " + G.code + " · Enter opens the first"));
  res.forEach(function(it){
    var a = mk("a", "sr"); a.href = objHash(it.s); a.setAttribute("data-d", it.d);
    a.appendChild(mk("em", null, it.kind === "obj" ? "Objective · " + dShort(it.d) : "Term · " + it.s + " " + dShort(it.d)));
    var b = mk("b"); hl(b, it.t, q); a.appendChild(b);
    var sp = mk("span"); hl(sp, it.kind === "obj" ? "Open this objective in the notes" : it.a, q); a.appendChild(sp);
    box.appendChild(a);
  });
}
var lastFocus = null;
function openSearch(){
  var s = $("#search"); if (!s.hidden || !G || document.body.classList.contains("hub")) return;
  lastFocus = document.activeElement; s.hidden = false; document.body.style.overflow = "hidden";
  var i = $("#search-q"); i.focus(); i.select(); renderSearch();
}
function closeSearch(){
  var s = $("#search"); if (s.hidden) return;
  s.hidden = true; document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
}
$("#search-open").addEventListener("click", openSearch);
$("#search-close").addEventListener("click", closeSearch);
$("#search").addEventListener("click", function(e){ if (e.target === e.currentTarget) closeSearch(); });
$("#search-q").addEventListener("input", renderSearch);
$("#search-q").addEventListener("keydown", function(e){ if (e.key === "Enter") { var f = $("#search-res .sr"); if (f) { e.preventDefault(); f.click(); } } });

/* ================= global clicks and keys ================= */
document.addEventListener("click", function(e){
  var t = e.target; if (!t || !t.closest) return;
  var qm = t.closest("[data-qmode]");
  if (qm) {
    e.preventDefault();
    if (qm.getAttribute("aria-disabled") === "true") return;
    var m = qm.getAttribute("data-qmode"), qs = qm.getAttribute("data-qslug");
    if (qs && (!G || G.slug !== qs)) { pending = { slug: qs, mode: m }; go(qs + "-practice"); return; }
    if (!G) return;
    if (m === "resume") qzResume(); else qzStartMode(m);
    if (qzScreen === "setup") paintSetup();
    go(G.slug + "-practice"); return;
  }
  var fc = t.closest("[data-cards]");
  if (fc && G) { e.preventDefault(); fcSetDomain(parseInt(fc.getAttribute("data-cards"), 10)); go(G.slug + "-flashcards"); return; }
  var a = t.closest("a[href^='#']");
  if (a) { closeSearch(); var h = a.getAttribute("href"); if (!e.defaultPrevented && h === location.hash) { e.preventDefault(); route(true); } }
});
document.addEventListener("keydown", function(e){
  var tag = (e.target && e.target.tagName) || "";
  var typing = tag === "TEXTAREA" || tag === "SELECT" || (tag === "INPUT" && e.target.type !== "radio" && e.target.type !== "checkbox") || (e.target && e.target.isContentEditable);
  if (!$("#search").hidden) { if (e.key === "Escape") { closeSearch(); e.preventDefault(); } return; }
  if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) { if (G && !document.body.classList.contains("hub")) { openSearch(); e.preventDefault(); } return; }
  if (typing || e.altKey || e.ctrlKey || e.metaKey) return;
  if (current === "flashcards") fcKey(e, tag);
  else if (current === "practice" && qzScreen === "run") qzKey(e, tag);
});
var totop = $("#totop");
function paintTop(){ totop.hidden = window.scrollY < 900; }
window.addEventListener("scroll", paintTop, { passive: true });
totop.addEventListener("click", function(){ window.scrollTo({ top: 0, behavior: smooth() }); });

/* ================= responsive tables (re-run after content swaps) ================= */
function stackTables(root){
  $$("table.tbl", root).forEach(function(tb){
    var heads = $$("thead th", tb).map(function(th){ return th.textContent.trim(); });
    if (heads.length < 3) return;
    tb.classList.add("stack");
    var rows = $$("tbody tr", tb);
    if (rows.length && rows.every(function(r){ return r.cells[0] && r.cells[0].classList.contains("plain"); })) tb.classList.add("stack-all");
    rows.forEach(function(r){ Array.prototype.forEach.call(r.cells, function(td, i){ if (heads[i]) td.setAttribute("data-label", heads[i]); }); });
  });
}

/* ================= theme ================= */
var rootEl = document.documentElement;
var themePref = store.get("dp900:theme", "auto"); if (themePref !== "light" && themePref !== "dark") themePref = "auto";
var hostTheme = themePref === "auto" ? rootEl.getAttribute("data-theme") : (window.__dp900HostTheme || null);
function applyTheme(){
  var want = themePref === "auto" ? hostTheme : themePref;
  if (want === "light" || want === "dark") { if (rootEl.getAttribute("data-theme") !== want) rootEl.setAttribute("data-theme", want); }
  else if (rootEl.hasAttribute("data-theme")) rootEl.removeAttribute("data-theme");
  $$("[data-theme-set]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-theme-set") === themePref ? "true" : "false"); });
}
$$("[data-theme-set]").forEach(function(b){ b.addEventListener("click", function(){ themePref = b.getAttribute("data-theme-set"); store.set("dp900:theme", themePref); applyTheme(); }); });
if ("MutationObserver" in window) {
  new MutationObserver(function(){
    var cur = rootEl.getAttribute("data-theme");
    if (themePref === "auto") hostTheme = cur; else if (cur !== themePref) { hostTheme = cur; applyTheme(); }
  }).observe(rootEl, { attributes: true, attributeFilter: ["data-theme"] });
}
applyTheme();

/* ================= memory aids (guides with memory.html) =================
   Flip tiles, a slider (steps), sorting games (sorts), a decision path (path) and a scenario drill.
   Widget data sits in <script type="application/json" data-widget="..."> blocks inside the page. */
var memBox = $("#memory-box");
function memJSON(name){
  var el = memBox.querySelector('script[data-widget="' + name + '"]');
  if (!el) return null;
  try { return { el: el, v: JSON.parse(el.textContent) }; } catch (e) { return null; }
}
function memBtn(cls, text, fn){ var b = mk("button", cls, text); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
memBox.addEventListener("click", function(e){
  var t = e.target, f = t.closest && t.closest(".flip");
  if (f) { var on = f.classList.toggle("on"); f.setAttribute("aria-pressed", on ? "true" : "false"); return; }
  var fa = t.closest && t.closest("[data-flip-all]");
  if (fa) {
    var tiles = $$(".flip", memBox), show = tiles.some(function(x){ return !x.classList.contains("on"); });
    tiles.forEach(function(x){ x.classList.toggle("on", show); x.setAttribute("aria-pressed", show ? "true" : "false"); });
    fa.textContent = show ? "Hide all" : "Flip all"; return;
  }
  var j = t.closest && t.closest("[data-mem-jump]");
  if (j) { var tg = document.getElementById(j.getAttribute("data-mem-jump")); if (tg) { fitChrome(); tg.scrollIntoView({ behavior: smooth(), block: "start" }); } }
});
function buildSteps(){
  var w = memJSON("steps"); if (!w) return;
  var v = w.v, box = mk("div", "steps-w"), stops = mk("div", "sw-stops"), det = mk("div", "sw-detail");
  var range = mk("input", "sw-range"); range.type = "range"; range.min = 0; range.max = v.steps.length - 1; range.step = 1; range.value = v.start || 0;
  range.setAttribute("aria-label", "Level");
  v.steps.forEach(function(s, i){ var b = memBtn("sw-stop", s.t, function(){ range.value = i; paint(); }); stops.appendChild(b); });
  function paint(){
    var i = +range.value, s = v.steps[i];
    det.innerHTML = ""; det.appendChild(mk("b", "sw-name", s.t)); det.appendChild(mk("p", null, s.d));
    v.metrics.forEach(function(m, k){
      var row = mk("div", "sw-meter"), bar = mk("span", "sw-bar");
      row.appendChild(mk("span", "sw-ml", m));
      for (var n = 0; n < 5; n++) bar.appendChild(mk("i", n < s.m[k] ? "on" : null));
      bar.setAttribute("role", "img"); bar.setAttribute("aria-label", m + ": " + s.m[k] + " of 5");
      row.appendChild(bar); det.appendChild(row);
    });
    $$(".sw-stop", stops).forEach(function(b, k){ b.setAttribute("aria-pressed", k === i ? "true" : "false"); });
    range.setAttribute("aria-valuetext", s.t);
    range.style.setProperty("--p", (i / (v.steps.length - 1) * 100) + "%");
  }
  range.addEventListener("input", paint);
  box.appendChild(range); box.appendChild(stops); box.appendChild(det);
  w.el.parentNode.insertBefore(box, w.el); paint();
}
function buildSorts(){
  var w = memJSON("sorts"); if (!w) return;
  var sorts = w.v, box = mk("div", "sorter"), pick = mk("div", "chips srt-pick"), card = mk("div", "srt-card");
  var st = { k: 0, order: [], pos: 0, ok: 0, answered: false };
  sorts.forEach(function(t, i){ var b = memBtn("chip", null, function(){ start(i); }); b.setAttribute("data-d", t.d); b.appendChild(mk("i")); b.appendChild(document.createTextNode(t.name)); pick.appendChild(b); });
  function start(i){
    st.k = i; st.order = shuffle(sorts[i].items.map(function(_, n){ return n; })); st.pos = 0; st.ok = 0; st.answered = false;
    $$(".chip", pick).forEach(function(c, n){ c.setAttribute("aria-pressed", n === i ? "true" : "false"); });
    render();
  }
  function render(){
    var t = sorts[st.k], n = st.order.length; card.innerHTML = ""; card.setAttribute("data-d", t.d);
    var top = mk("div", "srt-top");
    top.appendChild(mk("span", "srt-count", st.pos < n ? t.name + " · item " + (st.pos + 1) + " of " + n : t.name));
    top.appendChild(mk("span", "srt-score", st.ok + " right")); card.appendChild(top);
    var prog = mk("div", "srt-prog"), fill = mk("span"); fill.style.width = (st.pos / n * 100) + "%"; prog.appendChild(fill); card.appendChild(prog);
    if (st.pos >= n) {
      var end = mk("div", "srt-end"), row = mk("div", "row");
      end.appendChild(mk("b", null, st.ok + " of " + n + " sorted correctly"));
      end.appendChild(mk("p", "muted", st.ok === n ? "Perfect. Try another sorter, or move on to the scenario drill." : "Run it again until every item lands first time."));
      row.appendChild(memBtn("btn primary", "Sort again", function(){ start(st.k); }));
      row.appendChild(memBtn("btn", "Next sorter →", function(){ start((st.k + 1) % sorts.length); }));
      end.appendChild(row);
      var rv = mk("a", "review-link", "Review " + objName(t.s) + " in the notes →"); rv.href = objHash(t.s); end.appendChild(rv);
      card.appendChild(end); return;
    }
    var it = t.items[st.order[st.pos]];
    card.appendChild(mk("p", "srt-q", "Where does this belong?"));
    card.appendChild(mk("div", "srt-item", it[0]));
    var bk = mk("div", "srt-buckets"); bk.setAttribute("data-n", t.buckets.length);
    t.buckets.forEach(function(name, bi){ bk.appendChild(memBtn("srt-b", name, function(){ answer(bi); })); });
    card.appendChild(bk);
    var fb = mk("p", "srt-fb"); fb.setAttribute("aria-live", "polite"); card.appendChild(fb);
  }
  function answer(bi){
    if (st.answered) return;
    var t = sorts[st.k], it = t.items[st.order[st.pos]], right = bi === it[1];
    st.answered = true; if (right) st.ok++;
    $$(".srt-b", card).forEach(function(b, n){ b.disabled = true; if (n === it[1]) b.classList.add("is-correct"); else if (n === bi) b.classList.add("is-wrong"); });
    var fb = $(".srt-fb", card); fb.className = "srt-fb " + (right ? "ok" : "no");
    fb.textContent = (right ? "✓ Right. " : "✗ It's " + t.buckets[it[1]] + ". ") + it[2];
    $(".srt-score", card).textContent = st.ok + " right";
    var nx = memBtn("btn primary srt-next", st.pos === st.order.length - 1 ? "See result" : "Next item →", function(){
      st.pos++; st.answered = false; render(); var f = card.querySelector(".srt-b, .srt-end .btn"); if (f) f.focus({ preventScroll: true });
    });
    card.appendChild(nx); nx.focus({ preventScroll: true });
  }
  box.appendChild(pick); box.appendChild(card); w.el.parentNode.insertBefore(box, w.el); start(0);
}
function buildPath(){
  var w = memJSON("path"); if (!w) return;
  var v = w.v, box = mk("div", "path-w"), trail = [];
  function render(node){
    box.innerHTML = "";
    if (trail.length) {
      var crumbs = mk("ol", "pw-trail");
      trail.forEach(function(t, i){ var li = mk("li"); li.appendChild(memBtn("linkish", t.label, function(){ var back = trail[i].node; trail = trail.slice(0, i); render(back); })); crumbs.appendChild(li); });
      box.appendChild(crumbs);
    }
    if (node.indexOf("r:") === 0) {
      var r = v.results[node.slice(2)], res = mk("div", "pw-result"), row = mk("div", "row");
      res.setAttribute("data-d", String(r.s).split(".")[0]);
      res.appendChild(mk("span", "pw-k", "The exam answer")); res.appendChild(mk("b", "pw-t", r.t)); res.appendChild(mk("p", null, r.x));
      row.appendChild(memBtn("btn primary", "Start over", function(){ trail = []; render(v.start); var f = box.querySelector(".pw-o"); if (f) f.focus({ preventScroll: true }); }));
      var rv = mk("a", "btn", "Read " + objName(r.s) + " →"); rv.href = objHash(r.s); row.appendChild(rv);
      res.appendChild(row); box.appendChild(res); return;
    }
    var nd = v.nodes[node], q = mk("div", "pw-q"), opts = mk("div", "pw-opts");
    q.appendChild(mk("span", "pw-k", "Question " + (trail.length + 1))); q.appendChild(mk("b", "pw-qt", nd.q)); box.appendChild(q);
    nd.o.forEach(function(o){ opts.appendChild(memBtn("pw-o", o[0], function(){ trail.push({ label: o[0], node: node }); render(o[1]); var f = box.querySelector(".pw-o, .pw-result .btn"); if (f) f.focus({ preventScroll: true }); })); });
    box.appendChild(opts);
  }
  w.el.parentNode.insertBefore(box, w.el); render(v.start);
}
function buildScen(d){
  var app = $("#scen-app", memBox); if (!app || !d.scen || !d.scen.length) return;
  var list = d.scen, mastered = toSet(gget("scen", [])), missed = toSet(gget("scenmiss", []));
  var S = { dom: 0, missedOnly: false, order: [], pos: 0, ok: 0, answered: false };
  var bar = mk("div", "sc-bar"), chips = mk("div", "chips"), stat = mk("span", "sc-stat"), card = mk("div", "sc-card");
  var defs = [["All", 0]].concat(G.domains.map(function(dm, i){ return [dm.short, i + 1]; }));
  defs.forEach(function(df){ var b = memBtn("chip", null, function(){ S.dom = df[1]; S.missedOnly = false; start(); }); if (df[1]) { b.setAttribute("data-d", df[1]); b.appendChild(mk("i")); } b.appendChild(document.createTextNode(df[0])); b.setAttribute("data-sd", df[1]); chips.appendChild(b); });
  var mb = memBtn("chip sc-missed", "My misses", function(){ S.missedOnly = true; start(); }); chips.appendChild(mb);
  bar.appendChild(chips); bar.appendChild(stat); app.innerHTML = ""; app.appendChild(bar); app.appendChild(card);
  function save(){ gset("scen", Object.keys(mastered)); gset("scenmiss", Object.keys(missed)); }
  function paintBar(){
    $$(".chip", chips).forEach(function(c){ var on = c === mb ? S.missedOnly : (!S.missedOnly && +c.getAttribute("data-sd") === S.dom); c.setAttribute("aria-pressed", on ? "true" : "false"); });
    var nm = Object.keys(missed).length; mb.textContent = "My misses" + (nm ? " (" + nm + ")" : "");
    stat.textContent = Object.keys(mastered).length + " of " + list.length + " mastered";
  }
  function start(){
    S.order = shuffle(list.map(function(_, i){ return i; }).filter(function(i){ return S.missedOnly ? missed[i] : (!S.dom || list[i].d === S.dom); }));
    S.pos = 0; S.ok = 0; S.answered = false; paintBar(); render();
  }
  function tellText(t, into){
    var parts = t.split(/(\[\[|\]\])/), inTell = false, tells = [];
    parts.forEach(function(p){ if (p === "[[") { inTell = true; return; } if (p === "]]") { inTell = false; return; } if (!p) return; if (inTell) { into.appendChild(mk("mark", "tell", p)); tells.push(p); } else into.appendChild(document.createTextNode(p)); });
    return tells;
  }
  function render(){
    card.innerHTML = ""; card.classList.remove("revealed"); var n = S.order.length;
    if (!n) { card.appendChild(mk("p", "muted sc-empty", S.missedOnly ? "No misses saved. Scenarios you get wrong collect here." : "No scenarios in this area.")); return; }
    if (S.pos >= n) {
      var end = mk("div", "srt-end"), row = mk("div", "row");
      end.appendChild(mk("b", null, S.ok + " of " + n + " right"));
      end.appendChild(mk("p", "muted", S.ok === n ? "Every giveaway spotted. Try another area or a full practice test." : "Retry your misses until the keywords feel obvious."));
      row.appendChild(memBtn("btn primary", "Drill again", start));
      if (Object.keys(missed).length) row.appendChild(memBtn("btn", "Retry my misses", function(){ S.missedOnly = true; start(); }));
      end.appendChild(row); card.appendChild(end); return;
    }
    var i = S.order[S.pos], sc = list[i], top = mk("div", "srt-top");
    card.setAttribute("data-d", sc.d);
    var tag = mk("span", "sc-tag"); tag.appendChild(mk("i")); tag.appendChild(document.createTextNode(objName(sc.s))); top.appendChild(tag);
    top.appendChild(mk("span", "srt-score", "Scenario " + (S.pos + 1) + " of " + n + " · " + S.ok + " right")); card.appendChild(top);
    var prog = mk("div", "srt-prog"), fill = mk("span"); fill.style.width = (S.pos / n * 100) + "%"; prog.appendChild(fill); card.appendChild(prog);
    var txt = mk("p", "sc-text"), tells = tellText(sc.t, txt); card.appendChild(txt);
    var opts = mk("div", "sc-opts"), perm = shuffle(sc.o.map(function(_, k){ return k; }));
    perm.forEach(function(k){ opts.appendChild(memBtn("sc-o", sc.o[k], function(){ answer(i, k, tells); })).setAttribute("data-k", k); });
    card.appendChild(opts);
  }
  function answer(i, k, tells){
    if (S.answered) return; S.answered = true;
    var sc = list[i], right = k === sc.a; if (right) { S.ok++; mastered[i] = true; delete missed[i]; } else { missed[i] = true; delete mastered[i]; }
    save(); paintBar(); card.classList.add("revealed");
    $(".srt-score", card).textContent = "Scenario " + (S.pos + 1) + " of " + S.order.length + " · " + S.ok + " right";
    $$(".sc-o", card).forEach(function(b){ var kk = +b.getAttribute("data-k"); b.disabled = true; if (kk === sc.a) b.classList.add("is-correct"); else if (kk === k) b.classList.add("is-wrong"); });
    var fb = mk("div", "feedback " + (right ? "ok" : "no"));
    fb.appendChild(mk("b", null, right ? "Correct." : "Not quite: " + sc.o[sc.a] + "."));
    var give = mk("span", "sc-give"); give.appendChild(mk("span", "sc-give-k", "Giveaway")); tells.forEach(function(t){ give.appendChild(mk("mark", "tell", t)); }); fb.appendChild(give);
    fb.appendChild(mk("span", null, sc.x));
    var rv = mk("a", "review-link", "Review " + objName(sc.s) + " in the notes →"); rv.href = objHash(sc.s); fb.appendChild(rv);
    card.appendChild(fb);
    var nx = memBtn("btn primary srt-next", S.pos === S.order.length - 1 ? "See result" : "Next scenario →", function(){ S.pos++; S.answered = false; render(); var f = card.querySelector(".sc-o, .srt-end .btn"); if (f) f.focus({ preventScroll: true }); });
    card.appendChild(nx); nx.focus({ preventScroll: true }); revealFeedback(fb, nx);
  }
  start();
}
function buildMemory(d){
  memBox.innerHTML = d.memory || "";
  if (!d.memory) return;
  buildSteps(); buildSorts(); buildPath(); buildScen(d);
}

/* ================= Azure services atlas (#services, #services-<id>) ================= */
var SVC_N = /*@SVCN@*/0;
var ATLAS = null, atlasEl = $("#atlas"), atlasBuilt = false, atlasLastId = null;
var AT = { q: "", cat: "", st: "", ex: "", view: store.get("atlas:view", "cards") };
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
  return fetch("guides/services.json", { cache: "no-cache" }).then(function(r){ if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(atPrep);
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
  head.appendChild(mk("p", "lead", "A short glossary for each service with its status, renames and successors. Tap a service to see its lineage."));
  head.appendChild(mk("p", "small muted", "Statuses and dates reflect Microsoft announcements known as of " + a.asOf + "; a service marked retiring shows as retired once its date passes. Confirm current details on Azure Updates and Microsoft Learn."));
  wrap.appendChild(head);
  var stats = mk("div", "at-stats");
  ["ga", "preview", "retiring", "retired"].forEach(function(k){
    var n = a.services.filter(function(v){ return v.es === k; }).length;
    var b = mk("button", "at-stat st-" + k); b.type = "button"; b.setAttribute("data-st", k); b.setAttribute("aria-pressed", "false");
    b.appendChild(mk("b", null, String(n))); b.appendChild(mk("span", "at-sl", ST_LABEL[k])); b.appendChild(mk("span", "at-sh", ST_HELP[k]));
    b.addEventListener("click", function(){ AT.st = AT.st === k ? "" : k; atRender(); });
    stats.appendChild(b);
  });
  wrap.appendChild(stats);
  var tools = mk("div", "at-tools");
  var lab = mk("label", "filter"); lab.setAttribute("for", "at-q");
  lab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  var inp = mk("input"); inp.id = "at-q"; inp.type = "search"; inp.autocomplete = "off"; inp.placeholder = "Search names, former names or descriptions"; inp.value = AT.q;
  var tmr = null; inp.addEventListener("input", function(){ clearTimeout(tmr); tmr = setTimeout(function(){ AT.q = inp.value.trim(); atRender(); }, 90); });
  lab.appendChild(inp); tools.appendChild(lab);
  var seg = mk("div", "seg at-views"); seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "View");
  [["cards", "Cards"], ["timeline", "Timeline"], ["lineage", "Family trees"]].forEach(function(vw){
    var b = mk("button", null, vw[1]); b.type = "button"; b.setAttribute("data-v", vw[0]);
    b.addEventListener("click", function(){ AT.view = vw[0]; store.set("atlas:view", vw[0]); atRender(); });
    seg.appendChild(b);
  });
  tools.appendChild(seg); wrap.appendChild(tools);
  var cats = mk("div", "chips at-cats"); cats.setAttribute("role", "group"); cats.setAttribute("aria-label", "Category");
  [["", "All categories"]].concat(a.cats).forEach(function(c){
    var n = c[0] ? a.services.filter(function(v){ return v.c === c[0]; }).length : a.services.length;
    var b = mk("button", "chip"); b.type = "button"; b.setAttribute("data-cat", c[0]);
    if (c[0]) { var dot = mk("i"); dot.style.background = atColor(c[0]); b.appendChild(dot); }
    b.appendChild(document.createTextNode(c[1])); b.appendChild(mk("span", "at-n", String(n)));
    b.addEventListener("click", function(){ AT.cat = c[0]; atRender(); });
    cats.appendChild(b);
  });
  wrap.appendChild(cats);
  var exr = mk("div", "chips at-exams"); exr.setAttribute("role", "group"); exr.setAttribute("aria-label", "Exam");
  exr.appendChild(mk("span", "at-exl", "Exam:"));
  [["", "All"]].concat(GUIDES.filter(function(g){ return (a.exams || {})[g.slug]; }).map(function(g){ return [g.slug, g.code]; })).forEach(function(e){
    var b = mk("button", "chip", e[1]); b.type = "button"; b.setAttribute("data-ex", e[0]);
    if (e[0]) b.appendChild(mk("span", "at-n", String(a.exams[e[0]].length)));
    b.addEventListener("click", function(){ AT.ex = e[0]; atRender(); });
    exr.appendChild(b);
  });
  wrap.appendChild(exr);
  var count = mk("p", "at-count"); count.setAttribute("aria-live", "polite"); wrap.appendChild(count);
  wrap.appendChild(mk("div", "at-body"));
  wrap.addEventListener("click", function(e){ var n = e.target.closest && e.target.closest("[data-id]"); if (n && !n.closest(".at-sheet")) { atlasLastId = n.getAttribute("data-id"); location.hash = "services-" + atlasLastId; } });
  atlasEl.appendChild(wrap);
  var sw = mk("div", "at-sheet-wrap"); sw.hidden = true;
  var scrim = mk("div", "at-scrim"); scrim.addEventListener("click", atClose); sw.appendChild(scrim);
  var sh = mk("div", "at-sheet"); sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-labelledby", "at-sh-title"); sh.tabIndex = -1;
  sw.appendChild(sh); atlasEl.appendChild(sw);
  atlasBuilt = true;
}
function atRender(){
  var a = ATLAS, root = $(".atlas", atlasEl), body = $(".at-body", root);
  $$(".at-stat", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-st") === AT.st ? "true" : "false"); });
  $$(".at-cats .chip", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-cat") === AT.cat ? "true" : "false"); });
  $$(".at-exams .chip", root).forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-ex") === AT.ex ? "true" : "false"); });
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
  a.cats.forEach(function(c){
    var items = list.filter(function(v){ return v.c === c[0]; }); if (!items.length) return;
    var sec = mk("section", "at-sec"), h = mk("h2", "at-sec-h"); h.style.setProperty("--cc", atColor(c[0]));
    h.appendChild(mk("i")); h.appendChild(document.createTextNode(c[1])); h.appendChild(mk("span", "at-n", String(items.length)));
    sec.appendChild(h);
    var g = mk("div", "at-grid"); items.sort(function(x, y){ return x.n.localeCompare(y.n); }).forEach(function(v){ g.appendChild(atCard(v)); });
    sec.appendChild(g); body.appendChild(sec);
  });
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
    var li = mk("li", "tl-ev k-" + e.k), btn = mk("button", "tl-btn"); btn.type = "button"; btn.setAttribute("data-id", e.v.id);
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
  var tr = mk("div", "sh-title"), h = mk("h2", null, v.n); h.id = "at-sh-title"; tr.appendChild(atIcon(v, "lg")); tr.appendChild(h); sh.appendChild(tr);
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
function showAtlas(svc, exam){
  if (exam != null) AT.ex = exam;
  if (!ATLAS) {
    atlasEl.innerHTML = ""; var box = mk("div", "loading-box"); box.appendChild(mk("p", "muted", "Loading the Azure services atlas…")); atlasEl.appendChild(box);
    loadAtlas().then(function(){ if (current === "services") { atBuild(); atRender(); if (svc) atOpen(svc); } })["catch"](function(){
      atlasEl.innerHTML = ""; var err = mk("div", "loading-box"); err.appendChild(mk("p", null, "The atlas couldn't load. Check your connection and try again."));
      var b = mk("button", "btn primary", "Try again"); b.type = "button"; b.addEventListener("click", function(){ showAtlas(svc); }); err.appendChild(b); atlasEl.appendChild(err);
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

/* ================= header and bottom bar follow the text size =================
   Measures the sticky header and the phone bottom bar into --hdr and --navh (used for
   deep-link offsets and bottom padding), and stacks the desktop header if its tabs don't fit. */
var chromeTop = $(".topbar"), chromeNav = $(".tabs"), fitQueued = false;
function fitChrome(){
  var b = document.body, ncs = getComputedStyle(chromeNav), navFixed = ncs.position === "fixed", navShown = ncs.display !== "none";
  b.classList.remove("hdr-stack");
  if (!navFixed && navShown && chromeNav.scrollWidth > chromeNav.clientWidth + 1) b.classList.add("hdr-stack");
  var tps = getComputedStyle(chromeTop).position;
  var hdr = tps === "sticky" || tps === "fixed" ? chromeTop.getBoundingClientRect().height : 0;
  var navh = navFixed && navShown ? chromeNav.getBoundingClientRect().height : 0;
  document.documentElement.style.setProperty("--hdr", Math.ceil(hdr) + "px");
  document.documentElement.style.setProperty("--navh", Math.ceil(navh) + "px");
}
function queueFit(){ if (fitQueued) return; fitQueued = true; requestAnimationFrame(function(){ fitQueued = false; fitChrome(); }); }
if (window.ResizeObserver) { var chromeRO = new ResizeObserver(queueFit); chromeRO.observe(chromeTop); chromeRO.observe(chromeNav); }
window.addEventListener("resize", queueFit);

/* ================= start ================= */
paintTop();
route(false);
fitChrome();
})();
