// Runs inside the page (see run.js): walks every guide and view and reports layout problems.
async (opts) => {
  opts = opts || {};
  const deep = !!opts.deep;
  const GUIDES = opts.guides || ['az-900', 'dp-900', 'ai-901', 'pl-300', 'dp-600', 'dp-700', 'dp-750', 'dp-300', 'dp-800'];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // two animation frames (what the page does after a scroll or a change is done by then), but never longer than the
  // fixed 60 ms this replaced: with several test browsers busy at once, frames can come slowly
  const frames = () => Promise.race([new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), wait(60)]);
  const de = document.documentElement;
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  try { localStorage.clear(); } catch (e) {}
  de.style.scrollBehavior = 'auto';
  if (opts.font) de.style.fontSize = opts.font + '%';
  if (opts.theme) $('[data-theme-set="' + opts.theme + '"]').click();
  const W = innerWidth, H = innerHeight;
  const issues = [], seen = new Set(); let checks = 0;
  const add = (view, kind, what) => { const k = kind + '|' + what; if (seen.has(k)) return; seen.add(k); if (issues.length < 80) issues.push(view + ' | ' + kind + ' | ' + what); };
  const desc = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const inScroller = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  const hasText = el => Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
  const fixedAnc = el => { for (let p = el; p && p !== document.body && p !== de; p = p.parentElement) { const ps = getComputedStyle(p).position; if (ps === 'fixed' || ps === 'sticky') return p; } return null; };
  const INTER = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button]';
  const shown = el => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return null; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) return null; return r; };
  const target = el => { if (el.type === 'checkbox' || el.type === 'radio') { const l = el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]')); if (l) return l; } return el; };
  const inlineText = el => { const cs = getComputedStyle(el); if (cs.display !== 'inline') return false; const p = el.parentElement; return !!p && p.textContent.trim().length > el.textContent.trim().length + 3; };
  const smallTargets = view => {
    for (const el of $$(INTER)) {
      if (el.closest('[hidden]') || inlineText(el)) continue;
      const t = target(el); const r = shown(t); if (!r) continue;
      if (r.width < 24 || r.height < 24) add(view, 'small target', desc(t) + ' "' + (t.textContent || t.getAttribute('aria-label') || '').trim().slice(0, 20) + '" ' + Math.round(r.width) + 'x' + Math.round(r.height));
    }
  };
  const covered = (view, where, half) => {
    const scrolls = de.scrollHeight > H + 2;
    for (const el of $$(INTER)) {
      if (el.closest('[hidden]')) continue;
      if (el.disabled) continue; // can't take focus or be used (an answer locked after Check): a pinned bar over it hides nothing to act on
      if (el.checkVisibility && !el.checkVisibility()) continue; // e.g. inside a closed section: it still reports a position
      const t = target(el); const r = shown(t); if (!r) continue;
      if (r.top < 0 || r.bottom > H || r.left < 0 || r.right > de.clientWidth) continue;
      if (scrolls && half === 'upper' && r.bottom > H / 2) continue;
      if (scrolls && half === 'lower' && r.top < H / 2) continue;
      if (fixedAnc(t)) continue;
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (!hit || t.contains(hit) || hit.contains(t)) continue;
      const f = fixedAnc(hit);
      if (f && f.id === 'sn-pop' && !t.closest('.topbar')) continue; // an open dropdown may cover page content, never the header
      if (f && !f.contains(t)) add(view, 'covered ' + where, desc(t) + ' by ' + desc(f));
    }
  };
  // on screen = inside the window with nothing pinned over its top and bottom edges
  // (startOnly: a long question with very large text cannot always fit whole, but its start must show)
  const onScreen = (el, startOnly) => {
    if (!el) return false; const r = el.getBoundingClientRect(); if (!r.width || !r.height || r.top < -1 || (startOnly ? r.top + 8 > H : r.bottom > H + 1)) return false;
    const x = Math.min(W - 2, r.left + Math.min(12, r.width / 2)), ys = [r.top + Math.min(3, r.height / 2)];
    if (!startOnly) ys.push(r.bottom - Math.min(3, r.height / 2));
    return ys.every(y => { const h = document.elementFromPoint(x, y); return !!h && (h === el || el.contains(h)); });
  };
  const mustSee = (view, sel, what, startOnly) => { checks++; if (!onScreen($(sel), startOnly)) add(view, 'not on screen', what); };
  // the usual visually hidden pattern (kept for screen readers) is not clipped text
  const srOnly = el => { if (el.classList.contains('sr-only')) return true; const cs = getComputedStyle(el); return cs.position === 'absolute' && parseFloat(cs.width) <= 1 && parseFloat(cs.height) <= 1 && (cs.clipPath !== 'none' || cs.clip !== 'auto'); };
  const settleScroll = async () => { for (let i = 0, y = -1; i < 30 && y !== scrollY; i++) { y = scrollY; await wait(50); } };
  let phCanvas = null;
  const check = async (view, o) => {
    o = o || {};
    checks++;
    const over = de.scrollWidth - de.clientWidth; if (over > 0) add(view, 'page scrolls sideways', over + 'px');
    for (const inp of $$('input[placeholder]')) {
      if (inp.value || !inp.getClientRects().length || inp.closest('[hidden]')) continue;
      const cs = getComputedStyle(inp), room = inp.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      phCanvas = phCanvas || document.createElement('canvas'); const ctx = phCanvas.getContext('2d');
      ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      if (ctx.measureText(inp.placeholder).width > room + 1) add(view, 'placeholder cut off', desc(inp) + ' "' + inp.placeholder.slice(0, 30) + '"');
    }
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('[hidden]') || srOnly(el)) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      if ((r.right > de.clientWidth + 1 || r.left < -1) && cs.position !== 'fixed' && !inScroller(el)) add(view, 'off-screen', desc(el) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
      if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1 && el.tagName !== 'PRE' && !el.classList.contains('tw') && !el.classList.contains('tabs') && el.id !== 'fc-filter' && !el.classList.contains('chip-row') /* phones: one row of filters, swiped */) add(view, 'scrolls sideways inside', desc(el) + ' ' + el.scrollWidth + '/' + el.clientWidth);
      if (hasText(el)) {
        if ((cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.textOverflow === 'ellipsis') && el.scrollWidth > el.clientWidth + 2) add(view, 'text cut off sideways', desc(el) + ' "' + el.textContent.trim().slice(0, 30) + '"');
        if ((cs.overflowY === 'hidden' || cs.overflowY === 'clip') && el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 3) add(view, 'text cut off vertically', desc(el) + ' "' + el.textContent.trim().slice(0, 30) + '"');
        if (parseFloat(cs.fontSize) < (el.closest('.tabs') ? 10 : 11)) add(view, 'tiny text', desc(el) + ' ' + cs.fontSize);
      }
    }
    if (deep && !o.noCover) {
      smallTargets(view);
      const settle = async y => { for (let i = 0; i < 20; i++) { scrollTo({ top: y, behavior: 'instant' }); await frames(); if (Math.abs(scrollY - Math.min(y, de.scrollHeight - H)) < 2) break; } };
      await settle(0); covered(view, 'at top', 'upper');
      await settle(de.scrollHeight); covered(view, 'at bottom', 'lower');
      scrollTo({ top: 0, behavior: 'instant' }); await frames();
    }
  };
  const header = where => {
    const bw = $('.brandwrap').getBoundingClientRect(), tools = $('.tools').getBoundingClientRect();
    const tabs = $('.tabs'), tcs = getComputedStyle(tabs);
    if (bw.right > tools.left + 1 && Math.abs(bw.top - tools.top) < 24) add(where, 'header', 'brand overlaps tools');
    Array.from(document.querySelectorAll('.brandwrap > *, .brandwrap .bt')).forEach(k => { const kr = k.getBoundingClientRect(); if (kr.width && getComputedStyle(k).display !== 'none' && kr.right > tools.left + 1 && kr.bottom > tools.top && kr.top < tools.bottom) add(where, 'header', desc(k) + ' runs under the theme and search buttons'); });
    if (tcs.position !== 'fixed' && tcs.display !== 'none' && tabs.scrollWidth > tabs.clientWidth + 1) add(where, 'header', 'tabs overflow ' + tabs.scrollWidth + '/' + tabs.clientWidth);
    // the bottom bar: guide sections, or the site navigation on the home page and atlas
    const bar = [tabs, $('.sitenav')].find(b => getComputedStyle(b).position === 'fixed' && b.getClientRects().length);
    const navShown = !!bar;
    if (navShown) {
      const nh = bar.getBoundingClientRect().height, pb = parseFloat(getComputedStyle(document.body).paddingBottom);
      if (pb + 1 < nh) add(where, 'header', 'body padding ' + pb + ' < nav ' + Math.round(nh));
      $$('.tab .ts, .sitenav .sn > span').forEach(s => { if (s.getClientRects().length && s.scrollWidth > s.clientWidth + 1) add(where, 'header', 'clipped nav label ' + s.textContent); });
    }
    const top = $('.topbar'), stickyH = getComputedStyle(top).position === 'sticky' ? top.getBoundingClientRect().height : 0;
    const navH = navShown ? bar.getBoundingClientRect().height : 0;
    const usable = Math.round((H - stickyH - navH) / H * 100);
    if (usable < 60) add(where, 'header', 'only ' + usable + '% of the height left for content');
    return usable;
  };
  const linkCheck = (view, id) => {
    const el = document.getElementById(id); if (!el) { add(view, 'deep link', id + ' missing'); return; }
    const top = $('.topbar'), ps = getComputedStyle(top).position;
    const tb = (ps === 'sticky' || ps === 'fixed') ? top.getBoundingClientRect().bottom : 0;
    const r = el.getBoundingClientRect();
    if (r.top < tb - 2) add(view, 'deep link lands under header', id + ' top ' + Math.round(r.top) + ' < ' + Math.round(tb));
    if (r.top > H - 40 && de.scrollTop + H < de.scrollHeight - 2) add(view, 'deep link not scrolled to', id + ' at ' + Math.round(r.top));
  };
  const go = async (h, ms) => { location.hash = h; await wait(ms || 120); for (let i = 0; i < 150 && !$('[data-view="loading"]').hidden; i++) await wait(30); await frames(); };
  const pickAnswer = n => {
    const ins = $$('#qz-opts input'); if (!ins.length) return false;
    const a = ins[n % ins.length]; a.checked = true; a.dispatchEvent(new Event('change', { bubbles: true }));
    if ($('#qz-check').disabled && ins.length > 1) { const b = ins[(n + 1) % ins.length]; b.checked = true; b.dispatchEvent(new Event('change', { bubbles: true })); }
    return true;
  };

  const res = { size: W + 'x' + H, mode: deep ? 'deep' : 'light', font: opts.font || 100, theme: opts.theme || 'auto' };
  await go('guides'); await check('hub'); res.hubUsable = header('hub');
  if (deep) {
    const chip = $$('[data-pick]').pop(); if (chip) { chip.click(); await wait(80); await check('hub picked'); }
    { const more = $('#gf-more'); if (more && more.offsetParent) { more.click(); await wait(60); }
      const tp = $('#gf-topics .chip[data-v="eng"]'); if (tp) tp.click();
      const sel = $('#gf-sort'); if (sel) { sel.value = 'progress'; sel.dispatchEvent(new Event('change')); }
      await wait(80); await check('hub filters');
      { const m = $('#sn-guides'); if (m && m.offsetParent) { m.open = true; await wait(260); await check('hub menu'); m.open = false; await wait(30); } }
      const q = $('#gf-q'); if (q) { q.value = 'zzzz'; q.dispatchEvent(new Event('input')); await wait(200); await check('hub no match'); }
      const er = $('#gf-empty-reset'); if (er) er.click(); if (sel) { sel.value = 'path'; sel.dispatchEvent(new Event('change')); }
      if (more && more.offsetParent && $('#gfilter').classList.contains('gf-open')) more.click(); await wait(60); }
    const rf = window.fetch;
    window.fetch = function (u) { return String(u).indexOf('dp-800') >= 0 ? Promise.reject(new TypeError('offline test')) : rf.apply(this, arguments); };
    location.hash = 'dp-800'; await wait(300);
    for (let i = 0; i < 100 && $('#ld-actions').hidden; i++) await wait(30);
    if ($('#ld-actions').hidden) add('load-error', 'state', 'error actions never shown');
    await check('load error');
    window.fetch = rf; $('#ld-retry').click(); await wait(300);
    for (let i = 0; i < 100 && !$('[data-view="loading"]').hidden; i++) await wait(30);
  }
  for (const g of GUIDES) {
    await go(g); await check(g);
    for (let i = 0; i < 160 && ($('#gsvc').hidden || !$('.gsv')); i++) await wait(25); await frames();
    $$('.fold-t').filter(b => b.offsetParent && b.getAttribute('aria-expanded') === 'false').forEach(b => b.click()); await wait(60); // phones: open the folded sections
    if ($('#gsvc').hidden) add(g, 'state', 'Azure services section not shown');
    else { await check(g + ' services section'); if (deep && !$('#gsvc-more').hidden) { $('#gsvc-more').click(); await wait(60); await check(g + ' services section expanded'); $('#gsvc-more').click(); } }
    if (deep) {
      const rb = $('#reset-wrap button'); if (rb) { rb.click(); await wait(40); await check(g + ' reset confirm'); const c = $$('#reset-wrap button').pop(); if (c) c.click(); }
    }
    await go(g + '-notes', 250);
    // at normal text sizes the notes themselves start on the first screen, phones held sideways included
    if (parseFloat(getComputedStyle(de).fontSize) <= 19) { scrollTo(0, 0); await wait(30); mustSee(g + '-notes', '#notes-article .domain h2', 'the start of the first notes heading on the first screen', true); }
    // phones start with the notes closed: check that view, then open them so every line is still audited
    { const fa = $('#notes-fold-all'); if (fa && fa.textContent === 'Expand all') { await check(g + '-notes closed'); fa.click(); await wait(80); } }
    await check(g + '-notes');
    res.guideUsable = header(g + '-notes');
    if (deep) {
      const td = $('#toc-details'); td.open = !td.open; await wait(50); await check(g + '-notes contents ' + (td.open ? 'open' : 'closed')); td.open = !td.open;
      $('[data-mode="quick"]').click(); await wait(80); await check(g + '-notes quick review'); $('[data-mode="full"]').click(); await wait(40);
      const objs = $$('#notes-article .obj'), last = objs[objs.length - 1].id, nd = $$('#notes-article .dhead').length;
      await go(g + '-d' + nd, 200); linkCheck(g + '-d' + nd, 'd' + nd);
      await go(g + '-' + last, 200); linkCheck(g + '-' + last, last);
      await go(g + '-o-1-1', 200); linkCheck(g + '-o-1-1', 'o-1-1');
    }
    if (deep || g === 'pl-300') {
      await go(g + '-flashcards'); scrollTo(0, 0); await wait(40); mustSee(g + '-flashcards', '#fc-show', '"Show answer" on the first screen');
      await check(g + '-flashcards');
      $('#fc-show').click(); await wait(450); mustSee(g + '-flashcard back', '#fc-knew', '"I knew it" after turning the card');
      await check(g + '-flashcard back'); $('#fc-learn').click(); await wait(40);
      if (deep) { const ch = $$('#fc-filter .chip'); ch[ch.length - 1].click(); await wait(80); await check(g + '-flashcards last area');
        { const row = $('#fc-filter').getBoundingClientRect(), on = ch[ch.length - 1].getBoundingClientRect(); if (on.right > row.right + 1 || on.left < row.left - 1) add(g + '-flashcards', 'selected filter out of sight', Math.round(on.left) + '..' + Math.round(on.right)); } ch[0].click(); await wait(40); }
      await go(g + '-practice'); await check(g + '-practice setup');
      $('#qz-setup [data-qmode=quick]').click(); await wait(120);
      mustSee(g + '-practice question', '#qz-check', '"Check answer" without scrolling');
      await check(g + '-practice question');
      for (let n = 0; n < 10; n++) {
        if (!pickAnswer(n)) break;
        $('#qz-check').click(); await wait(20);
        if (n === 0) {
          await settleScroll();
          mustSee(g + '-practice feedback', '#qz-q', 'the start of the question, once checked', true);
          mustSee(g + '-practice feedback', '#qz-check', '"Next question" without scrolling');
          mustSee(g + '-practice feedback', '#qz-feedback b', 'the verdict that starts the explanation, once checked', true);
          await check(g + '-practice feedback');
        }
        $('#qz-check').click(); await wait(20);
      }
      await wait(150); await check(g + '-practice results');
      $('#qz-choose').click(); await wait(80);
      if (deep) {
        await check(g + '-practice setup after a run');
        const ab = $$('#area-btns .chip'); ab[ab.length - 1].click(); await wait(120); pickAnswer(0); $('#qz-check').click(); await wait(20); $('#qz-check').click(); await wait(40);
        await check(g + '-practice one area');
        $('#qz-exit').click(); await wait(120); await check(g + '-practice resume offered');
      }
    }
    if (!$('.tab[data-view="memory"]').hidden) {
      await go(g + '-memory', 250); await check(g + '-memory');
      const press = async v => { const bt = $$('.lay[data-lay-area="mem"] button[data-lay="' + v + '"], .lay[data-lay-area="games"] button[data-lay="' + v + '"]').find(x => x.offsetParent); if (bt) { bt.click(); await wait(80); } };
      await go(g + '-memory-hooks', 150); await check(g + '-memory hooks');
      if (deep) {
        $('[data-flip-all]').click(); await wait(60); await check(g + '-memory all tiles open');
        const rg = $('.sw-range'); if (rg) { rg.value = rg.max; rg.dispatchEvent(new Event('input')); }
        await press('pages'); await check(g + '-memory hooks paged'); await press('scroll');
        await go(g + '-memory-sorts', 150); await check(g + '-memory sorters');
        const sb = $$('.srt-b'); if (sb.length) { sb[sb.length - 1].click(); await wait(40); await check(g + '-memory sorter feedback'); }
        await press('pages'); await check(g + '-memory sorters paged');
        const chips = $$('.srt-pick .chip'); if (chips.length) { chips[chips.length - 1].click(); await wait(40); for (let i = 0; i < 12 && $('.srt-b'); i++) { $$('.srt-b')[0].click(); $('.srt-next').click(); await wait(10); } await check(g + '-memory sorter result'); }
        await press('scroll');
        await go(g + '-memory-path', 150); await check(g + '-memory path'); if (g === 'dp-900') {
          await go(g + '-practice', 150); const mm = $('#mode-mock'); if (mm) { mm.click(); await wait(150); mustSee(g + '-mock exam', '#mk-next', '"Next" without scrolling'); mustSee(g + '-mock exam', '#mk-time', 'the clock'); await check(g + '-mock exam'); $('#mk-submit').click(); await wait(60); await check(g + '-mock confirm'); $('#mk-no').click(); $('#mk-leave').click(); await wait(80); await check(g + '-mock resume offered'); }
          await go(g + '-notes', 150); const ro = $('#read-open'); if (ro) { ro.click(); await wait(60); await check(g + '-reading settings'); ro.click(); }
          await go('guides', 200); const ex = $('#bk-export'); if (ex) { ex.click(); await wait(60); await check('hub backup panel'); }
          const so = $('#search-open'); if (so && so.offsetParent) { so.click(); await wait(80); $('#search-q').value = 'storage'; $('#search-q').dispatchEvent(new Event('input')); await wait(1500); await check('hub search results', { noCover: true }); $('#search-close').click(); await wait(40); }
        }
        for (let i = 0; i < 6 && $('.pw-o'); i++) { $$('.pw-o')[$$('.pw-o').length - 1].click(); await wait(20); } await check(g + '-memory path result');
        await press('pages'); await check(g + '-memory path paged'); await press('scroll');
        await go(g + '-memory-scen', 150); await check(g + '-memory scenarios');
        const so = $$('.sc-o'); if (so.length) { so[0].click(); await wait(60); await check(g + '-memory scenario answered'); }
        await press('pages'); const p1 = $$('.sc-o'); if (p1.length) { p1[0].click(); await wait(60); await check(g + '-memory scenario paged answered'); }
        await press('scroll');
        const mm = $('.sc-missed'); if (mm) { mm.click(); await wait(40); await check(g + '-memory my misses'); }
        await go(g + '-notes', 200);
        const nb = v => $('.notes-head .lay button[data-lay="' + v + '"]'); if (nb('pages')) { nb('pages').click(); await wait(100); await check(g + '-notes paged'); nb('scroll').click(); await wait(60); }
        await go(g + '-practice', 150);
        const qb = v => $('#qz-lay-setup button[data-lay="' + v + '"]');
        if (qb('scroll')) { qb('scroll').click(); $('#qz-setup [data-qmode=quick]').click(); await wait(150); await check(g + '-practice scroll list');
          const it = $('.qz-item'); if (it) { it.querySelector('input').click(); it.querySelector('.qz-actions .btn').click(); await wait(60); await check(g + '-practice scroll feedback'); }
          $('#qz-exit').click(); await wait(80); qb('pages').click(); await wait(40); }
      }
    }
    await go(g + '-cheatsheet'); await check(g + '-cheatsheet');
    if (deep) { const f = $('#cs-filter'); f.value = 'zzqqx'; f.dispatchEvent(new Event('input', { bubbles: true })); await wait(60); await check(g + '-cheatsheet no match'); f.value = ''; f.dispatchEvent(new Event('input', { bubbles: true })); }
    if (deep || g === 'pl-300') { await go(g + '-plan'); await check(g + '-plan'); }
  }
  {
    localStorage.setItem('dp300:mockhist', JSON.stringify(Array.from({ length: 20 }, (_, i) => ({ d: Date.now() - (20 - i) * 864e5, pct: i === 19 ? 100 : 40 + i * 3, by: { 1: [5, 10], 2: [6, 10], 3: [7, 10], 4: [8, 10], 5: [9, 10] } }))));
    await go('dp-300-practice', 400); await check('mock history');
    const nums = $$('.mh-x').filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
    if (nums.some((r, i) => i && r.left < nums[i - 1].right - 0.5)) add('mock history', 'numbers overlap', '.mh-x');
    localStorage.removeItem('dp300:mockhist');
  }
  if (deep) {
    await go('ai-901-flashcards');
    const per = $('#fc-size'); per.value = '0'; per.dispatchEvent(new Event('change', { bubbles: true })); await wait(40); // one round of the whole set, so all of it ends up known
    for (let n = 0; n < 200 && $('#fc-done').hidden; n++) { $('#fc-show').click(); $('#fc-knew').click(); }
    await wait(450); await check('flashcards round done');
    const hk = $('#fc-hide'); hk.checked = true; hk.dispatchEvent(new Event('change', { bubbles: true })); await wait(60); await check('flashcards all known');
    per.value = '20'; per.dispatchEvent(new Event('change', { bubbles: true }));
    await go('guides'); await check('hub with progress');
    // the back-to-top button appears two screens down a long page
    // (on phones it shows while scrolling back up)
    await go('dp-300-notes', 250); scrollTo({ top: Math.max(2700, H * 2.8), behavior: 'instant' }); await wait(150); scrollTo({ top: Math.max(2500, H * 2.5), behavior: 'instant' }); for (let i = 0; i < 80 && $('#totop').hidden; i++) await wait(25); await frames();
    if ($('#totop').hidden && scrollY > H * 2) add('dp-300-notes', 'state', 'back-to-top button not shown after scrolling'); await check('notes scrolled', { noCover: true });
  }
  $('#search-open').click(); const q = $('#search-q'); q.value = 'data'; q.dispatchEvent(new Event('input')); await wait(120);
  await check('search results', { noCover: true });
  const sb = $('.search-box').getBoundingClientRect(); if (sb.top < 0 || sb.bottom > H + 1) add('search', 'search box off screen', Math.round(sb.top) + '..' + Math.round(sb.bottom));
  if (deep) { q.value = 'qqzzxx'; q.dispatchEvent(new Event('input')); await wait(100); await check('search no results', { noCover: true }); }
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  location.hash = 'services'; for (let i = 0; i < 160 && !$('.svc'); i++) await wait(25); await frames();
  { await check('atlas filters closed'); const fb = $('#at-filter-btn'); if (fb && fb.getAttribute('aria-expanded') === 'false') fb.click(); await wait(80); }
  if (!$('.svc')) add('atlas', 'state', 'atlas cards never rendered');
  await check('atlas cards'); header('atlas');
  const views = $$('.at-views button');
  if (views.length === 3) {
    views[1].click(); await wait(60); await check('atlas timeline');
    views[2].click(); await wait(60); await check('atlas family trees');
    views[0].click(); await wait(40);
  }
  if (deep) {
    const st = $$('.at-stat'); if (st[3]) { st[3].click(); await wait(40); await check('atlas retired filter'); st[3].click(); }
    const ec = $$('.at-exams .chip'); if (ec[2]) { ec[2].click(); await wait(40); await check('atlas exam filter'); ec[0].click(); }
    const cc = $$('.at-cats .chip'); if (cc[6]) { cc[6].click(); await wait(40); await check('atlas one category'); cc[0].click(); }
    const qi = $('#at-q'); if (qi) { qi.value = 'zzqqxx'; qi.dispatchEvent(new Event('input')); await wait(200); await check('atlas no results'); qi.value = ''; qi.dispatchEvent(new Event('input')); await wait(200); }
    location.hash = 'services-frontdoor'; await wait(250); for (let i = 0; i < 20 && $('.at-sheet').getAnimations().some(an => an.playState === 'running'); i++) await wait(50);
    if ($('.at-sheet-wrap').hidden) add('atlas', 'state', 'detail panel did not open');
    await check('atlas detail panel', { noCover: true });
    const sh = $('.at-sheet').getBoundingClientRect(); if (sh.left < -1 || sh.right > de.clientWidth + 1 || sh.top < -1 || sh.bottom > H + 1) add('atlas', 'detail panel off screen', Math.round(sh.left) + ',' + Math.round(sh.top) + ' .. ' + Math.round(sh.right) + ',' + Math.round(sh.bottom));
    smallTargets('atlas detail panel');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await wait(80);
    if (!$('.at-sheet-wrap').hidden) add('atlas', 'state', 'Escape did not close the panel');
  }
  await go('guides');
  if (opts.theme) $('[data-theme-set="auto"]').click();
  de.style.fontSize = ''; de.style.scrollBehavior = '';
  try { localStorage.clear(); } catch (e) {}
  res.checks = checks; res.n = issues.length; res.issues = issues;
  return res;
}
