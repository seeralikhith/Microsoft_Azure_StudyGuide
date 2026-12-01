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
    expect("path answer map", shown(".pmap-card").length > 1, true);
    await go("dp-300-memory-scen");
    expect("scenarios scroll", shown(".sc-card").length > 1, true);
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

    // atlas
    await go("services", 1500);
    expect("atlas services listed", qa("#atlas .svc").length > 200, true);
    expect("atlas crumbs", crumbs(), "Back to home < Azure atlas");
  } catch (e) {
    failures.push("stopped: " + (e.stack || e).toString().slice(0, 300));
  }
  localStorage.clear();
  return { checks, failures };
}
