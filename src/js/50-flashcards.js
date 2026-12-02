/* ================= flashcards =================
   A round is a short batch (20 cards unless you choose otherwise): due cards first, then cards you
   haven't seen, then the rest of the set. Once the first card is marked, the card choices fold into
   one button in the slim bar, so the round has the screen. */
var FC_SIZES = [10, 20, 50, 0];
function fcSizeSaved(){ var n = store.get("hub:fcsize", 20); return FC_SIZES.indexOf(n) >= 0 ? n : 20; }
/* which side shows first: the term, its description (as exam questions put it: a case, then "which service?"), or a mix */
var FC_DIRS = ["t", "d", "m"];
function fcDirSaved(){ var d = store.get("hub:fcdir", "t"); return FC_DIRS.indexOf(d) >= 0 ? d : "t"; }
var FC = { d: 0, hide: false, deck: [], pos: 0, flipped: false, marks: {}, learning: [], size: fcSizeSaved(), once: 0, pick: false, dir: fcDirSaved(), rev: {} };
var fcCard = $("#fc-card");
$("#fc-size").value = String(FC.size); $("#fc-dir").value = FC.dir;
// a mixed round picks a side for each card once, so going back shows the same side
function fcRev(ci){ if (FC.dir === "t") return false; if (FC.dir === "d") return true; if (!has(FC.rev, ci)) FC.rev[ci] = Math.random() < 0.5; return FC.rev[ci]; }
// the description with the term blanked out wherever it appears (also without its brackets or "Azure", and
// its acronym when the brackets hold one, as in "Data Definition Language (DDL)" but not "Azure Migrate (SQL)")
function fcMask(c){
  var t = c.t, a = c.a, bare = t.replace(/\s*\([^)]*\)/g, ""), alts = [t, bare, t.replace(/^(Azure|Microsoft)\s+/i, "")], m = /\(([A-Z][A-Za-z0-9]{1,7})\)/.exec(t);
  var initials = bare.split(/[\s-]+/).filter(Boolean).map(function(w){ return w.charAt(0); }).join("").toUpperCase();
  if (m && (initials === m[1].toUpperCase() || initials.slice(1) === m[1].toUpperCase())) alts.push(m[1]);
  alts.filter(function(x, i, all){ return x.length >= 2 && all.indexOf(x) === i; }).sort(function(x, y){ return y.length - x.length; }).forEach(function(x){
    a = a.replace(new RegExp("(^|[^A-Za-z0-9])" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z0-9])", "gi"), "$1…");
  });
  return a;
}
function buildChips(){
  var f = $("#fc-filter"); f.innerHTML = "";
  var all = mk("button", "chip", "All cards"); all.type = "button"; all.setAttribute("data-fd", "0"); f.appendChild(all);
  var due = mk("button", "chip", "Due today"); due.type = "button"; due.setAttribute("data-fd", "-1"); f.appendChild(due);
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
function fcChips(){ $$("#fc-filter .chip").forEach(function(o){ o.setAttribute("aria-pressed", parseInt(o.getAttribute("data-fd"), 10) === FC.d ? "true" : "false"); }); fcShowChip(); }
/* on phones the filters are one scrolling row: keep the selected one in sight */
function fcShowChip(){
  var row = $("#fc-filter"), on = $('#fc-filter .chip[aria-pressed="true"]');
  if (!on || row.scrollWidth <= row.clientWidth) return;
  var left = on.getBoundingClientRect().left - row.getBoundingClientRect().left, over = left + on.offsetWidth - row.clientWidth;
  if (left < 0) row.scrollLeft += left - 8; else if (over > 0) row.scrollLeft += over + 8;
}
// the new round first: it shows the card choices again, so the chosen chip can be scrolled into sight
function fcSetDomain(d){ FC.d = d; fcNewRound(); fcChips(); }
/* the chosen set in the order rounds take it: due cards (still learning, or known and back for review),
   then cards not seen yet, then the rest, each in the order of the notes; "Due today" is shuffled */
function fcPool(){
  if (FC.d === -1) return shuffle(srsDue());
  var srs = srsAll(G.key), now = today();
  function rank(c){ var e = srs[c.t]; return e && e[1] <= now ? 0 : e || known[c.t] ? 2 : 1; }
  return CARDS.map(function(c, i){ return i; })
    .filter(function(i){ return (FC.d === 0 || CARDS[i].d === FC.d) && (!FC.hide || !known[CARDS[i].t]); })
    .map(function(i, n){ return [rank(CARDS[i]), n, i]; })
    .sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; })
    .map(function(x){ return x[2]; });
}
function fcNewRound(list){
  var pool = list || fcPool(), size = FC.once || FC.size; FC.rev = {};
  FC.once = 0;
  FC.deck = size && pool.length > size ? pool.slice(0, size) : pool;
  FC.pos = 0; FC.marks = {}; FC.flipped = false; FC.pick = false;
  fcRender(true);
}
function fcDeckName(){ return FC.d === 0 ? "All cards" : FC.d === -1 ? "Due today" : dShort(FC.d); }
function fcRender(instantFlip){
  var empty = FC.deck.length === 0, done = !empty && FC.pos >= FC.deck.length;
  $("#fc-empty").hidden = !empty; $("#fc-run").hidden = empty || done; $("#fc-done").hidden = !done;
  // once a card is marked, the choices give way to one button in the slim bar (it brings them back)
  var going = !empty && !done && Object.keys(FC.marks).length > 0, deck = $("#fc-deck");
  $("#fc-pick").hidden = going && !FC.pick;
  deck.hidden = !going; deck.setAttribute("aria-expanded", going && FC.pick ? "true" : "false");
  $("#fc-deck-n").textContent = fcDeckName();
  $("#fc-shuffle").disabled = empty || done;
  $("#fc-shuffle").hidden = empty || done; $("#fc-known-n").hidden = done; // nothing to shuffle, and the round summary says it
  if (current === "flashcards") paintSession(); // a finished or empty round brings the page's navigation back
  $("#fc-known-n").textContent = knownCount() + " of " + CARDS.length + " cards known overall.";
  paintDueChip();
  $("#fc-empty-t").textContent = FC.d === -1 ? "Nothing is due today." : "You know every card in this set.";
  $("#fc-empty-s").textContent = FC.d === -1 ? "Cards you mark come back after 1, 3, 7, 14 and 30 days." : "Include known cards to review them again, or pick another area.";
  $("#fc-show-all").hidden = FC.d === -1;
  if (done) { fcSummary(); return; }
  if (empty) return;
  var c = CARDS[FC.deck[FC.pos]];
  if (instantFlip) fcCard.classList.add("instant");
  fcCard.classList.toggle("flipped", FC.flipped);
  $("#fc-term").textContent = c.t; $("#fc-term2").textContent = c.t; $("#fc-def").textContent = c.a;
  var rev = fcRev(FC.deck[FC.pos]), qd = $("#fc-qdef");
  $("#fc-term").hidden = rev; $("#fc-ask").hidden = !rev; qd.hidden = !rev; qd.textContent = rev ? fcMask(c) : "";
  $("#fc-aterm").hidden = !rev; $("#fc-aterm").textContent = c.t; $("#fc-term2").hidden = rev; $("#fc-def").classList.toggle("sub", rev);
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
  fcCard.setAttribute("aria-label", FC.flipped ? c.t + ": " + c.a + " Press to flip back." : rev ? "Which term is this? " + fcMask(c) + " Press to show the answer." : c.t + ". Press to show the answer.");
}
function keepFocus(){ var a = document.activeElement; if (a && a !== document.body && a.offsetParent === null && fcCard.offsetParent !== null) fcCard.focus({ preventScroll: true }); }
function fcFlip(){
  if (!FC.deck.length || FC.pos >= FC.deck.length) return;
  var onCard = document.activeElement === fcCard; FC.flipped = !FC.flipped; fcRender(false); keepFocus();
  // turned from the card itself, focus stays put and only its label changes: read the other side
  // (from "Show answer", focus moves to the card, which reads its new label)
  if (onCard) say("fc-say", fcCard.getAttribute("aria-label")); else say("fc-say", "");
}
function fcGo(p){ FC.pos = Math.max(0, p); FC.flipped = false; fcRender(true); keepFocus(); }
function fcMark(kind){
  if (!FC.flipped || FC.pos >= FC.deck.length) return;
  var c = CARDS[FC.deck[FC.pos]]; FC.marks[FC.pos] = kind; FC.pick = false;
  if (kind === "k") known[c.t] = true; else delete known[c.t];
  gset("known", Object.keys(known)); srsMark(c.t, kind === "k"); actAdd("cards"); fcGo(FC.pos + 1);
}
function fcSummary(){
  var k = 0, l = 0; FC.learning = [];
  Object.keys(FC.marks).forEach(function(p){ if (FC.marks[p] === "k") k++; else { l++; FC.learning.push(FC.deck[p]); } });
  $("#fc-done-title").textContent = l === 0 ? "You knew all " + k + " cards in this round." : "Round complete.";
  // when this round's cards come back: the review schedule, said in plain words
  var srs = srsAll(G.key), now = today(), next = null;
  Object.keys(FC.marks).forEach(function(p){ if (FC.marks[p] !== "k") return; var e = srs[CARDS[FC.deck[p]].t]; if (e && e[1] > now && (next == null || e[1] < next)) next = e[1]; });
  var back = (next != null ? " The cards you knew come back from " + dayLabel(next - now) + "." : "") + (l ? " The ones you're still learning are due again today." : "");
  $("#fc-done-text").textContent = (l === 0 ? "Try another area, or check yourself with practice questions." : "You knew " + k + " and are still learning " + l + ". Go through those " + l + " again while they're fresh.") + back;
  var again = $("#fc-again"); again.hidden = l === 0; again.textContent = "Review the " + l + " I'm still learning";
  // the next round of this set (the cards still being learned come first in it); none if those are all that is left
  var pool = fcPool(), mine = toSet(FC.learning.map(String)), more = pool.filter(function(i){ return !mine[i]; }).length;
  var next = $("#fc-restart"), n = FC.size ? Math.min(FC.size, pool.length) : pool.length;
  next.hidden = !more; next.textContent = FC.size ? "Next " + plural(n, "card") : "Start a new round";
  next.classList.toggle("primary", l === 0);
  var qz = $("#fc-quiz"); qz.setAttribute("data-qmode", FC.d > 0 ? "d" + FC.d : "quick"); qz.href = vHref("practice");
  var a = document.activeElement; if (!a || a === document.body || a.offsetParent === null) (l ? again : more ? next : qz).focus({ preventScroll: true });
}
/* swipe the turned card: right for "I knew it", left for "still learning" (the buttons and keys stay).
   The card follows the finger; a short drag springs back; a drag never also counts as a tap. */
