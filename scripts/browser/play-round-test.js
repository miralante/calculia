'use strict';

/* Browser test of the activities on the shared round (assets/js/engine/play-round.js). Each one is played for a
   whole round, missing the first try of every item, and it must:
     - reach the achievement screen, with no script error on the way;
     - start every item clean: nothing of the item before is left on the screen;
     - say which item is on screen («n / total», the bar in step), from 1 to the last, in the round
       and in the «repaso» of the missed items;
     - give one star for the finished round, and none for a single item;
     - save one finished round.
   Run with: node scripts/browser/play-round-test.js */

const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
const { startServer } = require('../dev/serve.js');

/* Runs in the page: plays from the start screen to the achievement screen. The mechanic of each page
   says how to do a wrong try, how to finish the item and what must be empty when an item starts. */
async function playRound(slug) {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const visible = (el) => !!el && el.offsetParent !== null;
  const pause = () => new Promise((done) => setTimeout(done, 0));
  /* «Entendido»: the one button of the pause, wherever the help is. */
  const acknowledge = async () => {
    const button = all('.btn-got-it').find(visible);
    if (button) button.click();
    await pause();
  };
  const tryEach = async (selector) => {
    for (let guard = 0; guard < 60 && !visible($('#btnNext')); guard += 1) {
      const buttons = all(selector).filter((button) => visible(button) && !button.disabled);
      if (!buttons.length) return;
      buttons[guard % buttons.length].click();
      await acknowledge();
    }
  };
  const mechanics = {
    puzzle: {
      dirty: () => all('.puzzle-slot.filled').length,
      finish: async () => {
        for (let guard = 0; guard < 400 && !visible($('#btnNext')); guard += 1) {
          const slot = all('.puzzle-slot:not(.filled)')[0];
          const pieces = all('.act-piece');
          pieces[guard % pieces.length].click();
          slot.click();
          await acknowledge();
        }
      }
    },
    stories: {
      dirty: () => all('#sequence .act-slot').filter((slot) => slot.textContent).length,
      finish: () => tryEach('#available .vineta:not(.colocada)')
    },
    clock: {
      open: () => { all('#modes button')[1].click(); $('#learnStart').click(); },
      dirty: () => all('#options .correct, #options .encourage').length,
      finish: () => tryEach('#options .option-btn')
    },
    quantities: {
      open: () => { $('#practiceGrid button').click(); },
      dirty: () => all('#feedback .solution-text').length + $('#answerInput').value.length,
      finish: async () => {
        const answer = $('#answerInput');
        answer.value = 'zzz';
        $('#checkAnswer').click();
        const words = $('#feedback .solution-words').textContent;
        await acknowledge();
        answer.value = words;
        $('#checkAnswer').click();
      }
    },
    'math-tables': {
      open: () => {
        $('#tableGrid button').click();
        $('#entryPractice').click();
        $('[data-channel="written"][data-order="random"]').click();
      },
      dirty: () => $('#explanationText').textContent.length + $('#divideInput').value.length,
      finish: async () => {
        const [a, b] = $('#quizPrompt').textContent.match(/\d+/g).map(Number);
        const tried = async (value) => { $('#divideInput').value = String(value); $('#checkDivide').click(); await acknowledge(); };
        await tried(a + b + 1);
        await tried(a + b);
      }
    }
  };
  const mechanic = mechanics[slug];
  const problems = [];
  const stars = () => (JSON.parse(localStorage.getItem('calculia:' + slug) || '{}').stars || 0);
  if (mechanic.open) mechanic.open(); else $('#btnStart').click();
  let items = 0;
  let place = { n: 0, total: 0 };
  /* The counter and the bar: one item after another, up to the total; the «repaso» starts again at 1. */
  const counted = () => {
    const read = $('#progressText').textContent.match(/^(\d+) \/ (\d+)$/);
    if (!read) return 'the counter reads «' + $('#progressText').textContent + '»';
    const now = { n: Number(read[1]), total: Number(read[2]) };
    const next = place.n < place.total ? { n: place.n + 1, total: place.total } : { n: 1, total: now.total };
    place = now;
    if (now.n !== next.n || now.total !== next.total) return 'the counter reads ' + read[0] + ', not ' + next.n + ' / ' + next.total;
    const width = parseFloat($('#progressFill').style.width);
    if (Math.abs(width - (now.n / now.total) * 100) > 0.01) return 'the bar is at ' + width + '% on ' + read[0];
    return '';
  };
  while (visible($('#screenTest')) && items < 40) {
    await pause();
    if (mechanic.dirty()) problems.push('item ' + (items + 1) + ' starts with something of the one before');
    const wrong = counted();
    if (wrong) problems.push('item ' + (items + 1) + ': ' + wrong);
    await mechanic.finish();
    items += 1;
    if (!visible($('#btnNext'))) { problems.push('item ' + items + ' cannot be finished'); break; }
    if (stars() !== 0) problems.push('item ' + items + ' gives a star on its own');
    $('#btnNext').click();
  }
  const saved = JSON.parse(localStorage.getItem('calculia:' + slug) || '{}');
  if (saved.completedRounds !== 1) problems.push('the round does not end: ' + (saved.completedRounds || 0) + ' finished rounds');
  if (saved.stars !== 1) problems.push('a finished round leaves ' + (saved.stars || 0) + ' stars, not 1');
  return { items, problems };
}

async function main() {
  const server = await startServer(0);
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ args: ['--mute-audio'] });
  let failures = 0;
  for (const [slug, query] of [['puzzle', ''], ['stories', ''], ['clock', ''], ['quantities', ''], ['math-tables', '?op=add']]) {
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push('script error: ' + error.message));
    await page.goto(base + '/tools/' + slug + '/' + query, { waitUntil: 'load' });
    const { items, problems } = await page.evaluate(playRound, slug);
    const found = errors.concat(problems);
    if (found.length) failures += 1;
    console.log((found.length ? 'fail ' : 'ok ') + slug + ': ' + items + ' items' + found.slice(0, 5).map((text) => '\n  ' + text).join(''));
    await context.close();
  }
  await browser.close();
  server.close();
  if (failures) process.exitCode = 1;
}

main().catch((error) => { console.error(error); process.exit(1); });
