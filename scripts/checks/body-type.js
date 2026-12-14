'use strict';
/* Checks: the type of every screen body. Each body of an activity is one of three types,
   written in its data-body attribute (doc/es/diseno.md §3.6):
     screenGame   the activity's own practice (a game)
     screenTest   the round of questions, with its checks
     screenLearn  the explanation
   A section whose id is one of these three must carry the same data-body. Any data-body in
   tools/ or assets/js/ must name one of the three. The id of any other section is free, so a
   page with two practices has two screenGame bodies with their own ids. */
module.exports = function (ctx) {
  var fs = ctx.fs, path = ctx.path, ROOT = ctx.ROOT;
  var failures = ctx.failures, rel = ctx.rel;
  var TYPES = ['screenGame', 'screenTest', 'screenLearn'];

  function walk(dir, out) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(function (entry) {
      var full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full, out);
      else if (/\.(html|js)$/.test(entry.name)) out.push(full);
    });
    return out;
  }

  var files = walk(path.join(ROOT, 'tools'), []).concat(walk(path.join(ROOT, 'assets', 'js'), []));
  files.forEach(function (file) {
    var src = fs.readFileSync(file, 'utf8');
    var tags = src.match(/<section\b[^>]*>/g) || [];
    tags.forEach(function (tag) {
      var id = (tag.match(/\bid="([^"]+)"/) || [])[1];
      var body = (tag.match(/\bdata-body="([^"]+)"/) || [])[1];
      if (body !== undefined && TYPES.indexOf(body) < 0) {
        failures.push(rel(file) + ': data-body="' + body + '" no es un tipo de body (screenGame, screenTest o screenLearn)');
      }
      if (id && TYPES.indexOf(id) >= 0) {
        ctx.checks += 1;
        if (body !== id) {
          failures.push(rel(file) + ': la sección #' + id + ' debe llevar data-body="' + id + '"');
        }
      }
    });
  });
};
