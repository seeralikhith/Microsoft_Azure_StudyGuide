// Runs inside the page (see run.js): text contrast (WCAG AA) and the things a screen reader needs:
// names on controls, valid references, unique ids, heading order and landmarks; that keyboard focus
// never lands under the header or bottom bar (WCAG 2.2, 2.4.11); and, with forced colours (Windows
// high contrast), that selected and filled states stay visible.
async (opts) => {
  opts = opts || {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const q = (s) => document.querySelector(s), qa = (s, r) => Array.from((r || document).querySelectorAll(s));
  const issues = new Map(); let checked = 0;
  const add = (view, kind, what) => { const k = kind + " | " + what; if (!issues.has(k)) issues.set(k, view + " | " + k); };
  localStorage.clear(); document.documentElement.style.scrollBehavior = "auto";
  const still = document.createElement("style"); still.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}"; document.head.appendChild(still);

  // colours come back as rgb(), rgba() or color(srgb r g b / a)
  const colour = (s) => {
    let m = /^rgba?\(([^)]+)\)/.exec(s);
    if (m) { const p = m[1].split(/[ ,/]+/).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
    m = /^color\(srgb ([^)]+)\)/.exec(s);
    if (m) { const p = m[1].split(/[ /]+/).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p.length > 3 ? p[3] : 1]; }
    return null;
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  const background = (el) => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage.includes("gradient")) { // judge against the first colour of the gradient
        const g = /(rgba?\([^)]+\)|color\(srgb [^)]+\))/.exec(cs.backgroundImage); const c = g && colour(g[1]); if (c && c[3] > 0) layers.push(c);
      }
      const c = colour(cs.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    let out = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) out = over(layers[i], out);
    return out;
  };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const label = (e) => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const visible = (e) => { if (!e.getClientRects().length) return false; const cs = getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity > 0; };
  const faded = (e) => { for (; e; e = e.parentElement) { if (+getComputedStyle(e).opacity < 1) return true; if (e.matches("[disabled], [aria-disabled=true], .locked")) return true; } return false; };

  const accessibleName = (e) => {
    const by = e.getAttribute("aria-labelledby");
    if (by && by.split(/\s+/).some((i) => document.getElementById(i) && document.getElementById(i).textContent.trim())) return true;
    if ((e.getAttribute("aria-label") || "").trim() || (e.getAttribute("title") || "").trim()) return true;
    if (e.labels && Array.from(e.labels).some((l) => l.textContent.trim())) return true;
    if (e.matches("input, select, textarea")) return false;
    return !!e.textContent.trim() || qa("img[alt]:not([alt=''])", e).length > 0;
  };

  const check = async (view) => {
    await wait(120);
    // contrast
    qa("body *").forEach((e) => {
      if (e.closest("[aria-hidden=true], svg, .sr-only, script, style, noscript, .skip, option")) return;
      if (!Array.from(e.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim())) return;
      if (!visible(e) || faded(e)) return;
      const cs = getComputedStyle(e), fg = colour(cs.color); if (!fg) return;
      const bg = background(e), size = parseFloat(cs.fontSize), big = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
      const r = ratio(over(fg, bg), bg), need = big ? 3 : 4.5; checked++;
      if (r < need - 0.05) add(view, "contrast", label(e) + " " + r.toFixed(2) + " (needs " + need + ")");
    });
    // names, references, ids
    qa("a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button]").forEach((e) => {
      if (!visible(e) || e.closest("[aria-hidden=true]")) return; checked++;
      if (!accessibleName(e)) add(view, "no accessible name", label(e));
    });
    qa("[aria-controls], [aria-labelledby], [aria-describedby], label[for]").forEach((e) => {
      ["aria-controls", "aria-labelledby", "aria-describedby", "for"].forEach((a) => {
        (e.getAttribute(a) || "").split(/\s+/).filter(Boolean).forEach((id) => { checked++; if (!document.getElementById(id)) add(view, "broken reference", label(e) + " " + a + "=" + id); });
      });
    });
    const ids = {}; qa("[id]").forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; });
    Object.keys(ids).forEach((i) => { checked++; if (ids[i] > 1) add(view, "duplicate id", i); });
    qa("img:not([alt])").forEach((e) => add(view, "image without alt", label(e)));
    // headings and landmarks
    const main = q("main"); checked += 2;
    if (!main) add(view, "landmark", "no main");
    const seen = qa("main h1, main h2, main h3, main h4, main h5").filter(visible);
    let level = 0;
    seen.forEach((h) => { const n = +h.tagName[1]; checked++; if (level && n > level + 1) add(view, "heading level skipped", "h" + level + " to h" + n + " " + label(h) + " " + h.textContent.trim().slice(0, 30)); level = n; });
  };
  const go = async (h, ms) => { location.hash = h; await wait(ms || 400); };

  // move focus through the page both ways; whatever gets focus must not sit under something pinned to the screen
  const PINNED = ".topbar, .tabs, .sitenav, .sbar, .qz-actions, .mk-nav, .fc-actions, .more-menu, .set-pop, .totop, .notes-jump";
  const coveredBy = (el) => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return null;
    const x = Math.min(innerWidth - 2, Math.max(1, r.left + Math.min(r.width / 2, 12))), y = r.top + r.height / 2;
    if (y < 0 || y > innerHeight) return null;
    const hit = document.elementFromPoint(x, y); if (!hit || el.contains(hit) || hit.contains(el)) return null;
    for (let p = hit; p && p !== document.body; p = p.parentElement) { const ps = getComputedStyle(p).position; if (ps === "fixed" || ps === "sticky") return label(p); }
    return null;
  };
  const focusCheck = async (view) => {
    const els = qa("a[href], button:not([disabled]), input:not([type=hidden]):not([disabled]), select, summary, [tabindex]:not([tabindex='-1'])")
      .filter((e) => visible(e) && (!e.checkVisibility || e.checkVisibility()) && !e.closest(PINNED + ", [hidden], .search")).slice(0, 70);
    for (const back of [false, true]) {
      scrollTo(0, back ? document.documentElement.scrollHeight : 0); await wait(40);
      for (const e of back ? els.slice().reverse() : els) {
        e.focus(); await wait(4); if (document.activeElement !== e) continue; checked++;
        const c = coveredBy(e); if (c) add(view, "focus hidden under " + c, label(e) + (back ? " (moving back)" : " (moving on)"));
      }
    }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); scrollTo(0, 0);
  };

  if (opts.forced) {
    // forced colours replace the page's colours: selected things must still look different, bars must still fill
    // compare what is seen: the background as layered on the page (a transparent layer looks like its parent)
    const looks = (e) => { const cs = getComputedStyle(e); return [background(e).slice(0, 3).map(Math.round).join(), cs.borderTopColor, cs.color, cs.outlineStyle, cs.fontWeight].join("/"); };
    const differs = (view, on, off, what) => { checked++; if (!on || !off) { add(view, "forced colours", what + ": not found"); return; } if (looks(on) === looks(off)) add(view, "forced colours", what + " looks the same selected and not selected"); };
    const fills = (view, el, what) => { checked++; if (!el) { add(view, "forced colours", what + ": not found"); return; } const c = colour(getComputedStyle(el).backgroundColor), t = colour(getComputedStyle(el.parentElement).backgroundColor); if (!c || c[3] === 0 || (t && c.slice(0, 3).join() === t.slice(0, 3).join())) add(view, "forced colours", what + " has no visible fill"); };
    try {
      await go("guides", 700);
      differs("home", q('#gf-lvl button[aria-pressed="true"]'), q('#gf-lvl button[aria-pressed="false"]'), "level filter");
      differs("home", q('.sitenav .sn[aria-current="page"]'), q(".sitenav a.sn:not([aria-current])"), "site navigation");
      differs("home", q('#set-pop [aria-pressed="true"]'), q('#set-pop [aria-pressed="false"]'), "theme choice");
      await go("dp-900-flashcards", 1500);
      differs("flashcards", q('#fc-filter .chip[aria-pressed="true"]'), q('#fc-filter .chip[aria-pressed="false"]'), "card filter");
      differs("flashcards", q('.tab[aria-current="page"]'), q('.tab[data-view="notes"]'), "section tab");
      fills("flashcards", q("#fc-fill"), "card progress"); // shown from the first card: its track is visible either way
      await go("dp-900-practice", 500);
      differs("practice", q('#qz-lay-setup button[aria-pressed="true"]'), q('#qz-lay-setup button[aria-pressed="false"]'), "layout toggle");
      differs("practice", q('#mk-timing button[aria-pressed="true"]'), q('#mk-timing button[aria-pressed="false"]'), "mock exam time");
      await go("dp-900", 600);
      fills("overview", q("#h-obj-bar"), "objectives bar");
    } catch (e) { add("run", "stopped", String(e.stack || e).slice(0, 300)); }
    localStorage.clear();
    return { checks: checked, failures: Array.from(issues.values()).slice(0, 60) };
  }

  try {
    await go("guides", 700); await check("home"); await focusCheck("home");
    q("#pick-toggle").click(); q("#bk-export").click(); await check("home open panels");
    q("#search-open").click(); await wait(80); await check("search"); q("#search-close").click();
    for (const h of ["dp-900", "dp-900-notes", "dp-900-flashcards", "dp-900-memory", "dp-900-memory-hooks", "dp-900-memory-sorts", "dp-900-memory-path", "dp-900-memory-scen", "dp-900-practice", "dp-900-cheatsheet", "dp-900-plan"]) {
      await go(h, h === "dp-900" ? 1500 : 400); await check(h);
      if (["dp-900", "dp-900-notes", "dp-900-flashcards", "dp-900-cheatsheet", "dp-900-plan"].indexOf(h) >= 0) await focusCheck(h);
    }
    await go("dp-900"); const d = q("#ex-date"); d.value = new Date(Date.now() + 20 * 86400000).toISOString().slice(0, 10); d.dispatchEvent(new Event("change")); await check("overview with exam date");
    await go("dp-900-plan"); await check("plan with dates");
    await go("dp-900-practice"); q('#qz-setup [data-qmode="quick"]').click(); await wait(100); await focusCheck("quiz question"); q("#qz-opts input").click(); q("#qz-check").click(); await check("quiz feedback");
    q("#qz-exit").click(); q("#mode-mock").click(); await wait(100); await check("mock"); q("#mk-submit").click(); await check("mock confirm"); q("#mk-yes").click(); await wait(150); await check("mock results");
    q("#qz-choose").click(); await check("mock history");
    await go("services", 1400); await check("atlas"); await focusCheck("atlas"); q("#at-filter-btn").click(); await check("atlas filters");
    const svc = q("#atlas .svc"); if (svc) { svc.click(); await wait(300); await check("atlas panel"); }
  } catch (e) {
    add("run", "stopped", String(e.stack || e).slice(0, 300));
  }
  localStorage.clear();
  return { checks: checked, failures: Array.from(issues.values()).slice(0, 60) };
}
