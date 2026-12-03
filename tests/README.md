# Tests

```
node build.js
node tests/run.js --smoke      # features + five screens (one a real phone height), about 7 minutes
node tests/run.js              # features + every screen in screens.json, about 25 minutes
node tests/run.js --features   # features, accessibility and offline only
node tests/run.js --layout     # the layout audit only (with --smoke, --screens or --shard)
node tests/run.js --only accessibility,offline   # just the parts named: features, accessibility, offline, layout
node tests/run.js --screens f  # audit the screens listed in file f instead
node tests/run.js --shard 2/3  # audit the 2nd of 3 even parts of the screens (machines can share a full audit)
```

Needs Node.js 20 or later and Microsoft Edge or Google Chrome. There are no packages to install.
The runner serves the repository root itself and drives a headless browser. Set `BROWSER` to the
browser's path if it isn't found, and use `--workers N` to change how many browsers run at once.
It runs on Windows with Edge and on Linux with Chrome (both on GitHub, see below); macOS is untested.

| File | What it does |
|---|---|
| `run.js` | Starts the server and browsers, runs the tests and reports |
| `features.js` | Navigation, memory pages, Scroll/Pages toggles, guide filters, practice and study sessions (where keyboard focus goes when a set starts, ends or is left), the quick check at the end of an objective and its results, guesses and the list of every answer afterwards, what screen readers hear (the verdict, a turned card, the number of search matches), the notes' line length, cards shown description first, one text size, calendar files, mock exam time, today's plan and the study plan, done for today and days in a row, flashcard rounds (size, order, the next round, the card choices folding into the slim bar) and swipe, grouped search and its arrow keys, the cheat sheet's section links and groups, the keyboard shortcuts list, the More menu, theme menu, the first-visit and returning home page, the connection notice and offline badge, the last-backup line and the reminder to back up, the back-to-top button and the atlas |
| `a11y.js` | Text contrast (WCAG AA) and screen-reader basics: control names, references, unique ids, heading order; keyboard focus never under the header or bottom bar (WCAG 2.2, 2.4.11); with forced colours (Windows high contrast), selected and filled states stay visible. It does not replace testing with a real screen reader |
| `offline.js` | Offline copy: a failed download, no server, an update, a returning visitor with an older worker, a slow connection |
| `browser.js` | Starts headless Edge or Chrome for the tests. The browser picks a free port itself, and afterwards it is closed through its own control channel and anything still using its temporary profile is ended, so no test browser is left running (on Windows, Edge can hand over to a second process) |
| `deployed.js` | Checks a live deployment: every file of the offline copy, and `sw.js`, served with status 200, the right type and the committed bytes |
| `report.js` | Turns a run's output and `results.jsonl` into a short Markdown report (the GitHub run summary) |
| `layout-audit.js` | On each screen: sideways scrolling, off-screen or clipped text, tiny text, cut-off placeholders, small tap targets, covered controls, deep links, and that the next button of a quiz, mock exam or flashcard round (and the question and its verdict, once checked) is on screen without scrolling |
| `screens.json` | Screen sizes, from 280px folding phones to 4K and wider, with touch, dark theme and enlarged text, plus real browser-window heights (the screen minus the browser's toolbars, `real-*`) |

## On GitHub

[.github/workflows/tests.yml](../.github/workflows/tests.yml) runs on every push and pull request:
it checks that the committed site matches the sources (and shows the build's warning about practice
answers that can be guessed by their length as an annotation on the run, without failing it), and, at the same time, the quick tests on Linux with Chrome and on Windows with Edge. Each platform's
quick tests run on three machines side by side (the feature tests; accessibility and offline; the
five-screen layout check), so a run takes about as long as the slowest of the three, and each
checks that no test browser is left running. A push that changes only Markdown files runs nothing.
The full 138-screen audit runs every Monday, or from the Actions tab (**Tests → Run workflow**), in
three parts at once (`--shard`), part 1 also running the feature tests. Each run writes its totals and any problems to its
summary page; failed quick runs, and every full audit, keep `results.jsonl` as an artifact. A slow
machine can raise the per-screen limit with `TEST_TIMEOUT_MS`.

The tests workflow reports problems; on its own it does not stop a host that deploys from `main`.

## Before a deployment goes live (Vercel)

[.github/workflows/deployment.yml](../.github/workflows/deployment.yml) runs `deployed.js` each time
Vercel has built a deployment, before it is promoted, and sets the commit status **Vercel - microsoft-azure-study-guide: deployed-site** (in Vercel's Add Checks dialog, the check name is `deployed-site`).
To hold a production deployment until checks pass, open the Vercel project's **Settings > Build and
Deployment > Deployment Checks**, choose **Add Checks > GitHub**, and select:

- **deployed-site**: the deployment serves exactly the committed files (seconds);
- **Built site is up to date**: the committed site matches its sources (seconds);
- optionally the quick tests, such as **Quick tests (Linux, Chrome, features)**, which hold the release for about three minutes.

Until the checks pass, the deployment is built but the production domain keeps the previous one;
**Force Promote** on the deployment's page skips them. If Deployment Protection is on, add the
project's *Protection Bypass for Automation* secret to the repository as `VERCEL_AUTOMATION_BYPASS_SECRET`.
`node tests/deployed.js <url>` checks any deployment by hand, from a checkout of the commit it was built from.

Details of the last layout run are written to `tests/results.jsonl` (ignored by Git).
A screen that times out is retried once; a busy machine can still cause an occasional timeout.
