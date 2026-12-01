# Tests

```
node build.js
node tests/run.js --smoke      # features + five screens (one a real phone height), about 4 minutes
node tests/run.js              # features + every screen in screens.json, about 15 minutes
node tests/run.js --features   # features only
node tests/run.js --screens f  # audit the screens listed in file f instead
```

Needs Node.js 20 or later and Microsoft Edge or Google Chrome. There are no packages to install.
The runner serves the repository root itself and drives a headless browser. Set `BROWSER` to the
browser's path if it isn't found, and use `--workers N` to change how many browsers run at once.
It has been run on Windows with Edge; other systems are untested.

| File | What it does |
|---|---|
| `run.js` | Starts the server and browsers, runs the tests and reports |
| `features.js` | Navigation, memory pages, Scroll/Pages toggles, filters, practice and study sessions, mock exam time, today's plan, the More menu, theme menu and the atlas |
| `a11y.js` | Text contrast (WCAG AA) and screen-reader basics: control names, references, unique ids, heading order; keyboard focus never under the header or bottom bar (WCAG 2.2, 2.4.11); with forced colours (Windows high contrast), selected and filled states stay visible. It does not replace testing with a real screen reader |
| `offline.js` | Offline copy: a failed download, no server, an update, a returning visitor with an older worker, a slow connection |
| `browser.js` | Starts headless Edge or Chrome for the tests |
| `layout-audit.js` | On each screen: sideways scrolling, off-screen or clipped text, tiny text, cut-off placeholders, small tap targets, covered controls, deep links, and that the next button of a quiz, mock exam or flashcard round (and the question, once checked) is on screen without scrolling |
| `screens.json` | Screen sizes, from 280px folding phones to 4K and wider, with touch, dark theme and enlarged text, plus real browser-window heights (the screen minus the browser's toolbars, `real-*`) |

## On GitHub

[.github/workflows/tests.yml](../.github/workflows/tests.yml) runs on every push and pull request:
it checks that the committed site matches the sources, then runs the features, accessibility,
offline and five-screen layout checks. The full audit runs every Monday, or from the Actions tab
(**Tests → Run workflow**). A slow machine can raise the per-screen limit with `TEST_TIMEOUT_MS`.

The workflow reports problems; it does not by itself stop a host that deploys from `main`.

Details of the last layout run are written to `tests/results.jsonl` (ignored by Git).
A screen that times out is retried once; a busy machine can still cause an occasional timeout.
