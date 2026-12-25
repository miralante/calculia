'use strict';

/* Static test for tools/venn ("Diagramas de Ben"). No browser: it reads the
   activity's own files and checks the data, the geometry of the diagram and the
   wiring that the browser test (tests/venn.spec.js) would otherwise be the only
   guard for.
   Run with: npm run test:venn */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOL = path.join(ROOT, 'tools', 'venn');
const FILES = ['index.html', 'app.js', 'data.js', 'strings.es.js', 'strings.en.js', 'styles.css'];
const REGIONS = ['a', 'ab', 'b', 'out'];

function read(file) {
  return fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
}

/* The strings run in a sandbox with a stub of App.i18n, as the browser evaluates them. */
function loadStrings() {
  const bundles = { es: {}, en: {} };
  const sandbox = {
    App: {
      i18n: {
        register(dict, locale) {
          if (typeof locale === 'string') Object.assign(bundles[locale], dict);
        },
      },
    },
  };
  vm.createContext(sandbox);
  for (const file of ['strings.es.js', 'strings.en.js']) {
    vm.runInContext(read(path.join(TOOL, file)), sandbox, { filename: file });
  }
  return bundles;
}

/* The data is a plain `var DATA = {...}` file: run it and read DATA back. */
function loadData() {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(`${read(path.join(TOOL, 'data.js'))}\nthis.DATA = DATA;`, sandbox, { filename: 'data.js' });
  return sandbox.DATA;
}

/* The slot spots are a literal in app.js: evaluate that literal alone. */
function loadSlots(app) {
  const match = app.match(/var SLOTS = (\{[\s\S]*?\n {2}\});/);
  assert.ok(match, 'app.js declares SLOTS');
  return vm.runInNewContext(`(${match[1]})`);
}

const { es, en } = loadStrings();
const DATA = loadData();
const app = read(path.join(TOOL, 'app.js'));
const landing = read(path.join(ROOT, 'index.html'));
const sw = read(path.join(ROOT, 'sw.js'));
const SLOTS = loadSlots(app);

/* The region of an object in a pair of rules, as app.js computes it. */
function regionOf(pair, obj) {
  const inA = obj[pair.a] === true;
  const inB = obj[pair.b] === true;
  if (inA && inB) return 'ab';
  if (inA) return 'a';
  if (inB) return 'b';
  return 'out';
}

const checks = [];
const check = (name, fn) => checks.push({ name, fn });

check('every file of the activity exists and is cached by the service worker', () => {
  for (const file of FILES) {
    assert.ok(fs.existsSync(path.join(TOOL, file)), `tools/venn/${file} exists`);
  }
  for (const file of FILES.filter(f => f !== 'index.html')) {
    assert.ok(sw.includes(`'./tools/venn/${file}'`), `sw.js caches ./tools/venn/${file}`);
  }
});

check('the landing card has no «Demo» badge', () => {
  const card = landing.match(/<a href="tools\/venn\/"[\s\S]*?<\/a>/);
  assert.ok(card, 'the landing has a card for tools/venn/');
  assert.doesNotMatch(card[0], /demo-badge/);
});

check('the objects have unique ids, an SVG picture, a theme and a flag for every rule they follow', () => {
  const ids = DATA.objects.map(o => o.id);
  assert.equal(new Set(ids).size, ids.length, 'object ids are unique');
  for (const obj of DATA.objects) {
    assert.ok(/^<svg viewBox="0 0 100 100"/.test(obj.pic), `${obj.id} has an SVG picture`);
    assert.ok(typeof obj.theme === 'string' && obj.theme.length > 0, `${obj.id} has a theme`);
    for (const key of Object.keys(obj)) {
      if (['id', 'pic', 'theme'].includes(key)) continue;
      assert.equal(obj[key], true, `${obj.id}.${key} is true when present`);
    }
  }
});

check('the objects come from at least five themes, with at least three objects each', () => {
  const count = {};
  for (const obj of DATA.objects) count[obj.theme] = (count[obj.theme] || 0) + 1;
  const themes = Object.keys(count);
  assert.ok(themes.length >= 5, `${themes.length} themes`);
  for (const theme of themes) assert.ok(count[theme] >= 3, `theme ${theme} has ${count[theme]} objects`);
});

