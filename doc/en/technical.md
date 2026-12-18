# Technical information

> Documentation for developers who want to understand, maintain or extend
> Calculia. Product scope and accessibility rules live in
> [`spec.md`](spec.md); this document is architecture only.

---

## 1. Non-negotiable technical constraints

- **HTML5 + CSS3 + Vanilla JavaScript.** No app frameworks, bundlers, build
  step, backend or runtime npm dependencies. The root `package.json` contains
  development and CI test tooling only; the app remains static.
- **Classic scripts**, not ES modules (compatibility with `file://` and
  old browsers). All shared code is exposed on `window.App.*`.
- **No JS CDNs.** Fonts are self-hosted in `assets/fonts/`.
- **Persistence only in `localStorage`.** No login, no cookies, no
  personal data, no analytics.
- **Offline-first PWA**: `manifest.json` + `sw.js` (network-first with a
  cache fallback for the app shell).
- **Code style**: ES5-style JS (`var`, classic functions, IIFE with
  `'use strict'`); identifiers, comments and commit messages always in
  English. UI text (`strings.es.js` / `strings.en.js`, activity content
  in `data.js`) stays in the language it represents.

### 1.1 Hosting and deployment — Cloudflare Workers (static assets)

Deployed as a Cloudflare Worker with static assets. A push to `main` is the
deploy: Cloudflare Workers Builds (the Git connector) publishes it
automatically, following the same pattern as the sibling projects. The full
runbook is in [`CI-CD.md`](../../CI-CD.md).

- **No build step.** The repo root *is* the build output.
- **`wrangler.toml` defines the Worker and its static assets** (`[assets]
  directory = "."`, no `main` script, `not_found_handling = "404-page"`).
  Keep it. Folder pages use implicit `index.html` lookup, so
  `/tools/<slug>/` resolves to `tools/<slug>/index.html`.
- **Cache headers live in `_headers`** at the repo root. Every file, HTML and
  assets included, is served `no-cache, must-revalidate`.
- **`manifest.json` and `sw.js` must use relative paths** (start `./`)
  so the app works on any host without changes.

### 1.2 Cross-browser support

Verify manually in Chromium, Firefox and WebKit (Safari), on desktop and
mobile, before landing a change to shared core files (`assets/`) or an
activity's `index.html`/`app.js`/`styles.css`. Register the service
worker from every entry point (`index.html`, `settings/`,
`legal/`, every `tools/<slug>/index.html`) — matches Apptonomia's
pattern and avoids Safari's "cannot open the page" error when a user
lands on a subpage directly.

---

## 2. Architecture

```
calculia/
├── index.html             # Level 0: Quantities, Ordinals, Roman Numerals
├── styles.css             #   landing stylesheet, next to index.html
├── app.js                 #   landing logic, next to index.html
├── strings.<locale>.js    #   landing texts, es/en, next to index.html
├── assets/                # Level 1: SHARED CORE
│   ├── css/tokens.css     #   design variables (colors, typography, touch)
│   ├── css/base.css       #   reset, self-hosted fonts, visible focus
│   ├── css/components.css #   reusable components (.btn, .card, …)
│   ├── js/utils.js        #   window.App.utils
│   ├── js/i18n.js         #   window.App.i18n
│   ├── js/tts.js          #   window.App.tts
│   ├── js/storage.js      #   window.App.storage
│   ├── js/feedback.js     #   window.App.feedback
│   ├── js/dinero.js       #   window.App.dinero (used by The Wallet)
│   ├── js/actions.js      #   window.App.actions (registry of the action buttons: "Start over")
│   ├── js/number-sort.js  #   window.App.numberSort (the ordering activities)
│   ├── fonts/              #   self-hosted woff2 (Atkinson Hyperlegible, Nunito)
│   └── img/logo.svg       #   app icon (also the PWA icon)
├── tools/<slug>/          # Level 2: one folder per ACTIVITY (30 total)
│   ├── index.html         #   structure and asset loading
│   ├── app.js             #   logic only
│   ├── data.js             #   data only
│   ├── strings.es.js      #   Spanish text
│   ├── strings.en.js      #   English text
│   └── styles.css         #   specific styles only
├── settings/              # Hidden route: view/reset localStorage (§4)
├── legal/                 # Data-protection page (linked from every footer)
├── manifest.json          # PWA
├── sw.js                  # Service worker: cache list + VERSION
└── _headers                # Cloudflare cache and security headers
```

Same three-level architecture as Apptonomia, scoped to 30 activities. The landing `index.html` links every activity except the children of group hubs (Numbers, Common, Time, Order Numbers), which are reached from their hub. There is no `dev/` page: `scripts/checks/catalog.js` fails if one appears. The slug list lives in `scripts/checks/check.js`.

### 2.1 `assets/` — shared core, kept whole

This core was ported from Apptonomia **without trimming any function**
(only rebranded: `apptonomia:` → `calculia:` storage prefix,
`Apptonomia` → `Calculia` in comments/strings/`document.title`). Unlike
the single-activity sibling project Teclatlon — which could safely drop
unused functions because only one activity's code called into the
core — Calculia has 14 different activities, and between them they use
nearly every corner of the API:

- `App.dinero` (`dinero.js`): used by The Wallet to draw and reason
  about euro coins/notes.
