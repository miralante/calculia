'use strict';

/* Body contains the screen (doc/es/diseno.md §3.6, doc/en/design.md §3.6).
   Every visible screen of an activity keeps ALL its content inside its .screen-body:
   nothing visible sits outside the body, nothing of the body sticks out of its box or
   gets cut by a clipping ancestor, and the page never scrolls sideways.
   The reference is the «naturales» slide of tools/los-numeros: its number line, its cards
   and its buttons are all whole. «De uno en uno» in tools/count-numbers broke the rule:
   its number line ran past both edges of its frame, and nothing checked it.

   How it works: for every activity page it walks the buttons of the visible screen (two
   levels: a menu option, then a button of the screen it opens), so the states of the game
   are measured, not only the first one. Every state is measured at 320, 375, 768 and
   1280 px. The walk runs once per page at 375 px and resizes the same page for the other
   widths, so each state is measured at the four widths. A round drawn at random shows a different
   first question each time, so the activities of EVERY_QUESTION are also opened question by question.

   Run with: npm run test:body
   Use --route=tools/<slug>/ to check one page. Like action-row-smoke.js, it serves the
   static files itself, with no preview server. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
const { CACHE_CONTROL, installClock, settle } = require('./page-clock.js');

const ROOT = path.resolve(__dirname, '..', '..');
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
const WIDTHS = [320, 375, 768, 1280];
/* Buttons the walk never presses: they leave the activity, change the settings or step through a
   gallery (the gallery's own cards are checked at load, and the walk would only repeat them). */
const SKIP_LABEL = /salir|exit|volver|back|anterior|previous|ajustes|settings|ver otra vez|start over|empezar otra vez|siguiente|next/i;
/* How far the walk goes: first-level buttons, and second-level buttons from each first-level state. */
const MAX_FIRST = 5;
const MAX_SECOND = 2;
/* A whole-suite run must find at least this many pages with a body; fewer means the scan missed pages. */
const MIN_PAGES = 60;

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

/* Pages that show an activity only with a parameter: without it they send the person to the home
   page (math-tables reads ?op=…), so each variant is measured on its own. */
const QUERY_VARIANTS = {
  'math-tables': ['?op=add', '?op=multiply', '?op=subtract', '?op=divide'],
};

/* Every activity page (data-suite-kind="activity", or a page with a .screen-body section in its own
   HTML: menus and hubs), with its query variants. Activity screens built by activity-flow.js are not
   in the static HTML, so the activity kind is what finds them. */
function activityRoutes() {
  const toolsDir = path.join(ROOT, 'tools');
  return fs.readdirSync(toolsDir).sort()
    .filter(slug => {
      const file = path.join(toolsDir, slug, 'index.html');
      if (!fs.existsSync(file)) return false;
      const html = fs.readFileSync(file, 'utf8');
      return /data-suite-kind="activity"/.test(html) || /screen-body/.test(html);
    })
    .flatMap(slug => (QUERY_VARIANTS[slug] || ['']).map(query => '/tools/' + slug + '/' + query));
}

async function newPage(browser) {
  const context = await browser.newContext({ locale: 'es-ES' });
  await context.addInitScript(() => {
    try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
  });
  await installClock(context);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  return { context, page, errors };
}

/* Runs in the page. Marks the candidate buttons of the visible screens (the walk clicks them by
   index) and returns their labels. */
