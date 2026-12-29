# Technical information

> Documentation for developers who want to understand, maintain or extend
> Calculia. Product scope and accessibility rules live in
> [`spec.md`](spec.md); this document is architecture only.

---

## 1. Non-negotiable technical constraints

The common ones are in §C. What belongs to this app:

- **ES5 style**: `var`, classic functions and self-invoking functions with `'use strict'`. Identifiers and comments are in
  English; the texts, in their own language.
- **The service worker is registered from every entry point**, not only from the home page. That way Safari can open a
  sub-page directly.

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
│   ├── js/actions.js      #   window.App.actions (registry of the action buttons: "Start over")
│   ├── js/                #   (its root: what every page may load, and the copies shared with the suite)
│   ├── js/engine/         #   the engines of the activities: activity-flow*, activity-family, activity-core, play-round
│   ├── js/families/<f>/   #   the data, model and adapter that the pages of one family share (algebra, money, order…)
│   ├── js/strings/<g>/    #   the texts that several pages share
│   ├── fonts/              #   self-hosted woff2 (Atkinson Hyperlegible, Nunito)
│   └── img/logo.svg       #   app icon (also the PWA icon)
├── tools/<slug>/          # Level 2: one folder per ACTIVITY (30 total)
│   ├── index.html         #   structure and asset loading
│   ├── app.js             #   logic only
│   ├── data.js             #   data only
│   ├── strings.es.js      #   Spanish text
│   ├── strings.en.js      #   English text
│   └── styles.css         #   specific styles only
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

- `App.dinero` (`money.js`): used by The Wallet to draw and reason
  about euro coins/notes.
- `App.i18n.data()`: used by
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
- `App.feedback.hintText(hint, chosen)`: the text of a socratic hint. A hint
  that names the answer just tried is a function that gets it and gives it to
  `t()`: `hint: function (chosen) { return t('key', { elegida: chosen }); }`.
  Without a text label, it gets "this option".
- During a reinforcement repeat, a correct answer keeps the positive feedback
  but hides the answer explanation to reduce visual load.
- `App.storage.estrellasTotales()` / `.listaToolIds()`: used by
  `index.html` (total stars) and the gear drawer (deleting the
  progress).

Before removing anything from `assets/js/`, grep every `tools/<slug>/app.js`
for a caller — don't assume a function is dead just because it isn't
obviously used by one activity you're looking at.

#### 2.1.1 The action row of a test (`App.activityFlow.actionRowHtml`)

Every test puts its action buttons (**Otra ronda →**, **← Volver al menú**,
**Repasar…**) in one row **below the question card**, never above it. The
row is built in one place, `actionRowHtml(actions)` in
`assets/js/engine/activity-flow.js`:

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

- the options test (`assets/js/engine/activity-flow-options.js`, `testOptionsHtml`):
  «Otra ronda» and «← Volver al menú» when the menu comes first, otherwise the
  review button; the rule's review («Repasar la regla») comes last;
- the ordering game (`assets/js/families/order/number-sort-game.js`, `MARKUP`): «Otra ronda»
  and «← Repasar la explicación». That file builds its markup when it loads, so
  the four ordering pages load `activity-flow.js` before it.

Order: «Otra ronda» first (the next step), «← Volver al menú» second, and the
review last (the secondary way out to the explanation).

Not on the row, on purpose: the sets game of Pares e impares (`tools/parity-group-basic` and `tools/parity-group-big`,
shared code in `assets/js/families/parity/parity-group.js`) has one primary button, already below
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
`check.js`). The pages that still list several activities are in its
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
`tools/parity-group-big/` are the sets game, both on `assets/js/families/parity/parity-group.js`.
Its shared pieces are `assets/js/families/parity/parity-shared.js` (colours, words, dots, the
explanation text) and `assets/css/parity.css`. Checked by
`npm run test:parity-split` (`scripts/browser/parity-split-test.js`) and
`npm run test:parity-ui`.