- `App.i18n.data()` / `.datos()` / `.registerStructure()`: used by
  several activities (e.g. Numbers, Riddles, The Wallet, The Clock,
  Roman Numerals, Patterns, Stories, What Doesn't Belong?) whose
  `data.js` is locale-neutral and gets its text merged in from
  `strings.<locale>.js`.
- `App.feedback.lockUntilAck()`: used by quiz-style activities to lock
  remaining options after a wrong answer and hide them while the hint is
  shown; "Entendido" brings them back (a reading pause, never a progress
  block). The pause is read in this order: first the message of the try (the
  response block), then the hint or the explanation, with the "Entendido"
  button on the right of that same row. The help block fills the width of its
  column and its text is left-aligned (`.explanation` in
  `assets/css/components.css`). The order is set by the wrapper around
  `lockUntilAck` in `assets/js/feedback.js`, outside the block shared with the
  suite template: the shared block moves the pause up to where the answers
  were, and the wrapper keeps the message of the try above it.
- `App.feedback.hintText(template, chosen)`: fills the `«{elegida}»`
  placeholder of a socratic hint with the answer just tried, so the hint
  says why that one does not fit. Without a text label, "this option" is
  used.
- During a reinforcement repeat, a correct answer keeps the positive feedback
  but hides the answer explanation to reduce visual load.
- `App.storage.estrellasTotales()` / `.listaToolIds()`: used by
  `index.html` (total stars) and `settings/` (progress list, full
  reset).

Before removing anything from `assets/js/`, grep every `tools/<slug>/app.js`
for a caller — don't assume a function is dead just because it isn't
obviously used by one activity you're looking at.

#### 2.1.1 The action row of a test (`App.activityFlow.actionRowHtml`)

Every test puts its action buttons (**Otra ronda →**, **← Volver al menú**,
**Repasar…**) in one row **below the question card**, never above it. The
row is built in one place, `actionRowHtml(actions)` in
`assets/js/activity-flow.js`:

```js
App.activityFlow.actionRowHtml([
  { id: 'newRound', key: 'ui.newRound', text: 'Otra ronda →' },
  { id: 'testBack', key: 'ui.menuBack', text: '← Volver al menú' },
  { id: 'orderNext', key: 'order.next', text: 'Otra ronda →', hidden: true }
]);
```

Each action is `{ id, key, text, hidden }`: the element id, the i18n key of
its label, the text until the i18n fills it, and whether it starts hidden.
The row is a `<div class="round-actions stack">` of secondary buttons. The
primary button of the question (`#btnNext`, `#orderCheck`) stays outside it.

Who uses it:

- the options test (`assets/js/activity-flow-options.js`, `testOptionsHtml`):
  «Otra ronda» and «← Volver al menú» when the menu comes first, otherwise the
  review button; the rule's review («Repasar la regla») comes last;
- the ordering game (`assets/js/number-sort-game.js`, `MARKUP`): «Otra ronda»
  and «← Repasar la explicación». That file builds its markup when it loads, so
  the four ordering pages load `activity-flow.js` before it.

Order: «Otra ronda» first (the next step), «← Volver al menú» second, and the
review last (the secondary way out to the explanation).

Not on the row, on purpose: the sets game of Pares e impares (`tools/parity-group-basic` and `tools/parity-group-big`,
shared code in `assets/js/parity-group.js`) has one primary button, already below
its response; and the buttons of the explanation slides (`introBack`) belong to the
explanation, not to a test.

Checked by `npm run test:action-row` (`scripts/browser/action-row-smoke.js`):
every test page must keep its actions inside `.round-actions`, below the
question card. A new action id must be added to the smoke's `ACTION_IDS`.

#### 2.1.2 Page types and the menu screen

A page is either an **activity** (`body data-suite-kind="activity"`), which
does one activity and has its own section, or a **home** or **hub** page
(`data-suite-kind="home"` or `"hub"`), which lists activity cards. The list of
cards is the section `#screenMenu`; an activity page has no `#screenMenu` and no
`#activitiesMenu`. Hubs link each card to the activity folder (`../<slug>/`).

Checked by `scripts/checks/screen-menu.js` (run by `npm run lint` through
`check.js`). The 10 pages that still list several activities are in its
`LEGACY` list until each is split into a hub and one page per activity; the
check fails when an entry no longer lists activities, so the list shrinks with
each split.

**The split scheme** (portada → hub → actividad, for every app except Sinonimia
and Ludia): the hub is a `data-suite-kind="hub"` page whose `#screenMenu` lists
its activity pages; each activity is its own folder with its own page. Activities
that share code keep it in a shared module under `assets/js/`, not in one
activity's folder. Pares e impares is the first split: `tools/parity/` is the hub
(3 cards from `data.js`), `tools/parity-learn/` is «Conoce» (a single activity
with its explanation and test), and `tools/parity-group-basic/` and
`tools/parity-group-big/` are the sets game, both on `assets/js/parity-group.js`.
Its shared pieces are `assets/js/parity-shared.js` (colours, words, dots, the
explanation text) and `assets/css/parity.css`. Checked by
`npm run test:parity-split` (`scripts/browser/parity-split-test.js`) and
`npm run test:parity-ui`.

Álgebra follows the same scheme with seven activities. The hub is tools/algebra/ and each activity has its own page (tools/algebra-balance/ and the other six). The shared engine, data and drawings are in assets/js/algebra-*.js and assets/css/algebra.css; the progress key stays algebra. El Calendario follows the same scheme with four activities: the hub is tools/calendar/ and the pages are tools/calendar-*/, sharing assets/js/calendar-*.js and assets/css/calendar.css. Datos y gráficos follows the same scheme with nine activities: the hub is tools/charts/ and the pages are tools/charts-*/, sharing assets/js/charts-*.js and assets/css/charts.css. Fracciones follows the same scheme with three activities: the hub is tools/fractions-measures/ and the pages are tools/fractions-parts/, fractions-decimals/ and fractions-decimal-point/, sharing assets/js/fractions-*.js and assets/css/fractions.css. Geometry follows the same scheme with two activities: the hub is tools/geometry/ and the pages are tools/geometry-angles/ and tools/geometry-sides/, sharing assets/js/geometry-activity.js and assets/js/geometry-data.js. Cálculo de cabeza follows the same scheme with three modes: the hub is tools/head-math/ and the pages are tools/head-math-steps/, head-math-decompose/ and head-math-divide/, sharing assets/js/head-math-activity.js and assets/js/head-math-data.js. Medidas follows the same scheme with two activities: the hub is tools/measures/ and the pages are tools/measures-basics/ and tools/measures-ladder/, sharing assets/js/measures-activity.js and assets/js/measures-data.js. Mental math (mental-math) follows the same scheme with four activities: the hub is tools/mental-math/ and the pages are tools/mental-math-anchors/, tools/mental-math-subtract/, tools/mental-math-head/ and tools/mental-math-groups/. The three flat pages share assets/js/mental-math-activity.js and assets/js/mental-math-model.js, the walkthrough shares assets/js/mental-math-groups.js, and all four share assets/js/mental-math-data.js and assets/css/mental-math.css. Money (money) follows the same scheme with three activities: the hub is tools/money/ and the pages are tools/money-enough/, tools/money-change/ and tools/money-prices/. They share assets/js/money-activity.js, assets/js/money-data.js and assets/css/money.css. Numbers (numbers) has two activities and no hub: its pages are tools/numbers-units/ and tools/numbers-compare/, listed directly by the group hubs tools/numbers-group/ and tools/order-numbers/. They share assets/js/numbers-model.js, assets/js/numbers-typing.js, assets/js/numbers-counter.js, assets/js/numbers-data.js and assets/css/numbers.css.

### 2.2 Level 2 — Activities (`tools/<slug>/`)

Each activity is autonomous and isolated (own storage key, no imports
from another `tools/` folder, works if you open its `index.html`
directly) — same contract as Apptonomia's. See each activity's `data.js`
header comment for its specific data format.

#### 2.2.1 Question and option randomness (contract)

By design, **every activity shuffles the question order within a
round** **and shuffles the answer options** of every question.
Shuffling uses `App.utils.shuffle(...)` (Fisher–Yates in
`assets/js/utils.js`); never `sort(() => Math.random() - 0.5)`, which
is biased and produces non-uniform lists.

There is **one shuffle engine** for the whole suite: `assets/js/shuffle-engine.js`
(`App.shuffle`), a copy of the canonical `apptonomia/scripts/suite/shuffle-engine.js`
(carried by `sync-whole-files.js`). The test engine uses it (`activity-flow-options.js`
shuffles the round when it starts and the options of each question when it is
painted), and so do activities with another mechanic: `App.shuffle.list`,
`App.shuffle.options` and `App.shuffle.draw(battery, n)` (n different types of the
battery, in random order). No app writes its own shuffle. The `keepOrder` key (on the
activity or on one question) turns that shuffle off, and it is used only for the
exceptions in this section. The engine does not know what each question is about, so
the exceptions are declared, not left to each activity's judgement.

The reason is that a fixed order teaches the **position** of the
button, not the content: a child who passes a whole round where the
correct answer is always bottom-left would fail the same round if the
list showed up shuffled. Shuffling every round forces reading the
content and checking before tapping.

Documented exceptions (no shuffle because the order is intrinsic to
the content, not a distractor):

- **Yes/No pairs** (e.g. `wallet` → "did you pay the right amount?"):
  the natural Yes/No order is the convention, and shuffling it confuses
  without adding any challenge.
- **Number lines** (e.g. `wallet` → "roughly, how much does it cost?"
  with three consecutive amounts): shuffling a number line turns it
  into a distractor quiz without the visual hint the line is meant to
  provide.
- **Puzzle pieces** (`puzzle`, `stories`): the available pieces are
  shuffled, but the "question" is the whole picture and its paint
  order is always left-to-right.

`temperature` is out of scope for this contract: its mechanic is not
multiple-choice and the round has no order to shuffle.

#### 2.2.2 Implementation

Each `tools/<slug>/app.js` applies the contract using one of two
patterns (both are valid):

- **Options**: `App.utils.shuffle([correct].concat(distractors))`
  inside the question generator, or
  `App.utils.shuffle(p.options).forEach(...)` when painting.
- **Questions**: `draw(key, list)` (a bag with no repeats within the
  round, refilled when empty) when the activity picks a concrete shape
  per question; or `App.utils.shuffle(list).slice(0, N)` when the round
  takes N elements from a larger pool.

A check in `scripts/checks/check.js` (section 5, "Round structure") verifies
that every activity with multiple-choice questions shuffles its options
and that every activity with a pool larger than the round shuffles
the order. Mechanical activities (`puzzle`, `stories`, `odd-one-out`)
and `temperature` are excluded from the check.

#### 2.2.2.1 Splitting a large activity (`model.js`, `comma.js`)

An activity whose code grows large is split by what it does:

- `model.js` holds the code that does not touch the page: question
  generators, drawings as HTML text, number words, level rules. It can be
  checked in Node. It publishes its names as `App.<name>Model`.
- `app.js` keeps the page: the DOM, the flow and the events. It reads the
  model's names through aliases at the top of the file.
- An exercise with its own state and events goes to its own file, as a
  factory `App.<name>(host)`. The page passes what it needs (the shared
  progress, `save`, `paintStars`, the screens, the round count) in the `host`
  object, so the exercise does not reach into the rest of the activity. The
  comma exercise of Fractions and measures is the example.

`model.js`, `comma.js`, `screens.js`, `counter.js` and `art.js` are the only
extra files an activity may have (`EXTRA_MODULES` in `scripts/checks/check.js`).
Each one is listed in `sw.js` and loaded by `index.html` before `app.js`.
`art.js` holds the drawings (`shapes`): SVG as text, published as
`App.shapesArt`, which `model.js` reads through aliases.

#### 2.2.2.2 Shared styles and the drift rule

`assets/css/components.css` is the one definition of a shared component
(`.option-btn`, `.feedback`, `.tool-header h1`, …). `assets/css/activity-flow.css`
adds only what the flow screens need, and its rules that touch a component are
scoped with `:where(#activity)`, so they add no specificity and keep the cascade.

An activity's `styles.css` may add properties a component does not set, and may
colour its own accent with `color: var(--mod-…)` (its identity). It may not
change a value the component already sets: that is drift.
`node scripts/checks/css-drift.js` lists every override of that kind; the rest of the
dedupe (identical declarations) is applied when a value is identical to the
shared one. The two option and feedback copies still listed by the report
(divisibility-test, head-math, math-tables, multiples, prime-composite) keep the
flow look on pages that do not use the flow engine: that is a per-page decision
(migrate them to the engine, or keep the variant), not something the script changes.

The explanation carousel (the ← → card of the slides and the examples) is defined
once, in the suite template's `assets/css/suite-base.css` (`.carousel-*`, `.intro-buttons`). Its wiring is
`App.utils.bindCarousel` and `App.utils.wrapIndex` in `utils.js`. Check 18
(`scripts/checks/design.js`) rejects a copy of those rules in an activity's
`styles.css`. See [design.md](design.md) §3.3.

#### 2.2.3 Three-stage flow (`assets/js/activity-flow.js`)

Activities with explanation slides, real life and a test
(`App.activityFlow`) do not repeat the flow: `app.js` supplies its data,
its drawings (`visualHtml`), the shuffle of each round (`buildRound`,
which still calls `App.utils.shuffle`) and the question generator
(`makeQuestion`). The engine builds the screens inside
`<div id="activity">` and handles the stars, the saved progress and the
achievement screen. The generic styles are in `assets/css/activity-flow.css`,
and the drawings shared by a family in their own file (for example
`assets/css/common-factors.css`). A design change to the flow is then
made in one place. Every test uses `test: 'options'`: one question at a
time, with the achievement screen. The `test: 'sheet'` mode was removed: no activity used it.

In the `options` mode, `socratic: true` gives the socratic feedback of
`scale` (first miss, a hint; second miss, the explanation; the other
options lock until «Understood»), `review: 'rule'` puts «Review the rule»
under the question, `introCard` adds a card above the slides, and
the achievement screen closes the round.

**Every activity of the `options` mode is socratic.** The rhythm is the one of
the suite (SPEC §3.8 and §12): on a wrong answer the hint goes to the help
block, the answers hide and «Understood» brings them back to try again; on the
second wrong try the explanation is published. That is why every question needs
its `explanation`: a question without one would repeat the hint, because an
empty «the answer is: » says nothing to the person answering
(`assets/js/activity-flow-options.js`).

The four order activities (`order-*`) use the `options` mode through
`App.numberSort.setup`, which delegates to the engine: the level is shown as
a badge (`levelName`), and the level rises with the rounds done. `operation-concepts` follows the closing-screen rule:
no exit button; «New round» lives inside the test, and the exit is the header «← Back».

#### 2.2.3.1 Options of the 'options' mode: no real-life stage, several steps

Two options let an activity use the 'options' mode without copying its flow:

- `skipReal: true` makes the explanation slides lead straight to the test. The
  button under the slides reads «Start practising», and the real-life stage is
  not shown. Multiples, Prime or composite and Divisibility use it. In a menu,
  an entry can carry its own `skipReal: true` (Powers in Operations, whose menu
  entries each have their own slides); its slides then lead to the entry's own
  practice (`ownTest` on the entry, not a test of rounds).
- A question may carry `steps: [ {prompt, hint, options, explanation}, … ]`
  instead of its own prompt and options. The steps are answered one at a time,
  under «Step 1 of 3»; the question scores once, at its last step, and only if no
  step was missed. Divisibility uses it for the rules (last digit, then the check).
- The own practice of Powers ends with its own screen of results. The achievement
  screen (`celebrate`) takes over `<main>` while it is on screen, so it hides the
  practice; «A por más» is its `after` hook (`celebrate(message, after, line)`), and
  closing it brings out the screen of results with the three powers of the round.

#### 2.2.3.2 One question per slide, and the achievement screen

Every test shows **one question per slide** (the `'options'` mode of `assets/js/activity-flow-options.js`). The explanation, the real-life examples and the test are the same three stages in every activity. The test is a slide per question, each with its own check, and the round ends on the achievement screen. The former `sheet` mode, which showed the whole round on one page, was replaced by `'options'`. Since then, `date-format`, `lines`, `primes`, `time-convert`, `shapes`, `time-compare` and `time-durations` also use `'options'`, and no activity uses `test: 'sheet'`.

The achievement screen is the only closing screen of a round. Each round ends with the achievement screen (`App.feedback.celebrate`; the suite block is in `assets/js/feedback.js`, canonical in `apptonomia/scripts/suite/celebrate.js`): a congratulation, the progress line (`App.feedback.starsGoal`), and the button **«A por más»**, which starts another round or the next step of a chain. There is no timer and no separate end screen (`screenEnd`, `screenFinish`, `endNextStep`, `#endSummary`): do not reintroduce them. The header «← Volver» stays as the only exit. The flows give this screen for free: `activity-flow-options.js`, `activity-flow-gallery.js` and `word-problems.js` call it. Hand-written activities call `glue.endRound()` from `App.activityGlue` and pass `again` in the host object (the round to start on «A por más»).

The achievement carries only the short congratulation (the star, and at most `feedback.success`, «¡Muy bien!») plus the progress line. The explanation and its list stay on the page, never in the achievement message. `scripts/checks/check-achievement.js` (a copy of the suite's `apptonomia/scripts/suite/check-achievement.js`) fails when a `celebrate(...)` call carries the explanation.

#### 2.2.3.3 The removed sheet mode (reference)

The sheet mode (`'sheet'`, with `assets/js/activity-flow-sheet.js` and `assets/js/sheet-test.js`) was removed: no activity used it. These notes describe how it worked, as a reference for a future whole-round test:

- `checkAnswers` refuses to verify while at least one question is unanswered. The sheet scrolls to the first unanswered card, shakes it and returns without updating progress. The **Comprobar** button verifies every answer in place: right answers lock with ✅, and a missed question shows its socratic hint, never the correct answer, and stays open for another try (SPEC §3.8). **Otra ronda** starts again without going through a `screenEnd`. Stars and round counters are scored on the first **Comprobar** only; retries add no stars.
- `startRound` pre-generates all the questions for the level via `GENERATORS` and shuffles them once. The order of the options inside each question is already randomised by the generators, so the sheet had two layers of randomness: question order (per round) and option order (fixed at generation time). The same key goes to `App.utils.drawRoundReset()` at the start of each round.
- `progress.stars` increases by `roundCorrect` (the number of correct answers, not of answered questions) once `checkAnswers` succeeds. `progress.completedRounds` increases by 1 on the same event. `#screenEnd` is no longer reached between rounds.
- `children` is a banned word in this repo (see the `children` term in `scripts/checks/check.js`), so DOM access uses `querySelectorAll('.test-sheet-card')`, not `.children`.
- The Shapes round dropped the two questions that asked the learner to fold an open net in their head: `fromNet` and `solidParts` with `net: 'pyramid'`. They were too hard for the target user. Their generators and strings are kept in place; see the comment block in `tools/shapes/data.js`.

#### 2.2.4 Activity skeletons: general, teach–real life–test, and play

Every activity is built from two layers. The **general skeleton** is the
part all activities share: the page shell, the data and texts, the round, the
stars and the closing screen. On top of it sits one **flow family**, chosen
before anything else:

- **A. Teach → real life → test**: explanation slides, real-life examples and
  a test. Built by the shared engine (`App.activityFlow`).
- **B. Play**: rounds of items with immediate feedback and no explanation stage
  (puzzles, pickers, sequences, riddles). Shared through `App.reinforce` and
  `App.activityCore`; the common loop is the target described below.
  A hand-written test (the typed practice of `numbers-units`) runs its mini-round
  with `App.reinforce.session`: `miss(key, payload)` records a missed item, and
  `finish(done)` starts the mini-round when the round is over (or calls `done` at once).

Adding an activity means choosing its family and filling in its data and its
mechanic. The rules below are what the code already does; where a family is
not yet shared by an engine, the section says so.

##### 2.2.4.1 General skeleton (every activity)

| Layer | What it contains | Who owns it |
|---|---|---|
| Page shell | `index.html`: header (back link, title, stars), footer, script order. Engine pages inject their stages into `<div id="activity">`. | Skeleton; the activity only lists its scripts |
| Data | `data.js`: locale-neutral numbers, layouts, slide specs, `perRound`, the question types | Activity |
| Texts | `strings.es.js` and `strings.en.js` (`App.i18n.register`). No text in `app.js`. | Activity; keys must match in both locales |
| Logic | `app.js`: round generation, question makers, drawings. Large files split into `model.js` (and extra modules), see 2.2.2.1 | Activity |
| Progress | `App.storage` under the activity's key: `stars`, `completedRounds`, and `roundsByActivity` for menus | Skeleton (helpers in `App.activityCore`) |
| Round | `buildRound` returns the question types of a round, shuffled. `makeQuestion(type)` returns `{ prompt, hint, options, explanation }`, with options `[{ html, aria, correct }]` (contract in 2.2.1) | Activity |
| Feedback | Right answer: a star and the explanation. Wrong answer: the hint, and the option stays off. Nothing is punished. `App.feedback` for the tone and the locks | Skeleton |
| Achievement screen | No end screen: the achievement screen closes the round, with «A por más» (another round). The header «← Back» leaves the activity. | Skeleton (see the achievement-screen rule in `CLAUDE.md`) |
| Shared helpers | `App.utils` (`fill`, `rint`, `pick`, `shuffle`, `numericOptions`, …). Local copies are forbidden for the names listed in `scripts/checks/check.js` | Core |

The contract in every family: no timers, no lives, no negative score, and
every error leads to a hint and a retry.

##### 2.2.4.2 Family A: teach → real life → test (`App.activityFlow`)

The engine has three stages, each optional in the ways listed:

1. **Explanation**: `intro` is a list of slides `{ visual }`. The title and
   text come from `intro.<n>.title` and `intro.<n>.text` (or `introCopy`).
   Slides wrap around, and a progress bar shows the position.
2. **Real life** (optional): `real` is a list of examples `{ visual }`,
   with `realVisualHtml` or `visualHtml` and the text from `realText` or
   `real.<n>`. Skipped with `skipReal: true`.
3. **Test**: one question at a time (`options`, the default and the only mode
   the activities use), a star for each right answer, and the achievement screen.
   The `sheet` mode (the whole round on one sheet) was removed: no activity used it.

The configuration keys the engine reads:

| Key | Meaning |
|---|---|
| `toolId` | Storage key, and the activity's progress |
| `intro`, `real` | Slides and examples (`real: []` when there is no real-life stage) |
| `visualHtml(spec)` | HTML of one drawing (slides; examples too, unless `realVisualHtml`) |
| `introCopy`, `introVisualAria`, `realText` | Texts and labels that depend on the slide |
| `introHeading`, `introCard` | Line above the slides, and a card above them |
| `buildRound(def, level)`, `makeQuestion(type, index, def)` | The round and its questions |
| `test` | `'options'` (default, one question at a time), or `'gallery'` (slides only) |
| `levelName` | Level label in the test (the order activities) |
| `socratic` | First miss: hint. Second miss: explanation. Other options lock until «Understood» |
| `keepOrder` | `true`: neither the round nor the options are shuffled (§2.2.1). Only for the declared exceptions; a question can carry it for its options |
| `review` | `'back'` (default), `'rule'` (review the rule under the question) or `'none'` |
| `reinforce` | Missed questions are replayed in a mini-round until all are right (`App.reinforce`). On by default in every options test; `reinforce: false` opts out |
| `activities`, `menuPlacement` | A menu of activities, first (default) or after the examples; each activity can have its own slides and examples |
| `skipReal` | The slides lead straight to the test (button «Start practising») |
| `reminder` | `{ title(), html(), next() }`: a card with the rule, read once more between the real-life examples and the test. The button under it starts the test (the mode's `startTest`) |
| `explanationVisual` (in a question) | HTML painted under the explanation text (the socratic feedback and the right answer). The text stays in `explanation`; this is for a picture or a formula |
| `steps` (in a menu entry) | The entry is a chain: its steps follow each other, one round each, without going back to the menu. The achievement screen's «A por más» goes on to the next step until the last one, and a banner says «Paso n de m». Each step is a menu-entry-like object with its own `buildRound` and `makeQuestion` |
| `steps` (in a question) | A question made of several steps, answered one at a time (`Step 1 of 3`); it scores once, at its last step, and only if no step was missed |
| `testVisuals`, `testVisualClass` | A picture in each test question |
| `prepareProgress`, `slideProgress`, `backHref`, `menuBackKey` | Progress conversion, progress bars, back link, menu label |
| `typedAnswers`, `audio`, `introContinueKey` | Options of the test: a typed number instead of choices (`question.input = { answer }`), a question read aloud with a button to hear it again (`question.speak`), and the key of the button after the slides when there are no real-life examples (`skipReal`) |
| `test: 'gallery'` | Slides only, with no test: the last slide carries the button that ends the activity, and the achievement screen gives one star per page. A mode can paint a slide further (`paintIntro`), and an activity can send the slides to its own screen once they are read (`mode_state.afterIntro`, read by the options mode) |
| `practice`, `practiceKey` (gallery mode) | The activity has a practice of its own: the button of the last slide says «Start practising» (`practiceKey`, `ui.startTest` by default) and opens it instead of ending the activity. The practice lives in the activity's own screens (`extraScreens`, `extraMarkup`) and closes itself: the star and the achievement screen are its own |
| `extraMarkup`, `extraScreens`, entry `open(ctx)` | An activity’s own screens: markup appended to the page, screens the engine hides and shows, and a menu entry that starts its own flow |

Which family-A variant fits which activity:

- **Full flow with real life**: `common-multiple`, `common-divisor`, `operation-concepts`
  (socratic), `linear-functions`, `scale`, `operation-concepts`.
- **One question per slide, with real life**: `lines`, `primes`, `time-units` and `time-convert`, `shapes` (several sheets, with a menu and levels; each with its own slides and examples), `time-compare` and `time-durations` (two slides and two examples each), and `moments` (three slides, one per part of the day, and six everyday moments). `date-format` has no real life (`skipReal`); its months slide is a grid of twelve tiles, as in `time-units`.
- **Menu of activities**: the four `order-*` (through `App.numberSort`, which
  delegates to the engine) and `operation-concepts`.
- **Options, with a reminder**: `parity` (slides of the numbers, real life, the rule again, then one question at a time).
- **Options, with a menu of chained steps**: `ordinals` (three groups of steps, with the reminder and the real-life scenes; the building's arrows are a delegated listener in the page) and `roman-numerals` (one activity with six levels and no menu: the levels follow each other, one per round; socratic, with the breakdown of the numeral in each question and its total in the explanation; its stages are in `stages.js`).
- **Options, with a menu of tables and a practice screen**: `math-tables` (the tables of one operation are the menu entries: ten, from 1 to 10, and eleven in addition, multiplication and subtraction, which also have the table of zero (0 + n = n, 0 × n = 0, n − 0 = n) — there is no table of zero to divide, so divide keeps its ten; each opens its own practice screen through `open(ctx)`, where the person picks the channel, written or with audio, and the order, in order or at random; before the test the ten operations are shown one by one, counted with dots). Divide asks for a typed number (`typedAnswers`); the audio channel reads the operation (`audio`).
- **Gallery** (`test: 'gallery'`): `los-numeros`, ten slides and a practice at the end: the types of number, each with its picture and its real-life examples; the «Start practising» button of the last slide opens the two games of `tools/los-numeros/practice.js` (the names, in the style of the Powers, and the sets, in the style of the Primes grid).
- **Options, one mixed round after the slides**: `trigonometry` (two slides, one with the ladders and one with the ramps; three real-life examples; seven question types in one round, shuffled).
- **Options, with a menu of activities**: `fractions-measures` (fractions and decimals, each with its own slides, examples and levels; the comma game is a third entry that opens its own screen through `open(ctx)`).
- **Options, with a menu of levels and chained steps** (menu first): `mental-math`. Three flat entries (anchors, restar, cabeza) whose levels rise with the rounds and that have no slides of their own, so they start at once; and «Count in groups» in three entries (learn and use, chains of steps; all, one round), each with its own slides. A menu entry without `intro` starts its round at once.
- **Teach → test, no real life**: `multiples`, `prime-composite`.
- **Teach → games, no real life**: `divisibility-test`. The slides explain, and the practice is the games of each rule (`pairedPractice` + `ownTest`); there is no test.

Rules of thumb: leave out real life when no real example adds a new case; use
`steps` when a question is a chain of checks, each one needed for the next;
use the sheet only if a future activity must have the person compare or order everything at once; every current activity uses one question per slide.

##### 2.2.4.2b Activities outside the flow

Most of the activities of Family A run on `App.activityFlow`. Three pages keep
an engine of their own, with their own modules and texts:

| Activity | Engine | Page modules |
|---|---|---|
| Tables (`math-tables`) | Its own page loop, with the pictures in `App.MathTablesVisuals` | `visuals.js` |
| Mental maths, groups (`mental-math-groups`) | `App.mentalMathGroups` and `App.activityCore` | `mental-math-groups.js`, `mental-math-model.js` |
| Comma exercise (`fractions-decimal-point`) | The flow only for the start (`ownTest`); the exercise is `App.fractionsMeasuresComma`, and each round closes with `App.activityCore` | `fractions-comma.js`, `fractions-intro.js` |

On the flow: `trigonometry`; `los-numeros` (gallery mode: slides only); the
mental-maths pages `mental-math-anchors`, `mental-math-head` and
`mental-math-subtract`; and the fraction pages `fractions-parts` and
`fractions-decimals`. The hubs `fractions-measures` and `mental-math` have no
engine of their own: they only list their activities.

These changes are in the working tree and are not committed yet.

##### 2.2.4.3 Family B: play (games)

Activities of this family give the person a mechanic and a round, not an
explanation first: `puzzle` (tap a piece and its place), `stories` (tap the
captions in time order), `odd-one-out` (tap the intruder), `patterns` (complete a
series), `riddles` (choose the answer). The learning comes from the feedback
after each try, and a missed item is replayed in a mini-round (`App.reinforce`).

Current state: `odd-one-out`, `patterns` and `riddles` are multiple-choice
questions: they run on `App.activityFlow` (test `options`, socratic), without
slides, and their reinforcement is the flow's. `puzzle` and `stories` are still
written by hand in their own `app.js`, with `App.reinforce` and the helpers of
`App.activityCore`; there is no shared loop, so each one repeats the round, the
selection and the closing.

Target contract (to be built as the engine's «solo prueba» mode, menu → round,
without slides):

- **Entry**: a menu of mechanics or levels. The level comes from progress
  (`levelOf`), as in family A.
- **Round**: `buildRound(def, level)` returns N items; the mechanic makes each
  item one action (tap, drag, choose).
- **Check**: `check(item, action)` returns `{ correct, hint, explanation }`.
  Right: a star and a short praise. Wrong: the hint, and a retry.
- **Reinforce**: `reinforce: true` replays the misses until all are right.
- **Close**: the achievement screen with «A por más», as in family A.
- **Not allowed**: timers, lives, negative score, «game over».

One activity needs more than this contract, and stays outside it until the
engine has the pieces: `head-math` has levels that the person picks. It is a
menu-led flow, not a round of items. (`math-tables` now runs on the options
mode, with the typed answer and the audio of the engine.)

##### 2.2.4.4 Choosing a skeleton and adding an activity

1. Does the activity teach a rule before it asks? Yes: family A. No: family B.
2. Does a real-life example add a case? Yes: keep `real`. No: `skipReal: true`.
3. Does a question chain several checks? Use `steps`.
4. Must the person see the whole round at once? Only then, the `sheet` mode; no activity uses it now.
5. Create the six canonical files in `tools/<slug>/`, plus `model.js` when the
   logic is large (2.2.2.1). Register the card in `index.html`, its progress
   row in `settings/`, and its files in `sw.js` (`ARCHIVOS`), then bump
   `VERSION`.
6. Run `node scripts/checks/check.js`, `node scripts/checks/smoke-sw.js` and the UI test,
   and bump `VERSION` in `sw.js` if a cached file changed.

Families and their users are listed in the doc at the time of each change;
verify them with a search of `App.activityFlow.setup` and `App.reinforce`
before relying on a list.

### 2.3 `settings/` — trimmed relative to Apptonomia's

Two actions, same two-step-confirmation pattern as Apptonomia:

- **Reset person data**: removes the language preference only. None of
  Calculia's 30 activities store a name or other personal field, so
  there is no `TOOLS_WITH_NAME` list here (Apptonomia's settings/app.js
  has one, for Piano).
- **Reset entire app**: deletes every `calculia:*` key.

Dropped relative to Apptonomia's settings/: backup export/import,
font-size/sound preferences, and the "my details" personal-data form —
none apply to Calculia's scope. If a future activity needs one of these,
port the corresponding piece from `apptonomia/settings/app.js` rather
than reinventing it.

---

## 3. Internationalization

Multi-file pattern, **designed for more than two languages** since
the first commit (the architecture comes from Apptonomia's mature
i18n). Currently ships Spanish (`es`, default) and English (`en`);
adding a third locale follows the recipe in
[`doc/en/i18n.md`](i18n.md) (and its Spanish mirror
[`doc/es/i18n.md`](../es/i18n.md)).

Short version: `strings.<locale>.js` per activity/landing each
register one language via `App.i18n.register(dict, '<locale>')`;
both files always load, and `App.i18n.locale()` decides which is
active. `scripts/checks/check.js` checks key parity between every locale
file for every `tools/<slug>/`, plus the site root, `settings/` and
`legal/`.

The core is multi-locale-ready from day one — see `i18n.md` §4 for
the three binary `es`/`en` spots that have to be generalized when
adding a third language (`BCP47` map in `i18n.js`, `DECIMAL_SEP` in
`dinero.js`, and the shared dropdown (`#locale-picker` +
`locale-picker-config.js`) to offer the language).

---

## 4. PWA and service worker

- `sw.js` is network-first with a cache fallback for the app shell. Contract when touching files:
  1. New file → add it to the `ARCHIVOS` list.
  2. Any change to a cached file → bump `VERSION` (`calculia-vN`),
     otherwise users with the installed PWA won't receive the change.
- **Bump `VERSION` on every committed change to a cached file.** This
  is not just "add a new activity" — it applies to every CSS tweak,
  every string fix, every JS refactor in `tools/`, every classroom
  assignment of a colour value. The cache is silent: the developer
  sees the new code on a Ctrl+Shift+R reload, but the user sees the
  old one until the SW is manually unregistered. The cost of bumping
  is one integer; the cost of not bumping is "the user thinks the fix
  didn't land". Bump liberally rather than conservatively.
  The bug pattern in practice: developer edits a CSS class, expects
  to see the new colour in the running app, doesn't, "fixes" the
  source again, still doesn't — and the only thing missing was the
  integer bump. The fix is to bump `VERSION` first, then verify.
- `manifest.json` currently ships a single SVG icon (`sizes: "any"`).
  A proper 192×192 / 512×512 PNG icon set should be added for the best
  "Add to Home Screen" experience on iOS, which doesn't reliably use SVG
  manifest icons — this wasn't generated here for lack of a rasterizer
  in the authoring environment; swap in real artwork when available.

---

## 5. Verification

```bash
node scripts/checks/check.js
```

No `npm install` needed. For a manual pass: open `index.html`,
go through a few activities in both sections, in both `es` and `en`,
and check `settings/index.html`'s progress table and reset actions.

---

## 6. Deployment

Cloudflare Workers (static assets), same pattern as Apptonomia, Sinonimia and
Teclatlon: the repository root is the build output, no bundler. A push to
`main` is a production deploy, published automatically by Workers Builds
through the Cloudflare Git connector. Ask for approval before pushing (see
`CLAUDE.md` §"A.3"). Never run `wrangler deploy` by hand.

---

## 7. License

GNU AGPL v3.0. See [`LICENSE`](../../LICENSE).

## 8. Suite pattern — how every app of Miralante is built

> 🌐 **Other language:** [Spanish](../es/tecnico.md#8-patrón-de-la-suite-cómo-se-construye-cada-app-de-miralante)

This section is the **canonical, cross-project guide** for how
every app of the [Miralante suite](https://apptonomia.uk) is
built and maintained. It is the source of truth that overrides
any single repo's `technical.md` / `tecnico.md` when they
disagree, because the goal is to keep the seven sibling apps
(Apptonomia, Calculia, Memofun, Okeymoney, Sinonimia, Teclatlon,
Routime) consistent: same shape, same conventions, same
deploy, same i18n, same offline behaviour.

A change to this section is a **suite-wide change** and must be
applied to every repo. A change to a project's other sections
in this file is project-specific and stays there.

> **Source of truth for product rules** in this repo:
> [`spec.md`](spec.md).
> **Source of truth for i18n**: [`i18n.md`](i18n.md).
> This section does **not** redefine those; it codifies the
> pattern they all share.

### 8.0 The pattern in one paragraph

Every app of the Miralante suite is a **static, dependency-free,
offline-first PWA** built from the same minimal skeleton:

1. A small set of **standalone HTML pages** at the repo root
   (one activity) or under `tools/<slug>/` (multi-activity hubs).
2. Every page is a **real, navigable URL** — there is **no SPA
   routing**, no in-page view switching, no `pushState`. Each
   page reloads on entry; navigation between pages is a normal
   `<a>` click.
3. Informational routes (`about/`, `legal/`) share
   the same shape: `index.html` + `styles.css` + `strings.<locale>.js`
   pair, with links between them in the footer. Settings and data reset
   are available from the header gear drawer; there is no `config/` page.
4. A **service worker** (`sw.js`, network-first) caches the shell
   (`FILES` list, bumped `VERSION`) so the app works offline.
5. **No app build step or runtime package dependencies.** The root
   `package.json` contains development test tooling only. The repo root
   is the deploy output.

### 8.1 The standalone-page shape

This is the pattern every hidden route and every public route
follows. The shape is identical across the suite; only the
contents change.

#### 8.1.1 The five-folder skeleton

Every app exposes the same five folders:

```
<app>/
  index.html              # Public entry point (the activity)
  app.js                  # Logic
  data.js                 # Locale-neutral layouts + per-locale content
  strings.es.js           # Spanish UI text (source of truth)
  strings.en.js           # English UI text
  styles.css              # App-specific styles
  assets/
    css/{tokens,base,components}.css
    fonts/                # Self-hosted Atkinson Hyperlegible + Nunito
    img/                  # App icon + decorative imagery
    js/{utils,i18n,tts,storage,feedback}.js
  about/                  # Hidden route: presentation
    index.html
    styles.css
    strings.es.js
    strings.en.js
    index.html
    styles.css
    strings.es.js
    strings.en.js
  legal/                  # Data-protection page (linked from the footer)
    index.html
    styles.css
    strings.es.js
    strings.en.js
  manifest.json
  sw.js
  _headers
  404.html
  robots.txt
  sitemap.xml
```

Single-activity apps (Teclatlon, Okeymoney) put `index.html` at
the repo root. Multi-activity apps (Apptonomia, Calculia) also put the
landing at the repo root  `index.html`, with `app.js`, `styles.css`
and `strings.<locale>.js` next to it  plus `tools/<slug>/index.html`
per activity; the four hidden folders live at the repo root too.

#### 8.1.2 The HTML shell of a standalone page

Every standalone page opens with the same boilerplate. Below,
the **template**; deviations are called out where they apply.

```html
<!DOCTYPE html>
<html lang="es" data-i18n-title="pageTitle">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Calculia — Sobre este proyecto</title>
  <!-- Hidden route: not linked from the main menu and should not be
       indexed. Aimed at anyone who wants to know what Teclatlon is:
       families, professionals, journalists, funders, contributors. -->
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="…">
  <meta name="theme-color" content="#FAF7F2">
  <link rel="stylesheet" href="../assets/css/tokens.css">
  <link rel="stylesheet" href="../assets/css/base.css">
  <link rel="stylesheet" href="../assets/css/components.css">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="../assets/css/locale-picker.css">
</head>
<body>
  <div class="container {legal|about}">
    <header class="cabecera-{legal|about}">
      <!-- Language is a first-level control in the header, not a
           sub-item of the settings drawer: the shared component mounts
           inside .suite-controls and the gear is inserted on its own,
           right behind it. There is no language button in the HTML. -->
      <div class="suite-controls">
        <div id="locale-picker"></div>
      </div>
      <img src="../assets/img/logo.svg" alt="" width="80" height="80"
           class="logo-{legal|about}">
      <h1>…</h1>
      <p class="lema" data-i18n="tagline">…</p>
      <p class="entradilla" data-i18n="lead">…</p>
      <nav class="indice">…optional, only on long pages…</nav>
    </header>

    <main class="pila">
      <section class="card">…</section>
    </main>

    <footer class="pie-{legal|about}">
      <a class="btn btn-secundario" href="../"
         data-i18n="footerActivities">Ir a la aplicación</a>
      <a class="btn btn-secundario" href="../legal/"
         data-i18n="footerDataProtection">Protección de datos</a>
      <a class="btn btn-secundario" href="../about/"
         data-i18n="footerAbout">Sobre este proyecto</a>
    </footer>
  </div>

  <script src="../assets/js/utils.js"></script>
  <script src="../assets/js/i18n.js"></script>
  <script src="strings.es.js"></script>
  <script src="strings.en.js"></script>
  <!-- The dropdown needs its config BEFORE the component. Both
       are deferred, and deferred scripts run in document order, so
       listing them in that order is enough. Assets are served no-cache, so no version token is needed. -->
  <script src="../assets/js/locale-picker-config.js"></script>
  <script src="../assets/js/locale-picker.js" defer></script>
  <script>
    /* Register the SW from this entry point so it is active for any
       later navigation, matching what the main index.html and the
       other standalone pages already do. */
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('../sw.js').catch(function () {});
    }
  </script>
</body>
</html>
```

**Notes:**

- `data-i18n-title="pageTitle"` on `<html>` lets `assets/js/i18n.js`
  fill `document.title` during `init()`. The hardcoded `<title>`
  is the fallback the browser tab would show before i18n.js
  executes (and the SW cache fallback).
- The page's own class on the `<div class="container …">` wrapper
  is what the page-specific `styles.css` scopes its rules under
  (`legal-page`, `about-page`, `team-page`). No more `.sp-*`
  ancestor prefixes (those were a SPA-merge leftover, retired in
  2026-09; see `git log`).
- The footer on `about/` and `legal/` links to the informational pages.
  Settings and data reset live in the header gear drawer. The app root
  (`index.html`) does **not** render this footer (it has its own
  footer with the reset button and the data-protection link —
  see §2 above).

#### 8.1.3 The strings pair

Each standalone folder ships its own `strings.es.js` /
`strings.en.js`. They follow the **flat-key, IIFE-register**
pattern; `scripts/checks/check.js` extracts the dictionary via
`vm.createContext` with a stub `App.i18n.register` and enforces
key parity between locales.

```javascript
/* legal/strings.es.js — page text (ES). */
(function () {
  'use strict';
  App.i18n.register({
    pageTitle: 'Protección de datos',
    pageDescription: 'Teclatlon: qué datos guarda, dónde y por qué. …',
    routeNotice: 'Esta página no se enlaza desde la aplicación. …',
    tagline: 'Sin registro. Sin cookies. Sin analítica.',
    lead: 'Teclatlon no pide tus datos personales. …',
    navResponsible: 'Quién trata tus datos',
    navData: 'Qué guardamos',
    /* …more keys… */
    footerActivities: 'Ir a la aplicación',
    footerAbout: 'Sobre este proyecto',
    footerSettings: 'Ajustes'
  }, 'es');
})();
```

Keys are flat (no `legal.pageTitle` style namespacing); the page
**is** the namespace, because the file lives in its own folder.
Common keys (`core.back`, `core.listen`, `core.dataProtection`)
already ship in `assets/js/i18n.js` and are not redefined here.

#### 8.1.4 The standalone stylesheet

Each standalone folder ships its own `styles.css`. It is **the
old `assets/css/subpages.css` split per page**, with the
`.sp-legal` / `.sp-about` ancestor prefixes dropped (they were
a SPA-merge leftover). The page wrapper class
(`<div class="legal-page">`, `<div class="about-page">`, etc.)
is what the CSS scopes under:

```css
.legal-page { max-width: 880px; }
.legal-page .cabecera-legal { … }
.legal-page .indice a { … }
.legal-page section { … }
```

Do **not** introduce per-page classnames that collide with the
shared components (`base.css` already defines `.cabecera`,
`.lema`, `.indice`, `.btn`, `.card`, `.pila`, …). When the
standalone page needs a different look, scope the rule under
the page class — never under a generic `.cabecera` or `.indice`.

### 8.2 The shared core

Every app of the suite ships the same six files under
`assets/js/`, in the same load order, with the same exported
shape. Trimming is allowed; **adding** functionality back is
forbidden unless it serves a concrete need (the trimming notes
in §2.1 above are the canonical rationale).

| Module | Surface | Used by | Compatibility |
|---|---|---|---|
| `utils.js` | `App.utils.shuffle / $ / $$ / reducedMotion / wakeLock` | every page | — |
| `i18n.js` | `App.i18n.{locale, setLocale, lang, register, t, pick, apply, SUPPORTED, DEFAULT_LOCALE, LABEL, FLAG}` | every page | — |
| `tts.js` | `App.tts.speak` | pages that read aloud (most) | — |
| `storage.js` | `App.storage.{get, set, remove, progressWith}` | pages that read or write `localStorage`, including the header drawer | — |
| `feedback.js` (feedback) | `App.feedback.{success, encourage, celebrate}` | the round of every activity | `celebrate` is the only closing screen |
| `feedback.js` (reinforcement) | `App.reinforce`: `start, add, consume, clear, banner`; `App.reinforce.session`: `begin, active, position, total, nextItem, miss, finish` | the options test (on by default), the hand-written rounds (`clock`, `quantities`, `riddles`, `patterns`, `odd-one-out`) and the typed practice of `numbers-units` | the mini-round replays the misses; one session per round |
| `activity-flow.js`, `activity-flow-options.js`, `activity-flow-gallery.js` (three-stage flow) | `App.activityFlow.setup(config)`; modes `options` (test question by question) and `gallery` (slides only) | the activities of the flow and the family adapters below | `options`: reinforcement, socratic feedback, review. `gallery`: no test, no reinforcement. Every stage is optional |
| family adapters: `money-activity.js`, `geometry-activity.js`, `algebra-activity.js` (with `algebra-questions.js`), `calendar-activity.js`, `charts-activity.js`, `measures-activity.js`, `mental-math-activity.js`, `fractions-activity.js` (with `fractions-generators.js`) | `App.<family>Activity.start(id, levelIndex?)`: builds the flow config of a family from its data | the level pages of each family and its hub | one level per page; without `levelIndex` every level of the activity plays |
| `numbers-model.js` | `App.numbersModel.GENERATORS` | `numbers-units`, `numbers-compare` | question generators for the flow's `makeQuestion` |
| `number-sort.js` (with `number-sort-game.js`) | `App.numberSort.setup({...})`: the ordering activities, delegated to `App.activityFlow` | the ordering families (`order-*`) | the game has no reinforcement yet |
| `place-value.js` | `App.placeValue`: `digits, paintNumber, paintSign, legendHtml, legendText, repeat` | the counting, fractions, measures and numbers pages | colour and styles only (`assets/css/place-value.css`); independent of the flow |

Modules that serve one activity alone (`numbers-typing.js`, `numbers-counter.js`, `tools/numbers-units/places.js`) have no row: they are described in the section of their activity, and the engine they serve is the one listed above.

The load order is `utils.js → i18n.js → tts.js → storage.js →
feedback.js → strings.<locale>.js → data.js → app.js`. `i18n.js`
must load **before** `tts.js` and `feedback.js`, which read the
active language.

Both `strings.es.js` and `strings.en.js` always load (they're
not gated by `locale`); `App.i18n.locale()` decides which one
is active. The locale picks itself from
`localStorage['teclatlon:locale']` first, then
`navigator.language` (`'es'` fallback).

### 8.3 The PWA contract

The service worker is **network-first, cache-fallback**, declared
in `sw.js` and committed next to `manifest.json`. The contract:

```javascript
var VERSION = 'teclatlon-vN';
var FILES = [
  './index.html',
  './404.html',
  './manifest.json',
  './app.js',
  './data.js',
  './strings.es.js',
  './strings.en.js',
  './styles.css',
  /* one entry per file in the app shell, including every
     standalone page's index.html, styles.css and
     strings.<locale>.js pair */
  './legal/index.html',
  './legal/styles.css',
  './legal/strings.es.js',
  './legal/strings.en.js',
  /* …about/ likewise… */
  './assets/css/tokens.css',
  './assets/css/base.css',
  './assets/css/components.css',
  './assets/fonts/…woff2',
  './assets/js/utils.js',
  './assets/js/i18n.js',
  './assets/js/tts.js',
  './assets/js/storage.js',
  './assets/js/feedback.js',
  './assets/img/logo.svg'
];
```

Two rules govern changes to `FILES`:

1. **New file → add it to `FILES`.** The `install` handler
   puts each file individually (never `cache.addAll`, which
   aborts on the first failure and bricks the cache for
   everyone).
2. **Any change to a cached file → bump `VERSION`**
   (`'teclatlon-vN'` → `'teclatlon-vN+1'`). Without the bump,
   an offline user is stuck on the old version forever,
   because the `activate` handler only purges caches with a
   different name.

`scripts/checks/check-version-bump.js` enforces (2): it
`git show HEAD:sw.js` to see what `VERSION` was at the last
commit, compares against the current `VERSION`, and checks
that `FILES` and the diff against HEAD agree. If they don't,
the script fails and the `cache-bump` CI job fails too.

Every standalone page also runs
`navigator.serviceWorker.register('../sw.js')` from its inline
script, so a direct visit to `/legal/` or `/about/`
primes the SW for the SPA root the same way `index.html` does.

### 8.4 i18n invariants

These are non-negotiable across the suite. A locale change is
incomplete until **every** file in this list is updated:

1. `assets/js/i18n.js#SUPPORTED` and `#DEFAULT_LOCALE`.
2. `assets/js/i18n.js#BCP47` mapping (for `speechSynthesis`
   voice selection).
3. The pre-paint detector in `index.html` (the inline
   `<script>` that picks the locale before first paint — see
   §2.5 above).
4. `strings.<locale>.js` and every per-folder
   `strings.<locale>.js` pair (`legal/`, `about/`).
5. `data.js`: every locale-split array
   (`DATA.lessons.<locale>`, `DATA.words.<locale>`,
   `DATA.templates.<locale>`, `DATA.numpadSteps.<locale>`).
6. `sw.js`: add the new `strings.<locale>.js` files to
   `FILES` and bump `VERSION`.
7. `scripts/checks/check.js`: the parity check works in N locales
   with no code change (it picks up every
   `strings.<locale>.js` pair via `fs.readdirSync`); confirm
   the script still passes after the locale is added.

The full step-by-step recipe (with example code) is in
[`i18n.md`](i18n.md).

### 8.5 What is **forbidden** (across the suite)

These are anti-patterns observed at some point and explicitly
retired; the commit history is the source of truth for each
retirement. The rule is "if you find yourself reaching for one
of these, stop and re-read this section".

- **No SPA / no `pushState` / no `view-*` sections.** Every
  page is its own URL. Do not merge `legal/`, `about/` into `index.html` as hidden sections, even with a
  redirect shim. This was tried in 2026-09 (`spa: merge`) and
  reverted in the same release; see `git log` for the lessons
  learned. Navigation between pages must always be a real
  `<a>` click, and every hidden route must be one click away
  from any other via the shared footer.
- **No `App.goLegal` / `App.goAbout` / `view-legal` /
  `view-about` / `sp-legal` / `sp-about` / `sp-idioma` /
  `subpages.css`.** These all belong to the retired SPA-merge
  model.
- **No `_redirects` SPA catch-all.** Cloudflare rejects it
  as a loop; documented in `CI-CD.md` and in the deploy
  recipe.
- **No `data-app-blocked="mobile"` flash.** The pre-paint
  script is a single inline `<script>` in `<head>`; do not
  split it into a separate `.js` (CSP `script-src 'self'`
  would still allow it, but the synchronous timing guarantee
  only holds for inline scripts in the head).
- **No app runtime dependencies.** The root `package.json` contains
  development and CI test tooling only. `.assetsignore` excludes the
  package manifests, `node_modules/`, tests and scripts from uploaded
  assets.
- **No JS CDNs.** All fonts, icons and JS ship in `assets/`.
- **No ES module imports** (`<script type="module">`). The
  app must work from `file://` for offline use; ES modules
  break that.
- **No real-time database, no login, no cookies, no
  analytics.** Persistence is `localStorage` only.
- **No tappable on-screen keyboard** in apps that target the
  physical computer keyboard (Teclatlon, Okeymoney's typed
  amounts, Sinonimia's typed words). The on-screen keyboard
  is decorative only.

### 8.6 Validation checklist

Run this on every PR that touches any of the surface files
(`*.html`, `*.js`, `*.css`, `sw.js`, `manifest.json`, `data.js`):

```bash
node scripts/checks/check.js           # must report OK (N checks, no failures)
node scripts/checks/check-version-bump.js   # must pass
```

Then open the affected pages in a browser at
`http://localhost:<port>/<route>` and walk through the manual
smoke:

- `index.html` boots into the name screen or the menu depending
  on saved state; `localStorage` roundtrip works; the "🗑️
  Borrar mi progreso" button resets both the data and the UI.
- `/legal/` loads with the localized h1, tagline and footer;
  the language switcher toggles `lang`, `document.title` and
  every `data-i18n` text without a stale flash.
- `/about/` likewise; the informational-page footer links navigate
  between `/about/` and `/legal/` without reloads before the SW primes.
- The header gear drawer opens and its settings and data-reset controls work.
- Refresh once after first load and verify
  `navigator.serviceWorker.controller` is non-null.

If any of the above fails, the change does not match the suite
pattern and must be revised before landing.

### 8.7 Cross-repo differences (what this section does **not** cover)

Every app is a single-activity variant of the pattern above.
The per-app differences — what is shared with the suite, what
is trimmed, and what is intentionally different — are
documented in each repo's `technical.md` § "Other apps of the
suite: real differences" (the project-specific delta). Use
that section to decide whether a deviation in one repo is
intentional before copying it to another.

This canonical section lives in **every repo's**
`technical.md` / `tecnico.md`, kept in sync. If you change it
in one repo, mirror it across the others in the same PR.

### 8.8 See also

- §2 above — Teclatlon-specific recipes and contracts that
  build on this pattern.
- [`i18n.md`](i18n.md) — how to add a new language while keeping
  the i18n invariants intact.
- [`CI-CD.md`](../../CI-CD.md) — deploy and SW/header
  contracts at the Cloudflare Workers level.
- [`spec.md`](spec.md) §"Mandatory rule" — the accessibility and
  no-clinical-mention invariants every page must respect.

---

## Compact application header

The main header follows Memofun: a 44px app icon (32px below 650px),
a Nunito brand title at 28px (22px on mobile), suite attribution and aligned
utility controls. It uses an 8px vertical inset and a 6px row gap. Supporting
copy uses regular weight; any star counter stays compact. Header language buttons, where present,
show full names on desktop and ES/EN on mobile, with full accessible names.
Teclatlon keeps its keyboard controls and settings; Enroca keeps its navigation
and settings. These header styles do not change activity controls.
