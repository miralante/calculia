# Design — Calculia

> What the screens of Calculia are like and why. The principles are in [`spec.md`](spec.md); who the design is for
> and the 13 interface rules, in [`accessibility.md`](accessibility.md); what the app does, in
> [`product.md`](product.md).
>
> 🌐 **Other language:** [Español](../es/diseno.md)

<!-- suite:design:begin -->
## C. Common design of the suite

This block is the same in every app and is locked: it is changed in
`apptonomia/doc/templates/doc/en/design.md` and replicated.

### C.1 Every screen

1. **One main action per screen.** A single button stands out; the others are secondary.
2. **The button says what it does.** "See it in real life", not "Next". The screen it leads to keeps the
   promise.
3. **The same pieces, in the same order**: header, instruction, body, button bar and footer. Each piece has
   one shared definition; no app writes it again.
4. **All the content fits.** Nothing is cut off and there is no sideways scrolling at 320, 375, 768 and
   1280 px.
5. **The explanation comes before the practice**, above it on a phone. A screen explains or asks for an
   action, and it is clear which of the two it is.
6. **Nothing appears or disappears by surprise.** No carousels that move on their own and no windows that
   interrupt.

### C.2 Header, title and card

- The header and the footer are shared components. The header is compact to leave the room to the activity:
  brand, title, stars and gear.
- The language, the reading settings and the data deletion are in the gear drawer.
- The title of a page is the name of its card in the menu, and its icon is the icon of that card. The person
  sees the same thing before and after pressing.
- "Menu" and "Exit" always go one level up.

### C.3 Colour, type and size

- **Never a literal colour when there is a variable.** That is what makes the three themes work: light (the
  default), dark and high contrast. If the background changes with the theme, the text on it comes from a
  variable too.
- Each app has its **accent colour**, declared in its `brand.css`. The common look comes from the `--suite-*`
  variables.
- Two typefaces, served by the app itself: **Atkinson Hyperlegible** for reading and **Nunito** for titles. A
  third one is not added.
- The person can change the text size. No screen breaks at the largest size.

### C.4 Motion, sound and response

- One animation at a time, slow (300 ms or more), with no flashes. It is turned off with
  `prefers-reduced-motion`.
- Success, hint and mistake are told apart by shape, icon and text, as well as colour.
- Encouragement uses a warm colour, never an aggressive red.
- The celebration appears inside the page, does not cover it, has no clock and offers to go on or to leave.

### C.5 How it is checked

A screen that has not been opened in the browser is not checked. The code checks do not see an invisible
button.

1. Open the screen and go through it in the three themes and at 320, 375, 768 and 1280 px.
2. `npm run lint` and `npm run test:ui`.
3. From `apptonomia/`, `npm run test:contrast`.

The detail of the shared pieces is in `apptonomia/doc/en/shared-blocks.md`; the order of each kind of page,
in `apptonomia/doc/en/page-structure.md`; the navigation, in `apptonomia/doc/en/navigation-flow.md`.
<!-- suite:design:end -->

## 1. Who the design is for

The person, their five needs and how they are named are in [`accessibility.md`](accessibility.md) §1 and §7. In
Calculia they become:

- **See what can be pressed**: every control is a `<button>` of 64×64 px or more, with text and its own
  background.
- **Know where they are**: on chained screens, the button names the next action ("Move the thermometer", not
  "Next").
- **Understand without being told**: context, reference and practice, in that order
  ([`product.md`](product.md) §3).

---

## 2. The three themes

The theme is chosen with `data-theme` on `<html>`; the switch lives in the
⚙️ drawer in settings. **Never write a literal colour if a token already
exists** — that is what makes all three themes work.

| Theme | `data-theme` | Background | Text |
|---|---|---|---|
| Light (default) | *(no attribute)* | `#FAF7F2` | `#1A1A2E` |
| Dark | `"dark"` | `#14161E` | `#F2F0EA` |
| High contrast | `"contrast"` | `#000000` | `#FFFFFF` |

`--color-on-accent` is the token that **inverts** per theme (white on
light, dark on dark and contrast) because the accents get lighter. A
primary button whose background does not come from `--mod-*` breaks that.

