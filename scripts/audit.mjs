import { records, retiredRecords } from '../src/catalog.mjs';
import { retiredCodeTargets } from '../src/legacy-redirects.mjs';
import { issues } from '../src/locales.mjs';
import { categories } from '../src/ui.mjs';
import { editorialFor } from '../src/editorial.mjs';
import { writeFileSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const report = new URL('../docs/catalog-audit.md', import.meta.url);
const count = (key) =>
  Object.entries(Object.groupBy(records, (r) => r[key]))
    .sort(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([k, v]) => k + ' ' + v.length)
    .join(', ');
const pairs = [
  ['Whirlpool', 'Maytag'],
  ['Bosch', 'Siemens'],
];
const lines = [
  '# Fault code audit',
  '',
  records.length +
    ' public records. Structural and text audit across EN, FR, AR and ES. A reference listing does not establish a model-specific diagnosis. This is not a fresh manual review of every record.',
  '',
  '## Coverage',
  '',
  count('brand'),
  '',
  count('category'),
  '',
  'Coverage is particularly thin for Hisense, Beko, KitchenAid, Frigidaire and ovens. Counts include aliases. No codes added to inflate coverage.',
  '',
  '## Findings and decisions',
  '',
  '- Samsung dryer bE, bE2, bC2, 6E, 6E2 and 6C2 used the oven keypad mapping. The Samsung guide identifies jammed buttons. GE ovens retain their keypad mapping.',
  '- Siemens E20 and E21 now describe the rinse circuit. Removed the internal family suffix from all four translations. Bosch E21 and E6002 are withheld pending model verification.',
  '- Electrolux groups i50 through i5F plus i5H under one wash motor/pump explanation. Publish i50 as the group reference; redirect the other display codes to i50 rather than claiming model-specific meanings.',
  '- Expanded generic drainage and control labels without assigning a failed part. Sibling matches below are review candidates, not evidence of identical hardware. Retain shared facts and display model scope and source separately.',
  '',
  '## Sibling copy',
  '',
  'Matches compare same-appliance English meanings plus editorial observation and cause. Exact or ≥80% Jaccard word overlap. Each row groups matching sibling slugs, including aliases.',
  '',
];
const words = (r) => {
  const m = (r.meaning||issues[r.issue])[0],
    e = editorialFor(r, 0, m, categories[r.category][0]);
  return new Set(
    [m, e.observation, e.cause]
      .join(' ')
      .toLowerCase()
      .match(/[a-z0-9]+/g),
  );
};
for (const [a, b] of pairs) {
  lines.push('### ' + a + ' / ' + b, '');
  for (const r of records.filter((x) => x.brand === a)) {
    const w = words(r),
      matches = [];
    for (const s of records.filter(
      (x) => x.brand === b && x.category === r.category,
    )) {
      const v = words(s),
        score =
          [...v].filter((x) => w.has(x)).length / new Set([...w, ...v]).size;
      if (score >= 0.8)
        matches.push(s.slug + ' (' + Math.round(score * 100) + '%)');
    }
    if (matches.length) lines.push('- ' + r.slug + ' → ' + matches.join(', '));
  }
  lines.push('');
}
const flagged = records.filter((r) => r.verification);
assert.equal(records.filter(r => r.status === 'reference-listed' && r.verification).length, 0, 'A published guide still needs verification');
assert.deepEqual(retiredRecords.map(r => r.slug).sort(), Object.keys(retiredCodeTargets).sort());
lines.push('## Withheld code URLs', '', ...retiredRecords.map(r =>
  '- ' + r.slug + ' → ' + retiredCodeTargets[r.slug] + ' (301; source record retained in the source catalog, not emitted as a public guide).'
), '');
lines.push(
  '## Record ledger',
  '',
  flagged.length +
    ' public records marked **needs verification**. A dash means no targeted flag. Reuse counts include the current record.',
  '',
  '| Record and source | EN meaning | Shared EN count | Review date | Flag |',
  '|---|---|---:|---|---|',
);
const seen = new Set();
for (const r of records) {
  const id = [r.brand, r.category, r.code].join('/');
  assert(!seen.has(id), id);
  seen.add(id);
  assert.equal(new URL(r.source).protocol, 'https:');
  assert.match(r.reviewed, /^\d{4}-\d\d-\d\d$/);
  const labels = r.meaning||issues[r.issue];
  for (const field of [labels, r.scope, categories[r.category]]) {
    assert.equal(field.length, 4);
    for (const value of field)
      assert(
        value.trim() &&
          !/i50 family|famille i50|familia i50|عائلة i50/i.test(value),
        id,
      );
  }
  assert(
    !/^(Drainage fault|Electronic control circuit fault)$/i.test(labels[0]),
    id,
  );
  if (r.category !== 'oven') assert(!/\boven\b/i.test(labels[0]), id);
  if (
    r.category === 'dryer' &&
    r.brand === 'Samsung' &&
    /^(b|6)(E2?|C2)$/.test(r.code)
  )
    assert.equal(r.issue, 'dryerButton');
  const reuse = records.filter((x) => (x.meaning||issues[x.issue])[0] === labels[0]).length;
  lines.push(
    '| [' +
      r.slug +
      '](' +
      r.source +
      ') | ' +
      labels[0] +
      ' | ' +
      reuse +
      ' | ' +
      r.reviewed +
      ' | ' +
      (r.verification || '—') +
      ' |',
  );
}
const result = lines.join('\n') + '\n';
if (process.argv.includes('--check'))
  assert(
    readFileSync(report, 'utf8') === result,
    'Regenerate with npm run audit:catalog',
  );
else writeFileSync(report, result);
console.log(
  records.length + ' public records checked, ' + flagged.length + ' need verification; ' + retiredRecords.length + ' redirected records excluded',
);