function candidates(skipSource) {
  const skip = new RegExp(skipSource, 'i');
  const visible = el => {
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      const cs = getComputedStyle(node);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  document.querySelectorAll('[data-body-check]').forEach(el => el.removeAttribute('data-body-check'));
  const labels = [];
  document.querySelectorAll('section.screen-body button').forEach(btn => {
    if (btn.disabled || !visible(btn)) return;
    const label = (btn.textContent || btn.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
    if (!label || skip.test(label)) return;
    btn.setAttribute('data-body-check', String(labels.length));
    labels.push(label);
  });
  return labels;
}

/* Runs in the page. Returns what is wrong with the visible screens at the current width. */
function measure() {
  const TOLERANCE = 2; /* px: a child that touches the edge of its body or of its frame. */
  const problems = [];
  const visible = el => {
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      const cs = getComputedStyle(node);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  /* What the problem is called in the report: the tag, id, class and, when it has one, its text. */
  const describe = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '') +
    (hasOwnText(el) || el.matches('button') ? ' «' + el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '»' : '');
  const hasOwnText = el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  const isContent = el => el.matches('button,a,img,svg,input,select,textarea') || hasOwnText(el);

  /* The box of the part of an element that can be seen. A drawing may cut its own lines with a
     clip-path (the hatching of an area runs past the figure on purpose): getBoundingClientRect
     ignores it, so the box is cut here with the box of the clip shape. Null when nothing is left. */
  const shownBox = el => {
    const r = el.getBoundingClientRect();
    const box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    for (let node = el; node instanceof SVGElement; node = node.parentElement) {
      const id = /^url\("?#([^")]+)"?\)$/.exec(getComputedStyle(node).clipPath);
      const shape = id && document.getElementById(id[1]) && document.getElementById(id[1]).firstElementChild;
      if (!shape || !node.getScreenCTM) continue;
      const b = shape.getBBox();
      const m = node.getScreenCTM();
      const corners = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]
        .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
      box.left = Math.max(box.left, Math.min(...corners.map(c => c.x)));
      box.right = Math.min(box.right, Math.max(...corners.map(c => c.x)));
      box.top = Math.max(box.top, Math.min(...corners.map(c => c.y)));
      box.bottom = Math.min(box.bottom, Math.max(...corners.map(c => c.y)));
    }
    return box.left < box.right && box.top < box.bottom ? box : null;
  };

  const main = document.querySelector('main');
  const bodies = [...document.querySelectorAll('section.screen-body')].filter(visible);

  /* 1. Visible content of the page that is not inside a body. */
  if (main) {
    main.querySelectorAll('*').forEach(el => {
      if (el.closest('.screen-body') || el.closest('.hidden')) return;
      if (!isContent(el) || !visible(el)) return;
      problems.push('fuera del body: ' + describe(el));
    });
  }

  /* 2. Every visible piece of a body is inside the body's box and is not cut by a clipping ancestor. */
  bodies.forEach(body => {
    const box = body.getBoundingClientRect();
    body.querySelectorAll('*').forEach(el => {
      if (!visible(el)) return;
      const r = shownBox(el);
      if (!r) return;
      if (r.left < box.left - TOLERANCE || r.right > box.right + TOLERANCE) {
        problems.push(describe(body) + ' › ' + describe(el) + ' sale del body en horizontal');
        return;
      }
      for (let anc = el.parentElement; anc && anc !== body.parentElement; anc = anc.parentElement) {
        const cs = getComputedStyle(anc);
        if (!/hidden|clip/.test(cs.overflowX) && !/hidden|clip/.test(cs.overflowY)) continue;
        const ar = anc.getBoundingClientRect();
        if (r.left < ar.left - TOLERANCE || r.right > ar.right + TOLERANCE ||
            r.top < ar.top - TOLERANCE || r.bottom > ar.bottom + TOLERANCE) {
          problems.push(describe(body) + ' › ' + describe(el) + ' cortado por ' + describe(anc));
        }
        break;
      }
    });
  });

  /* 3. The page never scrolls sideways. */
  if (document.documentElement.scrollWidth > window.innerWidth + TOLERANCE) {
    problems.push('desplazamiento horizontal de la página: ' + document.documentElement.scrollWidth + ' px en ' + window.innerWidth);
  }
  return [...new Set(problems)];
}

async function setWidth(page, width) {
  await page.setViewportSize({ width, height: 800 });
  await settle(page, 60);
}

/* Measures the state the page is in, at every width. Returns each problem with the widths it shows at.
   The pointer is moved off the page first: a hover effect (a coin that grows on hover) is not the
   state of the screen, and the button that was just pressed would otherwise be measured hovered. */
async function measureAllWidths(page) {
  await page.mouse.move(0, 0);
  const byProblem = new Map();
  for (const width of WIDTHS) {
    await setWidth(page, width);
    for (const problem of await page.evaluate(measure)) {
      if (!byProblem.has(problem)) byProblem.set(problem, []);
      byProblem.get(problem).push(width);
    }
  }
  await setWidth(page, 375);
  return byProblem;
}

async function pressCandidate(page, index) {
  await page.locator(`[data-body-check="${index}"]`).first().click({ timeout: 2000 }).catch(() => null);
  await settle(page, 120);
}