---

## 3. Where the design system lives

```
assets/css/tokens.css       ← the single source of colour, size and spacing
assets/css/base.css         ← reset, typography, visible focus
assets/css/components.css   ← .btn, .card, .option-btn, .tool-header, utilities
tools/<slug>/styles.css     ← ONLY what that activity adds
```

**Division rule:** a component used by many activities lives in
`components.css`, not in the stylesheet of the first activity that
invented it. If two activities declare the same rules, they are promoted
to the shared sheet (`components.css` holds the case of `.menu-grid` /
`.btn-activity`: 18 activities build it with `paintMenu()`, but the
rules existed only in 6 tools' stylesheets; the same rules, verbatim, are
now in the shared file).

**The activity menu is a component, and its measures are the standard:**
`.menu-grid` and `.btn-activity` (shared) draw one 720px column — the
measure of the text — with cards 180px tall, a 56px pictogram, the name in
`--text-large` and the detail in `--texto-base`. The grid uses `auto-fit`
and not `auto-fill`: with `auto-fill` a menu of two activities left a third
empty column. «Sube y baja» (`tools/temperature`) no longer keeps a private
copy of these rules: it uses the shared ones.

**Every activity of a menu explains its own thing:** a sub-activity has its
own slides, its own real-life examples and its own test — like *Fold in half*
inside *Shapes*. If it shares the explanation of the parent activity, it
looks like the same activity. The engine does it with `intro` and `real` per
activity, plus its own heading (`introHeading`) and its own texts
(`assets/js/engine/activity-flow.js`); Operations and Shapes do it this way.

**An activity can be only the theory or only the test.** An activity of the
menu may have no round (`noTest`): it then closes by itself, with its star and
the way back to the menu. And it may have no slides (`noIntro`): the menu goes
straight into its questions. *Shapes* is split that way: *The shapes* (the
theory: the ideas, the gallery and the real-life examples) and *Shapes test*
(the 46 questions, with no explanation in front). It is the same thing the
engine's «gallery» mode does with the activities that only have slides
(`tools/shapes/data.js`, `tools/shapes/model.js`).

**The button under the examples can belong to the activity.**
`realContinue(i, src)` returns its text: the theory has no test to start, so
its button says what it does («Finish →») instead of the usual
«Start practising →» (`assets/js/engine/activity-flow.js`).

**The test asks the socratic way, across the suite.** On a wrong answer the hint
goes to the help block, the answers are hidden while it is on screen and
«Entendido» brings them back so the question can be tried again; on the second
wrong try the hint comes out again: the explanation arrives only with the
right answer (`socratic: true` in the activity's `app.js` and `explanation`
on every question). *Shapes*, *Read dates*, *Lines*, *Which lasts longer?* and
*How long does it take?* do it that way (`assets/js/engine/activity-flow-judge.js`).

**A slide never repeats the title of the header.** The line above the slides
that names the activity (its icon and its name) is left out when that
activity is the tool itself: the header already shows that title and its
icon, and repeating it breaks the screen
(`assets/js/engine/activity-flow-options.js`).

**The texts of a sub-activity are named by their prefix.** The activity
declares `texts` (`'fold'`, `'semejanza'`) and its texts hang from that
prefix: `texts.real.<id>` for the real-life examples and `texts.<key>` for
its slides. Every slide brings its own `aria`, so the app does not need to
know which activity it is painting (`tools/shapes/app.js`). *Similar
figures* —the third sub-activity of *Shapes*— came in without touching the
engine.

**The figure of the question is part of the question.** A tool whose test
asks about a figure («What shape is it?», «How many corners has it?», «Which
one is similar?») has to declare `testVisuals: true`: without it, the shared
flow does not draw the figure and the question is left without one, which is
like asking about something that is not on the screen
(`assets/js/engine/activity-flow-options.js`).

**A similarity example is the same object twice.** The examples of *Similar
figures* show the big object and the small one together, because two figures
of the same shape at different sizes is exactly what the activity explains
(`tools/shapes/styles.css`, `.real-object--pair`).

