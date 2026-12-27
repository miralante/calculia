'use strict';
/* Where the strings of a page are: its own folder, or the folder its family shares
   (assets/js/strings/<group>/), as its index.html says. Used by the checks that read them. */
const fs = require('fs');
const path = require('path');

const SHARED = /<script[^>]+src="([^"]*\/assets\/js\/strings\/[^"\/]+)\/strings\.([a-z-]+)\.js"/g;

/* The folders of the shared strings a page loads: { <locale>: <absolute folder> }. */
function sharedFolders(dir) {
  const page = path.join(dir, 'index.html');
  const out = {};
  if (!fs.existsSync(page)) return out;
  for (const m of fs.readFileSync(page, 'utf8').matchAll(SHARED)) out[m[2]] = path.resolve(dir, m[1]);
  return out;
}

/* The folder with the strings of a page. */
function stringsDir(dir) {
  if (fs.existsSync(path.join(dir, 'strings.es.js'))) return dir;
  return sharedFolders(dir).es || dir;
}

module.exports = { sharedFolders, stringsDir };