/* Walks one page and returns its findings: a list of { route, state, problem, widths }. */
async function walkPage(browser, base, route) {
  const findings = [];
  const seen = new Set();
  let states = 0;
  const { context, page, errors } = await newPage(browser);
  const skipSource = SKIP_LABEL.source;
  try {
    await setWidth(page, 375);

    let landed = null;
    /* Loads the page and presses the given candidates in order; returns the labels on screen. */
    async function visit(trail) {
      await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      await page.waitForLoadState('load').catch(() => null);
      landed = new URL(page.url()).pathname;
      try {
        for (const index of trail) {
          await page.evaluate(candidates, skipSource);
          await pressCandidate(page, index);
        }
        return await page.evaluate(candidates, skipSource);
      } catch (error) {
        /* A press that navigates away (a link, a redirect) leaves no screen of this page to measure. */
        if (/Execution context was destroyed|navigation/i.test(error.message)) return [];
        throw error;
      }
    }

    /* Measures a state once: the same screen and buttons are not measured twice. */
    async function measureState(trail, labels) {
      /* The state is what is on screen: the visible screens, their text and their buttons. */
      const signature = await page.evaluate(labelsText => {
        const shown = [...document.querySelectorAll('section.screen-body')]
          .filter(s => !s.classList.contains('hidden') && getComputedStyle(s).display !== 'none');
        const text = shown.map(s => s.textContent).join(' ').replace(/\s+/g, ' ').trim();
        return shown.map(s => s.id).join(',') + '|' + labelsText + '|' + text;
      }, labels.join('|'));
      if (seen.has(signature)) return;
      seen.add(signature);
      states += 1;
      const state = trail.length ? 'tras el botón ' + trail.join('-') : 'al cargar';
      for (const [problem, widths] of await measureAllWidths(page)) {
        findings.push({ route, state, problem, widths });
      }
    }

    const rootLabels = await visit([]);
    /* A page that sends the person elsewhere is not measured: it would measure the other page. */
    if (landed !== new URL(base + route).pathname) {
      findings.push({ route, state: 'al cargar', problem: 'redirige a ' + landed + ' en vez de mostrar la pantalla', widths: [375] });
      return { states, findings };
    }
    await measureState([], rootLabels);
    for (let i = 0; i < Math.min(MAX_FIRST, rootLabels.length); i++) {
      const firstLabels = await visit([i]);
      await measureState([i], firstLabels);
      for (let j = 0; j < Math.min(MAX_SECOND, firstLabels.length); j++) {
        const secondLabels = await visit([i, j]);
        await measureState([i, j], secondLabels);
      }
    }
    errors.forEach(error => findings.push({ route, state: 'al cargar', problem: 'error de página: ' + error, widths: [375] }));
  } finally {
    await context.close();
  }
  return { states, findings };
}

/* Activities whose round draws its questions at random and whose questions carry a drawing. The walk
   only meets the question that chance puts first, so here every question is opened on its own. */
const EVERY_QUESTION = { shapes: 'shapesModel' };

/* The questions of one activity are shared out in this many parts, so that they are measured at the same time. */
const PARTS = 4;

/* Opens every question of an activity of EVERY_QUESTION (one part of them), one by one, and measures
   it at every width. */
async function walkQuestions(browser, base, slug, part) {
  const route = '/tools/' + slug + '/';
  const model = EVERY_QUESTION[slug];
  const findings = [];
  let states = 0;
  const { context, page, errors } = await newPage(browser);
  try {
    await setWidth(page, 375);
    await page.goto(base + route, { waitUntil: 'load' });
    /* `start` is the menu entry with no slides in front of its test: every question is opened from it. */
    const { start, ids } = await page.evaluate(name => {
      const sheets = App[name].SHEETS;
      return {
        start: sheets.findIndex(sheet => !sheet.noTest && !sheet.intro),
        ids: sheets.flatMap(sheet => (sheet.levels || []).flatMap(level => level.questions.map(q => q.id))),
      };
    }, model);
    for (const id of ids.filter((_, index) => index % PARTS === part)) {
      await page.goto(base + route, { waitUntil: 'load' });
      /* A round has ten questions: here, ten times the same one. */
      await page.evaluate(([name, questionId]) => {
        const all = App[name].SHEETS.flatMap(sheet => (sheet.levels || []).flatMap(level => level.questions));
        const wanted = all.find(question => question.id === questionId);
        const draw = App.shuffle.draw;
        App.shuffle.draw = (battery, n) => (battery.some(item => all.includes(item)) ? Array(n).fill(wanted) : draw(battery, n));
      }, [model, id]);
      await page.evaluate(candidates, SKIP_LABEL.source);
      await pressCandidate(page, start);
      await page.locator('#screenTest').waitFor({ state: 'visible', timeout: 5000 });
      states += 1;
      for (const [problem, widths] of await measureAllWidths(page)) {
        findings.push({ route, state: 'pregunta ' + id, problem, widths });
      }
    }
    errors.forEach(error => findings.push({ route, state: 'preguntas', problem: 'error de página: ' + error, widths: [375] }));
    if (!states) findings.push({ route, state: 'preguntas', problem: 'no se ha encontrado ninguna pregunta', widths: [375] });
  } finally {
    await context.close();
  }
  return { states, findings };
}