**The labels of a drawing are drawn to be read where they are seen.** The same
drawing appears at two sizes — the card of the slide and the question of the
test — so its lettering has to be read at the smaller of the two. The area
formula wrote «base» and «height» at nine pixels on the card, and they could
not be seen: those labels are now drawn bigger and the figure of the card
takes more room (`tools/shapes/model.js`, `areaCalcSvg`; `tools/shapes/
styles.css`, `.shape-part-area-*`). The measures that carry a number
(«base 5 cm») keep the small size, which is the one that fits them.

### 3.1 The tokens that matter

| Token | Light value | What for |
|---|---|---|
| `--button-min` | `64px` | minimum side of any control |
| `--espacio` | `16px` | minimum separation between controls |
| `--espacio-grande` | `24px` | separation between blocks |
| `--radius` | `16px` | corner radius |
| `--color-border` | `#D8D2C8` | card and secondary-button border |
| `--color-text-soft` | `#4A4A68` | secondary text |
| `--color-success` | `#2E7D32` | success |
| `--color-animo` | `#C05621` | encouragement — **never an aggressive red** |
| `--color-on-accent` | `#FFFFFF` | text on top of a solid accent |

### 3.2 Each activity's accent: the table to respect

Every activity has **one** accent colour, taken from the section it
belongs to. The table is read from the catalogue, not from taste:

| Section | Accent | Activities |
|---|---|---|
| **Math** (`#mod-mates`) | `--mod-razonamiento` (teal) | numbers, roman-numerals, shapes, geometry, divisibility, operations, quantities, mental-math, percent, money, math-tables, measures, similar, fractions-measures, problems, temperature |
| **Reasoning and logic** (`#mod-logica`) | `--mod-memoria` (orange) | riddles, patterns, wallet, algebra, charts, calendar, clock, stories, odd-one-out, puzzle |

⚠️ **`--mod-mates` is not a token.** It is the `id` of the Math
`<section>` in the catalogue. Pointing a CSS rule at it does not error —
it goes *silent*. See §6.

To tint an activity's primary button, the pattern is exactly this (copied
from `roman-numerals` and `shapes`):

```css
.tool-header h1 { color: var(--mod-razonamiento); }
.btn:not(.btn-secondary):not(.btn-audio) { background: var(--mod-razonamiento); }
```

The `:not(...)` is there so secondary and audio buttons are not repainted.

### 3.3 The explanation carousel: one definition

The card that explains one idea at a time, with ← and → under it, is the same
in every activity. Its classes (`.carousel-card`, `.carousel-display`,
`.carousel-figure`, `.carousel-name`, `.carousel-caption`, `.gallery-note`,
`.carousel-controls`, `.intro-buttons`) live in the suite template's `carousel` block,
`assets/css/suite-base.css`, and nowhere else; the arrows are centred there. The wiring (← and → buttons, and Enter
or Space on the card) is `App.utils.bindCarousel`, and the wrap-around index is
`App.utils.wrapIndex`. Both are in `assets/js/carousel.js`, a copy of
`apptonomia/scripts/suite/carousel.js`; the styles are the `carousel` block of
`apptonomia/scripts/suite/carousel.css`, copied into the template and from there into
`assets/css/suite-base.css`. Neither the stylesheet nor the JS is copied by hand:
`apptonomia/scripts/suite/sync-suite-blocks.js` (CSS) and `sync-whole-files.js` (JS) keep
them in step.

What is specific to one card (a month grid, a symbol, a row of balls) gets its
own class in the activity's `styles.css`, as `.symbol-display` does in Roman
Numerals. A copy of a shared rule is not allowed: check 18 of
`scripts/checks/check.js` (`scripts/checks/design.js`) fails when an activity's
`styles.css` defines one of those classes, or when an `app.js` defines its
own `onCardKey`.

Why: while each activity had its own copy, the arrows of Unidades de tiempo sat
at the left edge and the others were centred. Every copy was valid CSS, so no
check noticed.

### 3.4 The test sheet: one definition

