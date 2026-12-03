# Microsoft_Azure_StudyGuide

Microsoft and Azure certification exams personalized study guide: an interactive, single-page site with study notes, flashcards, practice questions, cheat sheets and study plans for nine Microsoft cloud, data and AI exams.

| Exam | Certification | Objectives | Flashcards | Practice questions |
|---|---|---|---|---|
| **AZ-900** | Azure Fundamentals | 11 | 104 | 67 |
| **DP-900** | Azure Data Fundamentals | 11 | 87 | 62 |
| **AI-901** | Azure AI Fundamentals | 7 | 75 | 54 |
| **PL-300** | Power BI Data Analyst Associate | 11 | 97 | 61 |
| **DP-600** | Fabric Analytics Engineer Associate | 7 | 73 | 54 |
| **DP-700** | Fabric Data Engineer Associate | 10 | 82 | 54 |
| **DP-750** | Azure Databricks Data Engineer Associate | 12 | 110 | 71 |
| **DP-300** | Azure Database Administrator Associate | 15 | 127 | 88 |
| **DP-800** | SQL AI Developer Associate | 11 | 95 | 58 |

AI-901 replaces the retired AI-900 exam for the Azure AI Fundamentals certification.

Each guide follows that exam's official Microsoft skills outline (dates are shown on each guide's overview page).

## Features

