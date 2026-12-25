# Product — Calculia

> What Calculia is, what it offers and what it does not do. The principles of the suite are in
> [`spec.md`](spec.md), and who it is for, in [`accessibility.md`](accessibility.md): here is only what belongs
> to Calculia.
>
> 🌐 **Other language:** [Español](../es/producto.md)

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

Its scope is calculation and reasoning. Board games (chess, checkers, dominoes, tic-tac-toe, sudoku, connect
four) are part of Ludia, and daily living skills, of Routime.

## 2. How it is used

The person practises alone, with nobody at their side. It works the same on a computer, a tablet and a phone,
unlike Teclatlon, which needs a physical keyboard.

## 3. Meaningful learning

Calculia doesn't simulate daily-life scenes the way Routime does —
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
  progression (rule 13 of [`accessibility.md`](accessibility.md) §4).

### Teach before asking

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
(criterion 1.4.1, see [`accessibility.md`](accessibility.md) §3).

## 4. Socratic anatomy: question, hint, explanation and transfer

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
   (rule 12 of [`accessibility.md`](accessibility.md) §4). The hint is never built as a hidden answer:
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

### Closing content

Each activity’s closing view shows, in this order, the round summary, an
explanation of what was practised and a transfer sentence connecting the
learning to a real situation. Transfer may be omitted only when it adds no
value; the reason must be documented.

The technical implementation of this anatomy, its content keys and its
per-activity coverage live in [`technical.md`](technical.md).

### Per-activity coverage (current state)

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
> Socratic hint in the sense of §4. Instead, `contexto` +
> `explicacion` cover the transfer without the hint.

This table is the source of truth for "complete Socratic anatomy".
If an activity stops meeting it, the table is updated in the same
PR that introduces or fixes the regression.

## 5. Rewards

Calculia applies the suite's common reward policy
([`spec.md`](spec.md) §2.6) with these particularities:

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

## 6. Curricular scope: the whole curriculum, with different ambition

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
document — easy read ([`accessibility.md`](accessibility.md) §2), gradual progression ([`accessibility.md`](accessibility.md) §4, rule 13), the
Socratic method (§4) — only what the person is expected to walk away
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

## 7. Its own rules

- **Text per screen.** An explanation slide has 3 sentences at most, of up to 12 words. An answer message
  ("Yes. …", "No. …") has 2 sentences at most.
- **Audio.** Only in the activities that need it. Those about reading symbols, such as Roman Numerals, have no
  audio button: colour and shape already do that job.
- **Numeric answers.** Exception to rule 11 of [`accessibility.md`](accessibility.md) §4: when the answer is a
  number, the person types it on a keypad instead of choosing among three. The answer is built, not recognised.
- **Hint and answers.** While the hint is on screen the answers are hidden; "Got it" brings them back.
  Handwritten numbers follow the exception in §4.

## 8. What Calculia does not do

On top of the common limits ([`spec.md`](spec.md) §2):

| No | Why |
|---|---|
| Examples with symbols or rules the activity has not taught yet | They break gradual progression and easy read |
| Demanding symbolic skill in the advanced secondary-school contents | They are presented as an applied concept (§6) |
| Board games | They are in Ludia |
| Naming school years, stages or syllabus topics in what is served to the browser | The person is not doing "a child's exercise" (§6) |

## 9. When a change is right

On top of [`spec.md`](spec.md) §4: new content is anchored in something real when possible (§3), it closes the
cycle in §4 and it updates its coverage table.
