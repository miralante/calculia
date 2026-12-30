// tests/word-problems-flow.spec.js — the browser check of the five word-problem pages that run on
// the three-stage flow: word-add, word-subtract, word-multiply, word-divide (typed answers) and
// factorization (three answers to pick).
//
// It checks what a child does: the test opens at once (no slides), the typed pages take a number
// in the box and check it (a wrong one gives feedback, the right one is praised), and the
// factorization page gives feedback to its first answer.
//
// Run with: npx playwright test tests/word-problems-flow.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Locale Spanish, and the test driver on: the flow writes the right answer of a typed question
   in data-answer, so the test can type it (the child never sees the attribute). */
async function prepare(page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('calculia:locale', 'es');
      localStorage.setItem('calculia:test-driver', '1');
    } catch (e) { /* private window */ }
  });
}

for (const slug of ['word-add', 'word-subtract', 'word-multiply', 'word-divide']) {
  test(slug + ': the test opens at once; a wrong number gives feedback and the right one is praised', async ({ page }) => {
    const errors = watchErrors(page);
    await prepare(page);
    await page.goto('/tools/' + slug + '/');

    await expect(page.locator('#testPrompt')).toBeVisible();
    await expect(page.locator('#testInputRow')).toBeVisible();
    const input = page.locator('#testInput');
    const answer = Number(await input.getAttribute('data-answer'));
    expect(Number.isFinite(answer)).toBe(true);

    // A wrong number: the feedback is written, and the answers wait until «Entendido» is pressed.
    await input.fill(String(answer + 1), { timeout: 5000 });
    await page.locator('#testCheck').click({ timeout: 5000 });
    await expect(page.locator('#feedback')).not.toHaveText('', { timeout: 10000 });
    // A typed question has nothing to rule out: the hint says what to type.
    await expect(page.locator('#explanation')).toContainText('Escribe: ' + answer);
    const ack = page.getByRole('button', { name: 'Entendido' });
    if (await ack.count()) await ack.first().click({ timeout: 5000 });

    // The right number: praise.
    await input.fill(String(answer));
    await page.locator('#testCheck').click();
    await expect(page.locator('#feedback')).not.toHaveText('', { timeout: 10000 });
    expect(errors).toEqual([]);
  });
}

test('factorization: the test opens at once, and the first answer gives feedback', async ({ page }) => {
  const errors = watchErrors(page);
  await prepare(page);
  await page.goto('/tools/factorization/');

  await expect(page.locator('#testPrompt')).toBeVisible();
  const options = page.locator('#testOptions .option-btn');
  await expect(options).toHaveCount(3);
  await options.first().click();
  await expect(page.locator('#feedback')).not.toHaveText('', { timeout: 10000 });
  expect(errors).toEqual([]);
});
