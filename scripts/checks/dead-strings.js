#!/usr/bin/env node
/* Reports the text keys of the strings files that nothing uses.

   A key counts as used when the scripts and the page that load it name it: its index.html, the
   other scripts of its folder and the shared scripts that index.html loads. Named means:
     - quoted in full ('ui.next', data-i18n="ui.next");
     - by a parent ('pairCount' for pairCount.one, or 'explain.add' for everything under it);
     - by its first part, for a key built at run time: a literal with a dot ('level.' + id) or a
       literal joined with + ('hint' + suffix).
   So the check can miss a dead key, but it does not report a live one. A key written twice in the
   same object is reported too: the first one never shows.

     node scripts/checks/dead-strings.js           report per strings folder
     node scripts/checks/dead-strings.js --apply   removes them from both locales, with the
                                            comments that spoke only of them

   The shared core dictionary (assets/js/i18n.js) is not checked here. */
'use strict';

const fs = require('fs');
const path = require('path');
const { stringsDir } = require('./page-strings');

const ROOT = path.join(__dirname, '..', '..');
const APPLY = process.argv.includes('--apply');

/* ---- The strings file as a tree of properties, with their place in the text ---- */

/* The end of the string or the comment that starts at i, or i when nothing does. */
function skipLiteral(text, i) {
  if (text.startsWith('/*', i)) return text.indexOf('*/', i) + 2;
  if (text.startsWith('//', i)) return text.indexOf('\n', i);
  const quote = text[i];
  if (quote !== "'" && quote !== '"' && quote !== '`') return i;
  let j = i + 1;
  while (text[j] !== quote) j += text[j] === '\\' ? 2 : 1;
  return j + 1;
}

/* The object that opens at `open`: { props: [{ name, start, end, object }], comments, end }. */
function parseObject(text, open) {
  const props = [];
  const comments = [];
  let i = open + 1;
  for (;;) {
    while (/[\s,]/.test(text[i])) i += 1;
    if (text[i] === '}') return { props, comments, end: i + 1 };
    if (text.startsWith('/*', i) || text.startsWith('//', i)) {
      const end = skipLiteral(text, i);
      comments.push({ start: i, end });
      i = end;
      continue;
    }
    const start = i;
    const key = /^(?:(\w+)|'([^']+)'|"([^"]+)")\s*:\s*/.exec(text.slice(i, i + 200));
    if (!key) throw new Error('cannot read a key at: ' + text.slice(i, i + 60));
    i += key[0].length;
    let object = null;
    if (text[i] === '{') {
      object = parseObject(text, i);
      i = object.end;
    }
    for (let depth = 0; depth > 0 || (text[i] !== ',' && text[i] !== '}');) {
      const next = skipLiteral(text, i);
      if (next !== i) { i = next; continue; }
      if ('[{('.includes(text[i])) depth += 1;
      if (']})'.includes(text[i])) depth -= 1;
      i += 1;
    }
    /* The last property of an object has no comma: its end is where its value ends. */
    const end = text[i] === ',' ? i + 1 : text.slice(0, i).trimEnd().length;
    props.push({ name: key[1] || key[2] || key[3], start, end, object });
  }
}

function parseFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const open = text.indexOf('{', text.indexOf('App.i18n.register('));
  return { file, text, root: parseObject(text, open) };
}

/* Every leaf as { key, prop }, and the properties a later one of the same name overrides. */
function leaves(object, prefix, out) {
  object.props.forEach((prop, i) => {
    const key = prefix + prop.name;
    const overridden = object.props.some((other, j) => j > i && other.name === prop.name);
    if (overridden) out.push({ key, prop, overridden });
    else if (prop.object && prop.object.props.length) leaves(prop.object, key + '.', out);
    else out.push({ key, prop });
  });
  return out;
}

/* ---- What a page names ---- */

function sourceText(slug) {
  const dir = path.join(ROOT, 'tools', slug);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const files = new Set(fs.readdirSync(dir).filter((name) => name.endsWith('.js')).map((name) => path.join(dir, name)));
  for (const m of html.matchAll(/<script[^>]+src="([^"]+\.js)"/g)) files.add(path.resolve(dir, m[1]));
  return [html].concat([...files]
    .filter((file) => !/^strings\.[\w-]+\.js$/.test(path.basename(file)))
    .map((file) => fs.readFileSync(file, 'utf8'))).join('\n');
}