/* The measure itself, on a page made for it: a line that a clip-path keeps inside the drawing is
   fine; the same line without it, or with a clip shape that is too big, is not. */
async function checkMeasure(browser) {
  const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
  const drawing = (clip, use) => '<main><section class="screen-body" style="width:200px;margin:0 auto">' +
    '<svg viewBox="0 0 100 100" width="100" height="100" style="overflow:hidden;display:block">' +
    `<defs><clipPath id="c"><rect x="10" y="10" width="${clip}" height="80"/></clipPath></defs>` +
    `<g ${use ? 'clip-path="url(#c)"' : ''}><line x1="0" y1="0" x2="300" y2="90" stroke="#000"/></g></svg></section></main>`;
  try {
    for (const [name, html, expected] of [
      ['a clipped line', drawing(80, true), false],
      ['a line with no clip', drawing(80, false), true],
      ['a clip shape that is too big', drawing(280, true), true],
    ]) {
      await page.setContent(html);
      const problems = await page.evaluate(measure);
      assert.equal(problems.length > 0, expected, `${name}: ${JSON.stringify(problems)}`);
    }
  } finally {
    await page.close();
  }
}

async function main() {
  const only = (process.argv.find(arg => arg.startsWith('--route=')) || '').slice('--route='.length);
  const routes = only ? ['/' + only.replace(/^\/+/, '').replace(/^([^?]*?)\/?(\?|$)/, '$1/$2')] : activityRoutes();
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  let pagesWithBody = 0;
  let totalStates = 0;
  const lines = [];
  const report = (states, findings) => {
    totalStates += states;
    for (const f of findings) lines.push(`${f.route} (${f.state}), ${f.widths.join(', ')} px: ${f.problem}`);
  };
  try {
    await checkMeasure(browser);
    /* Several pages at a time (BODY_WORKERS, 4 by default), each in its own context. */
    const queue = [...routes];
    const parts = Object.keys(EVERY_QUESTION).filter(slug => routes.includes('/tools/' + slug + '/'))
      .flatMap(slug => Array.from({ length: PARTS }, (_, part) => [slug, part]));
    await Promise.all(Array.from({ length: Number(process.env.BODY_WORKERS || 4) }, async () => {
      for (let route = queue.shift(); route; route = queue.shift()) {
        const { states, findings } = await walkPage(browser, base, route);
        if (states > 0) pagesWithBody += 1;
        report(states, findings);
      }
      for (let job = parts.shift(); job; job = parts.shift()) {
        const { states, findings } = await walkQuestions(browser, base, ...job);
        report(states, findings);
      }
    }));
    lines.sort();
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
  console.log(`     (${routes.length} pages scanned, ${totalStates} states measured at ${WIDTHS.join(', ')} px)`);
  let failed = 0;
  try {
    if (!only) assert.ok(pagesWithBody >= MIN_PAGES, `only ${pagesWithBody} pages with a body, expected at least ${MIN_PAGES}`);
    assert.deepEqual(lines, [], 'every visible screen keeps all its content inside its body');
    console.log('ok   every visible screen keeps all its content inside its body');
  } catch (error) {
    failed += 1;
    console.log(`FAIL every visible screen keeps all its content inside its body\n     ${error.message.split('\n').join('\n     ')}`);
  }
  console.log(`\n${1 - failed} of 1 passed`);
  if (failed > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
