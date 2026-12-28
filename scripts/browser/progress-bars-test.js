'use strict';

/* Browser gate: ONE progress bar on screen at a time.

   The shared chrome (assets/js/suite-chrome.js) moves every [data-suite-progress]
   into its own row under the header and shows that row with the screen it sat in
   (the nearest <section>). The three-stage flow (assets/js/engine/activity-flow.js) keeps
   its three stages — the explanation, the real-life examples and the reminder —
   as blocks of ONE section (#screenLearn), so a bar per stage means two bars in the
   same section: the chrome shows both at once, one on top of the other, and no
   static check sees it (the bars are built at run time).

   This gate drives every tool that runs the flow with Chromium through Playwright
   and counts the progress bars that are really on screen (they have layout boxes)
   in every state it reaches: the slides, the examples, the reminder and the test.
   The rule: never more than one bar at a time. And the gate is not blind: it has
   to see the bars of many tools, or it fails.

   Run with: npm run test:progress-bars */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOLS = path.join(ROOT, 'tools');
const NAV_TIMEOUT = 15000;
const SETTLE = 200;
const MAX_STEPS = 12;
const WORKERS = 4;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};

function startServer() {
  const server = http.createServer((request, response) => {
    const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = path.join(ROOT, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

/* The tools that run the three-stage flow: the ones whose page loads
   assets/js/engine/activity-flow.js, and so have a learning screen with its stages. */
function flowTools() {
  return fs.readdirSync(TOOLS).filter(name => {
    const page = path.join(TOOLS, name, 'index.html');
    if (!fs.existsSync(page)) return false;
    return fs.readFileSync(page, 'utf8').includes('activity-flow.js');
  }).sort();
}

/* The bars of the page: each one with whether it is really on screen (a bar with
   layout boxes is drawn; a hidden one — its row follows a hidden screen, or the
   bar itself is hidden — has none) and whether the chrome placed it in its row
   under the header. */
function readBars(page) {
  return page.evaluate(() => Array.from(document.querySelectorAll('[data-suite-progress]')).map(el => ({
    id: el.id || '(sin id)',
    visible: el.getClientRects().length > 0,
    placed: Boolean(el.closest('.suite-chrome-progress')),
  })));
}

function visible(page, selector) {
  return page.locator(selector).first().isVisible().catch(() => false);
}

function enabled(page, selector) {
  return page.locator(selector).first().isEnabled().catch(() => false);
}

/* The buttons that take the flow forward, in order: the menu of activities, the
   button under the slides, the one under the examples, the one under the
   reminder, the next question, the sheet's check, and the arrows of the slides
   and the examples. The first visible one is the one the walk clicks. */
const ADVANCE = [
  '#activitiesMenu .btn-activity',
  '#introContinue',
  '#realContinue',
  '#reminderNext',
  '#btnNext',
  '#btnCheck',
  '#introNext',
  '#realNext',
];

/* Runs the flow of one tool and checks the bars in every state it reaches. */
async function checkTool(browser, base, tool) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const states = [];
  try {
    await page.goto(`${base}/tools/${tool}/index.html`, { waitUntil: 'load' });
    /* The page is ready when its flow has drawn something: the activity block, or a screen of
       its own that is on. The comma exercise (fractions-decimal-point) has no explanation, so it
       opens its practice screen at once and #activity stays empty. */
    await page.waitForFunction(() => Array.from(document.querySelectorAll('#activity, section[data-body]'))
      .some(el => el.getClientRects().length > 0), null, { timeout: NAV_TIMEOUT });
    for (let step = 0; step < MAX_STEPS; step += 1) {
      /* The page settles before it is measured: a click changes the screen and the
         chrome shows or hides the bars right after it. */
      await page.waitForTimeout(SETTLE);
      const bars = await readBars(page);
      states.push({ step, bars });
      /* The rule of the gate: one bar on screen, never two. */
      const shown = bars.filter(bar => bar.visible);
      assert.ok(shown.length <= 1,
        `${tool}: ${shown.length} progress bars on screen (${shown.map(bar => bar.id).join(', ')}) — ` +
        'only one bar per screen');
      /* The chrome places every bar in its row under the header. */
      for (const bar of bars) {
        assert.ok(bar.placed, `${tool}: the progress bar "${bar.id}" is not in a row under the header`);
      }
      /* The walk goes on with the first button that takes the flow forward. */
      let clicked = false;
      for (const selector of ADVANCE) {
        if (!(await visible(page, selector))) continue;
        if (!(await enabled(page, selector))) continue;
        await page.locator(selector).first().click({ timeout: NAV_TIMEOUT });
        clicked = true;
        break;
      }
      if (!clicked) break;
    }
    assert.deepEqual(errors, [], `${tool}: the page raised errors while the flow ran`);
  } finally {
    await context.close();
  }
  return states;
}

async function main() {
  const only = process.argv.slice(2);
  const tools = flowTools().filter(tool => !only.length || only.includes(tool));
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  let failed = 0;
  let withBar = 0;
  try {
    const queue = tools.slice();
    await Promise.all(Array.from({ length: WORKERS }, async () => {
      for (let tool = queue.shift(); tool; tool = queue.shift()) {
        try {
          const states = await checkTool(browser, base, tool);
          const seen = states.map(state => state.bars.filter(bar => bar.visible).length);
          if (seen.some(count => count === 1)) withBar += 1;
          console.log(`ok   ${tool} (barras a la vez: ${seen.join(',') || 'ninguna pantalla alcanzada'})`);
        } catch (error) {
          failed += 1;
          console.log(`FAIL ${tool}\n     ${error.message.split('\n').join('\n     ')}`);
        }
      }
    }));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
  /* The gate is not blind: it has to see the bars of many tools, or it would pass
     because it measures nothing. The floor scales with the run: a whole sweep
     needs ten tools with a bar on screen, a filtered one needs half of them. */
  const floor = Math.max(1, Math.min(10, Math.floor(tools.length / 2)));
  assert.ok(withBar >= floor,
    `the gate saw a progress bar in only ${withBar} of ${tools.length} tools: it is not measuring the bars`);
  console.log(`\n${tools.length - failed} of ${tools.length} passed · ${withBar} tools con una barra a la vez`);
  if (failed > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
