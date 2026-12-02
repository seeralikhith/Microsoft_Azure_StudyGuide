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
    expect("topic, progress and level filters fold behind one button", !q("#gf-topics").offsetParent && !!q("#gf-more").offsetParent, true);
    expect("the progress filter waits until a guide is started", q("#gf-prog").hidden, true);
    expect("no count until something is filtered", q("#gf-count").textContent, "");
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
    expect("levels between home and here read as plain links", qa("#backbar .crumb-mid").length + " " + getComputedStyle(q("#backbar .crumb-mid .cb-pre")).display, "2 none");
    expect("hooks scroll", shown(".hook-card").length > 1, true);
    await lay("mem", "pages"); expect("hooks pages", shown(".hook-card").length, 1); await lay("mem", "scroll");
    await go("dp-300-memory-sorts");
    expect("sorters scroll", shown(".srt-card").length > 1, true);
    await lay("games", "pages"); expect("sorters pages", shown(".srt-card").length, 1); await lay("games", "scroll");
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
    // running text: about 74 characters a line at most (34em), while the column is wider (tables use all of it);
    // DP-900's notes have long paragraphs (DP-300's are mostly boxes, tables and bullets)
    await go("dp-900-notes");
    const para = qa("#notes-article .obj > p:not(.covers)").find((p) => p.offsetParent && p.textContent.length > 150);
    const ems = para ? para.getBoundingClientRect().width / parseFloat(getComputedStyle(para).fontSize) : 99;
    expect("running text keeps a readable line length", ems <= 34.5 && q("#notes-article").getBoundingClientRect().width > para.getBoundingClientRect().width + 60, true);
    await go("dp-300-notes");
    await lay("notes", "pages"); expect("notes pages", shown(".obj").length, 1);
    await go("dp-300-o-3-2"); expect("link opens its page", shown(".obj").map((e) => e.id).join(), "o-3-2");
    await lay("notes", "scroll"); expect("notes back to scroll", shown(".obj").length, objectives);

    // practice: a focused session; switching layout (on the setup page) keeps the answers
    await go("dp-300-practice");
    q('#qz-setup [data-qmode="quick"]').click(); await wait(250);
    expect("focus moves to the first question", document.activeElement && document.activeElement.id, "qz-q");
    expect("quiz is a focused session", document.body.classList.contains("in-session") && getComputedStyle(q("#backbar")).display === "none" && !q("#qz-lay-run").offsetParent, true);
    expect("check button pinned to the screen", getComputedStyle(q("#qz-card .qz-actions")).position, "sticky");
    const pick = (box) => box.querySelector("input").click();
    pick(q("#qz-opts")); q("#qz-check").click();
    expect("the verdict names the right answer", /^(Correct.|Not quite: the answers? (is|are) [A-F])/.test(q("#qz-feedback b").textContent), true);
    expect("answers marked with a tick or a cross", qa("#qz-opts .mark").filter((m) => m.textContent).every((m) => /^[✓✗]\s/.test(m.textContent)), true);
    q("#qz-exit").click(); await wait(120);
    expect("the session ends on exit", document.body.classList.contains("in-session"), false);
    expect("focus returns to the practice heading", document.activeElement.textContent, "Practice questions");
    const resume = async () => { q('#qz-setup [data-qmode="resume"]').click(); await wait(250); };
    await lay("quiz", "scroll"); await resume();
    expect("quiz scroll questions", shown(".qz-item").length, 10);
    expect("answer kept in scroll", q("#qz-count").textContent, "1 of 10 answered");
    const fourth = qa(".qz-item")[3]; pick(fourth); fourth.querySelector(".qz-actions .btn").click();
    q("#qz-exit").click(); await wait(120); await lay("quiz", "pages"); await resume();
    expect("quiz pages resumes at first open", q("#qz-count").textContent, "Question 2 of 10");
    for (let n = 0; !q("#qz-run").hidden && n < 40; n++) { if (q("#qz-check").textContent === "Check answer") pick(q("#qz-opts")); q("#qz-check").click(); await wait(20); }
    expect("results shown", !q("#qz-results").hidden, true);
    expect("focus moves to the score", document.activeElement === q("#qz-results .score"), true);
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
    expect("flashcards are a focused session with a way out", document.body.classList.contains("in-session") + " " + q("#fc-exit").getAttribute("href"), "true #pl-300");
    expect("a round is 20 cards", q("#fc-count").textContent, "Card 1 of 20");
    expect("which cards: shown until the first card is marked", q("#fc-pick").hidden + " " + q("#fc-deck").hidden, "false true");
    q('#fc-filter [data-fd="0"]').click(); q("#fc-show").click(); q("#fc-learn").click(); await wait(80);
    expect("then they fold into one button in the slim bar", q("#fc-pick").hidden + " " + q("#fc-deck").hidden + " " + q("#fc-deck").textContent, "true false Change cards: All cards");
    q("#fc-deck").click(); await wait(60);
    expect("the button brings the choices back", q("#fc-pick").hidden + " " + q("#fc-deck").getAttribute("aria-expanded") + " " + document.activeElement.getAttribute("data-fd"), "false true 0");
    q("#fc-deck").click(); await wait(60);
    expect("still-learning card is due", q('#fc-filter [data-fd="-1"]').textContent, "Due today (1)");
    q("#fc-show").click(); q("#fc-knew").click(); await wait(80);
    expect("known card is scheduled later", q('#fc-filter [data-fd="-1"]').textContent, "Due today (1)");
    const size = q("#fc-size"); size.value = "0"; size.dispatchEvent(new Event("change", { bubbles: true })); await wait(60);
    expect("a round can be the whole set", q("#fc-count").textContent + " " + localStorage.getItem("hub:fcsize"), "Card 1 of 97 0");
    expect("the cards still being learned come first", q("#fc-term").textContent, (await (await fetch("guides/pl-300.json")).json()).cards[0].t);
    size.value = "20"; size.dispatchEvent(new Event("change", { bubbles: true })); await wait(60);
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
    expect("focus moves to the mock result", document.activeElement === q("#qz-results .score"), true);
    expect("mock result", q("#qz-raw").textContent.endsWith("of 50 correct"), true);
    expect("unanswered listed", q("#qz-missed").textContent.indexOf("Not answered") >= 0, true);
    const report = q("#qz-missed .report-link");
    expect("report link", report.href.indexOf("https://github.com/") === 0 && report.target === "_blank", true);
    expect("a low score is not shown in red", q("#qz-verdict").classList.contains("no"), false);
    // mock exam time: standard, extra or untimed
    q("#qz-choose").click(); await wait(80);
    q('#mk-timing [data-mt="none"]').click();
    expect("untimed offered", /no time limit/.test(q("#mock-text").textContent), true);
    q("#mode-mock").click(); await wait(1200);
    expect("untimed counts the time used", q("#mk-time-l").textContent + " " + /^00:0\d$/.test(q("#mk-time").textContent), "Time used true");
    expect("mock buttons pinned to the screen", document.body.classList.contains("in-session") + " " + getComputedStyle(q("#mk-card .mk-nav")).position, "true sticky");
    q("#mk-leave").click(); await wait(120);
    expect("untimed mock can be resumed", q("#mock-text").textContent.indexOf("In progress, untimed") === 0, true);
    q("#mode-mock").click(); await wait(150); q("#mk-submit").click(); q("#mk-yes").click(); await wait(250); q("#qz-choose").click(); await wait(80);
    expect("history notes an untimed attempt", q("#mock-hist").textContent.indexOf("(untimed)") >= 0, true);
    q('#mk-timing [data-mt="extra"]').click();
    expect("extra time adds 30 minutes", /75 minutes \(45 plus 30 extra\)/.test(q("#mock-text").textContent), true);
    q('#mk-timing [data-mt="std"]').click();

    // weak areas, resume, reading size
    // record one wrong answer on purpose, then reopen the guide so it is read again
    await go("pl-300", 600);
    expect("once some cards are known, rounds skip them", q("#fc-hide").checked, true);
    const bank = await (await fetch("guides/dp-900.json")).json();
    localStorage.setItem("dp900:qlast", JSON.stringify({ [bank.qs[0].q]: 0 }));
    await go("dp-900", 600);
    expect("weak areas shown inside their exam area", qa("#areas .area .area-focus").length > 0 && q("#weak").hidden, true);
    expect("the tick is in the objective's heading too", (await go("dp-900-notes", 700), qa(".ohead .otick input[data-obj]").length), 11);
    expect("one name for the tick", q(".ohead .otick span").textContent + " | " + q(".gotit").textContent.trim(), "I can explain this | I can explain this");
    q('.ohead .otick input[data-obj="1.1"]').click(); await wait(60);
    expect("both ticks agree", q('.gotit input[data-obj="1.1"]').checked, true);
    // a quick check at the end of an objective, then its tick from the results
    const chk = q("#o-1-2 .ocheck"), attBefore = localStorage.getItem("dp900:attempt");
    expect("each objective ends with a quick check", !!chk && chk.getAttribute("data-qmode") + " " + chk.textContent, "o1.2 Check yourself: 3 questions");
    chk.click(); await wait(500);
    expect("the check is three questions on that objective", q("#qz-mode").textContent + " · " + q("#qz-count").textContent, "Check · 1.2 · Question 1 of 3");
    for (let n = 0; n < 3 && !q("#qz-run").hidden; n++) {
      const item = bank.qs.find((x) => x.q === q("#qz-q").textContent), want = item ? item.a.map((k) => item.o[k]) : [];
      qa("#qz-opts .opt").forEach((l) => { if (want.includes(l.querySelector(".otext").textContent)) l.querySelector("input").click(); });
      q("#qz-check").click(); await wait(30); q("#qz-check").click(); await wait(60);
    }
    expect("all right: the results offer the tick and the way back", !q("#qz-tick").hidden + " " + q("#qz-to-notes").getAttribute("href"), "true #dp-900-o-1-2");
    expect("a check is judged on its own, without exam-score advice or a breakdown", q("#qz-verdict").textContent + " " + q("#qz-scaled").hidden + " " + q("#qz-bd").hidden, "All right: you know this one. true true");
    q("#qz-tick").click(); await wait(60);
    expect("ticking from the results ticks the objective", JSON.parse(localStorage.getItem("dp900:got") || "[]").includes("1.2"), true);
    expect("a check never replaces an unfinished set", localStorage.getItem("dp900:attempt"), attBefore);
    await go("dp-900-notes", 500); q('.ohead .otick input[data-obj="1.2"]').click(); await wait(60);
    q('.ohead .otick input[data-obj="1.1"]').click(); await wait(60);
    q("#search-open").click(); q("#search-q").value = "pool"; q("#search-q").dispatchEvent(new Event("input")); await wait(1200);
    q('#search-scope [data-scope="all"]').click(); await wait(1500);
    expect("search groups results by guide", qa("#search-res .sr-g").length > 1, true);
    const terms = qa("#search-res .sr-kinds .chip").find((b) => /^Terms/.test(b.textContent));
    if (terms) { terms.click(); await wait(80); }
    expect("search can show only terms", !!terms && qa("#search-res .sr em").every((e) => / · Term$/.test(e.textContent)), true);
    q("#search-close").click();
    await go("dp-900-notes", 900);
    q("#read-open").click(); q('#read-panel [data-rs="xl"]').click(); await wait(80);
    expect("larger text, on every page", document.documentElement.style.getPropertyValue("--ts") + " " + q("#notes-article").style.zoom, "1.3 ");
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
    const key = (k) => document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));
    q("#search-q").focus(); key("ArrowDown");
    expect("down arrow moves from the search box to the first result", document.activeElement === q("#search-res .sr"), true);
    key("ArrowDown"); key("ArrowUp"); key("ArrowUp");
    expect("up arrow goes back to the search box", document.activeElement.id, "search-q");
    q("#search-close").click();
    await go("guides", 600);
    q("#bk-import").click();
    q("#bk-text").value = JSON.stringify({ app: "study-guides", data: { "hub:filter": JSON.stringify({ sort: "code" }), "dp900:theme": '"dark"', "hub:read": '{"size":"l"}' } });
    qa("#bk-actions button").find((b) => b.textContent === "Check pasted text").click(); await wait(60);
    qa("#bk-actions button")[0].click(); await wait(200);
    expect("restored sort applies", q("#gf-sort").value, "code");
    expect("restored theme applies", document.documentElement.getAttribute("data-theme"), "dark");
    expect("restored text size applies", document.documentElement.style.getPropertyValue("--ts"), "1.15");
    localStorage.clear();
    // theme behind one settings button; the browser toolbar follows it
    q("#set-open").click();
    expect("theme menu opens", q("#set-pop").hidden, false);
    q('#set-pop [data-theme-set="auto"]').click();
    expect("theme menu closes after a choice", q("#set-pop").hidden, true);
    expect("toolbar colour follows the device", qa('meta[name="theme-color"]').map((m) => m.content).join(), "#FFFFFF,#111C26");
    q("#set-open").click(); q('#set-pop [data-theme-set="dark"]').click();
    expect("toolbar colour follows a chosen theme", document.documentElement.getAttribute("data-theme") + " " + qa('meta[name="theme-color"]').map((m) => m.content).join(), "dark #111C26,#111C26");
    q("#set-open").click(); q('#set-pop [data-theme-set="auto"]').click();
    // phones: memory aids, cheat sheet and plan under More
    await go("dp-900-plan", 900);
    expect("More lists the other sections", qa("#more-menu a").map((a) => a.getAttribute("href")).join(), "#dp-900-memory,#dp-900-cheatsheet,#dp-900-plan");
    expect("More marks the page you are on", q('#more-menu a[aria-current="page"]').getAttribute("data-view") + " " + q("#tab-more").classList.contains("is-current"), "plan true");
    expect("More is for phones only", q("#tab-more").offsetParent, null);
    expect("a placeholder that fits is kept whole", (await go("guides", 300), q("#gf-q").placeholder), "Filter by exam code, role or topic");
    expect("install offered only where the browser can", q("#install-tile").hidden || !q("#install-btn").hidden, true);

    // first-visit tour, home zones, exam date and mock history
    await go("pl-300", 900); localStorage.clear(); await go("guides", 700);
    expect("three home zones", qa(".zone-h").map((h) => h.textContent).join(), "Today,Your guides,Tools");
    expect("one starter card on a first visit", !q("#g-start").hidden && q("#g-study").hidden && q("#tour").hidden, true);
    expect("starter card is labelled for a first visit", q("#g-cont-eyebrow").textContent, "Start here");
    expect("a first visit is asked to pick an exam", q("#hub-h1").textContent, "Pick your exam");
    expect("one way to the exam picker on a first visit", q("#chooser").hidden, true);
    q("#g-pick").click(); await wait(60);
    expect("not sure opens the exam picker", q("#pick-toggle").getAttribute("aria-expanded") + " " + q("#chooser").hidden, "true false");
    q("#tour-start").click();
    expect("tour opens from the starter card", !q("#tour").hidden, true);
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
    const learn = qa("#next-steps a").find((a) => /^Learn \d+ new flashcards?$/.test(a.textContent));
    expect("plan paces new flashcards by the exam date", !!learn, true);
    const fresh = learn ? learn.textContent.match(/\d+/)[0] : "?";
    if (learn) { learn.click(); await wait(800); }
    expect("new flashcards skip the known ones", location.hash + " " + q("#fc-hide").checked, "#dp-600-flashcards true");
    expect("the round is the plan's number of new cards", q("#fc-count").textContent, "Card 1 of " + fresh);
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
    expect("cheat sheet sections to jump to", qa("#sheet-box .sheet-jump .chip").length, 4);
    const grp = qa("#sheet-box .sheet-groups .chip");
    expect("groups of the table", grp.map((c) => c.textContent).join(), "All,Relational,Non-relational,Analytics");
    grp[1].click(); await wait(60);
    expect("one group at a time", qa("#cs-table tbody tr.sep").filter((r) => !r.hidden).map((r) => r.textContent.trim()).join(), "Relational");
    grp[0].click();
    document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "?", bubbles: true }));
    expect("? lists the keyboard shortcuts", q("#keys").open, true);
    q("#keys-close").click();
    expect("and the list closes", q("#keys").open, false);
    await go("dp-900-notes", 600);
    expect("jump menu shows progress", /ticked/.test(q("#notes-jump-sel").options[0].text), true);

    // the study plan feeds Today: its next day is the reading step, and a day ticks itself with its objectives
    await go("dp-800", 1500);
    expect("Today starts with the plan's next day", q("#next-steps a").textContent, "Day 1 of your plan: Tables and specialized table types");
    await go("dp-800-o-1-1", 900);
    q('[data-obj="1.1"]').click(); await wait(100);
    expect("ticking a day's objectives ticks the day", localStorage.getItem("dp800:plan"), '["1"]');
    await go("dp-800", 600);
    expect("Today moves on to the next day", q("#next-steps a").textContent, "Day 2 of your plan: Programmability");
    await go("dp-800-plan", 500);
    expect("the plan marks the same day up next", q(".day .up").closest(".day").querySelector("b").textContent, "Programmability");
    const day1 = q('[data-plan="1"]').closest(".day");
    expect("a finished day folds to its title", day1.classList.contains("done") + " " + getComputedStyle(day1.querySelector(".t")).display, "true none");
    q('[data-plan="1"]').click(); await wait(80);
    await go("dp-800", 600);
    expect("a day you untick stays unticked, and Today opens it in the plan", q("#next-steps a").textContent + " " + q("#next-steps a").getAttribute("href"), "Day 1 of your plan: Tables and specialized table types #dp-800-plan");
    q("#next-steps a").click(); await wait(700);
    expect("the plan shows that day", location.hash + " " + !!q('.day.day-target [data-plan="1"]'), "#dp-800-plan true");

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
    const homePlan = qa("#g-plan-steps a").map((a) => a.textContent).join(" | ");
    await go("dp-300", 900);
    expect("the overview shows the same plan", qa("#next-steps a").map((a) => a.textContent).join(" | "), homePlan);
    await go("guides", 900);
    q("#g-study").click(); await wait(800);
    expect("study today starts the due round", location.hash + " " + q("#fc-count").textContent, "#dp-300-flashcards Card 1 of 1");
    await go("services", 900);
    expect("atlas filters folded", q("#at-filters").hidden, true);
    q("#at-filter-btn").click(); await wait(80);
    expect("atlas filters open", q("#at-filters").hidden, false);

    // phones get compact guide cards (the Details toggle shows only there); the atlas puts retiring services first
    await go("guides", 600);
    expect("every guide card has a Details toggle for phones", qa(".gcard .gmore").length + " " + (q(".gcard .gmore").offsetParent === null), "9 true");
    await go("services", 1500);
    expect("retiring services come first", q("#atlas .at-sec").getAttribute("data-cat") + " " + q("#atlas .at-sec .at-sec-h").textContent.indexOf("Retiring soon"), "_retiring 0");
    const rg = q('#atlas .at-sec[data-cat="_retiring"] .at-grid'), cols = getComputedStyle(rg).gridTemplateColumns.split(" ").length;
    expect("a group shows full rows, or all of it", rg.children.length % cols === 0 || !q('#atlas .at-sec[data-cat="_retiring"] .at-more'), true);
    window.scrollTo(0, 300); await wait(200);
    expect("no jump button near the top", q("#totop").hidden, true);
    window.scrollTo(0, innerHeight * 3); await wait(200);
    expect("the jump button only goes back to the top", q("#totop").hidden + " " + q("#totop").textContent, "false ↑ Top");
    window.scrollTo(0, 0);

    // flashcards: swipe the turned card; a finished round says when the cards come back
    await go("dp-750-flashcards", 1500);
    q("#fc-show").click(); await wait(80);
    const card = q("#fc-card"), r0 = card.getBoundingClientRect(), y0 = r0.top + r0.height / 2, x0 = r0.left + 40;
    const ptr = (type, x) => card.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 7, pointerType: "touch", isPrimary: true, clientX: x, clientY: y0, button: 0 }));
    ptr("pointerdown", x0); ptr("pointermove", x0 + 60); ptr("pointermove", x0 + 200); ptr("pointerup", x0 + 200); card.click(); await wait(80);
    expect("swiping right marks the card known, and isn't also a tap", q("#fc-k").textContent + " · " + q("#fc-count").textContent.split(" of ")[0], "1 knew · Card 2");
    await go("ai-901-flashcards", 1500);
    const firstTerm = q("#fc-term").textContent;
    for (let n = 0; n < 200 && q("#fc-done").hidden; n++) { q("#fc-show").click(); q("#fc-knew").click(); }
    await wait(100);
    expect("a finished round says when the cards come back", /come back from \d+ \w{3}\./.test(q("#fc-done-text").textContent) + " " + q("#fc-shuffle").hidden, "true true");
    expect("and offers the next cards", q("#fc-restart").hidden + " " + q("#fc-restart").textContent, "false Next 20 cards");
    q("#fc-restart").click(); await wait(80);
    expect("the next round goes on to cards not seen yet", q("#fc-count").textContent + " " + (q("#fc-term").textContent !== firstTerm), "Card 1 of 20 true");

    // what screen readers hear, one name for practice, guesses, every answer afterwards, cards shown
    // description first, one text size, calendar files
    expect("one name for practice, on phones too", q('.tab[data-view="practice"] .ts').textContent, "Practice");
    expect("search results and quiz feedback aren't live regions (a status line reads them)", (q("#search-res").getAttribute("aria-live") || "none") + " " + (q("#qz-feedback").getAttribute("aria-live") || "none"), "none none");
    await go("dp-900-practice", 1200);
    q('#qz-setup [data-qmode="quick"]').click(); await wait(300);
    const bank9 = await (await fetch("guides/dp-900.json")).json();
    const gq = bank9.qs.find((x) => x.q === q("#qz-q").textContent), gwant = gq.a.map((k) => gq.o[k]);
    q("#qz-guess").click();
    qa("#qz-opts .opt").forEach((l) => { if (gwant.includes(l.querySelector(".otext").textContent)) l.querySelector("input").click(); });
    q("#qz-check").click(); await wait(300);
    expect("a right guess says so", q("#qz-feedback b").textContent, "Correct, but you guessed: it comes back in My mistakes.");
    expect("the verdict is read out after Check", q("#qz-say").textContent.indexOf("Correct, but you guessed") === 0, true);
    expect("a guess is kept as one to review", JSON.parse(localStorage.getItem("dp900:qlast"))[gq.q], 0);
    expect("Next question is where Check answer was", getComputedStyle(q("#qz-guess-l")).visibility, "hidden");
    for (let n = 0; n < 30 && !q("#qz-run").hidden; n++) { if (q("#qz-check").textContent === "Check answer") q("#qz-opts input").click(); q("#qz-check").click(); await wait(30); }
    await wait(200);
    expect("results count the guesses", / · 1 guessed$/.test(q("#qz-raw").textContent), true);
    expect("the review list includes the guess", /missed or guessed/.test(q("#qz-missed-h").textContent) && qa("#qz-missed .miss .y.ok").some((p) => / \(a guess\)$/.test(p.textContent)), true);
    expect("every answer can be reviewed afterwards", !q("#qz-all").hidden && qa("#qz-all-list .miss").length, 10);
    q("#qz-choose").click(); await wait(100);
    await go("dp-900-flashcards", 1200);
    const fdir = q("#fc-dir"); fdir.value = "d"; fdir.dispatchEvent(new Event("change", { bubbles: true })); await wait(80);
    expect("cards can show the description first", q("#fc-term").hidden + " " + q("#fc-qdef").hidden + " " + /^Which term is this\?/.test(q("#fc-card").getAttribute("aria-label")), "true false true");
    q("#fc-card").focus(); q("#fc-card").click(); await wait(300);
    expect("the term is the answer, and turning the card reads it out", q("#fc-aterm").textContent === q("#fc-term").textContent && !q("#fc-aterm").hidden && q("#fc-say").textContent.length > 0, true);
    fdir.value = "t"; fdir.dispatchEvent(new Event("change", { bubbles: true })); await wait(50);
    q("#set-open").click(); q('#set-pop [data-rs="l"]').click(); await wait(80);
    expect("one text size for every page, from the settings menu", document.documentElement.style.getPropertyValue("--ts") + " " + (parseFloat(getComputedStyle(document.documentElement).fontSize) > 16), "1.15 true");
    q('#set-pop [data-rs="m"]').click(); q("#set-open").click(); await wait(50);
    q("#search-open").click(); q("#search-q").value = "parquet"; q("#search-q").dispatchEvent(new Event("input")); await wait(1200);
    expect("search reads out only how many matches", /^\d+ match(es)? in DP-900$/.test(q("#search-say").textContent), true);
    q("#search-close").click();
    await go("dp-900", 800);
    const examDay = new Date(Date.now() + 20 * 864e5).toISOString().slice(0, 10);
    q("#ex-date").value = examDay; q("#ex-date").dispatchEvent(new Event("change", { bubbles: true })); await wait(80);
    expect("a future exam date can go in a calendar", q("#ex-cal").hidden + " " + q("#ex-cal-d").hidden, "false false");
    // read the calendar file the page makes, without the browser saving it (to Downloads, on every run)
    let icsBlob = null; const realUrl = URL.createObjectURL; URL.createObjectURL = (b) => { icsBlob = b; return realUrl.call(URL, b); };
    const realClick = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { if (!this.hasAttribute("download")) realClick.call(this); };
    q("#ex-cal").open = true; q("#ex-cal-exam").click(); await wait(50);
    const icsExam = icsBlob ? await icsBlob.text() : "";
    q("#ex-cal-daily").click(); await wait(50);
    const icsDaily = icsBlob ? await icsBlob.text() : "";
    URL.createObjectURL = realUrl; HTMLAnchorElement.prototype.click = realClick;
    expect("the exam day, all day, with a reminder the day before", /^BEGIN:VCALENDAR/.test(icsExam) && icsExam.indexOf("DTSTART;VALUE=DATE:" + examDay.replace(/-/g, "")) > 0 && /SUMMARY:DP-900 exam/.test(icsExam) && /TRIGGER:-PT15H/.test(icsExam), true);
    expect("a daily study time until the day before the exam", /RRULE:FREQ=DAILY;UNTIL=\d{8}T235959/.test(icsDaily) && /DTSTART:\d{8}T190000/.test(icsDaily), true);
    q("#ex-clear").click(); await wait(50);

    // Today: done for today, and days in a row; the connection notice
    localStorage.clear();
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    localStorage.setItem("hub:last", '"dp-900"'); localStorage.setItem("dp900:got", '["1.1"]');
    localStorage.setItem("dp900:act", JSON.stringify({ d: day, obj: 1, cards: 3, qs: 10 }));
    localStorage.setItem("hub:days", JSON.stringify([day - 2, day - 1, day]));
    await go("guides", 1200);
    expect("done for today", q(".cont").classList.contains("done-today") + " " + q("#g-done").textContent.indexOf("Done for today: you ticked 1 objective"), "true 0");
    expect("days in a row", q("#g-streak").textContent, "Studied today · 3 days in a row");
    expect("Tools says when the last backup was", q("#bk-last").textContent, "Last backup: never.");
    localStorage.setItem("hub:days", JSON.stringify([day - 9, day - 7, day - 2, day - 1, day])); await go("dp-900", 500); await go("guides", 900);
    expect("after a few days of study, a reminder to back up", !q("#keep-note").hidden && /saved only in this browser/.test(q("#keep-text").textContent), true);
    q("#keep-later").click();
    expect("the reminder can wait", q("#keep-note").hidden + " " + (localStorage.getItem("hub:keeplater") !== null), "true true");
    expect("a returning visitor is welcomed back, with the exam picker after their guides", q("#hub-h1").textContent + " " + q(".zone-guides").lastElementChild.id + " " + q("#chooser").hidden, "Welcome back chooser false");
    expect("the progress filter appears once a guide is started", q("#gf-prog").hidden, false);
    q("#g-more").click();
    expect("keep going shows the next steps", qa("#g-plan-steps a").filter((a) => a.offsetParent).length > 0, true);
    window.dispatchEvent(new Event("offline")); await wait(30);
    expect("offline is announced", !q("#net-note").hidden && /offline/.test(q("#net-text").textContent), true);
    q("#net-x").click(); await wait(30);
    expect("the notice shrinks to a badge in the header", q("#net-note").hidden + " " + q("#net-badge").hidden, "true false");
    q("#net-badge").click(); await wait(30);
    expect("the badge shows the notice again", !q("#net-note").hidden && /offline/.test(q("#net-text").textContent), true);
    window.dispatchEvent(new Event("online")); await wait(30);
    expect("back online is announced", q("#net-text").textContent + " " + q("#net-badge").hidden, "Back online. true");
    q("#net-x").click();
    localStorage.clear();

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
