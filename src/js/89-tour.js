/* ================= first-visit tour =================
   A card on the home page, not a pop-up: it never blocks anything and can be skipped. */
var TOUR = [
  ["Start where it suits you", "Pick a guide under Your guides, or open “Not sure which exam?” for a suggestion. Each guide has notes, flashcards, memory aids, practice, a cheat sheet and a plan."],
  ["Practise like the exam", "Practice includes a timed mock exam. Your scores are kept, so you can see them improve by skill area."],
  ["Come back to review", "Flashcards you know return after 1, 3, 7, 14 and 30 days. Add your exam date on a guide to get a countdown and a daily pace."],
  ["Keep your progress safe", "Everything is saved in this browser only. Export it under Tools to keep a copy or move to another device."]
];
var tourAt = 0;
function paintTour(){
  var s = TOUR[tourAt];
  $("#tour-step").textContent = "Quick tour · " + (tourAt + 1) + " of " + TOUR.length;
  $("#tour-title").textContent = s[0]; $("#tour-text").textContent = s[1];
  $("#tour-back").disabled = tourAt === 0;
  $("#tour-next").textContent = tourAt === TOUR.length - 1 ? "Got it" : "Next";
}
function tourOpen(){ tourAt = 0; paintTour(); $("#tour").hidden = false; }
function tourClose(){ $("#tour").hidden = true; store.set("hub:tour", "done"); }
/* offered from the starter card and under Tools, never opened by itself: one place says where to start */
function tourShow(){ tourOpen(); $("#tour").scrollIntoView({ behavior: smooth(), block: "nearest" }); $("#tour-next").focus({ preventScroll: true }); }
$("#tour-start").addEventListener("click", tourShow);
$("#g-pick").addEventListener("click", function(){
  var c = $("#chooser"); c.hidden = false; c.classList.add("open"); $("#pick-toggle").setAttribute("aria-expanded", "true");
  c.scrollIntoView({ behavior: smooth(), block: "start" });
  var first = $("#pick .chip"); if (first) first.focus({ preventScroll: true });
});
$("#tour-next").addEventListener("click", function(){ if (tourAt === TOUR.length - 1) { tourClose(); return; } tourAt++; paintTour(); });
$("#tour-back").addEventListener("click", function(){ if (tourAt > 0) { tourAt--; paintTour(); } });
$("#tour-skip").addEventListener("click", tourClose);
$("#tour-again").addEventListener("click", tourShow);
$("#search-tool").addEventListener("click", openSearch);
