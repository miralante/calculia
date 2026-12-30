// tests/math-tables.spec.js — the browser check of the math tables for addition,
// subtraction and multiplication (tools/math-tables, ?op=add, subtract, multiply).
//
// It checks what a reader does: the landing card has no «Demo» badge; a table is
// chosen, its entry offers «Ver la tabla» and «Practicar»; the list of operations
// opens the demo and every «atrás» goes back one step; the practice modes start a
// round; the answer box is open for every question, a wrong try can be moved on
// from, and a random round covers the ten facts of the table.
//
// Run with: npx playwright test tests/math-tables.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

/* The symbol the prompt shows for each operation, and how to compute its answer
   from the two numbers of the prompt. Subtraction shows a real minus sign. */
const OPERATIONS = {
  add: { symbol: '+', solve: (a, b) => a + b },
  subtract: { symbol: '−', solve: (a, b) => a - b },
  multiply: { symbol: '×', solve: (a, b) => a * b },
};
const TABLE = 3;
const FACTS = 10; /* DATA.factsPerTable in tools/math-tables/data.js */

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* The answer the open question asks for, read from its prompt («3 + 4 = ?»). */
async function answerOf(page, op) {
  const prompt = await page.locator('#quizPrompt').textContent();
  const match = prompt.match(/(\d+)\s*[+×−]\s*(\d+)/);
  expect(match, `a prompt with two numbers: ${prompt}`).not.toBeNull();
  return String(OPERATIONS[op].solve(Number(match[1]), Number(match[2])));
}

/* Opens the table's entry screen from the picker of an operation. */
async function openEntry(page, op) {
  await page.goto(`tools/math-tables/?op=${op}`);
  await page.getByRole('button', { name: `Tabla del ${TABLE}`, exact: true }).click();
  await expect(page.locator('#testEntry')).toBeVisible();
  await expect(page.locator('#entryTitle')).toHaveText(`Tabla del ${TABLE}`);
}

/* Opens one of the four practice modes of the table: channel and order. */
async function startRound(page, op, channel, order) {
  await openEntry(page, op);
  await page.locator('#entryPractice').click();
  await expect(page.locator('#testModes')).toBeVisible();
  await page.locator(`[data-channel="${channel}"][data-order="${order}"]`).click();
  await expect(page.locator('#testQuiz')).toBeVisible();
}

