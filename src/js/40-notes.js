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
  paintWeak();
  paintExamDate();
  var n = computeNext();
  $("#next-title").textContent = n.title; $("#next-text").textContent = n.text;
  setLink($("#next-btn"), n.btn, n.href, n.qmode);
  var alt = $("#next-alt");
  if (n.alt) { alt.hidden = false; setLink(alt, n.alt.label, n.alt.href, n.alt.qmode); } else alt.hidden = true;
}

/* ================= notes ================= */
var notesModeSet = function(m){
  article.classList.toggle("quick", m === "quick");
  $$(".seg button[data-mode]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-mode") === m ? "true" : "false"); });
  store.set("hub:mode", m === "quick" ? "quick" : "full");
};
$$(".seg button[data-mode]").forEach(function(b){ b.addEventListener("click", function(){ notesModeSet(b.getAttribute("data-mode")); }); });
notesModeSet(store.get("hub:mode", "full") === "quick" ? "quick" : "full");
var spy = null, noteAt = 0;
function setFold(o, fold){ o.classList.toggle("folded", fold); var b = o.querySelector(".ofold"); if (b) b.setAttribute("aria-expanded", fold ? "false" : "true"); paintFoldAll(); }
function paintFoldAll(){
  var b = $("#notes-fold-all"); if (b) b.textContent = objs.some(function(o){ return !o.classList.contains("folded"); }) ? "Collapse all" : "Expand all";
}
function saveOpen(){
  if (narrow.matches) gset("openobj", objs.map(function(o, i){ return o.classList.contains("folded") ? null : OBJ_IDS[i]; }).filter(Boolean));
}
function notesDomObjs(i){ var dom = objs[i].closest(".domain"); return $$(".obj", dom); }
function notesPaint(){
  if (!objs || !objs.length) return;
  var paged = layoutOf("notes") === "pages";
  noteAt = Math.max(0, Math.min(noteAt, objs.length - 1));
  var cur = objs[noteAt], dom = cur.closest(".domain"), inDom = notesDomObjs(noteAt);
  article.classList.toggle("paged", paged);
  var off = function(el, hide){ el.classList.toggle("pg-off", paged && hide); };
  Array.prototype.slice.call(article.children).forEach(function(el){
    if (el.classList.contains("pager") || el.classList.contains("notes-jump")) return;
    if (el.classList.contains("domain")) off(el, el !== dom); else off(el, noteAt > 0);
  });
  objs.forEach(function(o){ off(o, o !== cur); });
  $$(".dhead", article).forEach(function(h){ off(h, inDom[0] !== cur); });
  $$(".dcta", article).forEach(function(c){ off(c, inDom[inDom.length - 1] !== cur); });
  $$(".ofoot .nextlink", article).forEach(function(a){ a.classList.toggle("pg-off", paged); });
  var old = $(".pager", article); if (old) old.parentNode.removeChild(old);
  if (paged) {
    article.appendChild(pager(objs.length, noteAt, "Objective", function(i){ noteAt = i; notesPaint(); keepInView(article); }));
    var s = OBJ_IDS[noteAt];
    $$("[data-toc-obj]").forEach(function(li){ li.classList.toggle("current", li.getAttribute("data-toc-obj") === s); });
    gset("last", s);
  }
}
/* make the objective (or domain) behind a link the visible page before scrolling to it */
function notesGoTarget(id){
  var el = document.getElementById(id); if (!el || !objs) return;
  var obj = el.classList.contains("obj") ? el : (el.closest(".domain") || el).querySelector(".obj");
  var i = objs.indexOf(obj); if (i >= 0) { setFold(obj, false); saveOpen(); noteAt = i; notesPaint(); }
}
(function(){
  var head = $(".notes-head"), seg = $(".seg", head), box = mk("div", "notes-tools"), opts = mk("button", "btn sm view-opts", "View options");
  opts.type = "button"; opts.setAttribute("aria-expanded", "false"); box.id = "notes-tools"; opts.setAttribute("aria-controls", box.id);
  opts.addEventListener("click", function(){ opts.setAttribute("aria-expanded", box.classList.toggle("open") ? "true" : "false"); });
  head.appendChild(opts); head.appendChild(box); box.appendChild(seg);
  box.appendChild(layToggle("notes", function(){ notesPaint(); }));
})();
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
      a.addEventListener("click", function(e){ e.preventDefault(); notesGoTarget(next.id); next.scrollIntoView({ behavior: smooth(), block: "start" }); });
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
  var jump = mk("div", "notes-jump"), sel = mk("select"), all = mk("button", "btn sm", "Collapse all"); all.type = "button"; all.id = "notes-fold-all";
  sel.setAttribute("aria-label", "Jump to an objective");
  sel.id = "notes-jump-sel";
  sel.appendChild(new Option("Jump to an objective…", ""));
  objs.forEach(function(o, i){ sel.appendChild(new Option(objName(OBJ_IDS[i]), o.id)); });
  sel.addEventListener("change", function(){
    var el = sel.value && document.getElementById(sel.value); sel.value = ""; if (!el) return;
    notesGoTarget(el.id); fitChrome(); el.scrollIntoView({ block: "start" });
  });
  all.addEventListener("click", function(){
    var fold = objs.some(function(o){ return !o.classList.contains("folded"); });
    objs.forEach(function(o){ setFold(o, fold); }); saveOpen();
  });
  jump.appendChild(sel); jump.appendChild(all); article.insertBefore(jump, article.firstChild);
  objs.forEach(function(o, i){
    var b = mk("button", "ofold"); b.type = "button"; b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-label", "Show or hide objective " + OBJ_IDS[i]);
    b.addEventListener("click", function(){ setFold(o, !o.classList.contains("folded")); saveOpen(); });
    var head = o.querySelector(".ohead"); head.appendChild(b);
    head.addEventListener("click", function(e){ if (o.classList.contains("folded") && !e.target.closest("button, a")) { setFold(o, false); saveOpen(); } });
  });
  /* phones: every objective starts closed (except ones you opened before), so the page is short */
  if (narrow.matches) {
    var was = toSet(gget("openobj", []));
    objs.forEach(function(o, i){ setFold(o, !was[OBJ_IDS[i]]); });
  }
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
  noteAt = Math.max(0, OBJ_IDS.indexOf(gget("last", OBJ_IDS[0])));
  notesPaint();
}
function paintObjectives(){
  var n = OBJ_IDS.filter(function(id){ return got[id]; }).length;
  var jumpSel = $("#notes-jump-sel");
  if (jumpSel) {
    jumpSel.options[0].text = "Jump to… (" + n + "/" + OBJ_IDS.length + " ticked)";
    OBJ_IDS.forEach(function(id, i){ if (jumpSel.options[i + 1]) jumpSel.options[i + 1].text = (got[id] ? "✓ " : "") + objName(id); });
  }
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
  notesGoTarget(el.id);
  el.scrollIntoView({ behavior: smooth(), block: "start" });
  var td = $("#toc-details"); if (narrow.matches && td) td.open = false;
});


/* phones: the long sections at the end of a guide's overview open on request */
$$(".fold-t").forEach(function(b){
  b.addEventListener("click", function(){
    var open = document.getElementById(b.getAttribute("aria-controls")).classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });
});
