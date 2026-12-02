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
/* save a file: through the viewer's saving where there is one (a published artifact), else a download link
   (inside any other frame neither works, so callers hide the choice) */
var fileViewer = null, inFrame = window.top !== window;
if (window.claude && window.claude.use) window.claude.use("downloads").then(function(d){ fileViewer = d; }, function(){});
function canSave(){ return !!fileViewer || !inFrame; }
function saveFile(name, text, type){
  if (fileViewer) return fileViewer.save({ filename: name, data: text });
  var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  return Promise.resolve();
}
/* screen readers: a status line that is always on the page reads a short message (cleared first, so the
   same words are read again; a moment later, so a change of focus is read first) */
var sayTimers = {};
function say(id, text, delay){
  var el = document.getElementById(id); if (!el) return;
  clearTimeout(sayTimers[id]); el.textContent = "";
  if (text) sayTimers[id] = setTimeout(function(){ el.textContent = text; }, delay == null ? 150 : delay);
}

