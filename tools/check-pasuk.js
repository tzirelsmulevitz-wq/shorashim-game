#!/usr/bin/env node
// Checks the LEVELS data in pasuk/index.html (Build the Pasuk) before it is published.
// Usage (from the repo folder): node tools/check-pasuk.js   Prints "OK" or lists each problem.
const fs = require('fs'), vm = require('vm'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'pasuk', 'index.html'), 'utf8');
const grab = name => { const m = html.match(new RegExp('const ' + name + ' = ([\\s\\S]*?);\\n')); if (!m) throw new Error('missing ' + name); return vm.runInNewContext('(' + m[1] + ')'); };
const LEVELS = grab('LEVELS'), ROOTS = grab('ROOTS'), PRE = grab('PRE_POOL'), END = grab('END_POOL'), WHO = grab('WHO');
const errs = [], ids = new Set();
LEVELS.forEach((l, i) => {
  const at = `level ${i + 1} (${l.id})`;
  if (ids.has(l.id)) errs.push(`${at}: duplicate id`); ids.add(l.id);
  if (!l.ref || !l.en || !l.ctx) errs.push(`${at}: needs ref, en and ctx`);
  if (l.boss) { (l.from || []).forEach(id => { const x = LEVELS.find(y => y.id === id); if (!x || x.boss || LEVELS.indexOf(x) > i) errs.push(`${at}: from "${id}" must be an earlier level`); }); if (!l.from || !l.from.length) errs.push(`${at}: a boss needs "from"`); return; }
  if (!Array.isArray(l.words) || l.words.length < 4) errs.push(`${at}: needs at least 4 words`);
  (l.words || []).forEach(w => { if (!Array.isArray(w) || w.length !== 2 || !/[א-ת]/.test(w[0]) || !w[1]) errs.push(`${at}: bad word ${JSON.stringify(w)}`); });
  if (!Array.isArray(l.keys) || l.keys.length !== 3) errs.push(`${at}: needs exactly 3 key words`);
  (l.keys || []).forEach(k => {
    const ka = `${at} key ${k.w}`;
    if (!(l.words || []).some(w => w[0] === k.w)) errs.push(`${ka}: not one of the level's words`);
    if (!Array.isArray(k.parts) || k.parts.length !== 3 || k.parts.join('') !== k.w) errs.push(`${ka}: parts must be [beginning, middle, ending] and join to the word exactly`);
    if (!k.who && !k.pre && !k.end && !k.root) errs.push(`${ka}: needs who, pre, end or root`);
    if (k.who && !WHO[k.who]) errs.push(`${ka}: who must be one of ${Object.keys(WHO).join(' ')}`);
    if ((k.who || k.pre) && !k.parts[0]) errs.push(`${ka}: who/pre needs a beginning part`);
    if (k.pre && !PRE.includes(k.pre)) errs.push(`${ka}: pre "${k.pre}" is not in PRE_POOL`);
    if (k.end && (!END.includes(k.end) || !k.parts[2])) errs.push(`${ka}: end must be in END_POOL, with an ending part`);
    if (k.root && !ROOTS.includes(k.root)) errs.push(`${ka}: root "${k.root}" is not in ROOTS`);
  });
});
if (errs.length) { errs.forEach(e => console.log('✗ ' + e)); process.exit(1); }
console.log(`OK: ${LEVELS.length} levels (${LEVELS.filter(l => l.boss).length} bosses).`);
