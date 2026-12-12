import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import worker from '../src/worker.js';
import { records, retiredRecords } from '../src/catalog.mjs';
import { publication } from '../generated/publication.mjs';

const dist = new URL('../dist/', import.meta.url);
const i50 = '/codes/electrolux-dishwasher-i50/';
const sources = [
  ...'123456789abcdefh'.split('').map(tail => [
    '/codes/electrolux-dishwasher-i5' + tail + '/', i50,
  ]),
  ['/codes/bosch-dishwasher-e21/', '/brands/bosch/'],
  ['/codes/bosch-dishwasher-e6002/', '/brands/bosch/'],
];
const locales = ['', '/fr', '/ar', '/es'];
const configuredPaths = locales.flatMap(prefix => sources.flatMap(([from, to]) => {
  const old = prefix + from;
  const target = prefix + to;
  return [[old, target], [old.slice(0, -1), target]];
}));

test('retired codes are absent from public assets, indexes and sitemaps', async () => {
  assert.equal(retiredRecords.length, 18);
  assert.equal(records.filter(r => r.verification).length, 0);
  const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8');
  for (const prefix of locales) {
    const family = await readFile(new URL('.' + prefix + i50 + 'index.html', dist), 'utf8');
    assert.match(family, /i5F/);
    assert.match(family, /i5H/);
    assert.match(family, /support\.electrolux\.co\.uk\/support-articles\/article\/dishwasher-displays-error-code-i50/);
    assert.ok(publication.includes(prefix + i50));
    const htmlSitemap = await readFile(new URL('.' + prefix + '/sitemap/index.html', dist), 'utf8');
    for (const [from, to] of sources) {
      const old = prefix + from;
      assert.ok(!publication.includes(old), old);
      assert.ok(!sitemap.includes('https://fixfaultcodes.com' + old + '</loc>'), old);
      assert.ok(!htmlSitemap.includes('href="' + old + '"'), old);
      await assert.rejects(access(new URL('.' + old + 'index.html', dist)), { code: 'ENOENT' });
      await access(new URL('.' + prefix + to + 'index.html', dist));
    }
  }
});

test('Pages rules contain all 72 localized redirects and both slash variants', async () => {
  const rules = (await readFile(new URL('_redirects', dist), 'utf8')).trim().split('\n');
  assert.equal(rules.length, 144);
  assert.deepEqual(new Set(rules), new Set(configuredPaths.map(([from, to]) => from + ' ' + to + ' 301')));
});

test('Worker sends one 301 before asset lookup and retains query and preview noindex', async () => {
  const env = { PUBLIC_RELEASE: '1', ASSETS: { fetch: () => assert.fail('Retired URL reached asset lookup') } };
  for (const [from, to] of configuredPaths) {
    for (const host of ['fixfaultcodes.com', 'www.fixfaultcodes.com', 'preview.workers.dev']) {
      const request = new Request('https://' + host + from + '?ref=manual', { method: 'HEAD' });
      const response = await worker.fetch(request, env);
      assert.equal(response.status, 301, from);
      const preview = host === 'preview.workers.dev';
      assert.equal(response.headers.get('Location'), 'https://' + (preview ? host : 'fixfaultcodes.com') + to + '?ref=manual');
      assert.equal(response.headers.get('X-Robots-Tag'), preview ? 'noindex, nofollow' : 'index, follow');
    }
  }
});