test.describe('math tables: addition, subtraction and multiplication', () => {
  /* The checks read the Spanish copy, the source language: the locale is set
     as the suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  test('the landing cards of the three operations have no «Demo» badge', async ({ page }) => {
    await page.goto('./');
    for (const op of Object.keys(OPERATIONS)) {
      const card = page.locator(`a.card[href="tools/math-tables/?op=${op}"]`);
      await expect(card).toHaveCount(1);
      await expect(card.locator('.demo-badge')).toHaveCount(0);
    }
  });

  for (const op of Object.keys(OPERATIONS)) {
    test(`${op}: entry, list, demo and back steps`, async ({ page }) => {
      const errors = watchErrors(page);
      await openEntry(page, op);

      // Ver la tabla: the ten operations, each with its «?».
      await page.locator('#entryView').click();
      await expect(page.locator('#screenLearn')).toBeVisible();
      await expect(page.locator('#factList .fact-row')).toHaveCount(FACTS);

      // The first «?» opens the demo; «← Volver a la lista» returns to the list.
      await page.locator('#factList .fact-ask').first().click();
      await expect(page.locator('#learnDemo')).toBeVisible();
      await page.locator('#demoBack').click();
      await expect(page.locator('#factList')).toBeVisible();
      await expect(page.locator('#learnDemo')).toBeHidden();

      // «← Volver a la tabla» returns to the entry.
      await page.locator('#learnBack').click();
      await expect(page.locator('#testEntry')).toBeVisible();

      expect(errors).toEqual([]);
    });

    test(`${op}: written in order, every answer opens the box for the next question`, async ({ page }) => {
      const errors = watchErrors(page);
      await startRound(page, op, 'written', 'sequential');

      const input = page.locator('#divideInput');
      for (let i = 0; i < FACTS; i += 1) {
        await expect(input).toBeEnabled();
        await input.fill(await answerOf(page, op));
        await page.locator('#checkDivide').click();
        await expect(page.locator('#btnNext')).toBeVisible();
        await page.locator('#btnNext').click();
      }
      await expect(page.locator('#testQuiz')).toBeHidden();
      expect(errors).toEqual([]);
    });

    test(`${op}: a wrong try can be moved on from`, async ({ page }) => {
      await startRound(page, op, 'written', 'sequential');

      const input = page.locator('#divideInput');
      /* A number that is not the answer: negatives are refused before they count as a try. */
      const answer = await answerOf(page, op);
      await input.fill(String(Number(answer) + 1));
      await page.locator('#checkDivide').click();
      await expect(input).toBeDisabled();
      await expect(page.locator('#explanation')).toContainText('Escribe: ' + answer);
      await expect(page.locator('#btnNext')).toBeVisible();

      await page.locator('#btnNext').click();
      await expect(input).toBeEnabled();
      await expect(page.locator('#quizPrompt')).not.toHaveText('');
    });

    test(`${op}: random round covers the whole table`, async ({ page }) => {
      await startRound(page, op, 'written', 'random');

      const prompts = new Set();
      const input = page.locator('#divideInput');
      for (let i = 0; i < FACTS; i += 1) {
        prompts.add(await page.locator('#quizPrompt').textContent());
        await input.fill(await answerOf(page, op));
        await page.locator('#checkDivide').click();
        await page.locator('#btnNext').click();
      }
      expect(prompts.size).toBe(FACTS);
      await expect(page.locator('#testQuiz')).toBeHidden();
    });

    test(`${op}: back from the quiz returns to the modes, and from the modes to the entry`, async ({ page }) => {
      await startRound(page, op, 'written', 'sequential');
      await page.locator('#quizBack').click();
      await expect(page.locator('#testModes')).toBeVisible();
      await page.locator('#modesBack').click();
      await expect(page.locator('#testEntry')).toBeVisible();
    });
  }
});

/* The table of zero: 0 + n = n, 0 × n = 0 and n − 0 = n. Addition,
   multiplication and subtraction have one — dividing by zero does not
   exist, so division keeps its ten tables. */
