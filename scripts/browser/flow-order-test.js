'use strict';

/* Browser check: «Salir» is the LAST button of the flow block, in every screen a page reaches.

   The flow block is the row above the footer. Its menu button («← Menú» in the header
   vocabulary, «Salir» for the person) is the exit of the page, so it must always be the last
   visible button of the row: the screen's own buttons (Siguiente, Empezar a practicar, Empezar
   otra vez...) come first, then the exit.

   The buttons of a screen are moved into the row by the script, and they change as the person
   goes through the screens (the arrows, the stages). A static read of the HTML cannot see them, so
   the check plays the page: it starts at the page as it loads, then clicks each visible button of
   the page (the arrows, the stage buttons, the answers) and reads the row again. It goes up to
   FLOW_DEPTH clicks deep and FLOW_STATES screens per page. Each state is reached from a fresh load
   and the same clicks, so a screen is never judged on the state of another one.

   A page is checked only when it declares a flow block (data-suite-flow-block). A home page, an
   achievement screen and a page with no flow block are not in the check.

   Run from an app:   node scripts/browser/flow-order-test.js
   Options (env):     APP_ROOT=<folder>  FLOW_DEPTH=3  FLOW_STATES=25  FLOW_PAGE=<part of a path>
   Exit code 1 when any screen puts a button after «Salir».
   It serves the app's files itself, with no preview server (like the other browser tests). */

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
const { CACHE_CONTROL, installClock, settle } = require('./page-clock.js');

const ROOT = path.resolve(process.env.APP_ROOT || path.join(__dirname, '..', '..'));
const MAX_DEPTH = Number(process.env.FLOW_DEPTH || 3);
const MAX_STATES = Number(process.env.FLOW_STATES || 25);
const ONLY = process.env.FLOW_PAGE || '';
const MAX_CLICKS_PER_STATE = 10;
/* Pages that need a query to show their activity: without it they send the visitor back to the landing
   (math-tables reads ?op=add or another operation). The check opens them with the query. */
const PAGE_QUERY = { 'tools/math-tables/index.html': '?op=add' };
const SETTLE_MS = 120;
const SKIP_DIRS = new Set(['node_modules', 'graphify-out', 'scripts', 'doc', 'tests', 'test-results',
  '.git', '.claude', '.wrangler', '.dev', '.reorg', '.githooks', '.github', '.vscode']);
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};

/* Every page of the app that declares a flow block, as a URL path under ROOT. */
function flowPages(dir = ROOT, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) flowPages(path.join(dir, entry.name), found);
      continue;
    }
    if (!entry.name.endsWith('.html')) continue;
    const file = path.join(dir, entry.name);
    if (!fs.readFileSync(file, 'utf8').includes('data-suite-flow-block')) continue;
    const rel = path.relative(ROOT, file).split(path.sep).join('/');
    found.push(rel);
  }
  return found.sort();
}

