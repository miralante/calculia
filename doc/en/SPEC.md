# Product specification

> Canonical source for product scope, audience and non-negotiable rules.
> Technical architecture lives in [`technical.md`](technical.md).

## 1. What Calculia is

A free, static web app with 30 activities for practicing math and
logical reasoning:

- **Math**: Numbers, Shapes, Geometry, Fractions, Measures, Scale, Subtraction and
  Mental Math, Money, Percentages, Math Tables, Exact groups, Quick sums, Quantities, Roman Numerals,
  Problems, Up and down.
- **Reasoning and logic**: Riddles, Patterns, The Wallet, The balance, Data and
  charts, The Calendar,
  The Clock,
  Stories, What Doesn't Belong?, Puzzle.

Calculia is one of the apps of the Miralante suite, alongside Apptonomia
(the original, broader occupational-therapy activity suite that the
others were spun out of): Calculia's scope is calculation and reasoning
specifically, not the 6 classic board games (chess, checkers, dominoes,
tic-tac-toe, visual sudoku, connect four) that are part of
Apptonomia's activity catalog instead. It shares Apptonomia's
accessibility-first design language (Easy Reading, no pressure, high
contrast, large touch targets) because that design serves anyone
practicing math or logic, not only the audience Apptonomia was
originally built for.

## 2. Audience

Anyone practicing math or logical reasoning: students, and in particular
people who benefit from Easy Reading, no-pressure pacing, and
predictable, uncluttered screens. Usable **autonomously**, without a
teacher or family member sitting next to the learner. Works on desktop
and mobile/tablet alike — no device restriction, unlike the app of
the suite Teclatlon (computer keyboard only).

## 3. Non-negotiable constraints (product)