The sheet of the test (one card per question, all visible, checked at once with
«Check») is shared the same way: `.test-sheet`, `.test-sheet-card`, its prompt,
visual and feedback, the selected, right and wrong options, `.sheet-actions` and
the shake of a missed card live in `components.css`. The options of a question
that sit in a row (`inline`) are `.options.options-row`, in the same file.

An activity adds only what is specific to it: a smaller picture
(`.test-sheet-card .visual` in the order activities) or the typography of its
answers (`.options.options-row .option-btn` in the time activities). Check 18
rejects a second copy of the sheet's classes or of the shake keyframes in an
activity's `styles.css`, and in `activity-flow.css` or `number-sort.css`.

### 3.5 Slides: static and dynamic

Every Calculia slide is either **static** or **dynamic**. A dynamic slide is
either an **animation** or a **game**. There is no split screen: each slide takes
the full width, and whatever goes with it sits underneath, not beside it.

| Kind | What the person does | What carries it |
|---|---|---|
| **Static** | Reads and looks; moves on with ← → or the next button. There is nothing to do. | The carousel card (§3.3) |
| **Dynamic · animation** | Watches a drawing that moves when the slide opens. There is nothing to do. | The carousel card with `kind: 'animated'` in the slide data. The drawing enters with `slide-draw-in` (`components.css`) and stays still under reduced motion |
| **Dynamic · game** | Acts on the content: drags, places, orders, taps the drawing or chooses, and gets ✓ or ✗ on each attempt. | The carousel card and, underneath and full width, an interactive frame (`gameHtml`, `.intro-game`) |

Rules:

1. **One width, one column.** At every screen size the explanation comes on top
   and the slide's game underneath. There are never two columns and never
   horizontal scrolling (the responsive contract in [`CLAUDE.md`](../../CLAUDE.md)).
2. **A game shows alone.** The practice (`ownTest`) and the test
   (`pairedTest`) take the screen: when they start, the explanation leaves the
   view. Inside a slide, the game sits under its explanation card and above the
   slide's buttons (`Start over`, `Start practising`), so the buttons close the screen.
3. **The game never starts without its explanation.** It sits in the same slide,
   after the explanation. It never appears alone before it has been explained.
4. **A slide does not score.** Neither a static nor a dynamic slide awards stars
   or marks answers. Its button names the next action (§4, point 3).
5. **Each attempt in a game is checked in the game.** It follows §4, points 6, 8
   and 12: ✓ or ✗ with shape and text, no penalty, and a star and an explanation
   when the round closes.
6. **The arrows belong to the slide; the game has its own button.** ← → belong to
   the carousel. The button that starts a practice stays a primary `btn`, like
   `realContinue` (see §3.8 below).

`assets/js/engine/activity-flow.js` sets `data-slide-kind` (`static`, `animated` or
`game`) on the explanation screen.

> **Status:** implemented in the 17 activities that use the explanation and
> one-question-per-slide test flow (`pairedTest: true` in their `app.js`). The test
> takes the whole view: when practice starts, the explanation leaves. The
> `.flow-stack` container lives in `components.css` and `activity-flow.js`
> mounts it. Slides with a game underneath: *Operations* (`gameHtml`:
> sharing numbered balls among friends, and putting the names of the parts of a
> power or of a factorial in their places) and *Divisibility* (`gameHtml`).
> *Divisors*, *Multiples* and *Prime or composite* have their practice on a
> screen of its own, shown after the explanation. No slide has `kind: 'animated'`
> yet: the mechanism is ready.

---

### 3.6 The screen template: four shared components

Every screen of a Miralante app is built from **four components**, in this
order from top to bottom. Each one has **a single definition** in `assets/`,
and every app uses it; the markup is not copied into each activity.

| Component | What it is | Definition |
|---|---|---|
| **Header** | Back link («← Menu» or «← Back»), the tool's title, the stars and the settings gear. It is fixed. | `assets/js/suite-chrome.js` and `assets/css/components.css` |
| **Instruction** | One `p.instruction` line under the header. On a sub-activity's screen, its name goes under it (`h2.activity-title`). | `assets/css/components.css` (`.instruction`, `.activity-title`) |
| **Body** | The body of the screen: the cards (menu, explanation, game or question), the help block, the response block and **the action buttons**. The action buttons belong to the activity, so they live inside the body. | `assets/css/components.css` (`.screen-body`) |
| **Footer** | Links to "About the app" and "Data protection". It is the same in every app. | `assets/js/suite-chrome.js` (`data-suite-footer`) |