function usedMatcher(text) {
  const literals = new Set([...text.matchAll(/['"]([\w.\-{}]+)['"]/g)].map((m) => m[1]));
  const prefixes = new Set([...text.matchAll(/['"]([\w\-]+\.[\w.\-]*)['"]/g)].map((m) => m[1]));
  for (const m of text.matchAll(/['"]([A-Za-z][\w.\-{]*)['"]\s*\+/g)) prefixes.add(m[1]);
  /* A name completed at its end: base + 'Name'. */
  const suffixes = new Set([...text.matchAll(/\+\s*['"]([A-Z][\w]{2,})['"]/g)].map((m) => m[1]));
  return function (key) {
    const parts = key.split('.');
    for (let n = parts.length; n > 0; n -= 1) if (literals.has(parts.slice(0, n).join('.'))) return true;
    for (const p of prefixes) if (key.startsWith(p)) return true;
    for (const s of suffixes) if (key.endsWith(s)) return true;
    return false;
  };
}

/* ---- Removing ---- */

/* The text without those properties, without the comments whose run of properties is all gone (the
   run ends at a blank line or at the next comment) and without the objects that are left empty. */
function without(source, dead) {
  const cuts = [];
  (function visit(object) {
    let all = true;
    object.props.forEach((prop) => {
      const gone = dead.has(prop) || (prop.object && prop.object.props.length && visit(prop.object));
      if (gone) { dead.add(prop); cuts.push(prop); } else all = false;
    });
    object.comments.forEach((comment, i) => {
      const next = object.comments[i + 1];
      const limit = next ? next.start : object.end;
      const spoken = object.props.filter((p) => p.start > comment.start && p.start < limit);
      const blank = spoken.findIndex((p, j) => j > 0 && /\n\s*\n/.test(source.text.slice(spoken[j - 1].end, p.start)));
      const run = blank === -1 ? spoken : spoken.slice(0, blank);
      if (run.length && run.every((p) => dead.has(p))) cuts.push(comment);
    });
    return all;
  })(source.root);
  let text = source.text;
  cuts.sort((a, b) => b.start - a.start);
  let floor = Infinity;
  for (const cut of cuts.filter((c) => !cuts.some((o) => o !== c && o.start <= c.start && o.end >= c.end))) {
    let { start, end } = cut;
    if (end > floor) continue;
    floor = start;
    /* The whole line goes when nothing else is on it. */
    const lineStart = text.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = text.indexOf('\n', end);
    if (!text.slice(lineStart, start).trim() && !text.slice(end, lineEnd).trim()) { start = lineStart; end = lineEnd + 1; }
    else while (text[end] === ' ') end += 1;
    text = text.slice(0, start) + text.slice(end);
  }
  return text.replace(/(\r?\n)(?:[ \t]*\r?\n){2,}/g, '$1$1').replace(/(\{\r?\n)(?:[ \t]*\r?\n)+/g, '$1')
    .replace(/(\r?\n)(?:[ \t]*\r?\n)+([ \t]*\})/g, '$1$2')
    .replace(/,([ \t]+\})/g, '$1');
}

/* ---- The report ---- */

/* One entry per strings folder, with every page that loads it: a shared text is dead when no page uses it. */
const pagesOf = new Map();
for (const slug of fs.readdirSync(path.join(ROOT, 'tools'))) {
  if (!fs.existsSync(path.join(ROOT, 'tools', slug, 'index.html'))) continue;
  const folder = stringsDir(path.join(ROOT, 'tools', slug));
  pagesOf.set(folder, (pagesOf.get(folder) || []).concat(slug));
}
const report = [];
let total = 0;
for (const [folder, slugs] of pagesOf) {
  const files = fs.readdirSync(folder).filter((name) => /^strings\.[\w-]+\.js$/.test(name)).map((name) => path.join(folder, name));
  if (!files.length) continue;
  const used = usedMatcher(slugs.map(sourceText).join('\n'));
  const names = new Set();
  for (const file of files) {
    const source = parseFile(file);
    const dead = leaves(source.root, '', []).filter((leaf) => leaf.overridden || !used(leaf.key));
    dead.forEach((leaf) => names.add(leaf.key + (leaf.overridden ? ' (written twice)' : '')));
    if (APPLY && dead.length) fs.writeFileSync(file, without(source, new Set(dead.map((leaf) => leaf.prop))));
  }
  if (!names.size) continue;
  total += names.size;
  report.push(path.relative(path.join(ROOT), folder).replace(/\\/g, '/') + ': ' + [...names].join(', '));
}
console.log(report.length ? report.join('\n') : 'Sin claves sin uso.');
console.log('Total de claves sin uso: ' + total + (APPLY ? ' (retiradas)' : ''));
