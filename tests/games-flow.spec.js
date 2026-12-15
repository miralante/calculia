// tests/games-flow.spec.js — the browser check of the three game pages that run on the
// three-stage flow: odd-one-out (¿Qué no encaja?), patterns (Patrones) and riddles (Adivinanzas).
//
// It checks what a child does: the test opens at once (no slides), each question has three
// answers, a first answer always gives feedback (a star when it is right, the hint when not),
// and a reader who finished rounds before keeps the level those rounds reached (the old
// progress counted them in completedRounds only).
//
// Run with: npx playwright test tests/games-flow.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Saved progress of one activity, set once before the page's own script reads it. */
async function seedProgress(page, slug, progress) {
  await page.addInitScript(({ slug, progress }) => {
    try {
      localStorage.setItem('calculia:locale', 'es');
      if (!sessionStorage.getItem('seeded-' + slug)) {
        localStorage.setItem('calculia:' + slug, JSON.stringify(progress));
        sessionStorage.setItem('seeded-' + slug, '1');
      }
    } catch (e) { /* private window */ }
  }, { slug, progress });
}

for (const slug of ['odd-one-out', 'patterns', 'riddles']) {
  test(slug + ': the test opens at once, and the first answer gives feedback', async ({ page }) => {
    const errors = watchErrors(page);
    await seedProgress(page, slug, { stars: 0, completedRounds: 0 });
    await page.goto('/tools/' + slug + '/');

    await expect(page.locator('#testPrompt')).toBeVisible();
    const options = page.locator('#testOptions .option-btn');
    await expect(options).toHaveCount(3);

    await options.first().click();
    // A right first answer praises and gives a star; a wrong one writes the feedback and the hint.
    // Either way the feedback line is filled.
    await expect(page.locator('#feedback')).not.toHaveText('', { timeout: 10000 });
    expect(errors).toEqual([]);
  });
}

test('odd-one-out: the level of the rounds finished before carries over', async ({ page }) => {
  const errors = watchErrors(page);
  // Two rounds were finished before (completedRounds only, the old progress): the third level.
  await seedProgress(page, 'odd-one-out', { stars: 0, completedRounds: 2 });
  await page.goto('/tools/odd-one-out/');
  await expect(page.locator('#testPrompt')).toBeVisible();

  // The three pictures on screen are one group of the third level (data.js, DATA.es.levels[2]).
  const inThirdLevel = await page.evaluate(() => {
    const shown = Array.from(document.querySelectorAll('#testOptions .option-btn'))
      .map((b) => b.textContent.trim()).sort().join('|');
    return DATA.es.levels[2].groups.some((g) =>
      g.common.concat([g.oddOne]).slice().sort().join('|') === shown);
  });
  expect(inThirdLevel).toBe(true);
  expect(errors).toEqual([]);
});
