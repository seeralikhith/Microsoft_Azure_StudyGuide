// Runs inside the page (see run.js): clicks through navigation, memory pages, layout toggles,
// filters and practice, and returns what did not behave as expected.
async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const q = (s) => document.querySelector(s), qa = (s) => Array.from(document.querySelectorAll(s));
  const shown = (s) => qa(s).filter((e) => e.offsetParent);
  const failures = []; let checks = 0;
  const expect = (what, got, want) => { checks++; if (String(got) !== String(want)) failures.push(what + ": expected " + want + ", got " + got); };
  const go = async (hash, ms) => { location.hash = hash; await wait(ms || 400); };
  const crumbs = () => qa("#backbar li").map((li) => li.textContent.replace("←", "").trim()).join(" < ");
  const lay = async (area, v) => { qa('.lay[data-lay-area="' + area + '"] button[data-lay="' + v + '"]').find((b) => b.offsetParent).click(); await wait(150); };
  localStorage.clear(); document.documentElement.style.scrollBehavior = "auto";

  try {
    // home: filters
    await go("guides", 600);
    qa("#gf-lvl button")[1].click();
    expect("fundamentals filter", shown(".gcard").length, 3);
    expect("filter button highlighted", qa("#gf-lvl button")[1].getAttribute("aria-pressed"), "true");
    q("#gf-reset").click();
    expect("clear filters", shown(".gcard").length, 9);

    // breadcrumbs and memory pages
    await go("dp-300", 1500);
    expect("overview crumbs", crumbs(), "Back to home < DP-300 overview");
    await go("dp-300-memory");
    expect("memory index cards", shown(".mem-card").length, 4);
    await go("dp-300-memory-hooks");
    expect("memory page crumbs", crumbs(), "Back to home < Back to DP-300 < Back to memory aids < Memory hooks");
    expect("hooks scroll", shown(".hook-card").length > 1, true);
    await lay("mem", "pages"); expect("hooks pages", shown(".hook-card").length, 1); await lay("mem", "scroll");
    await go("dp-300-memory-sorts");
    expect("sorters scroll", shown(".srt-card").length > 1, true);
    await lay("mem", "pages"); expect("sorters pages", shown(".srt-card").length, 1); await lay("mem", "scroll");
    await go("dp-300-memory-path");
    expect("no list of all the answers", qa(".pmap, .pmap-card").length, 0);
    expect("picker asks a question", shown(".pw-o").length > 1, true);
    await go("dp-300-memory-scen");
    expect("scenarios scroll in batches", shown(".sc-card").length, 8);
    q(".sc-more").click(); await wait(80);
    expect("more scenarios", shown(".sc-card").length, 16);
    shown(".sc-o")[0].click(); await wait(80);
    expect("scenario answered", shown(".sc-card.revealed").length, 1);
    q('.crumb-back[href="#dp-300-memory"]').click(); await wait(400);
    expect("back to memory aids", location.hash, "#dp-300-memory");

    // notes: scroll and pages
    await go("dp-300-notes");
    const objectives = shown(".obj").length;
    expect("notes scroll", objectives > 1, true);
    await lay("notes", "pages"); expect("notes pages", shown(".obj").length, 1);
    await go("dp-300-o-3-2"); expect("link opens its page", shown(".obj").map((e) => e.id).join(), "o-3-2");
    await lay("notes", "scroll"); expect("notes back to scroll", shown(".obj").length, objectives);

    // practice: switching layout keeps the answers
    await go("dp-300-practice");
    q('#qz-setup [data-qmode="quick"]').click(); await wait(250);
    const pick = (box) => box.querySelector("input").click();
    pick(q("#qz-opts")); q("#qz-check").click();
    await lay("quiz", "scroll");
    expect("quiz scroll questions", shown(".qz-item").length, 10);
    expect("answer kept in scroll", q("#qz-count").textContent, "1 of 10 answered");
    const fourth = qa(".qz-item")[3]; pick(fourth); fourth.querySelector(".qz-actions .btn").click();
    await lay("quiz", "pages");
    expect("quiz pages resumes at first open", q("#qz-count").textContent, "Question 2 of 10");
    for (let n = 0; !q("#qz-run").hidden && n < 40; n++) { if (q("#qz-check").textContent === "Check answer") pick(q("#qz-opts")); q("#qz-check").click(); await wait(20); }
    expect("results shown", !q("#qz-results").hidden, true);
    q('.crumb-back[href="#dp-300-practice"]').click(); await wait(250);
    expect("back to practice", !q("#qz-setup").hidden, true);
    q(".back-home").click(); await wait(500);
    expect("back to home", location.hash, "#guides");

    // titles, labels, focus, and keeping your place
    await go("dp-300-notes", 800);
    expect("page title", document.title, "DP-300 · Study notes · Study Guides");
    expect("focus on the new page", document.activeElement.textContent, "Study notes");
    expect("phone tab label", q('.tab[data-view="home"] .ts').textContent, "Overview");
    q("#notes-fold-all").click(); await wait(80);
    expect("collapse all", shown(".obj .keys").length, 0);
    await go("dp-300-o-2-1", 400);
    expect("linked objective opens", shown(".obj .keys").length, 1);
    q("#notes-fold-all").click(); await wait(80);
    if (shown(".obj .keys").length < 2) { q("#notes-fold-all").click(); await wait(80); }
    window.scrollTo(0, 3000); await wait(250);
    const left = Math.round(scrollY);
    await go("dp-300-flashcards", 500);
    history.back(); await wait(900);
    expect("Back keeps your place", Math.abs(Math.round(scrollY) - left) < 5, true);
    await go("guides", 500);
    expect("home title", document.title.indexOf("Study Guides") >= 0, true);

    // progress backup: export, damage, restore
    await go("guides", 600);
    localStorage.setItem("dp300:got", JSON.stringify(["1.1"]));
    q("#bk-export").click(); await wait(80);
    const saved = q("#bk-text").value;
    expect("export holds progress", JSON.parse(saved).data["dp300:got"], '["1.1"]');
    localStorage.setItem("dp300:got", "[]");
    q("#bk-import").click(); await wait(60);
    const paste = (text) => { q("#bk-text").value = text; qa("#bk-actions button").find((b) => b.textContent === "Check pasted text").click(); };
    paste("not a backup"); await wait(60);
    expect("bad backup refused", localStorage.getItem("dp300:got"), "[]");
    paste(saved); await wait(60);
    qa("#bk-actions button")[0].click(); await wait(150);
    expect("backup restored", localStorage.getItem("dp300:got"), '["1.1"]');
    const foreign = JSON.stringify({ app: "study-guides", data: { "other-site": '"x"', "hub:mode": '"full"' } });
    q("#bk-import").click(); await wait(60); paste(foreign); await wait(60); qa("#bk-actions button")[0].click(); await wait(150);
    expect("unknown keys ignored", localStorage.getItem("other-site"), null);

    // search from the home page, across guides and the atlas
    q("#search-open").click(); await wait(100);
    expect("search opens on home", !q("#search").hidden, true);
    const find = async (text) => { q("#search-q").value = text; q("#search-q").dispatchEvent(new Event("input")); await wait(1500); return qa("#search-res .sr"); };
    let hits = await find("partition");
    expect("results from several guides", new Set(hits.map((a) => a.querySelector("em").textContent.split(" · ")[0])).size > 1, true);
    hits = await find("Cosmos DB");
    expect("atlas service found", hits.some((a) => a.getAttribute("href").indexOf("#services-") === 0), true);
    q("#search-close").click();

    // flashcard schedule
    await go("pl-300-flashcards", 1500);
    q('#fc-filter [data-fd="0"]').click(); q("#fc-show").click(); q("#fc-learn").click(); await wait(80);
    expect("still-learning card is due", q('#fc-filter [data-fd="-1"]').textContent, "Due today (1)");
    q("#fc-show").click(); q("#fc-knew").click(); await wait(80);
    expect("known card is scheduled later", q('#fc-filter [data-fd="-1"]').textContent, "Due today (1)");
    await go("guides", 600);
    expect("home shows due cards", q("#g-due-title").textContent, "1 flashcard due today");
    q("#g-due-list a").click(); await wait(600);
    expect("due round opens", q("#fc-count").textContent, "Card 1 of 1");

    // mock exam
    await go("dp-900-practice", 1500);
    q("#mode-mock").click(); await wait(250);
    expect("mock size", qa(".mk-n").length, 50);
    expect("mock clock", /^4[45]:\d\d$/.test(q("#mk-time").textContent), true);
    q("#mk-opts input").click(); q("#mk-flag").click(); await wait(60);
    expect("answered and flagged", qa(".mk-n.done.flag").length, 1);
    expect("no marking before submit", qa("#mk-opts .is-correct").length, 0);
    q("#mk-next").click(); q("#mk-leave").click(); await wait(150);
    expect("mock can be resumed", q("#mock-text").textContent.indexOf("In progress") === 0, true);
    q("#mode-mock").click(); await wait(200);
    expect("resumes with answers", qa(".mk-n.done").length, 1);
    q("#mk-submit").click(); await wait(60); q("#mk-yes").click(); await wait(250);
    expect("mock result", q("#qz-raw").textContent.endsWith("of 50 correct"), true);
    expect("unanswered listed", q("#qz-missed").textContent.indexOf("Not answered") >= 0, true);
    const report = q("#qz-missed .report-link");
    expect("report link", report.href.indexOf("https://github.com/") === 0 && report.target === "_blank", true);

    // weak areas, resume, reading size
    // record one wrong answer on purpose, then reopen the guide so it is read again
    await go("pl-300", 600);
    const bank = await (await fetch("guides/dp-900.json")).json();
    localStorage.setItem("dp900:qlast", JSON.stringify({ [bank.qs[0].q]: 0 }));
    await go("dp-900", 600);
    expect("weak areas shown", !q("#weak").hidden && qa("#weak-list li").length > 0, true);
    await go("dp-900-notes", 900);
    q("#read-open").click(); q('#read-panel [data-rs="xl"]').click(); await wait(80);
    expect("larger text", q("#notes-article").style.zoom, "1.3");
    q('#read-panel [data-rs="m"]').click();
    window.scrollTo(0, 2500); await wait(500);
    const where = Math.round(scrollY);
    await go("guides", 700);
    expect("home offers resume", q("#g-cont-btn").textContent, "Continue where you left off");
    q("#g-cont-btn").click(); await wait(900);
    expect("resume returns to the spot", location.hash === "#dp-900-notes" && Math.abs(scrollY - where) < 5, true);

    // regressions: mock exam keeps the unfinished set; slow search; restored settings
    await go("ai-901-practice", 1500);
    q('#qz-setup [data-qmode="quick"]').click(); await wait(120); q("#qz-opts input").click(); q("#qz-check").click(); q("#qz-exit").click(); await wait(80);
    q("#mode-mock").click(); await wait(150); q("#mk-submit").click(); q("#mk-yes").click(); await wait(150); q("#qz-choose").click(); await wait(80);
    expect("unfinished set offered after a mock", !q("#qz-resume").hidden, true);
    q("#search-open").click(); await wait(60);
    q("#search-q").value = "token"; q("#search-q").dispatchEvent(new Event("input"));
    q('#search-scope [data-scope="all"]').click(); q('#search-scope [data-scope="guide"]').click(); await wait(1500);
    expect("this-guide search stays this guide", /across all guides/.test(q("#search-res").textContent), false);
    q("#search-close").click();
    await go("guides", 600);
    q("#bk-import").click();
    q("#bk-text").value = JSON.stringify({ app: "study-guides", data: { "hub:filter": JSON.stringify({ sort: "code" }), "dp900:theme": '"dark"', "hub:read": '{"size":"l"}' } });
    qa("#bk-actions button").find((b) => b.textContent === "Check pasted text").click(); await wait(60);
    qa("#bk-actions button")[0].click(); await wait(200);
    expect("restored sort applies", q("#gf-sort").value, "code");
    expect("restored theme applies", document.documentElement.getAttribute("data-theme"), "dark");
    expect("restored text size applies", q("#notes-article").style.zoom, "1.15");
    localStorage.clear();

    // first-visit tour, home zones, exam date and mock history
    await go("pl-300", 900); localStorage.clear(); await go("guides", 700);
    expect("three home zones", qa(".zone-h").map((h) => h.textContent).join(), "Today,Your guides,Tools");
    expect("tour on a first visit", !q("#tour").hidden, true);
    for (let i = 0; i < 3; i++) q("#tour-next").click();
    expect("tour reaches the end", q("#tour-next").textContent, "Got it");
    q("#tour-next").click();
    await go("dp-600", 900); await go("guides", 600);
    expect("tour stays dismissed", q("#tour").hidden, true);
    q("#tour-again").click(); expect("tour can be replayed", !q("#tour").hidden, true); q("#tour-skip").click();
    await go("dp-600", 700);
    const soon = new Date(Date.now() + 20 * 86400000), iso = new Date(soon.getTime() - soon.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    q("#ex-date").value = iso; q("#ex-date").dispatchEvent(new Event("change")); await wait(60);
    expect("countdown", q("#ex-count").textContent, "20 days to your exam");
    expect("daily pace", /objective.* a day/.test(q("#ex-pace").textContent), true);
    await go("dp-600-plan", 600);
    expect("plan days get dates", qa(".day .when").length > 5, true);
    await go("guides", 600);
    expect("home lists the exam", q("#g-exams-list").textContent, "DP-600 · 20 days");
    await go("dp-600-practice", 700);
    for (let n = 0; n < 2; n++) { q("#mode-mock").click(); await wait(120); q("#mk-opts input").click(); q("#mk-submit").click(); q("#mk-yes").click(); await wait(150); q("#qz-choose").click(); await wait(100); }
    expect("history bars", qa(".mh-col").length, 2);
    expect("history by area", qa("#mock-hist .mh-table")[0].querySelectorAll("tr").length, 4);
    q(".mh-col").click(); expect("attempt details", q(".mh-tip").textContent.indexOf("Attempt 1") === 0, true);
    q("#ex-date") && localStorage.clear();

    // regressions: fold button label, half-typed exam year
    await go("dp-900-notes", 1200);
    const fold = q("#notes-fold-all"); if (fold.textContent === "Expand all") fold.click();
    qa(".obj .ofold").forEach((b) => b.click()); await wait(60);
    expect("button offers to expand when all are closed", fold.textContent, "Expand all");
    fold.click(); await wait(60);
    expect("and it expands", qa(".obj.folded").length, 0);
    await go("dp-900", 600);
    q("#ex-date").value = "0002-03-04"; q("#ex-date").dispatchEvent(new Event("change"));
    expect("half-typed year is not saved", localStorage.getItem("dp900:examdate"), null);

    // study page layout
    await go("dp-300-practice", 1200);
    expect("practice groups", qa(".mode-h").map((h) => h.textContent).join(), "Practise,Exam simulation");
    await go("dp-300-cheatsheet", 500);
    expect("print sits in the heading", !!q("#sheet-box .tool-head #sheet-print"), true);
    await go("dp-900-cheatsheet", 1200);
    expect("one print button after changing guide", qa("#sheet-print").length, 1);
    await go("dp-900-notes", 600);
    expect("jump menu shows progress", /ticked/.test(q("#notes-jump-sel").options[0].text), true);

    // grouped results, one Today card, folded atlas filters
    await go("dp-300-practice", 1500);
    q("#mode-mock").click(); await wait(150); q("#mk-opts input").click(); q("#mk-submit").click(); q("#mk-yes").click(); await wait(300);
    expect("misses grouped by area", qa(".miss-group").length >= 3, true);
    expect("wrong and unanswered can be separated", qa(".miss-kind .chip").length >= 2 || qa(".miss-kind").length === 0, true);
    expect("a few at a time", shown(".miss-group[open] .miss").length <= 5, true);
    q("#qz-choose").click(); await wait(80);
    localStorage.setItem("dp300:srs", JSON.stringify({ [(await (await fetch("guides/dp-300.json")).json()).cards[0].t]: [1, 1] }));
    await go("guides", 900);
    expect("study today offered", !q("#g-study").hidden && qa("#g-plan-steps li").length >= 2, true);
    expect("due cards come first", q("#g-plan-steps a").textContent, "Review 1 flashcard due");
    q("#g-study").click(); await wait(800);
    expect("study today starts the due round", location.hash + " " + q("#fc-count").textContent, "#dp-300-flashcards Card 1 of 1");
    await go("services", 900);
    expect("atlas filters folded", q("#at-filters").hidden, true);
    q("#at-filter-btn").click(); await wait(80);
    expect("atlas filters open", q("#at-filters").hidden, false);

    // offline copy
    const reg = await Promise.race([navigator.serviceWorker.ready, wait(8000).then(() => null)]);
    expect("service worker ready", !!reg, true);
    const names = await caches.keys(), cache = names.length ? await caches.open(names[0]) : null;
    expect("guides stored for offline", cache ? (await cache.keys()).filter((r) => r.url.indexOf("/guides/") > 0).length >= 10 : false, true);
    await go("guides", 300);
    for (let n = 0; n < 40 && !/saved on this device/.test(q("#off-status").textContent); n++) await wait(200);
    expect("offline status", q("#off-status").textContent, "All 9 guides and the atlas are saved on this device.");
    // a lost file is fetched again on the next check
    await cache.delete(new URL("guides/dp-750.json", location.href).href);
    window.dispatchEvent(new Event("online")); await wait(1500);
    expect("lost guide saved again", !!(await cache.match(new URL("guides/dp-750.json", location.href).href)), true);

    // atlas
    await go("services", 1500);
    const some = qa("#atlas .svc").length;
    expect("atlas shows a first batch", some > 40 && some < 130, true);
    q("#atlas .at-more").click(); await wait(200);
    expect("atlas show all in a category", qa("#atlas .svc").length > some, true);
    expect("atlas crumbs", crumbs(), "Back to home < Azure atlas");
  } catch (e) {
    failures.push("stopped: " + (e.stack || e).toString().slice(0, 300));
  }
  localStorage.clear();
  return { checks, failures };
}