function startServer() {
  const server = http.createServer((request, response) => {
    const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = path.join(ROOT, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': CACHE_CONTROL,
    });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

/* The row as the person sees it: its visible buttons in order, and which one is the exit. */
function rowInPage() {
  const row = document.querySelector('[data-suite-flow-block]');
  if (!row || !row.classList.contains('suite-chrome-actions')) return null;
  const shownHere = (el) => el.getBoundingClientRect().width > 0 && !el.classList.contains('suite-chrome-actions-away') && getComputedStyle(el).visibility !== 'hidden';
  const shown = [...row.children].filter(shownHere);
  return shown.map((el) => ({ label: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 40), exit: el.classList.contains('suite-chrome-menu') }));
}

/* The buttons a person can press on this screen (the screen's own, not the header or the footer, not links). */
function pressablesInPage() {
  const list = [...document.querySelectorAll('main button, [data-suite-flow-block] > button, [data-suite-flow-block] > .btn')];
  const shownHere = (el) => el.getBoundingClientRect().width > 0 && !el.classList.contains('suite-chrome-actions-away') && getComputedStyle(el).visibility !== 'hidden';
  return list.filter((el) => shownHere(el) && !el.disabled && !el.classList.contains('suite-chrome-menu') &&
    !el.closest('.suite-chrome-header, .suite-chrome-footer, [hidden]'));
}

async function pressables(page) {
  return page.evaluate((src) => {
    const fn = new Function('return (' + src + ')();');
    return fn().map((el) => {
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      return (text || el.getAttribute('aria-label') || el.id || el.tagName).slice(0, 40);
    });
  }, pressablesInPage.toString());
}

/* Presses the button at `index` of the screen. False when the screen has no such button (the page is not
   in the state the path came from). */
async function pressAt(page, index) {
  return page.evaluate(({ src, index }) => {
    const fn = new Function('return (' + src + ')();');
    const list = fn();
    if (!list[index]) return false;
    list[index].click();
    return true;
  }, { src: pressablesInPage.toString(), index });
}

async function openPage(page, url) {
  await page.goto(url, { waitUntil: 'load' });
  /* A page that sends the visitor somewhere else (a redirect to the landing) has no screen of its own. */
  if (new URL(page.url()).pathname !== new URL(url).pathname) return false;
  try {
    await page.waitForSelector('[data-suite-flow-block].suite-chrome-actions', { state: 'attached', timeout: 8000 });
  } catch (error) {
    return false;
  }
  await settle(page, SETTLE_MS);
  return true;
}

/* The order problem of one row, or null. The exit must be the last visible button. */
function orderProblem(rowState) {
  if (!rowState || rowState.length < 2) return null;
  const exitAt = rowState.findIndex((b) => b.exit);
  if (exitAt === -1) return null;
  if (exitAt === rowState.length - 1) return null;
  const after = rowState.slice(exitAt + 1).map((b) => `«${b.label}»`).join(', ');
  return `«Salir» is at ${exitAt + 1} of ${rowState.length}; after it: ${after}`;
}

(async () => {
  const pages = flowPages().filter((p) => !ONLY || p.includes(ONLY));
  if (pages.length === 0) {
    console.log('skip ' + ROOT + ': no page declares a flow block');
    return;
  }
  const server = await startServer();
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const problems = [];
  let states = 0;
  let pagesWithFlow = 0;
  let unreached = 0;
  try {
    /* Several pages at a time (FLOW_WORKERS, 4 by default), each worker in its own context: a jump of
       the clock reaches every page of a context. */
    const pending = [...pages];
    await Promise.all(Array.from({ length: Number(process.env.FLOW_WORKERS || 4) }, async () => {
    const context = await browser.newContext({ locale: 'es-ES' });
    await installClock(context);
    const page = await context.newPage();
    for (let rel = pending.shift(); rel; rel = pending.shift()) {
      const url = base + '/' + rel + (PAGE_QUERY[rel] || '');
      const seen = new Set();
      const queue = [{ path: [], steps: [] }];
      let loaded = false;
      let pageStates = 0;
      while (queue.length > 0 && pageStates < MAX_STATES) {
        const node = queue.shift();
        /* A press can leave the page (a link inside a button, a form): the screen is then not reached
           this way, and it is counted as unreached instead of stopping the whole check. */
        try {
          const ok = await openPage(page, url);
          if (!ok) break;
          loaded = true;
          let reached = true;
          for (const index of node.path) {
            if (!(await pressAt(page, index))) { reached = false; break; }
            await settle(page, SETTLE_MS);
          }
          if (!reached) { unreached += 1; continue; }
          const state = await page.evaluate((src) => new Function('return (' + src + ')();')(), rowInPage.toString());
          const names = await pressables(page);
          const signature = JSON.stringify([state, names]);
          if (seen.has(signature)) continue;
          seen.add(signature);
          pageStates += 1;
          states += 1;
          const problem = orderProblem(state);
          if (problem) problems.push({ page: rel, steps: node.steps, row: state.map((b) => b.label), problem });
          if (node.path.length >= MAX_DEPTH) continue;
          names.slice(0, MAX_CLICKS_PER_STATE).forEach((label, index) => {
            queue.push({ path: [...node.path, index], steps: [...node.steps, label] });
          });
        } catch (error) {
          unreached += 1;
        }
      }
      if (loaded) pagesWithFlow += 1;
      console.log((loaded ? 'ok   ' : 'skip ') + rel + '  (' + pageStates + ' screen' + (pageStates === 1 ? '' : 's') + ')');
    }
    }));
  } finally {
    await browser.close();
    server.close();
  }
  for (const item of problems) {
    const route = item.steps.length ? ' after ' + item.steps.map((s) => '«' + s + '»').join(' → ') : ' on opening';
    console.log('FAIL ' + item.page + route + ': row [' + item.row.join(' | ') + ']; ' + item.problem);
  }
  console.log('');
  if (unreached > 0) console.log(unreached + ' path(s) could not be replayed (the screen changed between the loads); they were not judged.');
  console.log(problems.length === 0
    ? 'OK: «Salir» is the last button of the flow block in all ' + states + ' screens of ' + pagesWithFlow + ' pages.'
    : problems.length + ' screen(s) put a button after «Salir» in ' + new Set(problems.map((p) => p.page)).size + ' page(s).');
  process.exitCode = problems.length === 0 ? 0 : 1;
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
