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
function sortGame(sorts, k, onNext){
  var t = sorts[k], card = mk("div", "srt-card"), st = { order: [], pos: 0, ok: 0, answered: false };
  card.setAttribute("data-d", t.d);
  function start(){ st.order = shuffle(t.items.map(function(_, n){ return n; })); st.pos = 0; st.ok = 0; st.answered = false; render(); }
  function render(){
    var n = st.order.length; card.innerHTML = "";
    var top = mk("div", "srt-top");
    top.appendChild(mk("span", "srt-count", st.pos < n ? t.name + " · item " + (st.pos + 1) + " of " + n : t.name));
    top.appendChild(mk("span", "srt-score", st.ok + " right")); card.appendChild(top);
    var prog = mk("div", "srt-prog"), fill = mk("span"); fill.style.width = (st.pos / n * 100) + "%"; prog.appendChild(fill); card.appendChild(prog);
    if (st.pos >= n) {
      var end = mk("div", "srt-end"), row = mk("div", "row");
      end.appendChild(mk("b", null, st.ok + " of " + n + " sorted correctly"));
      end.appendChild(mk("p", "muted", st.ok === n ? "Perfect. Try another sorter, or move on to the scenario drill." : "Run it again until every item lands first time."));
      row.appendChild(memBtn("btn primary", "Sort again", start));
      if (sorts.length > 1) row.appendChild(memBtn("btn", "Next sorter →", function(){ onNext((k + 1) % sorts.length); }));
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
    var it = t.items[st.order[st.pos]], right = bi === it[1];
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
  start(); return card;
}
function buildSorts(){
  var w = memJSON("sorts"); if (!w) return;
  var sorts = w.v, box = mk("div", "sorter");
  w.el.parentNode.insertBefore(box, w.el);
  if (layoutOf("mem") === "scroll") {
    var cards = sorts.map(function(_, i){ return sortGame(sorts, i, function(n){ cards[n].scrollIntoView({ behavior: smooth(), block: "start" }); }); });
    cards.forEach(function(c){ box.appendChild(c); });
    return;
  }
  var pick = mk("div", "chips srt-pick"), holder = mk("div"), foot = mk("div");
  sorts.forEach(function(t, i){ var b = memBtn("chip", null, function(){ open(i); }); b.setAttribute("data-d", t.d); b.appendChild(mk("i")); b.appendChild(document.createTextNode(t.name)); pick.appendChild(b); });
  function open(i){
    $$(".chip", pick).forEach(function(c, n){ c.setAttribute("aria-pressed", n === i ? "true" : "false"); });
    holder.innerHTML = ""; holder.appendChild(sortGame(sorts, i, open));
    foot.innerHTML = ""; foot.appendChild(pager(sorts.length, i, "Sorter", function(n){ open(n); keepInView(box); }));
  }
  box.appendChild(pick); box.appendChild(holder); box.appendChild(foot); open(0);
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

  /* every route through the questions, as a map you can scroll or page through */
  var routes = [];
  (function walk(node, steps){
    if (node.indexOf("r:") === 0) { routes.push({ r: v.results[node.slice(2)], steps: steps }); return; }
    var nd = v.nodes[node]; nd.o.forEach(function(opt){ walk(opt[1], steps.concat([[nd.q, opt[0]]])); });
  })(v.start, []);
  function routeCard(x){
    var c = mk("div", "pmap-card"), ol = mk("ol");
    c.setAttribute("data-d", String(x.r.s).split(".")[0]);
    c.appendChild(mk("b", "pmap-t", x.r.t));
    x.steps.forEach(function(s){ var li = mk("li"); li.appendChild(mk("span", null, s[0])); li.appendChild(mk("strong", null, s[1])); ol.appendChild(li); });
    c.appendChild(ol); c.appendChild(mk("p", null, x.r.x));
    var rv = mk("a", "review-link", "Review " + objName(x.r.s) + " →"); rv.href = objHash(x.r.s); c.appendChild(rv);
    return c;
  }
  var map = mk("div", "pmap"); map.appendChild(mk("h3", null, "All the answers and how to reach them"));
  if (layoutOf("mem") === "scroll") {
    var grid = mk("div", "pmap-grid"); routes.forEach(function(x){ grid.appendChild(routeCard(x)); }); map.appendChild(grid);
  } else {
    var holder = mk("div");
    (function open(i){ holder.innerHTML = ""; holder.appendChild(routeCard(routes[i])); holder.appendChild(pager(routes.length, i, "Answer", function(n){ open(n); keepInView(map); })); })(0);
    map.appendChild(holder);
  }
  w.el.parentNode.insertBefore(map, w.el);
}
function buildScen(d){
  var app = $("#scen-app", memBox); if (!app || !d.scen || !d.scen.length) return;
  var list = d.scen, mastered = toSet(gget("scen", [])), missed = toSet(gget("scenmiss", []));
  var S = { dom: 0, missedOnly: false, order: [], pos: 0, ok: 0, done: 0 };
  var bar = mk("div", "sc-bar"), chips = mk("div", "chips"), stat = mk("span", "sc-stat"), holder = mk("div", "sc-list");
  var scroll = layoutOf("mem") === "scroll";
  var defs = [["All", 0]].concat(G.domains.map(function(dm, i){ return [dm.short, i + 1]; }));
  defs.forEach(function(df){ var b = memBtn("chip", null, function(){ S.dom = df[1]; S.missedOnly = false; start(); }); if (df[1]) { b.setAttribute("data-d", df[1]); b.appendChild(mk("i")); } b.appendChild(document.createTextNode(df[0])); b.setAttribute("data-sd", df[1]); chips.appendChild(b); });
  var mb = memBtn("chip sc-missed", "My misses", function(){ S.missedOnly = true; start(); }); chips.appendChild(mb);
  bar.appendChild(chips); bar.appendChild(stat); app.innerHTML = ""; app.appendChild(bar); app.appendChild(holder);
  function save(){ gset("scen", Object.keys(mastered)); gset("scenmiss", Object.keys(missed)); }
  function paintBar(){
    $$(".chip", chips).forEach(function(c){ var on = c === mb ? S.missedOnly : (!S.missedOnly && +c.getAttribute("data-sd") === S.dom); c.setAttribute("aria-pressed", on ? "true" : "false"); });
    var nm = Object.keys(missed).length; mb.textContent = "My misses" + (nm ? " (" + nm + ")" : "");
    stat.textContent = Object.keys(mastered).length + " of " + list.length + " mastered";
  }
  function start(){
    S.order = shuffle(list.map(function(_, i){ return i; }).filter(function(i){ return S.missedOnly ? missed[i] : (!S.dom || list[i].d === S.dom); }));
    S.pos = 0; S.ok = 0; S.done = 0; paintBar(); render();
  }
  function tellText(t, into){
    var parts = t.split(/(\[\[|\]\])/), inTell = false, tells = [];
    parts.forEach(function(p){ if (p === "[[") { inTell = true; return; } if (p === "]]") { inTell = false; return; } if (!p) return; if (inTell) { into.appendChild(mk("mark", "tell", p)); tells.push(p); } else into.appendChild(document.createTextNode(p)); });
    return tells;
  }
  function summary(){
    var card = mk("div", "sc-card"), end = mk("div", "srt-end"), row = mk("div", "row"), n = S.order.length;
    end.appendChild(mk("b", null, S.ok + " of " + n + " right"));
    end.appendChild(mk("p", "muted", S.ok === n ? "Every giveaway spotted. Try another area or a full practice test." : "Retry your misses until the keywords feel obvious."));
    row.appendChild(memBtn("btn primary", "Drill again", function(){ start(); keepInView(app); }));
    if (Object.keys(missed).length) row.appendChild(memBtn("btn", "Retry my misses", function(){ S.missedOnly = true; start(); keepInView(app); }));
    end.appendChild(row); card.appendChild(end); return card;
  }
  function render(){
    holder.innerHTML = ""; var n = S.order.length;
    if (!n) { var empty = mk("div", "sc-card"); empty.appendChild(mk("p", "muted sc-empty", S.missedOnly ? "No misses saved. Scenarios you get wrong collect here." : "No scenarios in this area.")); holder.appendChild(empty); return; }
    if (scroll) { S.order.forEach(function(i, pos){ holder.appendChild(scCard(i, pos)); }); return; }
    holder.appendChild(S.pos >= n ? summary() : scCard(S.order[S.pos], S.pos));
  }
  function scCard(i, pos){
    var sc = list[i], card = mk("div", "sc-card"), top = mk("div", "srt-top"), n = S.order.length, answered = false;
    card.setAttribute("data-d", sc.d);
    var tag = mk("span", "sc-tag"); tag.appendChild(mk("i")); tag.appendChild(document.createTextNode(objName(sc.s))); top.appendChild(tag);
    var count = mk("span", "srt-score", "Scenario " + (pos + 1) + " of " + n + (scroll ? "" : " · " + S.ok + " right")); top.appendChild(count); card.appendChild(top);
    if (!scroll) { var prog = mk("div", "srt-prog"), fill = mk("span"); fill.style.width = (S.pos / n * 100) + "%"; prog.appendChild(fill); card.appendChild(prog); }
    var txt = mk("p", "sc-text"), tells = tellText(sc.t, txt); card.appendChild(txt);
    var opts = mk("div", "sc-opts");
    shuffle(sc.o.map(function(_, k){ return k; })).forEach(function(k){ opts.appendChild(memBtn("sc-o", sc.o[k], function(){ answer(k); })).setAttribute("data-k", k); });
    card.appendChild(opts);
    function answer(k){
      if (answered) return; answered = true;
      var right = k === sc.a; if (right) { S.ok++; mastered[i] = true; delete missed[i]; } else { missed[i] = true; delete mastered[i]; }
      S.done++; save(); paintBar(); card.classList.add("revealed");
      if (!scroll) count.textContent = "Scenario " + (pos + 1) + " of " + n + " · " + S.ok + " right";
      $$(".sc-o", card).forEach(function(b){ var kk = +b.getAttribute("data-k"); b.disabled = true; if (kk === sc.a) b.classList.add("is-correct"); else if (kk === k) b.classList.add("is-wrong"); });
      var fb = mk("div", "feedback " + (right ? "ok" : "no"));
      fb.appendChild(mk("b", null, right ? "Correct." : "Not quite: " + sc.o[sc.a] + "."));
      var give = mk("span", "sc-give"); give.appendChild(mk("span", "sc-give-k", "Giveaway")); tells.forEach(function(t){ give.appendChild(mk("mark", "tell", t)); }); fb.appendChild(give);
      fb.appendChild(mk("span", null, sc.x));
      var rv = mk("a", "review-link", "Review " + objName(sc.s) + " in the notes →"); rv.href = objHash(sc.s); fb.appendChild(rv);
      card.appendChild(fb);
      if (scroll) { if (S.done === n) holder.appendChild(summary()); return; }
      var nx = memBtn("btn primary srt-next", pos === n - 1 ? "See result" : "Next scenario →", function(){ S.pos++; render(); var f = holder.querySelector(".sc-o, .srt-end .btn"); if (f) f.focus({ preventScroll: true }); });
      card.appendChild(nx); nx.focus({ preventScroll: true }); revealFeedback(fb, nx);
    }
    return card;
  }
  start();
}
function buildHooks(){
  var wrap = $("#m-hooks .hooks", memBox); if (!wrap || layoutOf("mem") !== "pages") return;
  var cards = $$(".hook-card", wrap), foot = mk("div"), at = 0;
  wrap.classList.add("one"); wrap.parentNode.insertBefore(foot, wrap.nextSibling);
  (function open(i){
    at = i; cards.forEach(function(c, k){ c.classList.toggle("pg-off", k !== i); });
    foot.innerHTML = ""; foot.appendChild(pager(cards.length, at, "Card", function(n){ open(n); keepInView(wrap); }));
  })(0);
}
/* index page with one tile per subsection; each subsection is its own page */
function buildMemPages(d){
  var tool = $(".tool", memBox); if (!tool) return;
  var jump = $(".mem-jump", tool), index = mk("div", "mem-index"), tabs = mk("nav", "mem-jump"), ends = mk("div", "mem-ends");
  tabs.setAttribute("aria-label", "Memory aids pages"); memNames = {};
  var subs = MEM_SUBS.filter(function(m){ return $("#" + m[1], tool); });
  var counts = { hooks: $$(".flip", tool).length + " tap-to-reveal tiles", sorts: ((memJSON("sorts") || {}).v || []).length + " sorting games", path: "Step-by-step questions to the right answer", scen: (d.scen || []).length + " exam-style scenarios" };
  subs.forEach(function(m, i){
    var sec = $("#" + m[1], tool), name = $(".ms-head h2", sec).textContent, desc = $(".ms-head p", sec).textContent;
    memNames[m[0]] = name; $(".ms-n", sec).textContent = String(i + 1);
    var card = mk("a", "mem-card"); card.href = vHref("memory") + "-" + m[0];
    card.appendChild(mk("span", "ms-n", String(i + 1)));
    var tx = mk("span", "mc-t"); tx.appendChild(mk("b", null, name)); tx.appendChild(mk("span", null, desc)); tx.appendChild(mk("em", null, counts[m[0]])); card.appendChild(tx);
    index.appendChild(card);
    var tab = mk("a", "chip", null); tab.href = card.href; tab.setAttribute("data-sub", m[0]); tab.appendChild(mk("span", "mj-n", String(i + 1))); tab.appendChild(document.createTextNode(name)); tabs.appendChild(tab);
    $(".ms-head", sec).appendChild(layToggle("mem", function(){ buildMemory(d); showMem(); }));
    var end = mk("nav", "mem-end"); end.setAttribute("data-sub", m[0]); end.setAttribute("aria-label", "Next memory aid");
    var prev = subs[i - 1], next = subs[i + 1];
    var a = mk("a", "btn", prev ? "← " + "Previous section" : "← All memory aids"); a.href = vHref("memory") + (prev ? "-" + prev[0] : ""); end.appendChild(a);
    var b = mk("a", "btn primary", next ? "Next section →" : "All memory aids"); b.href = vHref("memory") + (next ? "-" + next[0] : ""); end.appendChild(b);
    ends.appendChild(end);
  });
  if (jump) jump.parentNode.removeChild(jump);
  var head = $(".tool-head", tool);
  tool.insertBefore(tabs, head.nextSibling); tool.insertBefore(index, tabs.nextSibling); tool.appendChild(ends);
}
function showMem(){
  var tool = $(".tool", memBox); if (!tool) return;
  var head = $(".tool-head", tool);
  head.hidden = !!memSub; $(".mem-index", tool).hidden = !!memSub; $("nav.mem-jump", tool).hidden = !memSub;
  MEM_SUBS.forEach(function(m){ var sec = $("#" + m[1], tool); if (sec) sec.hidden = m[0] !== memSub; });
  $$("nav.mem-jump a", tool).forEach(function(a){ if (a.getAttribute("data-sub") === memSub) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  $$(".mem-end", tool).forEach(function(n){ n.hidden = n.getAttribute("data-sub") !== memSub; });
}
/* the memory aids are about a third of a guide's page elements, so they are built on first visit */
var memBuilt = false;
function resetMemory(){ memBox.innerHTML = ""; memBuilt = false; }
function ensureMemory(){ if (!memBuilt && DATA[G.slug].memory) { buildMemory(DATA[G.slug]); memBuilt = true; } }
function buildMemory(d){
  memBox.innerHTML = d.memory || "";
  if (!d.memory) return;
  buildSteps(); buildMemPages(d); buildSorts(); buildPath(); buildScen(d); buildHooks();
}

