/* ================= progress export and import =================
   Everything is kept in localStorage, so a backup is just the app's own keys as JSON. */
function backupKey(k){
  if (k === "dp900:theme") return true;
  var head = k.split(":")[0];
  return k.indexOf(":") > 0 && (head === "hub" || head === "atlas" || GUIDES.some(function(g){ return g.key === head; }));
}
function backupKeys(){
  var out = [];
  try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (backupKey(k)) out.push(k); } } catch (e) {}
  return out.sort();
}
function backupText(){
  var data = {};
  backupKeys().forEach(function(k){ data[k] = localStorage.getItem(k); });
  return JSON.stringify({ app: "study-guides", version: 1, exported: new Date().toISOString(), data: data });
}
/* accepts only this app's file, and only its own keys holding valid JSON */
function backupParse(text){
  var o; try { o = JSON.parse(text); } catch (e) { return null; }
  if (!o || o.app !== "study-guides" || !o.data || typeof o.data !== "object") return null;
  var data = {}, n = 0;
  Object.keys(o.data).forEach(function(k){
    var v = o.data[k];
    if (!backupKey(k) || typeof v !== "string") return;
    try { JSON.parse(v); } catch (e) { return; }
    data[k] = v; n++;
  });
  return n ? { data: data, count: n, when: typeof o.exported === "string" ? o.exported.slice(0, 10) : "an unknown date" } : null;
}
function backupWrite(data){
  backupKeys().forEach(function(k){ localStorage.removeItem(k); });
  Object.keys(data).forEach(function(k){ localStorage.setItem(k, data[k]); });
}
/* settings that are read once at start-up are read again, so a restore shows without reloading */
function applyStoredSettings(){
  G = null; // the next visit to a guide reads its progress again
  GF = gfLoad();
  themePref = savedTheme(); applyTheme();
  notesModeSet(store.get("hub:mode", "full") === "quick" ? "quick" : "full");
  applyReading();
  FC.size = fcSizeSaved(); $("#fc-size").value = String(FC.size);
  FC.dir = fcDirSaved(); $("#fc-dir").value = FC.dir; FC.rev = {};
  AT.view = store.get("atlas:view", "cards"); if (["cards", "timeline", "lineage"].indexOf(AT.view) < 0) AT.view = "cards";
}
function backupRestore(b){
  var before = {};
  try {
    backupKeys().forEach(function(k){ before[k] = localStorage.getItem(k); });
    backupWrite(b.data);
  } catch (e) {
    try { backupWrite(before); } catch (e2) {}
    return false;
  }
  applyStoredSettings();
  return true;
}
(function(){
  var box = $("#backup"), panel = $("#bk-panel"), area = $("#bk-text"), msg = $("#bk-msg"), actions = $("#bk-actions");
  function say(t){ msg.textContent = t; }
  function buttons(list){
    actions.innerHTML = "";
    list.forEach(function(x){ var b = mk("button", x[2] || "btn sm", x[0]); b.type = "button"; b.addEventListener("click", x[1]); actions.appendChild(b); });
  }
  function close(){ panel.hidden = true; area.value = ""; }
  /* inside a viewer that provides saving (a published artifact), ask it; on the plain site use a
     download link; inside any other frame neither works, so only "Copy text" is offered */
  var viewerSave = null, framed = window.top !== window;
  if (window.claude && window.claude.use) window.claude.use("downloads").then(function(d){ viewerSave = d; }, function(){});
  function canDownload(){ return !!viewerSave || !framed; }
  function download(text){
    var name = "study-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    if (viewerSave) {
      viewerSave.save({ filename: name, data: text }).then(function(){ say("Saved " + name + "."); backedUp(); }, function(e){
        say(e && e.code === "declined" ? "Not saved. You can try again or use Copy text." : "The file couldn't be saved here: use Copy text instead.");
      });
      return;
    }
    var a = mk("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
    backedUp();
  }
  $("#bk-export").addEventListener("click", function(){
    var text = backupText(), n = backupKeys().length;
    panel.hidden = false; area.value = text; area.readOnly = true;
    say(n ? "Your backup holds " + n + " saved items. " + (canDownload() ? "Download it, or copy the text" : "Copy the text") + " and keep it somewhere safe." : "There is no progress to back up yet.");
    buttons((canDownload() ? [["Download file", function(){ download(text); }, "btn sm primary"]] : []).concat([
      ["Copy text", function(){
        area.focus(); area.select();
        var done = function(){ say("Copied."); backedUp(); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function(){ say("Press Ctrl+C to copy the selected text."); });
        else say("Press Ctrl+C to copy the selected text.");
      }],
      ["Close", close]
    ]));
  });
  $("#bk-import").addEventListener("click", function(){
    panel.hidden = false; area.value = ""; area.readOnly = false;
    say("Choose your backup file, or paste its text below.");
    buttons([["Choose file", function(){ $("#bk-file").click(); }, "btn sm primary"], ["Check pasted text", function(){ review(area.value); }], ["Close", close]]);
    area.focus();
  });
  $("#bk-file").addEventListener("change", function(){
    var f = this.files && this.files[0]; this.value = "";
    if (!f) return;
    var r = new FileReader(); r.onload = function(){ area.value = String(r.result); review(area.value); }; r.readAsText(f);
  });
  function review(text){
    var b = backupParse(text);
    if (!b) { say("That isn't a backup from this site. Nothing was changed."); return; }
    say("Backup from " + b.when + " with " + b.count + " saved items. Replacing removes the progress saved here now.");
    buttons([
      ["Replace my progress", function(){
        var ok = backupRestore(b);
        paintGuides(); close(); panel.hidden = false; area.hidden = true;
        say(ok ? "Progress restored." : "This browser wouldn't save the data.");
        buttons([["Close", function(){ area.hidden = false; close(); }]]);
      }, "btn sm primary"],
      ["Cancel", close]
    ]);
  }
  box.hidden = false;
  paintBackupAge();
})();

