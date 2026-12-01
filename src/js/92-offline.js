/* ================= offline copy of every guide =================
   Only for the real website (not when shown inside another page). The service worker saves all the
   guides on the first visit; this shows whether it succeeded and lets you try again. */
function offlineSupported(){
  return "serviceWorker" in navigator && window.top === window && (location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname));
}
function offlineSay(text, retry){
  $("#off-status").textContent = text;
  $("#off-retry").hidden = !retry;
}
function guideNames(urls){
  return urls.map(function(u){ var m = /guides\/([\w-]+)\.json$/.exec(u); return !m ? null : m[1] === "services" ? "the Azure atlas" : m[1].toUpperCase(); }).filter(Boolean);
}
function offlineCheck(){
  navigator.serviceWorker.ready.then(function(reg){
    var channel = new MessageChannel();
    channel.port1.onmessage = function(e){
      var s = e.data, lost = guideNames(s.missing);
      if (!s.missing.length) { offlineSay("All " + READY.length + " guides and the atlas are saved on this device.", false); return; }
      offlineSay(lost.length ? "Not saved yet: " + lost.join(", ") + "." : "Some site files aren't saved yet.", true);
    };
    reg.active.postMessage({ type: "offline-check" }, [channel.port2]);
  });
}
/* ask the browser not to clear the saved copy when space runs low */
function keepStorage(){ if (navigator.storage && navigator.storage.persist) navigator.storage.persist()["catch"](function(){}); }
function startOffline(){
  if (!offlineSupported()) { offlineSay("Offline saving works on the website, not inside this viewer.", false); return; }
  offlineSay("Saving the guides for offline use…", false);
  window.addEventListener("load", function(){
    navigator.serviceWorker.register("sw.js").then(offlineCheck, function(){ offlineSay("This browser wouldn't save the guides for offline use.", false); });
  });
  window.addEventListener("online", offlineCheck); // fetch anything missed while the connection was down
  if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) keepStorage();
}
$("#off-retry").addEventListener("click", function(){ offlineSay("Saving the guides for offline use…", false); keepStorage(); offlineCheck(); });