Álgebra follows the same scheme with seven activities. The hub is tools/algebra/ and each activity has its own page (tools/algebra-balance/ and the other six). The shared engine, data and drawings are in assets/js/families/algebra/ and assets/css/algebra.css; the progress key stays algebra. El Calendario follows the same scheme with four activities: the hub is tools/calendar/ and the pages are tools/calendar-*/, sharing assets/js/families/calendar/ and assets/css/calendar.css. Datos y gráficos follows the same scheme with nine activities: the hub is tools/charts/ and the pages are tools/charts-*/, sharing assets/js/families/charts/ and assets/css/charts.css. Fracciones follows the same scheme with three activities: the hub is tools/fractions-measures/ and the pages are tools/fractions-parts/, fractions-decimals/ and fractions-decimal-point/, sharing assets/js/families/fractions/ and assets/css/fractions.css. Geometry follows the same scheme with two activities: the hub is tools/geometry/ and the pages are tools/geometry-angles/ and tools/geometry-sides/, sharing assets/js/families/geometry/geometry-activity.js and assets/js/families/geometry/geometry-data.js. Cálculo de cabeza follows the same scheme with three modes: the hub is tools/head-math/ and the pages are tools/head-math-steps/, head-math-decompose/ and head-math-divide/, sharing assets/js/families/head-math/head-math-activity.js and assets/js/families/head-math/head-math-data.js. Medidas follows the same scheme with two activities: the hub is tools/measures/ and the pages are tools/measures-basics/ and tools/measures-ladder/, sharing assets/js/families/measures/measures-activity.js and assets/js/families/measures/measures-data.js. Mental math (mental-math) follows the same scheme with four activities: the hub is tools/mental-math/ and the pages are tools/mental-math-anchors/, tools/mental-math-subtract/, tools/mental-math-head/ and tools/mental-math-groups/. The three flat pages share assets/js/families/mental-math/mental-math-activity.js and assets/js/families/mental-math/mental-math-model.js, and they share assets/js/families/mental-math/mental-math-data.js and assets/css/mental-math.css. Money (money) follows the same scheme with three activities: the hub is tools/money/ and the pages are tools/money-enough/, tools/money-change/ and tools/money-prices/. They share assets/js/families/money/money-activity.js, assets/js/families/money/money-data.js and assets/css/money.css. Numbers (numbers) has two activities and no hub: its pages are tools/numbers-units/ and tools/numbers-compare/, listed directly by the group hubs tools/numbers-group/ and tools/order-numbers/. They share assets/js/families/numbers/numbers-model.js, assets/js/families/numbers/numbers-typing.js, assets/js/families/numbers/numbers-counter.js, assets/js/families/numbers/numbers-data.js and assets/css/numbers.css.

**What the pages of a family share.** A page's `data.js` only says which activity and level it is; the data is in `assets/js/families/<family>/<family>-data.js`. The texts are in `assets/js/strings/<group>/strings.<locale>.js`, and the page loads both locales from there instead of having its own pair. `scripts/checks/structure.js` fails when two pages hold the same strings file, when a group has fewer than two pages, or when a page has both. A new file goes into `sw.js` with `node scripts/dev/sync-sw-files.js`.

#### Calculia's own modules

What each module offers and who uses it:

| Module | Surface | Used by | Compatibility |
|---|---|---|---|
| `feedback.js` (feedback) | `App.feedback.{success, encourage, celebrate}` | the round of every activity | `celebrate` is the only closing screen |
| `feedback.js` (reinforcement) | `App.reinforce`: `start, add, consume, clear, banner`; `App.reinforce.session`: `begin, active, position, total, nextItem, miss, finish` | the options test (on by default), the shared round (`clock`, `quantities`, `puzzle`, `stories`) and the typed practice of `numbers-units` | the mini-round replays the misses; one session per round |
| `activity-flow.js`, `activity-flow-round.js`, `activity-flow-judge.js`, `activity-flow-options.js`, `activity-flow-gallery.js` (three-stage flow) | `App.activityFlow.setup(config)`; modes `options` (test question by question) and `gallery` (slides only) | the activities of the flow and the family adapters below | `options`: reinforcement, socratic feedback, review. `gallery`: no test, no reinforcement. Every stage is optional |
| `play-round.js` | `App.playRound.create({ toolId, levels?, items, show, reinforce? })` | `puzzle`, `stories`, `clock`, `quantities`, `math-tables` | The round of the activities with a mechanic of their own (§2.2.4.3) |
| `activity-family.js` | `App.activityFamily`: `adapter({ toolId, data, generators, slideVisual?, visualHtml? })` for a family with a page per activity, `menu({ toolId, data, generate, onRound? })` for one page with a menu, `openFromLink(ids)` for `?sub=<id>`, and the pieces `levelRound`, `explained`, `realIcon` | the family adapters below, `count-numbers`, `operations`, `percent`, `problems` | the one place that turns written slides (`explain.<id>`), levels and generators into a flow config |
| family adapters: `money-activity.js`, `geometry-activity.js`, `algebra-activity.js` (with `algebra-questions.js`), `calendar-activity.js`, `charts-activity.js`, `measures-activity.js`, `mental-math-activity.js`, `fractions-activity.js` (with `fractions-generators.js`) | `App.<family>Activity.start(id, levelIndex?)`: builds the flow config of a family from its data | the level pages of each family and its hub | one level per page; without `levelIndex` every level of the activity plays |
| `hub.js` | `App.hub.paint(activities, demoLabel?)`: the cards of a hub page | every hub (checked by `scripts/checks/screen-menu.js`) | an activity may carry `sub`, `hash`, `tile` and `demo` |
| `numbers-model.js` | `App.numbersModel.GENERATORS` | `numbers-units`, `numbers-compare` | question generators for the flow's `makeQuestion` |
| `number-sort.js` (with `number-sort-game.js`) | `App.numberSort.setup({...})`: the ordering activities, delegated to `App.activityFlow` | the ordering families (`order-*`) | the game has no reinforcement yet |
| `place-value.js` | `App.placeValue`: `digits, paintNumber, paintSign, legendHtml, legendText, repeat` | the counting, fractions, measures and numbers pages | colour and styles only (`assets/css/place-value.css`); independent of the flow |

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
(carried by `sync-whole-files.js`). The test engine uses it (`activity-flow-round.js`
shuffles the round when it starts, and `activity-flow-options.js` the options of each
question when it is painted), and so do activities with another mechanic: `App.shuffle.list`,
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

- **Yes/No pairs** (e.g. `wallet` → "Is the change right?"):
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
(divisibility-test, math-tables, multiples, prime-composite) keep the
flow look on pages that do not use the flow engine: that is a per-page decision
(migrate them to the engine, or keep the variant), not something the script changes.

The explanation carousel (the ← → card of the slides and the examples) is defined
once, in the suite template's `assets/css/suite-base.css` (`.carousel-*`, `.intro-buttons`). Its wiring is
`App.utils.bindCarousel` and `App.utils.wrapIndex` in `utils.js`. Check 18
(`scripts/checks/design.js`) rejects a copy of those rules in an activity's
`styles.css`. See [design.md](design.md) §3.3.

#### 2.2.3 Three-stage flow (`assets/js/engine/activity-flow.js`)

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
the suite (product.md §4): on a wrong answer the hint goes to the help
block, the answers hide and «Understood» brings them back to try again; on the
second wrong try the explanation is published. That is why every question needs
its `explanation`: a question without one would repeat the hint, because an
empty «the answer is: » says nothing to the person answering
(`assets/js/engine/activity-flow-judge.js`).

The order activities (`order-*`) use the stages of the engine through
`App.numberSort.startLevel`; their practice is the ordering game
(`number-sort-game.js`, as `ownTest`), not a round of questions. `operation-concepts` follows the closing-screen rule:
no exit button; «New round» lives inside the test, and the exit is the header «← Back».

#### 2.2.3.1 The files of the test, and the test without a real-life stage

The `options` mode is in three files, loaded in this order after `activity-flow.js`:

| File | What it decides |
|---|---|
| `activity-flow-round.js` (`App.activityFlow.round`) | The ten questions of a round, their order, the reinforcement of the misses and the end of the round |
| `activity-flow-judge.js` (`App.activityFlow.judge`) | What a right and a wrong answer do: the star, the hint, the explanation and the pause. One path for a choice and for a typed number; `socratic` is the policy, and the table in the file's header says what changes |
| `activity-flow-options.js` (`App.activityFlow.modes.options`) | The screen of the test, how a question is painted, and the way between the test, the slides and the menu |

The options that `setup` accepts are documented in the headers of `activity-flow.js` and of each
mode. `scripts/browser/question-data-test.js` fails when a page passes one that is not there.

An activity without a real-life stage uses the same mode:

- `skipReal: true` makes the explanation slides lead straight to the test. The
  button under the slides reads «Start practising», and the real-life stage is
  not shown. Multiples, Prime or composite and Divisibility use it. In a menu,
  an entry can carry its own `skipReal: true` (Powers in Operations, whose menu
  entries each have their own slides); its slides then lead to the entry's own
  practice (`ownTest` on the entry, not a test of rounds).
- The own practice of Powers ends with its own screen of results. The achievement
  screen (`celebrate`) takes over `<main>` while it is on screen, so it hides the
  practice; «A por más» is its `after` hook (`celebrate(message, after, line)`), and
  closing it brings out the screen of results with the three powers of the round.

#### 2.2.3.2 One question per slide, and the achievement screen

Every test shows **one question per slide** (the `'options'` mode of `assets/js/engine/activity-flow-options.js`). The explanation, the real-life examples and the test are the same three stages in every activity. The test is a slide per question, each with its own check, and the round ends on the achievement screen. The former `sheet` mode, which showed the whole round on one page, was replaced by `'options'`. Since then, `date-format`, `lines`, `primes`, `time-convert`, `shapes`, `time-compare` and `time-durations` also use `'options'`, and no activity uses `test: 'sheet'`.

The achievement screen is the only closing screen of a round. Each round ends with the achievement screen (`App.feedback.celebrate`; the suite block is in `assets/js/feedback.js`, canonical in `apptonomia/scripts/suite/celebrate.js`): a congratulation, the progress line (`App.feedback.starsGoal`), and the button **«A por más»**, which starts another round. There is no timer and no separate end screen (`screenEnd`, `screenFinish`, `endNextStep`, `#endSummary`): do not reintroduce them. The header «← Volver» stays as the only exit. The flows give this screen for free: `activity-flow-round.js` and `activity-flow-gallery.js` close with it. A practice of its own inside the flow (`ownTest`) closes its round with `ctx.closeRound({ star, onAgain, … })` (`activity-flow.js`), which counts it in `completedRounds` and in `roundsByActivity`, saves it and shows this screen; the options are documented in the engine. A page without the flow counts the round with `App.activityCore.countRound(progress)` and closes it with `App.activityCore.celebrate(progress, toolId, key, again)`; `again` starts the next round on «A por más». No activity adds to `completedRounds` by hand.