- **Landing page** with an exam picker ("Not sure which exam?") and your progress in every guide.
- **Study notes** for every objective: key points, comparison tables, worked code (T-SQL, DAX, Power Query M, KQL, PySpark, Python, Bicep, Azure CLI), and exam traps. A *Quick review* switch shows only key points and traps. Each objective's heading has an *I can explain this* tick; on phones it sits under the title, so titles keep the width. Each objective ends with *Check yourself*: up to three questions on it, whose results lead back to the objective and offer its tick when all are right. Running text keeps a readable line length (about 74 characters); tables and code use the whole column.
- **Foundations path** (DP-900): a box at the top of the notes sorts the objectives into skills to master, ideas to understand and facts for the exam, and lists what a data professional needs beyond DP-900 (SQL beyond the basics, pandas, data quality, dimensional modelling, Git, governance) with a project to build. The six core objectives each add an *On the job* box on using the topic at work.
- **Flashcards** with an honest-recall flow: *Still learning* cards come back in the next round. Cards can show the term first, the description first (as exam questions describe a case and ask for the name), or a mix; where a description names its term, the term is blanked out. Rounds are 20 cards (or 10, 50 or the whole set): due cards first, then cards you haven't seen. Once some cards are known, rounds skip them, since they return on their review dates. When a round is under way, the card choices fold into one button in the slim bar. On touch screens, swipe the turned card right if you knew it, left if not; a finished round says when its cards come back and offers the next 20.
- **Practice questions** in exam style, with answer order shuffled every time, explanations, links back to the notes, and modes for Quick 10, full practice, one exam area, or your past mistakes. Unfinished sets can be resumed. An *I guessed* toggle beside Check (or <kbd>G</kbd>) keeps a lucky right answer for review: it counts in the score but comes back in My mistakes. The results list every answer with its explanation, and the misses and guesses to review first. After *Check answer*, the verdict ("Not quite: the answer is C.") and the explanation rise above the pinned Next button, so they show even on small phones and phones held sideways.
- **Azure services atlas** (`#services`): a short glossary of 200+ Azure services (current, preview, retiring and retired) with search, category and status filters, a lineage panel for each service, a timeline of renames and retirements, and family trees showing predecessors and successors. Data lives in `src/services.js`; the build validates ids, dates and successor links. Services due to retire come first, each group starts with two full rows of cards, and on phones the categories fold and the timeline keeps its year headings in view.
- **Memory aids** (every guide): four pages with tap-to-reveal memory hooks, sorting games, a "pick the service" decision path and a scenario drill that highlights the giveaway keywords after each answer. They come from an optional `memory.html` and a `scen` list in `data.js`.
- **Mock exam**: weighted by skill area, with flag-for-review and no marking until you submit. Standard time, extra time (+30 minutes, as with an exam accommodation) or untimed; on wide screens the question grid sits beside the question.
- **Focused study sessions**: while a quiz, mock exam or flashcard round runs, one slim bar (progress and a way out) replaces the page's navigation, and the Check, Next and flashcard buttons stay pinned to the bottom of the screen, so they are always in reach on phones, short laptop windows and phones held sideways (where the slim bar is one line and the pinned buttons sit closer, leaving more room for the question).
- **One study plan**: the home page's Today card and each guide's overview show the same few steps (due cards, the objective missed most, the study plan's next day, new cards at the exam-date pace, then practice) with a time estimate and one "Start today's study" button. A plan day ticks itself once all its objectives are ticked in the notes, and Today always follows the day the plan marks "Up next", with the same date.
- **Done for today**: once nothing is due, something is read and ten questions are answered, Today says so (with what you did), counts the days you studied in a row, and keeps the next steps behind "Keep going". When the connection drops, a notice shows for a few seconds and then shrinks to an "Offline" badge in the header.
- **Review schedule** for flashcards (1, 3, 7, 14 and 30 days) with a due-today list; the objectives to focus on are highlighted in each guide's progress-by-area table.
- **Keep your progress**: Tools says when you last downloaded a backup. After a few days of study without one, the home page suggests one; in Safari, which can clear a site's saved data after a week without a visit, it says so sooner and explains how to add the guides to the Home Screen or Dock, where they are kept.
- **Progress export and import**, "continue where you left off", one text size for the whole site (in the settings menu, or the notes' *Aa Text*) and a line width for the notes, printing, and a "Report a mistake" link on questions.
- **Offline and installable** (web hosting only): all nine guides and the atlas are saved on the first visit, missing files are fetched again, updates download only what changed, and Tools shows whether everything is saved, with an "Install app" button where the browser offers one (and the steps on iPhone and iPad).
- **Home in three parts**: Today, Your guides and Tools. A first visit gets one starter card (with "Not sure which exam?" and an optional tour); a returning visitor is welcomed back, with the exam picker after their guides. In landscape (tablets, laptops, desktops and phones held sideways) Today and Tools share a side column beside the guide list, so guides are on the first screen; on phones held sideways Today is a compact card.
- **Phone navigation** at the bottom of the screen everywhere: five guide tabs (memory aids, cheat sheet and plan under More), and Home, Guides and Atlas on the home page and atlas.
- **Exam date** per guide: countdown, daily pace and dates on the study plan. *Add to calendar* downloads the exam day (with a reminder the day before) or a daily study time until then, as a calendar file any calendar app can open.
- **Mock exam history**: score chart and change by skill area.
- **Scroll or Pages** for study notes, practice tests and memory aids; the choice is remembered. Memory aids start as Pages on phones.
- **Navigation** with step-by-step back links on every page, search and sort for the guide cards (topic, level and progress filters sit behind one Filters button; progress appears once a guide is started), a reading-progress bar, and a back-to-top button two screens down a long page (on phones a small round button that shows while you scroll back up, so it never sits on the page's own buttons). A finished day of the study plan folds to its title.
- **Cheat sheet** with links to its sections and a filterable "which feature fits?" table that can show one group at a time, plus a **day-by-day study plan** with official resources.
- **Search** across terms and objectives (press `/`; ↓ and ↑ move through the results), a list of **keyboard shortcuts** (press `?`, or the link in the footer), **light / dark / auto** theme (one settings button; the browser toolbar follows it), and a layout tested from 280px folding phones to 8K and ultra-wide monitors, in portrait and landscape, at real browser-window heights, with browser text enlarged up to 200%.
- **Accessibility**: keyboard focus never lands under the sticky header or bottom bar (WCAG 2.2), and moves with you through a quiz or mock exam (to the question, then the score, and back to the page heading when you leave), selected states stay visible in Windows high-contrast mode, answers are marked with ✓ and ✗ as well as colour, and instructions match the device (tap, or click and Space). Screen readers hear the verdict and explanation after Check, the other side when a card is turned, and just the number of search matches. On touch screens the controls people tap most are 44px, and no text is smaller than 12px.
- Progress is saved in your own browser (`localStorage`); nothing is sent anywhere.

## Use it

The page loads each guide from `guides/*.json`, so it needs to be served over HTTP. Opening `index.html` directly from disk won't load the guides, because browsers block `fetch` on `file://` URLs.

- **GitHub Pages:** in the repository settings, enable Pages for the `main` branch (root folder). The site is served at `https://<user>.github.io/Microsoft_Azure_StudyGuide/`.
- **Locally:** from the repository folder run either of these, then open http://localhost:8000

```
python -m http.server 8000
npx serve -l 8000
```

## Edit and rebuild

`index.html`, `guides/*.json`, `sw.js`, `manifest.webmanifest` and `icons/` are generated. Edit the files in `src/`, then rebuild (Node.js 18 or later, no dependencies):

```
node build.js
```

The build checks every guide: each card and question must point to a real objective in the notes, answer indexes must be valid, and the HTML tags in each part must balance. If anything is wrong it stops and lists the problems.

It also warns, without stopping, when a guide's practice questions can be guessed by length: the right answer should be the longest option in at most 35% of a guide's single-answer questions. `node build.js --lengths` lists the questions to rewrite. Write the options as parallel choices of similar length, and let each explanation say why the right answer is right and why the tempting wrong ones are wrong (DP-900 follows this; its right answer is the longest option in 25% of questions, which is chance level).

```
src/
  shell.html        page markup: header, landing page, and the guide views
  js/               page logic, one file per feature, joined in filename order into one script
                    (helpers, catalogue, state, layout, breadcrumbs, routing, home, notes,
                    flashcards, practice, search, chrome, memory, backup, mock exam and its
                    history, review schedule, exam date, tour, extras, atlas, today's plan,
                    offline, study sessions and menus, start)
  css/              styles, one file per area, joined in filename order (later files override)
  head-links.html   font links
  sw.js             offline service worker (the build fills in the file list)
  services.js       Azure services atlas data (built into guides/services.json)
  guides/<exam>/
    notes.html      study notes, one .obj block per objective
    sheet.html      cheat sheet
    plan.html       study plan
    memory.html     memory aids (optional)
    data.js         module.exports = { cards: [...], qs: [...], scen: [...] }
build.js            builds index.html, guides/, sw.js, manifest.webmanifest and icons/ from src/
tests/              feature, accessibility, offline and layout tests (see tests/README.md)
```

Card format: `{ d: <domain>, s: "<objective>", t: "<term>", a: "<answer>" }`.
Question format: `{ d, s, q: "<question>", o: ["option", ...], a: [<correct option indexes>], x: "<explanation>" }`.

`node build.js --artifact <file>` also writes a body-only version of the page for hosts that wrap pages in their own `<html>`, `<head>` and `<body>`.

## Test

After `node build.js`, with Node.js 20 or later and Microsoft Edge or Google Chrome installed:

```
node tests/run.js --smoke   # about 7 minutes
node tests/run.js           # every screen size, about 25 minutes
```

See [tests/README.md](tests/README.md) for what is checked.

## Disclaimer

These are unofficial study guides, not affiliated with or endorsed by Microsoft. Exam outlines, service names and limits change; confirm details on [Microsoft Learn](https://learn.microsoft.com/credentials/) before exam day.

## License

[CC0 1.0 Universal](LICENSE)