check('every pair draws from known rules and has enough objects in each region', () => {
  const rules = ['fruit', 'animal', 'red', 'yellow', 'flies'];
  for (const pair of DATA.pairs) {
    assert.ok(rules.includes(pair.a) && rules.includes(pair.b), `${pair.a}/${pair.b} are known rules`);
    assert.notEqual(pair.a, pair.b, 'a pair has two different rules');
    for (const region of REGIONS) {
      const count = DATA.objects.filter(o => regionOf(pair, o) === region).length;
      assert.ok(count >= DATA.quota[region], `${pair.a}/${pair.b} region ${region} has ${count} objects`);
    }
  }
});

check('the explanation keeps each example object in its region', () => {
  for (const region of REGIONS) {
    assert.equal(DATA.example[region].length, 2, `region ${region} has two examples`);
    for (const id of DATA.example[region]) {
      const obj = DATA.objects.find(o => o.id === id);
      assert.ok(obj, `${id} is an object`);
      assert.equal(regionOf(DATA.sets, obj), region, `${id} is in ${region}`);
    }
  }
});

check('the spots keep the buttons inside the circles, and apart from each other', () => {
  const A = [150, 120];
  const B = [250, 120];
  const R = 100;
  const HALF = 26;
  const BOX = [400, 280];
  const dist = (p, c) => Math.hypot(p[0] - c[0], p[1] - c[1]);
  const all = [];
  for (const region of REGIONS) {
    assert.equal(SLOTS[region].length, 2, `region ${region} has two spots`);
    for (const p of SLOTS[region]) {
      const inA = dist(p, A) < R;
      const inB = dist(p, B) < R;
      const got = inA && inB ? 'ab' : inA ? 'a' : inB ? 'b' : 'out';
      assert.equal(got, region, `spot ${p} is in ${region}`);
      const clearance = Math.min(Math.abs(dist(p, A) - R), Math.abs(dist(p, B) - R)) - HALF;
      assert.ok(clearance >= 6, `spot ${p} clears the border by ${clearance.toFixed(1)}`);
      assert.ok(p[0] - HALF >= 0 && p[0] + HALF <= BOX[0] && p[1] - HALF >= 0 && p[1] + HALF <= BOX[1], `spot ${p} is in the box`);
      all.push(p);
    }
  }
  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const gap = dist(all[i], all[j]) - 2 * HALF;
      assert.ok(gap >= 10, `spots ${all[i]} and ${all[j]} are ${gap.toFixed(1)} apart`);
    }
  }
});

check('the two locales have the same keys for the objects, rules and sentences', () => {
  for (const group of ['obj', 'rule', 'pos', 'neg', 'concept', 'mode', 'region', 'game', 'grid', 'tag']) {
    assert.deepEqual(Object.keys(es[group]).sort(), Object.keys(en[group]).sort(), `${group} keys`);
  }
  for (const obj of DATA.objects) {
    assert.ok(es.obj[obj.id], `es has the name of ${obj.id}`);
    assert.ok(en.obj[obj.id], `en has the name of ${obj.id}`);
  }
});

check('every rule of the data has its words in both locales', () => {
  const rules = new Set([...DATA.pairs.flatMap(p => [p.a, p.b]), DATA.sets.a, DATA.sets.b]);
  for (const rule of rules) {
    for (const [locale, bundle] of [['es', es], ['en', en]]) {
      assert.ok(bundle.rule[rule], `${locale} rule.${rule}`);
      assert.ok(bundle.pos[rule], `${locale} pos.${rule}`);
      assert.ok(bundle.neg[rule], `${locale} neg.${rule}`);
    }
  }
});

check('the explanation texts are at most three sentences each (product.md §7)', () => {
  for (const [locale, bundle] of [['es', es], ['en', en]]) {
    for (const [id, concept] of Object.entries(bundle.concept)) {
      const sentences = concept.text.split(/[.!?](?:\s|$)/).filter(s => s.trim()).length;
      assert.ok(sentences <= 3, `${locale} concept.${id} has ${sentences} sentences`);
    }
  }
});

check('the test has ten objects: the quota of the four regions adds up to ten', () => {
  const total = REGIONS.reduce((sum, region) => sum + DATA.quota[region], 0);
  assert.equal(total, 10, `the quota adds up to ${total}`);
  assert.match(app, /var ROUND = 10;/);
});

let failed = 0;
for (const { name, fn } of checks) {
  try {
    fn();
    console.log(`  ok  ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`  FAIL ${name}\n       ${error.message.split('\n')[0]}`);
  }
}
console.log(failed ? `\n${failed} of ${checks.length} checks failed` : `\nOK (${checks.length} checks)`);
process.exit(failed ? 1 : 0);
