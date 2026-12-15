// tests/divisors-family.spec.js — the browser check of the four number activities that are now the
// ten-question options test: tools/divisibility-test, tools/divisors, tools/multiples, tools/prime-composite.
//
// For each activity it checks what a reader does: the explanation leads to the test; the test has four
// answers per question, and the progress bar counts ten; a wrong answer is acknowledged and the right one
// is praised; a whole round of ten ends on the achievement screen.
//
// Run with: npx playwright test tests/divisors-family.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

const TOOLS = ['divisibility-test', 'divisors', 'multiples', 'prime-composite'];

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Opens the test: the explanation's start button, after its last slide. */
async function openTest(page, tool) {
  await page.goto(`tools/${tool}/`);
  for (let i = 0; i < 20; i++) {
    if (await page.locator('#testOptions .option-btn').first().isVisible()) return;
    const start = page.locator('button:visible').filter({ hasText: /practicar|Empezar|Jugar/ });
    if (await start.count()) await start.first().click();
    else await page.locator('#introNext').click();
  }
  await expect(page.locator('#testOptions .option-btn').first()).toBeVisible();
}

/* Answers the question on screen: tries the answers in turn until the right one. A wrong try is
   acknowledged («Entendido») before the next try, as the socratic test asks. */
async function answerQuestion(page) {
  const feedback = page.locator('#feedback');
  for (let i = 0; i < 4; i++) {
    await page.locator('#testOptions .option-btn:not([disabled])').first().click();
    await expect(feedback).toHaveClass(/encourage|success/);
    if ((await feedback.getAttribute('class')).includes('success')) return;
    await page.getByRole('button', { name: 'Entendido' }).click();
  }
  throw new Error('no answer was right for the question on screen');
}

test.describe('divisors family: the number activities are the options test', () => {
  /* The checks read the Spanish copy, the source language: the locale is set as the
     suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  for (const tool of TOOLS) {
    test(`${tool}: four answers per question, the progress bar counts ten, a round ends on the achievement`, async ({ page }) => {
      test.setTimeout(180000);
      const errors = watchErrors(page);
      await openTest(page, tool);
      await expect(page.locator('#progressText')).toHaveText('1 / 10');
      await expect(page.locator('#testOptions .option-btn')).toHaveCount(4);
      for (let round = 1; round <= 10; round++) {
        await expect(page.locator('#progressText')).toHaveText(`${round} / 10`);
        await expect(page.locator('#testOptions .option-btn')).toHaveCount(4);
        await answerQuestion(page);
        await page.locator('#btnNext').click();
      }
      /* A missed question is replayed in a mini-round (the reinforcement of every options test): the
         round ends on the achievement after it, so the replayed questions are answered until that shows. */
      for (let r = 0; r < 20; r++) {
        if (await page.getByRole('button', { name: 'A por más' }).isVisible()) break;
        await answerQuestion(page);
        await page.locator('#btnNext').click();
      }
      await expect(page.getByRole('button', { name: 'A por más' })).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
});