test.describe('math tables: the table of zero', () => {
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  for (const op of ['add', 'multiply', 'subtract']) {
    test(`${op}: the picker offers the table of zero`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(`tools/math-tables/?op=${op}`);
      await expect(page.getByRole('button', { name: 'Tabla del 0', exact: true })).toBeVisible();
      /* The ten usual tables are still there. */
      await expect(page.getByRole('button', { name: 'Tabla del 10', exact: true })).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test('divide: the picker does not offer the table of zero', async ({ page }) => {
    await page.goto('tools/math-tables/?op=divide');
    await expect(page.getByRole('button', { name: 'Tabla del 0', exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Tabla del 1', exact: true })).toBeVisible();
  });

  test('add: the table of zero lists its ten operations and draws the empty group', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/math-tables/?op=add');
    await page.getByRole('button', { name: 'Tabla del 0', exact: true }).click();
    await page.locator('#entryView').click();
    await expect(page.locator('#factList .fact-row')).toHaveCount(FACTS);
    await expect(page.locator('#factList .fact-text').first()).toHaveText('0 + 1 =');

    /* The demonstration draws the group of zero points: an empty circle
       with a 0 in it, and the label says what the picture holds. The demo
       of a sum shows the two addends and the total, so the empty group
       is drawn twice: once in the sum and once in the total. */
    await page.locator('#factList .fact-ask').first().click();
    await expect(page.locator('#learnDemo')).toBeVisible();
    await expect(page.locator('#learnVisual .dot-zero')).toHaveCount(2);
    await expect(page.locator('#learnVisual')).toHaveAttribute('aria-label', 'Un grupo de cero puntos. Puntos del otro grupo: 1.');
    expect(errors).toEqual([]);
  });

  test('multiply: the table of zero draws a group of zero points per group', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/math-tables/?op=multiply');
    await page.getByRole('button', { name: 'Tabla del 0', exact: true }).click();
    await page.locator('#entryView').click();
    await page.locator('#factList .fact-ask').nth(2).click();  /* 0 × 3 */
    await expect(page.locator('#learnDemo')).toBeVisible();
    await expect(page.locator('#learnVisual .dot-zero')).toHaveCount(3);
    await expect(page.locator('#learnVisual')).toHaveAttribute('aria-label', 'Grupos de cero puntos: 3.');
    expect(errors).toEqual([]);
  });

  test('multiply: every operation of the table of zero answers zero', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/math-tables/?op=multiply');
    await page.getByRole('button', { name: 'Tabla del 0', exact: true }).click();
    await page.locator('#entryPractice').click();
    await page.locator('[data-channel="written"][data-order="sequential"]').click();

    const input = page.locator('#divideInput');
    for (let i = 0; i < FACTS; i += 1) {
      await expect(page.locator('#quizPrompt')).toHaveText(`0 × ${i + 1} = ?`);
      await input.fill('0');
      await page.locator('#checkDivide').click();
      await expect(page.locator('#btnNext')).toBeVisible();
      await page.locator('#btnNext').click();
    }
    await expect(page.locator('#testQuiz')).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('add: the table of zero answers the number it adds', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/math-tables/?op=add');
    await page.getByRole('button', { name: 'Tabla del 0', exact: true }).click();
    await page.locator('#entryPractice').click();
    await page.locator('[data-channel="written"][data-order="sequential"]').click();

    const input = page.locator('#divideInput');
    for (let i = 0; i < FACTS; i += 1) {
      await expect(page.locator('#quizPrompt')).toHaveText(`0 + ${i + 1} = ?`);
      await input.fill(String(i + 1));
      await page.locator('#checkDivide').click();
      await expect(page.locator('#btnNext')).toBeVisible();
      await page.locator('#btnNext').click();
    }
    await expect(page.locator('#testQuiz')).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('subtract: the table of zero lists its ten operations and draws the empty group', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/math-tables/?op=subtract');
    await page.getByRole('button', { name: 'Tabla del 0', exact: true }).click();
    await page.locator('#entryView').click();
    await expect(page.locator('#factList .fact-row')).toHaveCount(FACTS);
    await expect(page.locator('#factList .fact-text').first()).toHaveText('1 − 0 =');

    /* The group that is taken away holds no points: an empty circle with
       a 0 in it, next to the dots that stay. */
    await page.locator('#factList .fact-ask').first().click();
    await expect(page.locator('#learnDemo')).toBeVisible();
    await expect(page.locator('#learnVisual .dot-zero')).toHaveCount(1);
    await expect(page.locator('#learnVisual')).toHaveAttribute('aria-label', 'Puntos que quedan: 1. Puntos que se quitan: cero.');
    expect(errors).toEqual([]);
  });

  test('subtract: every operation of the table of zero answers the number it had', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/math-tables/?op=subtract');
    await page.getByRole('button', { name: 'Tabla del 0', exact: true }).click();
    await page.locator('#entryPractice').click();
    await page.locator('[data-channel="written"][data-order="sequential"]').click();

    const input = page.locator('#divideInput');
    for (let i = 0; i < FACTS; i += 1) {
      await expect(page.locator('#quizPrompt')).toHaveText(`${i + 1} − 0 = ?`);
      await input.fill(String(i + 1));
      await page.locator('#checkDivide').click();
      await expect(page.locator('#btnNext')).toBeVisible();
      await page.locator('#btnNext').click();
    }
    await expect(page.locator('#testQuiz')).toBeHidden();
    expect(errors).toEqual([]);
  });
});