These constraints come from the **product**, not technical. They are the
"laws" that are never broken, because they define what kind of
experience Calculia offers. Calculia shares this constitution with the
other app of the suite Apptonomia (see Apptonomia's `SPEC.md`) —
adapted to the fact that Calculia practices calculation and reasoning,
not daily living skills or occupational therapy.

### 3.1 Error never punishes

- No stars or progress are subtracted for failing.
- Failure produces an **encouragement** message
  (`App.feedback.encourage()`), never an "incorrect".
- It can be retried without limit.
- Hints are used (Socratic method) before showing the answer.

### 3.2 No time pressure

- **No visible timers** in the interface.
- The time the person takes isn't measured or shown.
- The rhythm is set by the learner.

### 3.3 Easy reading always

Cognitive accessibility is a guiding principle: every piece of content
follows **easy-read** guidelines and the **UNE 153101:2018 EX**
(Spanish easy-read standard), aligned with Inclusion Europe's European
guidelines. Comprehension outweighs technical accuracy expressed with
difficulty.

- Short sentences, one idea per sentence.
- **Little text per screen.** The users have intellectual disability and
  read slowly, so a screen carries as little text as it can:
  - an explanation slide has at most **3 sentences**, each at most
    12 words;
  - an answer message ("Yes. …", "No. …") has at most **2 sentences**;
  - if a screen needs more, split it into more screens;
  - do not repeat on the screen what the picture or the legend already
    says.
- **Everyday vocabulary, no technical jargon** (e.g. "remember the
  value of each letter", not "remember the mechanics"; "look at the
  colors", not "look at the mechanics").
- No clinical language in the interface ("patient", "therapy",
  "disability").
- Clinical or technical domain language (occupational therapy,
  disability) is only allowed in the project's internal documentation
  — never in what the end user reads (see §4, the zero-mentions rule).

### 3.4 Privacy by default

- **No registration**: email, real name or password aren't requested.
- **No cookies or analytics**: no tracking.
- **No personal data**: progress is saved on the device
  (`localStorage`).
- The application works without an internet connection.
- **Local progress contract**: `localStorage` is limited to
  `estrellas` (an integer) and `completado` (which levels are done).
  We **never** store: failures, time taken, attempt counts,
  comparisons with other people, detailed usage histories, or
  identifying profiles. Progress never leaves the device nor syncs to
  the cloud.

### 3.5 Universal accessibility

- Buttons ≥ 64×64 px, spacing ≥ 16 px.
- High contrast (WCAG AA minimum, AAA whenever possible) — see §5 for
  the AAA criteria this project honours and why full AAA conformance
  is not feasible for a web app.
- Audio **only when the activity design requires it** (see §6, rule
  4) — not a blanket rule for every text. Activities centered on
  reading visual symbols (e.g. Roman Numerals) don't have an audio
  button: color and shape already do that job, and audio wouldn't add
  anything there.
- Complete keyboard navigation.
- Respects `prefers-reduced-motion`.
- Maximum 4–6 options per screen.
- Compatible with screen readers (ARIA).

### 3.6 Meaningful learning whenever possible

Calculia doesn't simulate daily-life scenes the way Apptonomia does —
the goal here is calculation and reasoning, not daily living skills —
but it shares the same underlying pedagogical principle: **meaningful
learning** (in the Ausubel–Novak sense). Practice is anchored in
something real the learner can already recognize, and closes, when it
adds value, with a **transfer** sentence connecting the practice to
life outside the app. Concretely:

- Examples use real data when it exists (historical centuries, real
  monarchs, clocks) instead of abstract numbers with no context — see
  the "famous Roman numeral" panel in Roman Numerals.
- Completing a level can close with a `transferencia` line that says
  where what was learned will be used outside the app.
- A "meaningful" example stays within what the activity has already
  taught: a symbol or rule the activity hasn't explained yet (e.g.
  showing "MCMLXXXIX" before the I/V/X table has been taught) stops
  being meaningful and becomes confusing instead — it breaks gradual
  progression (rule 13 of §6).

#### Teach before asking

An activity that only asks questions **assesses, it does not teach**.
Someone who already knows the answer gets it right; someone who does not
gets it wrong and still does not know. So an activity should offer,
before its first question:

1. **What this is for** outside the app (one sentence, key `contexto`).
2. **The rule or the reference**, on a screen of its own: the table, the
   diagram or the worked example the answer comes from.
3. **The practice**, only after that.

The reference screen **does not disappear once practice starts**: it can
be reopened during the round, and coming back from it does not restart
the round. Keeping the rule in view is not cheating — memorising it is
not the goal, using it is.

References in the code: Roman Numerals (the flow's stages: the symbol slides, the
famous numerals, the reminder with the I/V/X table, then the quiz; the slides are in
`stages.js`), The
Clock (`screenLearn`, each hand in its own colour with a label) and Math
Tables (`screenLearn`, the table with dots before practising it).

When colour encodes the reference (a hand, a letter, a digit), it can
never be the only cue: shape, length or text must say the same thing
(criterion 1.4.1, see §6.1).

### 3.7 Persuasive communication in service of learning

Every activity must communicate **in service of the person, never in
service of pressure**:

1. **Highly didactic** — the goal of each screen is announced in one
   short sentence; an example or modelled step is shown before the
   first round.
2. **Art effects with care** — slow animation (≥ 300 ms), only one
   element moves at a time, disabled with `prefers-reduced-motion`, no
   flashing or invasive fireworks.
3. **Good copy** — short sentences (≤ 12 words), active voice, second
   person, positive imperatives, no sarcasm.
4. **Clear call to action** — one visible CTA per screen; closing CTAs
   invite playing again or going back to the menu, never "share
   score".
5. **Gamification in moderation** — progressive stars that are only
   ever added, no leaderboards.
6. **Explicitly forbidden marketing patterns** — none of these may
   appear anywhere in the app: scarcity ("Only 1 left!"), false
   urgency (timers, countdowns), social proof turned into pressure
   (leaderboards, "others already did it"), sunk-cost / FOMO ("don't
   lose your streak"), dark patterns (pre-checked boxes, fake alerts),
   or exploitative loss aversion (subtracting stars).

### 3.8 Complete Socratic anatomy (question → hint → explanation → transfer)

Every Calculia activity closes its learning cycle with the same
four-element sequence. This is the "complete Socratic anatomy"
contract that every activity must respect; any new activity or
modified activity must keep the four steps, in this order, and
with the same pedagogical function.

1. **Question** — the activity poses the concrete question or
   challenge of the screen. It is the first visible element during
   the round.
2. **Hint** — when the learner fails the first time, the activity
   shows a hint that **does not reveal the answer**. This hint is
   the Socratic voice: it guides one idea, one rule, or one step
   the learner can try before retrying. The hint is rendered in
   the explanation slot (replacing the explanation) and the full
   explanation is unlocked only from the second failure onwards
   (rule 12 of §6). The hint is never built as a hidden answer:
   it does not say "it is 7", it says "count again, slowly".
   **Exception: numbers typed by hand** (Numbers: "read and write"
   and "write numbers"). A hint does not help to write a figure: on
   a failure, the activity shows the solution (the figure and how it
   is read) instead of a hint, and locks the box and the answer
   buttons until "Got it" is pressed. When it is pressed, the
   solution is hidden and the box opens again so the learner writes
   the number once more.
3. **Explanation** — when the learner answers correctly, or when
   they fail the second time, the activity publishes the
   explanation of *why* the correct answer is what it is: the
   rule, the operation, the analogy, or the detail that makes it
   understandable. The explanation is rendered in the hint slot
   after a correct answer or a second failure, and stays visible
   until the next question.
4. **Transfer** — when the round ends (the achievement screen), the activity includes a **transfer** sentence
   that connects what was practised with real life: where the
   learned skill will be used outside the app ("this will help
   you…"). Transfer is not optional: when it adds value, it must
   be present; if the activity cannot find a real-life case, that
   exception is documented in `doc/en/technical.md`, not silently
   skipped.

#### Closing content

Each activity’s closing view shows, in this order, the round summary, an
explanation of what was practised and a transfer sentence connecting the
learning to a real situation. Transfer may be omitted only when it adds no
value; the reason must be documented.

The technical implementation of this anatomy, its content keys and its
per-activity coverage live in [`technical.md`](technical.md).

#### Per-activity coverage (current state)

This table is kept by the agent when it applies the anatomy. The
"Closing" column tells whether the closing screen renders the four
blocks in the right order:

| Activity | contexto | pista | explicacion | transferencia | Closing |
|---|---|---|---|---|---|
| clock              | ✅ | ✅ | ✅ | ✅ | ✅ |
| fractions-measures | ✅ | ✅ | ✅ | ✅ | ✅ |
| math-tables        | ✅ | ✅ | ✅ | ✅ | ✅ |
| mental-math        | ✅ | ✅ | ✅ | ✅ | ✅ |
| money              | ✅ | ✅ | ✅ | ✅ | ✅ |
| numbers            | ✅ | ✅ | ✅ | ✅ | ✅ |
| odd-one-out        | ✅ | ✅ | ✅ | ✅ | ✅ |
| patterns           | ✅ | ✅ | ✅ | ✅ | ✅ |
| riddles            | ✅ | ✅ | ✅ | ✅ | ✅ |
| roman-numerals     | ✅ | ✅ | ✅ | ✅ | ✅ |
| stories            | ✅ | ✅ | ✅ | ✅ | ✅ |
| temperature        | ✅ | ✅ | ✅ | ✅ | ✅ |
| wallet             | ✅ | ✅ | ✅ | ✅ | ✅ |
| puzzle             | — | — | ✅ | ✅ | ✅ |
| quantities         | ✅ | ✅ | ✅ | ✅ | ✅ |
| order-positives  | ✅ | ✅ | ✅ | ✅ | ✅ |
| order-negatives  | ✅ | ✅ | ✅ | ✅ | ✅ |
| order-decimals     | ✅ | ✅ | ✅ | ✅ | ✅ |

> The em-dash `—` in Puzzle means "not applicable": the activity
> is spatial and has no right/wrong question, so there is no
> Socratic hint in the sense of §3.8. Instead, `contexto` +
> `explicacion` cover the transfer without the hint.

This table is the source of truth for "complete Socratic anatomy".
If an activity stops meeting it, the table is updated in the same
PR that introduces or fixes the regression.

### 3.8 Rewards

Calculia applies the suite's common reward policy
(`apptonomia/doc/en/spec.md` §2.6) with these particularities:

- **Stars**: one per finished round. The progress text is computed by
  the shared stars engine.
- **Achievements** (milestones of the saved progress, with no streaks and
  no timers): *First star* (1 star), *Ten stars* (10), *Ten rounds* (10
  finished rounds), *All levels* (every level of Roman Numerals) and
  *Perfect round* (a round finished with no mistake; it only counts from
  the moment the round is recorded, because it cannot be rebuilt later).
- **When they are announced**: when a round finishes, in a neutral notice
  (`#achievement-notice`). Achievements already in the saved progress are
  recorded silently when any page opens.
- **Removed**: the day-streak achievement (*3-day streak*). A streak
  creates pressure about the day, and the suite does not use it. Old streak
  data (`calculia:streak`) is removed by the full reset in the header's
  settings drawer.
- **Storage**: `calculia:achievements`, with only the date of the first
  time. They are not shown on "About the app".

## 4. Mandatory rule: zero mentions in the user-facing product

**No text the end user sees may mention, directly or indirectly,
intellectual disability, occupational therapy, minors, children, or
equivalent expressions** ("cognitive difficulties", "special needs",
"different abilities", "underage", etc.). This includes everything
visible in the interface: `tools/<slug>/index.html`,
`tools/<slug>/app.js`, `tools/<slug>/data.js`,
`tools/<slug>/strings.<locale>.js`, `index.html`,
`settings/index.html`, and `legal/`. The reason is exactly the one
from §1 and §2: that nobody who uses the app feels singled out,
inferior, or discriminated against by what the app itself says about
them.

Where it applies and where it doesn't:

- **It applies** to everything the end user sees: titles, meta
  descriptions, buttons, labels, messages, icon alt text, footers.
- **It doesn't apply** to the project's internal documentation (this
  document, `README.md`, `CONTRIBUTING.md`, `CLAUDE.md`): those files
  are read by whoever maintains or contributes to the project, not by
  the end user, and that's exactly where the product's real objective
  must be explained (see §2 and §3).

This rule is checked automatically: `node scripts/checks/check.js` fails if
any of those terms show up in the files the end user sees.

### 4.1 Public-facing wording: "usuario/persona tipo" euphemism

**Interface rule (for agents and people):** the end user has an intellectual disability. The words "discapacidad intelectual" and "intellectual disability" must not appear in any text the user can see or hear: UI, `strings.*.js`, `about/` and `legal/` pages, settings, error messages, visible titles and metadata, alt text, text-to-speech and activity content. Those surfaces use only the euphemism "usuario/persona tipo". Apply this whenever product is created or changed; internal documentation uses the real term.

**Product orientation:** the product is built for people with intellectual disability. Every decision on content, navigation, reading and accessibility is first judged by whether that person can understand and use it autonomously.

When presenting Calculia to **the general public** (press, talks,
public READMEs that anyone can read, the metaproject landing at
`apptonomia.uk`, social media copy, marketing material), the term
**"intellectual disability" / "discapacidad intelectual"** must not be
used as a way to describe the audience of the app — even when the
surrounding text would otherwise be public. The accepted euphemism for
that audience in those surfaces is **"usuario/persona tipo"** (plural
"usuarios/personas tipo"), used as a generic profile marker, not as a label
for any real person.

Where the euphemism applies and where it doesn't:

- **Applies** to any text that anyone outside the project can read
  without authentication: `README.md`, `README.es.md`, the portal at
  `apptonomia.uk`, public talks, social media copy, press notes,
  marketing material. In these surfaces, refer to the audience as
  "el usuario/persona tipo" or "los usuarios/personas tipo" of the app.
- **Does NOT apply** to this repo's internal documentation
  (`CLAUDE.md`, `doc/en/spec.md`, `doc/es/spec.md`, `technical.md`,
  [`roles.md`](roles.md), `CONTRIBUTING.md`, `CONTRIBUTING.es.md`) —
  those files are read by maintainers and contributors, and
  "intellectual disability" / "discapacidad intelectual" remains the
  canonical term there, because the project needs an explicit,
  unambiguous explanation of its real objective for whoever maintains
  it.
- **Does NOT apply** to project content that names a clinical concept
  by its real-world name (e.g. an activity that practices calculations
  on a real bureaucratic procedure related to disability): that is
  content, not labelling of an audience.
- **Does NOT apply** to the UI of the app itself: the rule in §4 above
  continues to forbid **any** mention, including "usuario/persona tipo", in
  `index.html`, `tools/<slug>/index.html`, `app.js`, `data.js`,
  `strings.<locale>.js`, `settings/`, `legal/`, and any other
  user-facing surface. The euphemism is for the outside world, not
  for what the visitor reads on the site.

Rationale: presenting the project's real objective in maintainer docs
is useful and necessary; presenting it in marketing or landing
surfaces is neither necessary nor respectful of the audience —
"usuario/persona tipo" lets public material describe what the app is for
(who the typical profile is) without publicly naming a clinical group.

## 5. Design principles

These principles **rule over any other decision**. If a task conflicts
with them, the principles win. They are the product's compass.

1. **Easy reading**: short sentences, one idea per sentence, everyday
   vocabulary, no jargon, no metaphors.
2. **One action per screen**: the user should never have to choose
   between more than 4–6 visible options at once.
3. **Large touch targets**: buttons minimum **64×64 px**, minimum
   spacing 16 px.
4. **Audio only when it adds value**: used only for gamification or
   when the activity design requires it, never by default on every
   text. An activity centered on reading visual symbols (e.g. Roman
   Numerals) doesn't need audio — color and shape already do that job.
5. **High contrast** (WCAG AA minimum).
6. **No pressure**: no visible timers, no negative scoring, no "game
   over".
7. **Immediate positive reinforcement** on success.
8. **`prefers-reduced-motion`**: all animations are disabled if the
   system requests it.
9. **Autonomy**: works offline (PWA), no login, no cost, no personal
   data.
10. **Meaningful learning whenever possible** (§3.6): real examples,
    not abstract ones, always within what the activity has already
    taught.
11. **Persuasive communication in service of learning** (§3.7): never
    pressure patterns or dark patterns. The learner practices because
    the activity is engaging, not because they're being pushed.
12. **Sober technology**: HTML5 + CSS3 + vanilla JavaScript, no
    frameworks, no build step, no npm dependencies, offline-first PWA.

### Progress indicator

Activity progress uses a compact horizontal capsule: advancement is
shown by the bar fill and a short counter (`current / total`) is centered
inside it, layered over the fill. A separate sentence such as “X of Y”
is not used, leaving more visual space for the activity. The counter
remains dynamic and accessible to assistive technologies.

## 6. Accessibility rules (mandatory for any UI change)

1. Easy Reading: short sentences, one idea per sentence.
2. Buttons ≥ 64×64 px, spacing ≥ 16 px.
3. High contrast (WCAG AA minimum).
4. Audio only where the activity design calls for it (🔊 button +
   `App.tts.speak()`), not a blanket rule for every text.
5. No pressure: no timers, negative scoring, or "game over".
6. Positive reinforcement on success: `App.feedback.success()`.
7. Respect `prefers-reduced-motion`.
8. Complete keyboard navigation.
9. ARIA on icon buttons and feedback zones.
10. Maximum 4–6 options per screen.
11. Quiz-type questions: maximum 3 options, always with an explanation. When
    the answer is a number, the person types it on a keypad (or the device
    keyboard) instead of picking one of three: the answer is built, not
    recognised (adding, subtracting, multiplying and dividing problems, and
    the tables).
12. Socratic pacing on mistakes: a hint before the answer, encouragement
    never punishment (`App.feedback.encourage()` /
    `App.feedback.lockUntilAck()`), unlimited retries. While the hint is
    shown the answers are hidden; "Entendido" shows them again and hides
    the hint. Exception: numbers typed by hand (§3.8) show the solution
    instead of a hint.
13. Gradual progression: each level changes only one variable at a time.

### 6.1 WCAG AAA baseline (suite-wide)

This project follows WCAG 2.1 at **AA minimum** and adopts the **AAA
criteria that apply to the suite's audience** whenever feasible. Full
conformance at AAA is not feasible for a complete web application (the
W3C itself states AAA is meant for specific contexts); the AAA criteria
that are applicable and that this project honours are:

- **1.4.6 Contrast (Enhanced)** — text contrast ≥ 7:1 (large text
  ≥ 4.5:1). AA (4.5:1) is the legal floor; AAA is the design target.
- **3.1.5 Reading Level** — when content is for the general public it
  does not require advanced reading ability. Already complied with
  through UNE 153101 (see `CLAUDE.md` §"UNE 153101 reference (suite-wide)")
  and Inclusion Europe's easy-read guidelines.
- **1.4.1 Use of Color** — color is never the only means of conveying
  information. Every feedback state (success / hint / error / lock)
  also uses shape, icon, text or sound, so users with color-vision
  deficiencies are not excluded.

The full list, the rationale and what is explicitly out of scope for a
general web application live in `CLAUDE.md` §"WCAG AAA baseline
(suite-wide)".

## 7. Success criteria

A change in Calculia is considered successful when:

1. **Maintains autonomy**: the user can continue using the app without
   external help for that activity.
2. **Is accessible**: complies with WCAG AA and the 13 rules in §6.
3. **Doesn't introduce pressure**: no new counters or punishments.
4. **Works offline**: the app keeps being usable without connection.
5. **Respects privacy**: no new personal data is collected.
6. **Maintains ES/EN parity**: any new text appears in both languages.
7. **Doesn't break existing activities**: existing activities keep
   working the same.
8. **Anchors new content in something real when possible** (§3.6) and
   avoids examples that use symbols or rules outside what the
   activity has already taught.
9. **Avoids the forbidden marketing patterns** of §3.7 (scarcity,
   false urgency, social-proof pressure, FOMO, dark patterns,
   exploitative loss aversion).

## 8. What Calculia does NOT do

Explicit decisions that may surprise — they're here so they aren't
"suggested" in the future:

| Doesn't | Why |
|--------|-----|
| Have user accounts | Privacy and simplicity |
| Store data in the cloud | Privacy and offline-first |
| Have rankings or comparisons | No pressure, no frustration |
| Use push notifications | Doesn't introduce pressure or external dependencies |
| Have in-app purchases | It's free and will remain so |
| Show advertising | Non-profit |
| Collect analytics | Privacy |
| Have chatbot or generative AI | Determinism, accessibility, predictability |
| Use social networks | Privacy and focus |
| Use scarcity, false urgency or FOMO messaging ("only 1 left", "hurry", "don't lose your streak") | Pressure; clashes with `§3.2` and `§3.7` |
| Use social-proof pressure (leaderboards, ranks, "others already did it") | Pressure and discouragement; clashes with `§3.1` and `§3.7` |
| Use dark patterns (forced signups, pre-checked boxes, hidden costs, fake alerts) | Trust and accessibility; clashes with `§3.4` and `§3.7` |
| Subtract stars or progress as punishment | The product only adds, never subtracts (`§3.1`, principle 6) |
| Use "meaningful" examples with symbols or rules the activity hasn't taught yet | Breaks gradual progression (`§6`, rule 13) and easy reading (`§3.3`) |
| Require symbolic problem-solving skill on advanced ESO content (algebra, trigonometry, functions, analytic geometry...) | That content is presented as an applied concept, not a skill to master — see `§8.1` |

### 8.1 Curriculum scope: the full curriculum, at a different ambition per level

**The starting point is a right, not a concession.** What Calculia is
after is **equal opportunity and the same right to acquire knowledge**
that anyone without learning difficulties has. That the typical user has
an intellectual disability is not a reason to hand them a trimmed-down
curriculum: it's a reason to design more carefully how that full
curriculum is presented to them. The repository keeps the reference
Maths syllabus covering Spanish school years 1 of Primaria to 4 of ESO
(ages 6 to 16) in [`curriculum/`](../../curriculum/); Calculia commits to
covering all of it, eventually. The concrete list of what's built and
what's missing lives in [`TODO.md`](../../TODO.md) (repo root) and is
kept current as activities are implemented.

**But covering the curriculum doesn't mean requiring mastery of all of
it.** For this audience, expecting someone to master quadratic equations
or logarithmic functions the way they master addition makes no sense.
What Calculia promises varies by content, across two tiers of ambition:

1. **Foundations** — basic arithmetic: counting, adding and subtracting,
   place value, the anchor numbers (1, 5, 10), simple word problems with
   visual support. Here the goal **is mastery**: patient, progressive
   practice until the person does it with ease. It's the base without
   which nothing else makes sense.
2. **Concepts** — everything past that: geometry, fractions and decimals
   beyond the basics, statistics, probability, proportionality, and the
   abstract ESO content (algebra, trigonometry, functions, analytic
   geometry, combinatorics...). Here the goal **is not mastery, it's
   accessible exposure**: presenting what the idea is and, wherever
   possible, what it's for, in easy read, without requiring symbolic
   handling or calculation procedures. Trigonometry is presented as
   "which ramp is steeper?" with a visual comparison, never as computing
   a sine or cosine; algebra is presented as a balance scale that has to
   stay level, never as symbol manipulation.

**"Foundations first" describes the order of work, not the scope.**
There's no point moving through the syllabus while basic calculation
isn't secure — that's why the foundations activities are built first —
but that no longer means the rest is out of the commitment: it means it
comes later, and at the "concept" ambition instead of "mastery".

**Every step with visual support.** The quantity is drawn, not only
written: a bar of ten dots is a ten, a loose dot is a unit, and whatever
is taken away is crossed out. Seeing the quantity is part of the
explanation, not decoration. Reference in the code: `tools/mental-math/`
(the `anchors` activity).

**Each activity has one job, and only one.** The foundations arithmetic
ladder belongs to the **arithmetic activities** (`tools/mental-math/`,
`tools/math-tables/`); it is not spread across the rest of the catalogue.
Putting sums into an activity that is not about sums crowds out what it
does teach and adds a difficulty that was never the point.

**Never a carry before its time.** In the anchor levels the numbers are
chosen so the operation does not cross a ten: when adding, the units
have room; when taking away, there is enough to take. That way the only
thing that changes between one level and the next is the anchor itself
(rule 13).

A "concept"-tier topic is still bound by every other rule in this
document — easy read (`§3.3`), gradual progression (`§6`, rule 13), the
Socratic method (`§3.8`) — only what the person is expected to walk away
able to do changes: recognise and relate the idea, not execute the
formal procedure.

**None of this is ever named to the person using the app.** The
curriculum decides the order in which activities are built and shown, but
the person must never meet it: telling someone a screen is "year 2" tells
them they are doing a child's exercise, and that has no place here.
Nothing served to the browser names a stage, a school year or a syllabus
topic — not even in code comments, which are readable through "view
source". The traceability lives in [`TODO.md`](../../TODO.md) and in this
document, neither of which is served. `scripts/checks/check.js` (check 6.1)
enforces it on every change.

Levels are named after what you do in them ("Up to 10", "Add 5", "Fewer
marks"), never after the year they belong to.

When an activity covers a curriculum topic, its documentation should say
so, so that coverage gaps stay visible without reading the code.

## 9. Language policy

UI is bilingual (`es`/`en`); `es` is the default and the source of truth
when a key is missing. Product content changes (activity data, UI copy)
must ship in both languages — see [`I18N` details in `technical.md`](technical.md).
Code (identifiers, comments, commit messages) is always English.

## 10. How this document is organized

This SPEC.md is the **product definition**: WHAT, FOR WHOM and WHY. The
rest of the documentation covers the HOW — technical architecture and
the shared API in [`technical.md`](technical.md).