The achievement carries only the short congratulation (the star, and at most `feedback.success`, «¡Muy bien!») plus the progress line. The explanation and its list stay on the page, never in the achievement message. `scripts/checks/check-achievement.js` (a copy of the suite's `apptonomia/scripts/suite/check-achievement.js`) fails when a `celebrate(...)` call carries the explanation.

#### 2.2.3.3 The removed sheet mode (reference)

The sheet mode (`'sheet'`, with `assets/js/activity-flow-sheet.js` and `assets/js/sheet-test.js`) was removed: no activity used it. These notes describe how it worked, as a reference for a future whole-round test:

- `checkAnswers` refuses to verify while at least one question is unanswered. The sheet scrolls to the first unanswered card, shakes it and returns without updating progress. The **Comprobar** button verifies every answer in place: right answers lock with ✅, and a missed question shows its socratic hint, never the correct answer, and stays open for another try (product.md §4). **Otra ronda** starts again without going through a `screenEnd`. Stars and round counters are scored on the first **Comprobar** only; retries add no stars.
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
  (puzzles, pickers, sequences, riddles). Shared through `App.playRound`
  (2.2.4.3), `App.reinforce` and `App.activityCore`.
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
| Texts | `strings.es.js` and `strings.en.js` (`App.i18n.register`), in the page's folder or, when two pages or more have the same texts, in `assets/js/strings/<group>/`. No text in `app.js`. | Activity; keys must match in both locales |
| Logic | `app.js`: round generation, question makers, drawings. Large files split into `model.js` (and extra modules), see 2.2.2.1 | Activity |
| Progress | `App.storage` under the activity's key: `stars`, `completedRounds`, and `roundsByActivity` for menus | Skeleton (helpers in `App.activityCore`) |
| Round | `buildRound` returns the question types of a round, shuffled. `makeQuestion(type)` returns `{ prompt, hint, options, explanation }`, with options `[{ html, aria, correct }]` (contract in 2.2.1) | Activity |
| Feedback | Right answer: a star and the explanation. Wrong answer: the hint, and the option stays off. Nothing is punished. `App.feedback` for the tone and the locks | Skeleton |
| Achievement screen | No end screen: the achievement screen closes the round, with «A por más» (another round). The header «← Back» leaves the activity. | Skeleton (see the achievement-screen rule in `CLAUDE.md`) |
| Shared helpers | `App.utils` (`fill`, `rint`, `pick`, `shuffle`, `numericOptions(correct, wrongs, options?)`, …). Local copies are forbidden for the names listed in `scripts/checks/check.js` | Core |

The contract in every family: no timers, no lives, no negative score, and
every error leads to a hint and a retry.

##### 2.2.4.2 Family A: teach → real life → test (`App.activityFlow`)

The engine has three stages, each optional in the ways listed:

1. **Explanation**: `intro` is a list of slides `{ visual }`. The title and
   text come from `intro.<n>.title` and `intro.<n>.text` (or `introCopy`).
   The arrows stop at the first and the last slide, and a progress bar shows the position.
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
| `review` | `'back'` (default), `'rule'` (review the rule under the question) or `'none'`. With no slides and no `introCard` there is no `'back'` button, so those pages do not set it |
| `reinforce` | Missed questions are replayed in a mini-round until all are right (`App.reinforce`). On by default in every options test; `reinforce: false` opts out |
| `activities`, `menuPlacement` | A menu of activities, first (default) or after the examples; each activity can have its own slides and examples |
| `skipReal` | The slides lead straight to the test (button «Start practising») |
| `reminder` | `{ title(), html(), next() }`: a card with the rule, read once more between the real-life examples and the test. The button under it starts the test (the mode's `startTest`) |
| `explanationVisual` (in a question) | HTML painted under the explanation text (the socratic feedback and the right answer). The text stays in `explanation`; this is for a picture or a formula |
| `testVisuals`, `testVisualClass` | A picture in each test question |
| `prepareProgress`, `slideProgress`, `menuBackKey` | Progress conversion, progress bars, menu label |
| `typedAnswers`, `audio` | Options of the test: a typed number instead of choices (`question.input = { answer }`), and a question read aloud with a button to hear it again (`question.speak`) |
| `test: 'gallery'` | Slides only, with no test: the last slide carries the button that ends the activity, and the achievement screen gives one star per page. A mode can paint a slide further (`paintIntro`) |
| `practice`, `practiceKey` (gallery mode) | The activity has a practice of its own: the button of the last slide says «Start practising» (`practiceKey`, `ui.startTest` by default) and opens it instead of ending the activity. The practice lives in the activity's own screens (`extraScreens`, `extraMarkup`) and closes itself: the star and the achievement screen are its own |
| `extraMarkup`, `extraScreens`, entry `open(ctx)` | An activity’s own screens: markup appended to the page, screens the engine hides and shows, and a menu entry that starts its own flow |

Which family-A variant fits which activity:

- **Full flow with real life**: `common-multiple`, `common-divisor`, `operation-concepts`
  (socratic), `linear-functions`, `scale`, `operation-concepts`.
- **One question per slide, with real life**: `lines`, `primes`, `time-units` and `time-convert`, `shapes` (several sheets, with a menu and levels; each with its own slides and examples), `time-compare` and `time-durations` (two slides and two examples each), and `moments` (three slides, one per part of the day, and six everyday moments). `date-format` has no real life (`skipReal`); its months slide is a grid of twelve tiles, as in `time-units`.
- **Menu of activities**: the four `order-*` (through `App.numberSort`, which
  delegates to the engine) and `operation-concepts`.
- **Options, with a reminder**: `parity` (slides of the numbers, real life, the rule again, then one question at a time).
- **Options, one question at a time after the slides**: `ordinals` (with the reminder and the real-life scenes; the building's arrows are a delegated listener in the page) and `roman-numerals` (one activity with six levels and no menu: the levels follow each other, one per round; socratic, with the breakdown of the numeral in each question and its total in the explanation).
- **Gallery** (`test: 'gallery'`): `los-numeros`, ten slides and a practice at the end: the types of number, each with its picture and its real-life examples; the «Start practising» button of the last slide opens the two games of `tools/los-numeros/practice.js` (the names, in the style of the Powers, and the sets, in the style of the Primes grid).
- **Options, one mixed round after the slides**: `trigonometry` (two slides, one with the ladders and one with the ramps; three real-life examples; seven question types in one round, shuffled).
- **Options, with a menu of activities**: `fractions-measures` (fractions and decimals, each with its own slides, examples and levels; the comma game is a third entry that opens its own screen through `open(ctx)`).
- **Teach → test, no real life**: `multiples`, `prime-composite`.
- **Teach with games → test, no real life**: `divisibility-test`. The slides explain, with the game of each rule (`gameHtml`, on its slide). The test comes after (`pairedTest`, socratic).

Rules of thumb: leave out real life when no real example adds a new case;
use the sheet only if a future activity must have the person compare or order everything at once; every current activity uses one question per slide.

##### 2.2.4.2b Activities outside the flow

Most of the activities of Family A run on `App.activityFlow`. Two pages keep
screens of their own, with their own modules and texts:

| Activity | Engine | Page modules |
|---|---|---|
| Tables (`math-tables`) | Its own screens (the table, its entry, the four ways to practise), with the pictures in `App.MathTablesVisuals`; its round is `App.playRound` (2.2.4.3) | `visuals.js` |
| Comma exercise (`fractions-decimal-point`) | The flow only for the start (`ownTest`); the exercise is `App.fractionsMeasuresComma`, and each round closes with `ctx.closeRound` | `fractions-comma.js`, `fractions-intro.js` |

On the flow: `trigonometry`; `los-numeros` (gallery mode: slides only); the
mental-maths pages `mental-math-anchors`, `mental-math-head`,
`mental-math-subtract` and `mental-math-groups` (a menu of three steps after the
reminder; each finished round goes up a level of its step); the three pages of
`head-math`, with no slides (`head-math-steps` opens a menu of step sizes); and the fraction pages `fractions-parts` and
`fractions-decimals`. The hubs `fractions-measures` and `mental-math` have no
engine of their own: they only list their activities.

##### 2.2.4.3 Family B: play (games)

Activities of this family give the person a mechanic and a round, not an
explanation first: `puzzle` (tap a piece and its place), `stories` (tap the
captions in time order), `odd-one-out` (tap the intruder), `patterns` (complete a
series), `riddles` (choose the answer). The learning comes from the feedback
after each try, and a missed item is replayed in a mini-round (`App.reinforce`).

`odd-one-out`, `patterns` and `riddles` are multiple-choice questions: they run on
`App.activityFlow` (test `options`, socratic), without slides, and their
reinforcement is the flow's.

`puzzle`, `stories`, `clock`, `quantities` (writing numbers, placing the points) and
`math-tables` (typing the result) have a mechanic of their own. Their round is the shared
one, `assets/js/engine/play-round.js`: `App.playRound.create({ toolId, levels?, items, show, reinforce? })`.

- **The module** has the saved progress, the level (one more for each finished
  round, or the one the page names in `round.start({ id })` when the person picks it), the bar, the stars, «Siguiente», the reinforcement and the achievement
  screen that closes the round.
- **The page** has `items(level)`, the items of a round, as many as the level has; and
  `show(item, level)`, which paints one item clean. It calls `round.solved()` when the
  item is done and `round.miss()` when it has to come back in the reinforcement. `round.offerNext()`
  shows «Siguiente» without a star, for a page that lets the person move on from a miss.
- **The bar** marks the item on screen out of those of the round (or of the review), as in the flow: the last one fills it.
- **Feedback**: right, a short praise; wrong, the hint, and a retry.
- **Not allowed**: timers, lives, negative score, «game over».

`scripts/browser/play-round-test.js` plays a whole round of each page and fails when it
does not reach the achievement screen, or when an item starts with something of the one before.

##### 2.2.4.4 Choosing a skeleton and adding an activity

1. Does the activity teach a rule before it asks? Yes: family A. No: family B.
2. Does a real-life example add a case? Yes: keep `real`. No: `skipReal: true`.
3. Must the person see the whole round at once? Only then, the `sheet` mode; no activity uses it now.
4. Create the six canonical files in `tools/<slug>/`, plus `model.js` when the
   logic is large (2.2.2.1). Register the card in `index.html` and its files in `sw.js` (`FILES`), then bump
   `VERSION`.
5. Run `node scripts/checks/check.js`, `node scripts/checks/smoke-sw.js` and the UI test,
   and bump `VERSION` in `sw.js` if a cached file changed.

Families and their users are listed in the doc at the time of each change;
verify them with a search of `App.activityFlow.setup` and `App.reinforce`
before relying on a list.

### 2.3 Settings

There is no settings page. Text size, theme, language and deleting the data are in the gear drawer of the header, which is
shared code (§C.2).

## 3. Internationalization

It is in [`i18n.md`](i18n.md): how the language is chosen, which files there are and how to add another one.

## 4. PWA and service worker

The contract (`FILES`, `VERSION` and the network-first strategy) is in [`CI-CD.md`](../../CI-CD.md). `manifest.json` has a single SVG icon.

## 5. Verification

```bash
node scripts/checks/check.js
```

`npm run test:activities` also runs `scripts/browser/question-data-test.js`: every page on the standard
test builds rounds for each level, in both languages, and each question must have one right answer, no
repeated options and a name for every option. An option needs `aria` only when its `html` does not read
well; without it, the text it shows is its name.

The tests that play whole activities wait with `scripts/browser/page-clock.js`: it moves the clock of the
page forward, so its timers run at once and in order, with no real wait. One page per context: the clock
belongs to the context. `settle` also waits for the layout; `advance` only runs the timers.

No `npm install` needed. For a manual pass: open `index.html`,
go through a few activities in both sections, in both `es` and `en`,
and check that the gear drawer deletes the progress.

---

## 6. Deployment

It is in [`CI-CD.md`](../../CI-CD.md): how it is published, the headers and the cache.

## 7. License

GNU AGPL v3.0. See [`LICENSE`](../../LICENSE).

<!-- suite:technical:begin -->
## C. Common technique of the suite

This block is the same in every app and is locked: it is changed in
`apptonomia/doc/templates/doc/en/technical.md` and replicated. What an app does differently is in the rest of
this document, with the reason.

### C.1 The shape

- Every app is a **static site**: HTML, CSS and JavaScript with no frameworks and no build step. The root of
  the repository is what gets published.
- **Every page is a real address.** Navigation uses `<a>` links. The inner screens of a single-page app follow
  the contract in `apptonomia/doc/en/single-page-app.md`.
- `about/`, `legal/`, `celebration/` and `404.html` have the same shape in all of them. There is no settings
  page: the settings and the data deletion are in the gear drawer.
- The type of the app is `shape`, in `app.config.json`; `check-shape.js` checks what it requires.

### C.2 The shared code

- A component that two apps use is defined **once** in `apptonomia/scripts/suite/` and copied. The copy is never
  edited by hand: `scripts/checks/suite.lock.json` holds its record and the lint fails if it changes.
- There are two kinds of copy: the whole file, and the block between the `suite:<name>:begin` and
  `suite:<name>:end` markers. What is outside the markers belongs to the app.
- Scripts are classic and hang from `window.App`. The load order is part of the contract: first the core, then
  the texts, then the data and last the logic.

### C.3 Data on the device

- Only `localStorage`, `sessionStorage` or IndexedDB. No server, no accounts and no cookies.
- Every key carries the app's own prefix. The deletion is limited to that prefix;
  `localStorage.clear()` is never used, because it would delete data of others.
- What is saved and what is not is decided in [`spec.md`](spec.md) §2.4.

### C.4 What is not done

| No | Why |
|---|---|
| Run-time dependencies. `package.json` only has test tools | The app has to keep working without maintenance |
| Resources from other domains: CDN, fonts, analytics or APIs | Privacy and offline use |
| ES modules (`<script type="module">`) | The app can be opened from `file://` |
| Merging `about/` or `legal/` into `index.html` | It was tried and withdrawn: it broke the navigation |
| Interface text inside the HTML or the logic | It goes in `strings.<locale>.js` |
| Repeating `i18n.md` or `CI-CD.md` here | Two copies end up saying different things |

### C.5 Browsers

The current versions of Chrome, Edge, Firefox and **Safari, on iPhone and iPad too**. A feature Safari does not
have needs an alternative that does the same.

### C.6 Before calling a change done

`npm run lint` while editing and `npm run validate` before integrating. Then open in the browser what was
touched.
<!-- suite:technical:end -->
