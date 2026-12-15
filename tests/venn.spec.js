// tests/venn.spec.js — the browser check of Diagramas de Ben (tools/venn).
//
// It checks what a reader does: the landing card has no «Demo» badge; the
// explanation draws the two circles with eight objects; the tap slides take the
// right objects and explain each tap; the test has ten questions, one object
// each, and the progress bar counts them; each question shows its object and the
// four regions as answers; a wrong region gives the reason (not the answer) and the
// object stays in the question; a round of ten ends on the achievement screen.
//
// Run with: npx playwright test tests/venn.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

const REGIONS = ['a', 'ab', 'b', 'out'];

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Opens the explanation on the slide of one tap mode: 'union', 'inter' or 'outside'.
   The slides are sets, union, inter, outside, in that order. */
async function openMode(page, mode) {
  await page.goto('tools/venn/');
  const slide = page.locator(`.vn-pick[data-mode="${mode}"]`);
  for (let i = 0; i < 4; i++) {
    if (await slide.isVisible()) return slide;
    await page.locator('#introNext').click();
  }
  await expect(slide).toBeVisible();
  return slide;
}

/* Opens the test: the explanation's start button, after its last slide. */
async function openTest(page) {
  await page.goto('tools/venn/');
  for (let i = 0; i < 10; i++) {
    if (await page.locator('#testOptions .option-btn').first().isVisible()) return;
    const start = page.locator('button:visible').filter({ hasText: /practicar|Empezar|Jugar/ });
    if (await start.count()) await start.first().click();
    else await page.locator('#introNext').click();
  }
  await expect(page.locator('#testOptions .option-btn').first()).toBeVisible();
}

/* Answers the question on screen: tries the regions in turn until the right one. A wrong try is
   acknowledged («Entendido») before the next try, as the socratic test asks. Returns the text of
   each wrong try (its hint, or its explanation on the second try) and the explanation of the right
   answer. */
async function answerQuestion(page) {
  const feedback = page.locator('#feedback');
  const explanation = page.locator('#explanation');
  const wrong = [];
  for (let i = 0; i < 4; i++) {
    await page.locator('#testOptions .option-btn:not([disabled])').first().click();
    await expect(feedback).toHaveClass(/encourage|success/);
    if ((await feedback.getAttribute('class')).includes('success')) {
      return { wrong, right: (await explanation.textContent()) || '' };
    }
    wrong.push((await explanation.textContent()) || '');
    await page.getByRole('button', { name: 'Entendido' }).click();
  }
  throw new Error('no region was right for the object in hand');
}

/* Goes on to the next question, once the right one is answered. */
async function nextQuestion(page) {
  await page.locator('#btnNext').click();
}

test.describe('venn: the explanation, the taps and the test', () => {
  /* The checks read the Spanish copy, the source language: the locale is set as the
     suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  test('the landing card has no «Demo» badge', async ({ page }) => {
    await page.goto('./');
    const card = page.locator('a.card[href="tools/venn/"]');
    await expect(card).toHaveCount(1);
    await expect(card.locator('.demo-badge')).toHaveCount(0);
  });

  test('the first slide draws two circles with the eight objects', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/venn/');
    await expect(page.locator('.vn-sketch .vn-circle')).toHaveCount(2);
    await expect(page.locator('.vn-sketch .vn-num')).toHaveCount(8);
    await expect(page.locator('.vn-sketch .vn-tag')).toHaveText(['Fruta', 'Rojo']);
    expect(errors).toEqual([]);
  });

  test('the union slide asks for six objects, the intersection for two', async ({ page }) => {
    await openMode(page, 'union');
    await expect(page.locator('.vn-pick[data-mode="union"] .vn-count')).toHaveText('Has encontrado 0 de 6.');
    await openMode(page, 'inter');
    await expect(page.locator('.vn-pick[data-mode="inter"] .vn-count')).toHaveText('Has encontrado 0 de 2.');
  });

  test('a wrong tap is encouraged with its reason, a right one is praised', async ({ page }) => {
    const errors = watchErrors(page);
    const slide = await openMode(page, 'inter');
    const msg = slide.locator('.vn-msg');

    await slide.locator('.vn-cell[data-id="banana"]').click();
    await expect(msg).toHaveClass(/encourage/);
    await expect(msg).toContainText('No está en los dos círculos.');
    await expect(msg).toContainText('El plátano es una fruta y no tiene color rojo.');

    await slide.locator('.vn-cell[data-id="apple"]').click();
    await expect(msg).toHaveClass(/success/);
    await expect(msg).toContainText('Está en los dos círculos.');
    await expect(slide.locator('.vn-count')).toHaveText('Has encontrado 1 de 2.');

    await slide.locator('.vn-cell[data-id="strawberry"]').click();
    await expect(slide.locator('.vn-count')).toHaveText('Has encontrado 2 de 2.');
    await expect(msg).toContainText('Las has encontrado todas.');
    expect(errors).toEqual([]);
  });

  test('the test has ten questions, and the progress bar counts them', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    await expect(page.locator('#progressText')).toHaveText('1 / 10');
    await answerQuestion(page);
    await nextQuestion(page);
    await expect(page.locator('#progressText')).toHaveText('2 / 10');
    expect(errors).toEqual([]);
  });

  test('each question shows its object, the rules and the four regions as answers', async ({ page }) => {
    await openTest(page);
    await expect(page.locator('#testPrompt')).toHaveText('¿Dónde va esta cosa?');
    await expect(page.locator('#testVisual .vn-name')).toHaveText(/^(La|El) /);
    await expect(page.locator('#testVisual .vn-emoji svg')).toHaveCount(1);
    await expect(page.locator('#testLegend')).toHaveText(/Los círculos son/);
    await expect(page.locator('#testOptions .option-btn')).toHaveCount(4);
  });

  test('a wrong region gives the reason and not the answer, and the object stays in the question', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    let wrong = [];
    let name = '';
    for (let q = 0; q < 10 && wrong.length === 0; q++) {
      name = (await page.locator('#testVisual .vn-name').textContent()) || '';
      ({ wrong } = await answerQuestion(page));
      if (wrong.length === 0) await nextQuestion(page);
    }
    expect(wrong.length, 'a wrong try in the first questions').toBeGreaterThan(0);
    expect(wrong[0]).not.toMatch(/Va en|No va en/);
    await expect(page.locator('#testVisual .vn-name')).toHaveText(name);
    expect(errors).toEqual([]);
  });

  test('a round of ten objects ends on the achievement screen', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    for (let q = 0; q < 10; q++) {
      await expect(page.locator('#progressText')).toHaveText(`${q + 1} / 10`);
      await answerQuestion(page);
      await nextQuestion(page);
    }
    /* A missed question is replayed in a mini-round (the reinforcement of the test): the round ends on
       the achievement after it, so the missed ones are answered until that screen shows. */
    for (let r = 0; r < 20; r++) {
      if (await page.getByRole('button', { name: 'A por más' }).isVisible()) break;
      await answerQuestion(page);
      await nextQuestion(page);
    }
    await expect(page.getByRole('button', { name: 'A por más' })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
