'use strict';

/* Static test for the four number activities that moved from a practice game to the ten-question
   options test: tools/divisibility-test, tools/divisors, tools/multiples and tools/prime-composite.
   No browser. The app.js of each activity runs in a sandbox with a stub of App; its setup() call is
   captured, and the round is generated many times to check the questions themselves:
   - ten questions, four options, exactly one right, and the right one obeys the rule of the activity;
   - every text key the code reads exists in both locales, and no {placeholder} is left unfilled;
   - the test is wired as an options test with socratic feedback, and no practice is left.
   Run with: npm run test:divisors-family */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOLS = ['divisibility-test', 'divisors', 'multiples', 'prime-composite'];
const DRAWS = 200;

function read(file) {
  return fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
}

/* The strings of one activity, as the browser registers them (es and en). */
function loadStrings(tool) {
  const bundles = { es: {}, en: {} };
  const sandbox = {
    App: { i18n: { register(dict, locale) { if (typeof locale === 'string') Object.assign(bundles[locale], dict); } } },
  };
  vm.createContext(sandbox);
  for (const locale of ['es', 'en']) {
    vm.runInContext(read(path.join(ROOT, 'tools', tool, `strings.${locale}.js`)), sandbox, { filename: `strings.${locale}.js` });
  }
  return bundles;
}

/* A dotted key into a nested bundle, as App.i18n.t reads it. */
function lookup(bundle, key) {
  return key.split('.').reduce((node, part) => (node && node[part] !== undefined ? node[part] : undefined), bundle);
}

/* App.i18n.t with its parameters: the form of the plural that params.count asks for, and each {name} filled. */
function translate(bundle, key, params = {}) {
  let text = lookup(bundle, key);
  if (text && typeof text === 'object' && 'count' in params) text = params.count === 1 ? text.one : text.other;
  if (typeof text !== 'string') return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* Runs the activity's app.js with a stub of App and returns the config it passes to setup(). */
function captureConfig(tool, bundle) {
  const data = {};
  vm.createContext(data);
  vm.runInContext(`${read(path.join(ROOT, 'tools', tool, 'data.js'))}\nthis.DATA = DATA;`, data, { filename: 'data.js' });
  let config = null;
  const sandbox = {
    DATA: data.DATA,
    document: { addEventListener() {} },
    App: {
      utils: {
        $: () => null,
        shuffle,
      },
      i18n: { t: (key, params) => translate(bundle, key, params) },
      activityFlow: {
        setup(cfg) { config = cfg; },
      },
    },
  };
  vm.createContext(sandbox);
  vm.runInContext(read(path.join(ROOT, 'tools', tool, 'app.js')), sandbox, { filename: 'app.js' });
  assert.ok(config, `${tool}: app.js calls App.activityFlow.setup`);
  return config;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d += 1) if (n % d === 0) return false;
  return true;
}

/* Rule of each activity: given the prompt text (es) and an answer, is it right? */
const RULES = {
  divisors(prompt, right, options) {
    const a = Number(prompt.match(/(\d+)/)[1]);
    return options.map((b) => ({ value: b, ok: a % b === 0 && b > 1 && b < a }));
  },
  multiples(prompt, right, options) {
    const d = Number(prompt.match(/(\d+)/)[1]);
    return options.map((n) => ({ value: n, ok: n % d === 0 }));
  },
  'divisibility-test'(prompt, right, options) {
    const d = Number(prompt.match(/(\d+)/)[1]);
    return options.map((n) => ({ value: n, ok: n % d === 0 }));
  },
  'prime-composite'(prompt, right, options) {
    const wantPrime = /primo/i.test(prompt);
    return options.map((n) => ({ value: n, ok: wantPrime ? isPrime(n) : (n > 3 && !isPrime(n)) }));
  },
};

/* Every t('key') call in app.js, with its key, must exist in both locales. */
function keysUsed(tool) {
  const src = read(path.join(ROOT, 'tools', tool, 'app.js'));
  const keys = new Set();
  for (const m of src.matchAll(/\bt\('([^']+)'\)/g)) keys.add(m[1]);
  return [...keys];
}

for (const tool of TOOLS) {
  const { es, en } = loadStrings(tool);
  const src = read(path.join(ROOT, 'tools', tool, 'app.js'));

  /* No practice is left: the test is the only activity mode. */
  assert.ok(!/practice|PRACTICE|ownTest|pairedPractice|startPractice/.test(src), `${tool}: no practice code left`);

  /* Keys exist in both locales, for the keys the code reads literally. */
  for (const key of keysUsed(tool)) {
    assert.notEqual(lookup(es, key), undefined, `${tool}: es has "${key}"`);
    assert.notEqual(lookup(en, key), undefined, `${tool}: en has "${key}"`);
  }
  /* The rule texts that the code builds from a number. */
  if (tool === 'divisibility-test') {
    for (const d of [2, 3, 5, 10]) {
      assert.notEqual(lookup(es, `ui.ruleCard${d}`), undefined, `${tool}: es has ui.ruleCard${d}`);
      assert.notEqual(lookup(en, `ui.ruleCard${d}`), undefined, `${tool}: en has ui.ruleCard${d}`);
    }
  }

  const config = captureConfig(tool, es);
  assert.equal(config.test, 'options', `${tool}: test is the options test`);
  assert.equal(config.socratic, true, `${tool}: socratic feedback`);
  assert.equal(config.pairedTest, true, `${tool}: the test sits beside the explanation`);
  assert.equal(config.ownTest, undefined, `${tool}: no own practice`);
  assert.equal(config.pairedPractice, undefined, `${tool}: no paired practice`);

  for (let draw = 0; draw < DRAWS; draw += 1) {
    const types = config.buildRound({}, null);
    assert.equal(types.length, 10, `${tool}: a round has ten questions`);
    types.forEach((type, index) => {
      const q = config.makeQuestion(type, index, {});
      const where = `${tool} question ${index + 1}`;
      assert.ok(q.prompt && typeof q.prompt === 'string', `${where}: has a prompt`);
      assert.ok(q.hint && typeof q.hint === 'string', `${where}: has a hint`);
      assert.ok(q.explanation || q.explanationHtml, `${where}: has an explanation`);
      assert.equal(q.options.length, 4, `${where}: four options`);
      const texts = q.options.map((o) => o.html);
      assert.equal(new Set(texts).size, 4, `${where}: four different answers`);
      const right = q.options.filter((o) => o.correct);
      assert.equal(right.length, 1, `${where}: exactly one right answer`);
      for (const text of [q.prompt, q.hint, q.explanation || '', q.explanationHtml || '']) {
        assert.ok(!/\{\w+\}/.test(text), `${where}: no placeholder left in "${text.slice(0, 60)}"`);
      }
      const verdict = RULES[tool](q.prompt, right[0].html, q.options.map((o) => Number(o.html)));
      for (const v of verdict) {
        const option = q.options.find((o) => Number(o.html) === v.value);
        assert.equal(option.correct, v.ok, `${where}: "${v.value}" ${option.correct ? 'is marked right' : 'is marked wrong'} but the rule says ${v.ok}`);
      }
    });
  }
  console.log(`ok   ${tool}: ${DRAWS} rounds of ten questions, one right answer each, rules and texts checked`);
}

console.log(`\nAll ${TOOLS.length} activities passed.`);
