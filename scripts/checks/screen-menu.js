'use strict';
/* Checks: the activity menu screen. A page that lists activity cards is a home or a hub
   (body data-suite-kind), and its list is the section #screenMenu. An activity page
   (kind "activity") has no #screenMenu and no #activitiesMenu: it is one activity, with its
   own section. Runs with the shared context of scripts/checks/check.js.

   LEGACY lists the activity pages that still hold a menu of several activities. They are
   split into a hub plus one page per activity, and each split removes its entry here. The
   check fails when an entry no longer has a menu (remove it) and when any other page breaks
   the rule. */

/* The pages with a menu of several activities, not yet split (slugs under tools/). The menu of
   mental-math-groups is the three steps of its one activity, for the person to choose. */
var LEGACY = [
  'operations', 'percent', 'problems', 'quantities',
  'temperature', 'wallet', 'linear-functions', 'operation-concepts', 'scale', 'shapes',
  'count-numbers', 'mental-math-groups'
];

/* The page types that may list activity cards. */
var CARD_KINDS = ['home', 'hub'];

module.exports = function (ctx) {
  var fs = ctx.fs, path = ctx.path, ROOT = ctx.ROOT;
  var failures = ctx.failures, rel = ctx.rel;

  function bodyKind(html) {
    var m = html.match(/<body\b[^>]*data-suite-kind="([a-z]+)"/);
    return m ? m[1] : null;
  }

  /* The number of entries of the activities list the app declares (activities: [...], or a
     constant it names). Each entry has one picto; the bracket is matched so that the pictos of
     other lists in the file are not counted. */
  function activityEntries(src) {
    /* A page with a menu built from its data (assets/js/engine/activity-family.js). */
    if (/App\.activityFamily\.menu\(/.test(src)) return 2;
    var m = src.match(/\bactivities\s*:\s*(\[|[A-Za-z_]\w*)/);
    if (!m) return 0;
    var open = -1;
    if (m[1] === '[') {
      open = m.index + m[0].length - 1;
    } else {
      var def = src.match(new RegExp('\\b(?:var|let|const)\\s+' + m[1] + '\\s*=\\s*\\['));
      /* A list built in code (.map over the data) has no literal entries to count: it is taken as
         a menu of several activities, so the page stays in LEGACY until it is split. */
      if (!def) return 2;
      open = def.index + def[0].length - 1;
    }
    var depth = 0;
    for (var i = open; i < src.length; i += 1) {
      if (src[i] === '[') depth += 1;
      else if (src[i] === ']') {
        depth -= 1;
        if (depth === 0) return (src.slice(open, i).match(/\bpicto\s*:/g) || []).length;
      }
    }
    return 0;
  }

  /* A page that lists several activities: its markup has the menu, or its app.js declares a
     menu of two or more entries (the shared core builds the menu from them). */
  function listsActivities(slug, html) {
    if (/id="screenMenu"|id="activitiesMenu"/.test(html)) return true;
    var appJs = path.join(ROOT, 'tools', slug, 'app.js');
    return fs.existsSync(appJs) && activityEntries(fs.readFileSync(appJs, 'utf8')) > 1;
  }

  function check(file, slug) {
    ctx.checks += 1;
    var html = fs.readFileSync(file, 'utf8');
    var kind = bodyKind(html);
    var hasScreen = /id="screenMenu"/.test(html);
    var hasOld = /id="activitiesMenu"/.test(html);
    var legacy = LEGACY.indexOf(slug) !== -1;

    if (legacy) {
      if (!listsActivities(slug, html)) {
        failures.push(rel(file) + ': ya no tiene menú de actividades; quítala de LEGACY en scripts/checks/screen-menu.js');
      }
      return;
    }
    if (listsActivities(slug, html) && CARD_KINDS.indexOf(kind) === -1) {
      failures.push(rel(file) + ': lista varias actividades y su body es "' + kind + '"; solo home y hub listan tarjetas');
    }
    if (hasOld) {
      failures.push(rel(file) + ': usa #activitiesMenu; el contenedor de tarjetas se llama #screenMenu');
    }
    if (hasScreen && CARD_KINDS.indexOf(kind) === -1) {
      failures.push(rel(file) + ': tiene #screenMenu y su body es "' + kind + '"; solo home y hub listan tarjetas de actividad');
    }
    if (kind === 'hub' && !hasScreen) {
      failures.push(rel(file) + ': es un hub y no tiene la sección #screenMenu');
    }
    /* One hub code for all (assets/js/hub.js): a page does not build its cards by hand. */
    if (kind === 'hub' && !/App\.hub\.paint\(/.test(fs.readFileSync(path.join(path.dirname(file), 'app.js'), 'utf8'))) {
      failures.push(rel(file) + ': es un hub y su app.js no usa App.hub.paint (assets/js/hub.js)');
    }
  }

  var toolsDir = path.join(ROOT, 'tools');
  fs.readdirSync(toolsDir, { withFileTypes: true }).forEach(function (entry) {
    if (!entry.isDirectory()) return;
    var page = path.join(toolsDir, entry.name, 'index.html');
    if (fs.existsSync(page)) check(page, entry.name);
  });

  /* The home page is the root index.html: it may list cards (kind home), so only the old
     container name is checked there. */
  var home = path.join(ROOT, 'index.html');
  if (fs.existsSync(home)) {
    ctx.checks += 1;
    if (/id="activitiesMenu"/.test(fs.readFileSync(home, 'utf8'))) {
      failures.push(rel(home) + ': usa #activitiesMenu; el contenedor de tarjetas se llama #screenMenu');
    }
  }
};