Rules:

1. **One component, one definition.** No activity writes the header, the
   instruction, the body or the footer by hand: it takes them from `assets/`.
2. **The instruction always goes under the header.** No card separates it
   from the header; the activity-menu card is not a component of the template.
3. **The action buttons are inside the body.** They are the last row of the
   body, after the cards and the response block, and they name the next action
   (§4, guideline 3).
4. **The body is not a card.** It groups the cards of the screen; each card
   stays its own (`card ref-card`, `card act-card--task`, `card act-card--order`).
5. **The body holds all of the screen's content.** Nothing visible sits
   outside it or is cut (§4, guideline 15).

**Section types of an activity page.** Every section of an activity page is one
of three: `screenGame` (the activity's own practice), `screenTest` (the round of
questions, with its checks) and `screenLearn` (the explanation). The type of each section is the type of its body: `data-body="screenGame"` (the practice or game), `data-body="screenTest"` (the round of questions) or `data-body="screenLearn"` (the explanation). The section id is free; an activity with several practices has several `screenGame` sections, each with its own id. `scripts/checks/body-type.js` checks it. The explanation
has three stages inside its section, each in its own block: `learnExplain`, the
real-life examples in `learnReal` and the reminder in `learnReminder`. Only one
stage shows at a time.

**Body types: carousel.** The screens that show one idea at a time use the
carousel: the card of §3.3, with ← and → under it and, if needed, a step
button. These are of this type:

- **Explanation** (`screenLearn`, stage `learnExplain`): the activity's slides,
  with its step button at the end.
- **Real life** (`screenLearn`, stage `learnReal`): one example at a time, with
  arrows.
- **Reminder** (`screenLearn`, stage `learnReminder`): the rule once more. It is
  a carousel of a single slide, with a button.

The body is the same in the three: only the content of each slide changes. It
uses the definition of §3.3 and has no definition of its own.

**Width of an activity.** An activity screen is one centred column of at most
760 px (header, progress, card and buttons), with room at both sides on a computer.
On a phone it uses the whole width. The card is as tall as its content.

### 3.7 Buttons and actions: a proposed way to manage them (in progress)

> **Status: in progress.** The first step is done: the registry (`App.actions`) and "Start over" live in `assets/js/actions.js`. The rest of the proposal, the flow bar and the single click point, does not exist yet; its present situation is at the end of this section.

Today each flow button is defined in one place, shown in another and wired in a third. `assets/js/actions.js` and `assets/js/engine/activity-flow.js` build the markup as text strings; each page wires the click by id; and `assets/js/suite-chrome.js` moves the buttons marked `data-suite-flow-button` into the flow bar, keeping track of their origin (`_suiteOrigin`) with an observer. The arrow icon is repeated in several places, and nearly every page loads `actions.js` even when it builds no button.

The proposal:

1. **Each action is defined once.** An `App.actions` registry keeps, per id, the text key of its label, its icon, its variant (`primary` or `secondary`), whether it is a flow button or sits inside the body (`role: 'flow' | 'inline'`), whether it leads to a sub-stage (`kind: 'substage'`) and its handler.
2. **A page declares which actions a screen has, without drawing or moving them.** `App.flow.set(['restart'])` asks `suite-chrome.js` to draw the bar. "Exit" always comes last; the chrome puts it there.
3. **One click point.** A listener on the document reads `data-action` and calls the action's handler. Pages do not wire each id by hand.
4. **Visibility is decided by state.** `App.actions.show(id)` and `App.actions.hide(id)` replace adding and removing the `hidden` class on each page.
5. **The rules live in the registry.** The carousel rule in §3.8 (if the screen has `.carousel-controls` and the action leads to a sub-stage, it is drawn as `secondary`) is applied in one place, instead of depending on each page remembering it.

**Migrating without breaking anything:**