var fcSwiped = false;
(function(){
  var sx = 0, sy = 0, dx = 0, down = false, moved = false, pid = null;
  function reset(){ fcCard.style.transform = ""; fcCard.style.transition = ""; fcCard.classList.remove("swipe-k", "swipe-l"); }
  fcCard.addEventListener("pointerdown", function(e){
    if (!FC.flipped || e.button > 0) return;
    down = true; moved = false; dx = 0; sx = e.clientX; sy = e.clientY; pid = e.pointerId;
  });
  fcCard.addEventListener("pointermove", function(e){
    if (!down || e.pointerId !== pid) return;
    dx = e.clientX - sx; var dy = e.clientY - sy;
    if (!moved) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { down = false; return; } if (Math.abs(dx) < 12) return; moved = true; try { fcCard.setPointerCapture(pid); } catch (err) {} }
    fcCard.style.transition = "none";
    fcCard.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 30).toFixed(2) + "deg)";
    fcCard.classList.toggle("swipe-k", dx > 70); fcCard.classList.toggle("swipe-l", dx < -70);
  });
  function end(e){
    if (!down || (e && e.pointerId !== pid)) return;
    down = false; var d = dx; reset();
    if (!moved) return;
    fcSwiped = true; setTimeout(function(){ fcSwiped = false; }, 400); // the click that follows a drag is not a tap
    if (Math.abs(d) > 90) fcMark(d > 0 ? "k" : "l");
  }
  fcCard.addEventListener("pointerup", end);
  fcCard.addEventListener("pointercancel", function(){ down = false; reset(); });
})();
fcCard.addEventListener("click", function(){ if (fcSwiped) { fcSwiped = false; return; } fcFlip(); });
$("#fc-show").addEventListener("click", fcFlip);
$("#fc-prev").addEventListener("click", function(){ if (FC.pos > 0) fcGo(FC.pos - 1); });
$("#fc-learn").addEventListener("click", function(){ fcMark("l"); });
$("#fc-knew").addEventListener("click", function(){ fcMark("k"); });
$("#fc-again").addEventListener("click", function(){ fcNewRound(FC.learning.slice()); });
$("#fc-restart").addEventListener("click", function(){ fcNewRound(); });
$("#fc-shuffle").addEventListener("click", function(){ FC.deck = shuffle(FC.deck); FC.pos = 0; FC.marks = {}; FC.flipped = false; fcRender(true); });
$("#fc-hide").addEventListener("change", function(e){ FC.hide = e.target.checked; fcNewRound(); });
$("#fc-dir").addEventListener("change", function(e){
  FC.dir = FC_DIRS.indexOf(e.target.value) >= 0 ? e.target.value : "t"; store.set("hub:fcdir", FC.dir);
  FC.rev = {}; FC.flipped = false; fcRender(true); // the same round, shown the other way
});
$("#fc-size").addEventListener("change", function(e){ var n = parseInt(e.target.value, 10); FC.size = FC_SIZES.indexOf(n) >= 0 ? n : 20; store.set("hub:fcsize", FC.size); fcNewRound(); });
/* the slim bar's card button: the card choices come back (to change set, which starts a new round) */
$("#fc-deck").addEventListener("click", function(){
  FC.pick = !FC.pick; fcRender(false);
  if (!FC.pick) return;
  var pick = $("#fc-pick"), on = $('#fc-filter .chip[aria-pressed="true"]') || $("#fc-filter .chip");
  pick.scrollIntoView({ block: "nearest" }); fcShowChip(); if (on) on.focus({ preventScroll: true });
});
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

