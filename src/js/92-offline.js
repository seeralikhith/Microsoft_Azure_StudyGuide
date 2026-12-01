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
var offlineAsk = 0, offlineTimer = null;
function offlineShow(s){
  var lost = guideNames(s.missing);
  if (!s.missing.length) { offlineSay("All " + READY.length + " guides and the atlas are saved on this device.", false); return; }
  offlineSay(lost.length ? "Not saved yet: " + lost.join(", ") + "." : "Some site files aren't saved yet.", true);
}
function offlineCheck(){
  var ask = ++offlineAsk, tries = 0; // a newer check replaces this one
  clearTimeout(offlineTimer);
  (function send(){
    navigator.serviceWorker.ready.then(function(reg){
      if (ask !== offlineAsk) return;
      var channel = new MessageChannel();
      channel.port1.onmessage = function(e){ if (ask !== offlineAsk) return; offlineAsk++; clearTimeout(offlineTimer); offlineShow(e.data); };
      reg.active.postMessage({ type: "offline-check" }, [channel.port2]);
      clearTimeout(offlineTimer);
      if (++tries < 20) offlineTimer = setTimeout(send, 3000);
      else offlineTimer = setTimeout(function(){ offlineSay("Couldn't check the saved copy. Reload the page, or try again.", true); }, 3000);
    });
  })();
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
  navigator.serviceWorker.addEventListener("controllerchange", offlineCheck); // an updated worker has taken over
  if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) keepStorage();
}
/* a short notice when the connection drops or comes back; offline it stays until dismissed or back online */
var netTimer = null;
function netSay(text, stay){
  var n = $("#net-note"); $("#net-text").textContent = text; n.hidden = false; n.classList.toggle("off", !!stay);
  clearTimeout(netTimer); if (!stay) netTimer = setTimeout(function(){ n.hidden = true; }, 4000);
}
window.addEventListener("offline", function(){ netSay("You're offline. Guides saved on this device still work.", true); });
window.addEventListener("online", function(){ netSay("Back online.", false); });
$("#net-x").addEventListener("click", function(){ clearTimeout(netTimer); $("#net-note").hidden = true; });
if (navigator.onLine === false) netSay("You're offline. Guides saved on this device still work.", true);
$("#off-retry").addEventListener("click", function(){ offlineSay("Saving the guides for offline use…", false); keepStorage(); offlineCheck(); });