- While the migration runs, `data-suite-flow-button` and the ids are kept; the registry accepts them as they are.
- Start with "Start over" and "Exit", the clearest cases, then move page by page.
- A check in `scripts/checks/` confirms that every `data-action` used exists in the registry and that every defined action is used at least once.
- The ids remain the contract for the tests, so they do not change.
- Any change to `actions.js` or `suite-chrome.js` requires bumping `VERSION` in `sw.js`.

**Current situation.** "Start over" is registered in `assets/js/actions.js` and requested with `App.actions.html('restart', id)`; it is used by `activity-flow.js`, `temperature` and `los-numeros`. "Exit" is created by `suite-chrome.js` (`menuButton`) and appended to the end of `[data-suite-flow-block]`, above the footer. The registry holds only that action: the flow bar managed by the chrome and `data-action` do not exist yet.

This proposal does not change the look of the buttons, which stays in §3.1 and §3.2, nor the touch size in §4, guideline 4.

### 3.8 Stage navigation outranks the transition to a sub-stage

When a screen has its own gallery navigation (a `.carousel-controls` row with ← / → arrows), any primary button on that same screen that leads to a **sub-stage** of the activity (for example «Ver en la vida real», «Siguiente» to the next carousel slide, «Recuerda» to the reminder panel) must be styled as `btn-secondary`, not `btn`. The carousel arrows are the natural interaction of the current stage. A primary "jump to the sub-stage" button outshines them and short-circuits the gallery browsing, as observed repeatedly in user testing.

The rule, as a decision:

- **The screen has `.carousel-controls` and the primary button is a transition to a sub-stage**: demote that button to `btn-secondary`. Examples: `introContinue` / `introNext` in `shapes`, `scale`, `ordinals`; `famousNextBtn` in `ordinals`, `mental-math`, `roman-numerals`; `btnRealExamples` in `trigonometry`; `introNext` in `mental-math`, `roman-numerals`.
- **The screen has `.carousel-controls` and the primary button starts the actual game** (for example `realContinue`, «Empezar a practicar →»): keep it `btn`. The learner has finished the carousel and is choosing to begin the test, which is the right moment for a primary action.
- **The screen has no `.carousel-controls`**: keep primary buttons primary. Examples: `referenceNext` in `ordinals`, `mental-math`, `roman-numerals` (the reminder panel before the game); the `btnStart` family in `odd-one-out`, `patterns`, `stories`; `learnStart` in `clock`; the practice buttons in `math-tables` (`#practiceModes`).

The check is structural, not label-based: count `.carousel-controls` in the same `<section>` as the primary button. If the count is at least 1 and the button is a sub-stage transition, demote it. The classes are `class="btn btn-secondary"` (the rule is in `assets/css/components.css`). The buttons to demote cannot share a custom class, so each activity's `index.html` lists the affected button by id.

### 3.9 Progress indicator

Activity progress uses a compact horizontal capsule: advancement is
shown by the bar fill and a short counter (`current / total`) is centered
inside it, layered over the fill. A separate sentence such as “X of Y”
is not used, leaving more visual space for the activity. The counter
remains dynamic and accessible to assistive technologies.

## 4. The design guidelines, as a list

These are the ones that get verified. The normative source is
[`accessibility.md`](accessibility.md) §3 and §4.

1. **One accent per activity**, the one from its section (§3.2).
2. **Every pressable control is a `<button type="button">`** with a text
   label. No `<div>` or `<span>` with `cursor: pointer`.
3. **The button says what it does.** Every transition button names the
   next action concretely — "See it in real life →", not "Next" — and the
   screen it leads to delivers what it promised. Both landing
   activities chain the same way: theory → **real life** → practice.
4. **≥ 64×64 px** touch target and **≥ 16 px** separation.
5. **AA contrast minimum (4.5:1), AAA where feasible (7:1)** between text
   and what is behind it — and if a button's background is transparent,
   the ratio is measured against **what is behind it**, not against paper.
6. **Colour is never the only code.** Every signal (success, zero,
   positive/negative) is reinforced with shape, icon or text.
