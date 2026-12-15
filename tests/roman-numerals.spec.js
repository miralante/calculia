// tests/roman-numerals.spec.js — the browser check of Números Romanos (tools/roman-numerals).
//
// It checks what a reader does: the explanation has its symbol slides, the famous
// numerals and the reminder, and then the test; a wrong answer gives the hint of the
// letters (the hint text of this activity, not the engine's default); and progress saved
// by the earlier version (per-level marks) moves the reader to the level those marks
// reached, and the old map is dropped from the saved progress.
//
// Run with: npx playwright test tests/roman-numerals.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Moves through the explanation until the given stage is on screen: the slides, the
   famous numerals and the reminder each have one button that goes on. */
async function advanceTo(page, stage) {
  const forward = page.locator(
    '#introNext:visible, #introContinue:visible, #realNext:visible, #realContinue:visible, #reminderNext:visible'
  ).first();
  for (let i = 0; i < 20; i++) {
    if (await page.locator(stage).isVisible()) return;
    await forward.click();
  }
  await expect(page.locator(stage)).toBeVisible();
}

/* Seeds the saved progress of this activity once, before the page's own script reads it. */
async function seedProgress(page, progress) {
  await page.addInitScript((data) => {
    try {
      localStorage.setItem('calculia:locale', 'es');
      if (!sessionStorage.getItem('romanSeeded')) {
        localStorage.setItem('calculia:roman-numerals', JSON.stringify(data));
        sessionStorage.setItem('romanSeeded', '1');
      }
    } catch (e) { /* private window */ }
  }, progress);
}

test('the explanation leads to the test, and a wrong answer gives the hint of the letters', async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript(() => { try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ } });
  await page.goto('tools/roman-numerals/');
  await expect(page.locator('#learnExplain')).toBeVisible();

  await advanceTo(page, '#screenTest');
  await expect(page.locator('#testPrompt')).not.toBeEmpty();

  /* Answers until one is wrong: the first try of a wrong answer gives the hint, and
     nothing reveals the right answer. A right answer is confirmed and the next question
     comes. The loop stops at the first wrong answer. */
  let sawHint = false;
  for (let i = 0; i < 12 && !sawHint; i++) {
    await page.locator('#testOptions .option-btn:not([disabled])').first().click();
    const feedback = page.locator('#feedback');
    await expect(feedback).toHaveClass(/encourage|success/);
    if (await feedback.evaluate((el) => el.classList.contains('encourage'))) {
      await expect(page.locator('#explanation')).toContainText('Pista');
      sawHint = true;
    } else {
      await page.locator('#btnNext:visible').click();
    }
  }
  expect(sawHint).toBe(true);
  expect(errors).toEqual([]);
});

test('progress saved by the earlier version moves to the level it reached, and the old marks are dropped', async ({ page }) => {
  const errors = watchErrors(page);
  /* Two rounds of the first level and one of the second: three rounds, so the reader
     is on the fourth level (level4, the Roman numeral asked from a number). */
  await seedProgress(page, { stars: 3, completedRounds: 0, completed: { level1: 2, level2: 1 } });
  await page.goto('tools/roman-numerals/');
  await expect(page.locator('#learnExplain')).toBeVisible();

  /* The conversion runs when the activity is set up: the old marks become the rounds of the
     activity and the marks are removed from the saved progress. */
  await expect.poll(() => page.evaluate(() => {
    const raw = localStorage.getItem('calculia:roman-numerals');
    return raw ? JSON.parse(raw) : null;
  })).toMatchObject({ roundsByActivity: { numerals: 3 }, completedRounds: 3 });
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('calculia:roman-numerals')));
  expect(saved.completed).toBeUndefined();

  await advanceTo(page, '#screenTest');
  await expect(page.locator('#testPrompt')).toHaveText('¿Qué número romano es este?');
  expect(errors).toEqual([]);
});

test('a finished round moves the reader to the next level', async ({ page }) => {
  test.setTimeout(240000);
  const errors = watchErrors(page);
  await seedProgress(page, {});
  await page.goto('tools/roman-numerals/');
  await advanceTo(page, '#screenTest');

  /* Answers until the round ends. A right answer goes on with «Siguiente»; a wrong one
     waits for «Entendido» and is tried again. The round ends on the achievement screen,
     whose button is «A por más» (reinforcement may replay missed questions first). */
  const more = page.getByRole('button', { name: 'A por más' });
  for (let i = 0; i < 120 && !(await more.isVisible()); i++) {
    await page.locator('#testOptions .option-btn:not([disabled])').first().click();
    const feedback = page.locator('#feedback');
    await expect(feedback).toHaveClass(/encourage|success/);
    if (await feedback.evaluate((el) => el.classList.contains('success'))) {
      await page.locator('#btnNext').click();
    } else {
      await page.getByRole('button', { name: 'Entendido' }).click();
    }
  }
  await expect(more).toBeVisible();

  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('calculia:roman-numerals')))).toMatchObject({
    roundsByActivity: { numerals: 1 },
    completedRounds: 1
  });

  /* «A por más» leaves the activity when the round has no next step (the shared engine,
     as before this migration), and the progress is already saved. The next visit starts
     the second level: the numbers 11 to 21 read as Roman numerals. */
  await page.reload();
  await advanceTo(page, '#screenTest');
  await expect(page.locator('#testPrompt')).toHaveText('¿Qué número es?');
  expect(errors).toEqual([]);
});
