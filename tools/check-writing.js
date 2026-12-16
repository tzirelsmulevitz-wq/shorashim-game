#!/usr/bin/env node
// Checks the POOLS and LEVELS data in writing/index.html before it is published.
// Usage (from the repo folder): node tools/check-writing.js   Prints "OK" or lists each problem.
const fs = require('fs'), vm = require('vm'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'writing', 'index.html'), 'utf8');
const grab = name => { const m = html.match(new RegExp('const ' + name + ' = ([\\s\\S]*?);\\n')); if (!m) throw new Error('missing ' + name); return vm.runInNewContext('(' + m[1] + ')'); };
const POOLS = grab('POOLS'), KIND = grab('KIND'), LEVELS = grab('LEVELS');
const errs = [];
for (const [p, items] of Object.entries(POOLS)) {
  if (!KIND[p]) errs.push(`pool ${p}: no KIND`);
  items.forEach((it, i) => {
    const at = `${p} #${i + 1}`;
    if (!it.why) errs.push(`${at}: missing why`);
    if (KIND[p] === 'fix') {
      const a = it.s.split(' '), b = it.c.split(' ');
      const diff = a.map((w, k) => w !== b[k] ? k : -1).filter(k => k >= 0);
      if (a.length !== b.length || diff.length !== 1) errs.push(`${at}: s and c must differ in exactly one word: ${it.s}`);
      else { const fix = b[diff[0]]; if (!Array.isArray(it.o) || it.o.length !== 2 || it.o.includes(fix) || it.o.includes(a[diff[0]]) || new Set(it.o).size !== 2) errs.push(`${at}: o needs 2 different wrong fixes (not the right one or the mistake)`); }
    } else if (KIND[p] === 'odd') {
      if (!it.topic || !Array.isArray(it.d) || it.d.length !== 4 || new Set(it.d).size !== 4) errs.push(`${at}: needs topic and 4 different details (the odd one last)`);
    } else {
      if (!Array.isArray(it.a) || it.a.length !== 3 || new Set(it.a).size !== 3) errs.push(`${at}: needs 3 different answers, best one first`);
      if (KIND[p] === 'open' && (!Array.isArray(it.d) || it.d.length !== 3)) errs.push(`${at}: needs 3 details`);
      if (KIND[p] === 'pick' && !it.ask) errs.push(`${at}: needs ask`);
    }
  });
}
const ids = new Set();
LEVELS.forEach(l => { if (ids.has(l.id)) errs.push(`level ${l.id}: duplicate id`); ids.add(l.id); l.pools.forEach(p => { if (!POOLS[p]) errs.push(`level ${l.id}: no pool ${p}`); });
  const n = l.pools.reduce((t, p) => t + (POOLS[p] || []).length, 0); if (n < l.n) errs.push(`level ${l.id}: only ${n} items for a round of ${l.n}`); });
if (errs.length) { errs.forEach(e => console.log('✗ ' + e)); process.exit(1); }
console.log(`OK: ${LEVELS.length} levels, ${Object.values(POOLS).reduce((t, a) => t + a.length, 0)} items.`);
