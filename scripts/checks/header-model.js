'use strict';

/* The model of the header of every activity page: the title and its logo, and the subtitle and its
   logo. Each one comes from a card, and this file says which card:
   - An activity or a hub, with no hub above it: its card on the landing (the root index.html).
     The title is the card's name, the logo the card's picto. No subtitle.
   - A subactivity (a card in a hub's data.js): the title and the logo are the HUB's card on the
     landing; the subtitle and its logo are the subactivity's card in the hub.

   Plain Node, no browser. Used by scripts/browser/hub-header-test.js (what the page shows) and by
   scripts/build/header-icons.js (what the page must carry in its markup). */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { stringsDir } = require('./page-strings');

const ROOT = path.resolve(__dirname, '..', '..');
const TOOLS = path.join(ROOT, 'tools');
const LOCALES = ['es', 'en'];

/* The hubs: the same list catalog.js uses to know which activities hang from a hub. */
function hubList() {
  const catalog = fs.readFileSync(path.join(ROOT, 'scripts', 'checks', 'catalog.js'), 'utf8');
  const match = catalog.match(/var GROUP_HUBS = \[([^\]]*)\]/);
  if (!match) throw new Error('GROUP_HUBS not found in scripts/checks/catalog.js');
  return [...match[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
}

/* The strings of a folder in one locale: the object its App.i18n.register() call holds. */
const stringsRead = new Map(); // every card asks for the strings of its folder: each file is run once
function stringsOf(dir, locale) {
  const key = dir + '|' + locale;
  if (!stringsRead.has(key)) stringsRead.set(key, readStrings(dir, locale));
  return stringsRead.get(key);
}

function readStrings(dir, locale) {
  const file = path.join(stringsDir(dir), 'strings.' + locale + '.js');
  if (!fs.existsSync(file)) return null;
  let captured = null;
  const App = { i18n: { register(obj) { captured = obj; }, t() { return ''; } } };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { App, window: {}, console, Object }, { filename: file });
  return captured;
}

/* The text under a dotted key ("group.comparar.name"), or null. */
function textAt(strings, key) {
  if (!strings || !key) return null;
  const value = key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), strings);
  return typeof value === 'string' ? value : null;
}

/* Every card of the landing, in order: { slug, href, picto, name: { es, en } }.
   A picto that is an image (not a character) is ''. */
function landingCards() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const cards = [];
  for (const block of html.split('</a>')) {
    const href = block.match(/href="(tools\/([^/"?#]+)\/[^"]*)"/);
    if (!href) continue;
    const key = (block.match(/class="name"[^>]*data-i18n="([^"]+)"/) || [])[1];
    const written = ((block.match(/class="name"[^>]*>([^<]*)</) || [])[1] || '').trim();
    const picto = ((block.match(/class="picto"[^>]*>([^<]*)</) || [])[1] || '').trim();
    const name = {};
    for (const locale of LOCALES) name[locale] = textAt(stringsOf(ROOT, locale), key) || written;
    cards.push({ slug: href[2], href: href[1], picto, name });
  }
  return cards;
}

/* The cards of a hub's data.js: [{ slug, hash, picto, name: { es, en } }]. Names are the hub's strings. */
function hubCards(hub) {
  const dir = path.join(TOOLS, hub);
  const dataJs = fs.readFileSync(path.join(dir, 'data.js'), 'utf8');
  const cards = [];
  for (const entry of dataJs.matchAll(/\{([^{}]*)\}/g)) {
    const body = entry[1];
    const slug = (body.match(/slug:\s*'([^']+)'/) || [])[1];
    const nameKey = (body.match(/name:\s*'([^']+)'/) || [])[1];
    if (!slug || !nameKey) continue;
    const hash = (body.match(/hash:\s*'([^']+)'/) || [])[1] || '';
    const picto = ((body.match(/picto:\s*'([^']*)'/) || [])[1] || '').trim();
    const name = {};
    for (const locale of LOCALES) name[locale] = textAt(stringsOf(dir, locale), nameKey);
    cards.push({ slug, hash, picto, name });
  }
  return cards;
}

/* A hub that is not on the landing (a sub-hub, such as money-change inside the Dinero group) hangs
   from the group whose data.js lists it as a card: its header names that group. */
function topGroupOf(hub, hubs, landingBySlug) {
  let top = hub;
  for (let depth = 0; depth < 5 && !landingBySlug[top]; depth++) {
    const parent = hubs.find(h => h !== top && hubCards(h).some(c => c.slug === top));
    if (!parent) break;
    top = parent;
  }
  return top;
}

/* Every page that must show a header, in every locale. Each case says the route to open, the
   role of the page, and the four texts it must show: title, logo, subtitle, subtitle logo. */
function cases() {
  const hubs = hubList();
  const landing = landingCards();
  const landingBySlug = {};
  for (const card of landing) if (!landingBySlug[card.slug]) landingBySlug[card.slug] = card;
  const subs = [];
  for (const hub of hubs) for (const card of hubCards(hub)) subs.push({ hub, card });

  const out = [];
  for (const card of landing) {
    if (subs.some(s => s.card.slug === card.slug)) continue;
    for (const locale of LOCALES) {
      out.push({
        route: card.href, slug: card.slug, locale, role: hubs.includes(card.slug) ? 'hub' : 'activity',
        title: card.name[locale], icon: card.picto, subtitle: '', subIcon: '',
      });
    }
  }
  for (const { hub, card } of subs) {
    const hubCard = landingBySlug[topGroupOf(hub, hubs, landingBySlug)];
    for (const locale of LOCALES) {
      out.push({
        route: 'tools/' + card.slug + '/' + (card.hash ? '#' + card.hash : ''), slug: card.slug, locale,
        role: 'subactivity', hub,
        title: hubCard ? hubCard.name[locale] : null, icon: hubCard ? hubCard.picto : '',
        subtitle: card.name[locale], subIcon: card.picto,
      });
    }
  }
  return out;
}

/* Letters and digits only, lower case: an emoji, a symbol or the case do not change a name. */
function letters(text) {
  return (text || '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '').toLocaleLowerCase('es');
}

module.exports = { ROOT, TOOLS, LOCALES, cases, stringsOf, textAt, letters };