7. **Visible focus** on everything focusable (`--color-focus`).
8. **Errors never punish** and there is **no time pressure**.
9. **`prefers-reduced-motion`** respected.
10. **At most 4–6 options** per screen.
11. **Nobody reads code**: UI text lives in `strings.<locale>.js`, never
    in the HTML or in `app.js`.
12. **The person acts, not only chooses.** An activity with practice asks
    for a direct action on the content (place, order, move or tap on the
    drawing), not only for picking an option from a fixed list.
    References: *Quantities · Points* (drag the points into the gaps of
    the number) and *Order numbers* (order three or four numbers that the
    system draws at random). The numbers change in every round, every
    attempt is checked with ✓ or ✗ (shape and text, not only colour), and
    the round ends with a star and an explanation, never with a grade. The
    real-life examples follow the explanation, so the practice has an
    everyday use.
13. **Every slide is static or dynamic, and says which.** A dynamic slide is an
    animation (`kind: 'animated'`) or a game (`gameHtml`). All of them take
    the full width and stack; none sits in a split screen, per §3.5.
14. **Every test has ten questions, drawn from a battery or generated.** An
    activity's test (its `perRound`) is always 10 questions. The questions come
    from a **battery** (a fixed set of types, from which each round draws N
    without repeats) or are **generated by an algorithm** that picks the values
    at random for each question. In both cases the test engine shuffles the
    order of the round's questions and the options of each question
    (`technical.md` §2.2.1). The order is kept only when the content requires
    it, and that is declared with `keepOrder`. A typed answer has no options to
    shuffle. Practice rounds and games are not tests and keep their own size.
15. **The body holds all of the screen's content.** Everything visible on the
    screen (the card, the number line or drawing, the figures, the examples and
    the buttons) is inside its `.screen-body`: nothing sits outside its box,
    nothing is cut at its edges, and the page has no sideways scroll. What is
    wider than the screen is reduced or shown in a window that fits the body; it
    is never left to run out. The reference is the *Natural* slide of
    `tools/los-numeros`, which is whole. It is checked with `npm run test:body`
    (`scripts/browser/body-contains-check.js`): it walks the buttons of each
    screen and measures each state at 320, 375, 768 and 1280 px.

---

## 5. How they are verified (not by reading code)

**A style that is not opened in a browser is not verified.**
`node scripts/checks/check.js` validates syntax, structure, `es`/`en` parity and
the catalogue — but it **does not look at appearance**. A button can pass
every one of its checks and be invisible.

There are three ways, from quickest to most complete:

### 5.1 Look

Open `tools/<slug>/index.html` and walk the screens. This is the gold
standard: the failure in §6 is visible in two seconds.

### 5.2 Measure the computed style

```bash
node scripts/browser/probe-acento-actividad.js
```

Compares the **computed** `background` and `color` of each activity's
main button and returns the contrast ratio. This is the one that catches
an accent that never applies.

### 5.3 Audit a whole activity

```bash
npm run test:ui -- /tools/numbers/
```

This journey checks the explanation, everyday examples, thermometer and
elevator in Spanish and English. It also checks that the new screens fit
at 320, 375, 768 and 1280 pixels.

**Measure at 375×667**, not on desktop: on tall screens
`@media (min-height: 720px)` deliberately compacts `.btn` to 40 px
(`components.css`), and that compaction **masks** a hardcoded
`min-height` that breaks the rule.