/* progress lives in this browser only, so the home page reminds you to keep a copy. Safari can delete a
   site's saved data after seven days without a visit (unless it was added to the Home Screen or Dock), so
   there the reminder comes as soon as there is progress; elsewhere after five days of study, monthly at most */
function backedUp(){ store.set("hub:backupAt", today()); paintBackupAge(); paintKeepNote(); }
function paintBackupAge(){
  var last = +store.get("hub:backupAt", 0) || 0, d = today() - last;
  $("#bk-last").textContent = "Last backup: " + (!last ? "never." : d <= 0 ? "today." : d === 1 ? "yesterday." : d + " days ago.");
}
function storageAtRisk(){
  if (standaloneApp()) return false;
  var ua = navigator.userAgent;
  return appleMobile() || (/Safari\//.test(ua) && /Version\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\/|OPR|Android/.test(ua));
}
function paintKeepNote(){
  var t = today(), last = +store.get("hub:backupAt", 0) || 0, later = +store.get("hub:keeplater", 0) || 0, days = store.get("hub:days", []);
  var started = GUIDES.some(function(g){ return hasProgress(rawProgress(g)); }), risky = storageAtRisk();
  var show = started && (risky ? t - last >= 7 && t - later >= 14 : (Array.isArray(days) ? days.length : 0) >= 5 && t - last >= 30 && t - later >= 30);
  $("#keep-note").hidden = !show; if (!show) return;
  var mobile = appleMobile(), who = /CriOS|FxiOS|EdgiOS/.test(navigator.userAgent) ? "This browser" : "Safari"; // every iPhone browser is Safari underneath
  $("#keep-text").textContent = risky
    ? who + " can clear your progress if you don't open the guides for a week. " + (mobile ? "Add them to your Home Screen (tap Share, then Add to Home Screen)" : "Add them to your Dock (File, then Add to Dock)") + ", or download a backup."
    : "Your progress is saved only in this browser. Download a backup now and then, so you don't lose it.";
}
$("#keep-backup").addEventListener("click", function(){
  $("#backup").scrollIntoView({ behavior: smooth(), block: "start" }); $("#bk-export").click();
  var first = $("#bk-actions .btn"); if (first) first.focus({ preventScroll: true });
});
$("#keep-later").addEventListener("click", function(){ store.set("hub:keeplater", today()); $("#keep-note").hidden = true; });