[CI/CD guide for Miralante](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

---

## 6. Pre-integration case: the invisible button in *Positive and Negative*

This section keeps the diagnosis of the former standalone tool. Its
content is now part of Numbers.

**The symptom.** In the former `tools/posneg/` tool the buttons were not showing. Instead
of a button there was **a hand**: the `pointer` cursor over an empty gap.
Nobody would say "there is no button" unless the rest of the app showed
them — `roman-numerals` and `shapes`, the two activities on the
landing page, render them correctly.

**The cause.** The former `tools/posneg/styles.css` tinted its buttons with
`var(--mod-mates)`, which **does not exist**. `--mod-mates` is the `id`
of a `<section>` in the catalogue, not a token; the name came from
Apptonomia, where the stylesheet was copied from.

A `var()` that does not resolve **does not error**: the browser marks the
declaration invalid at computed-value time and falls back to its initial
value. For `background` that means **transparent**. But `.btn` in
`components.css` sets its label colour from `--color-on-accent`
(white), which **still applies**. Result:

```
background: transparent  ← the var() did not exist
text:       #FFFFFF      ← the token did exist
behind:     #FAF7F2      ← the page's cream
contrast:   1.07 : 1
```

White text on cream: **invisible**. All that was left was the
`cursor: pointer` — the hand. The same thing stripped the `<h1>` of its
teal (it fell back to navy), and did the same to the theory title, the
number line and the dashed borders.

**Why nobody caught it before:**

- `check.js` passed **every** one of its checks (several hundred; the
  count moves with the catalogue). It validates syntax and structure, not
  appearance.
- The HTML was correct: they were real `<button>`s, with `type`, with a
  label and with their handler. The fault was **only** in a stylesheet.
- The UI smoke did not catch it either: it checks that the button exists
  and is clickable, and it was — it just could not be seen.

**How to catch it in 10 seconds:** open the page and look. Then
`probe-acento-actividad.js` turns it into a number (`1.07`) you can
compare across activities.

**The lesson, in one sentence:** *a token that does not exist does not
break the build, it breaks the screen.* And this failure pattern —
**invisible accent, label that still applies** — can only exist because
the label colour and the background come from different sources, which is
exactly what `.btn` does. If a button's background depends on a token you
have not verified, measure it.

### 6.1 The twin of the same bug: a hardcoded colour that ignores the theme

With the button fixed, the same activity was hiding the opposite bug: the
**positive** and **negative** cards carried a hand-written background
(`#FFFBEB`, `#E3F2FD`). A hand-written colour **does not change with the
theme**, so switching to dark or high contrast left the card cream while
the text inside it took the theme's colour. Measured on the thermometer
screen:

| Theme | `.temp-goal` / `.temp-sign` | Contrast |
|---|---|---|
| Light | on cream | 2.03 : 1 |
| Dark | `#B3B0C8` on cream | 2.03 : 1 |
| High contrast | `#FFFFFF` on cream | **1.04 : 1** |

The same invisible text, in the same place, in two of the three themes.
**Eight failures** in one go.

It was fixed with activity-local tokens (`--pn-pos-*`, `--pn-neg-*`)
defined **once per theme**. The important part is not the token name but
the rule: *if the background changes with the theme, the text inside it
must be a token too.* Making the background theme-aware let the labels go
back to `--color-text` / `--color-text-soft` and come out correct in
all three themes with nothing else changed.

Verification:

```bash
node scripts/browser/probe-temas-contraste.js
```

It walks the screens in all three themes and lists every text below the
WCAG minimum (4.5:1, or 3:1 for large text). That is how to catch this
family of bugs, because an activity that **does** use tokens comes out
clean without touching anything.

---

## 7. From here on

- Any new activity starts from `components.css` and from the two landing
  references (`roman-numerals`, `shapes`), not from an old stylesheet
  copied out of another project.
- A `styles.css` rule that **several** activities need is a sign the
  component belongs in `components.css`.
- If a rule depends on a token, make sure the token exists: searching
  `--mod-` in `assets/css/tokens.css` confirms it in a second.
- A new flow button is defined with `App.actions.define` in `assets/js/actions.js`
  (§3.7); its markup is not written by hand.
- When you touch the interface, the verification is `check.js` **plus**
  looking at the screen. Both.

---

## References

| Document | What it adds |
|---|---|
| [`spec.md`](spec.md) | General principles of the suite |
| [`product.md`](product.md) | What Calculia is and how it teaches |
| [`accessibility.md`](accessibility.md) | The user, the WCAG level and the 13 interface rules |
| [`technical.md`](technical.md) | Architecture, shared core and activity anatomy |
| [`creating-elements-guide.md`](creating-elements-guide.md) | Recipe for building a new activity |
| [`activities.md`](activities.md) | Catalogue of the 30 activities |
| [`roles.md`](roles.md) | Who decides what |
| [`../../CLAUDE.md`](../../CLAUDE.md) | Working rules of the repository |
