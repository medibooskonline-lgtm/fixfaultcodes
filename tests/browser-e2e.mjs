import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const root = new URL('../dist/', import.meta.url);
const server = createServer(async (req, res) => {
  try {
    const p = new URL(req.url, 'http://localhost').pathname;
    const file = new URL(
      p.slice(1) + (p.endsWith('/') ? 'index.html' : ''),
      root,
    );
    const b = await readFile(file);
    res.setHeader(
      'Content-Type',
      p.endsWith('.js')
        ? 'text/javascript'
        : p.endsWith('.css')
          ? 'text/css'
          : 'text/html; charset=utf-8',
    );
    res.end(b);
  } catch {
    res.statusCode = 404;
    res.end('Not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [1366, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    await page.goto(base + '/');
    await page.waitForSelector('#results tbody tr');
    assert.equal(await page.locator('#results tbody tr').count(), 8);
    assert.equal(await page.locator('#count').innerText(), 'Showing 8 of 669');
    await page.locator('#search').fill('Samsung 5E');
    assert.equal(await page.locator('#results tbody tr').count(), 3);
    for (const slug of ['samsung-washer-5e','samsung-washer-5c'])
      assert.ok(await page.locator('#results a[href="/codes/'+slug+'/"]').isVisible(),slug);
    assert.ok(await page.locator('#results tbody tr').filter({has:page.getByText('Samsung refrigerator',{exact:true})}).isVisible());
    await page.locator('#search').fill('Samsung 4E');
    assert.equal(await page.locator('#results tbody tr').count(), 1);
    await page.locator('#search').fill('LG OE');
    assert.equal(await page.locator('#results tbody tr').count(), 1);
    await page.fill('#search', 'drain');
    assert.equal(await page.locator('#results tbody tr').count(), 8);
    await page.locator('#search').fill('not-a-real-code');
    assert.equal(await page.locator('#results tbody tr').count(), 0);
    assert.ok(await page.locator('#empty').isVisible());
    assert.equal(await page.locator('#empty a').count(), 3);
    await page.goto(base + '/ar/');
    assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
    await page.locator('#search').fill('Bosch E15');
    assert.equal(await page.locator('#results tbody tr').count(), 1);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.locator('#results tbody tr a').click();
    assert.equal(await page.locator('details').count(), 5);
    assert.equal(await page.locator('.part-checklist li').count(), 3);
    assert.equal(await page.locator('.related-codes a').count(), 6);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.goto(base + '/ar/brands/samsung/');
    await page.locator('#hub-search').fill('4E');
    assert.ok((await page.locator('[data-hub-row]:visible').count()) > 0);
    await page.locator('#hub-search').fill('no-such-code');
    assert.equal(await page.locator('[data-hub-row]:visible').count(), 0);
    assert.ok(await page.locator('#hub-empty').isVisible());
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.goto(base + '/ar/brands/siemens/');
    await page.locator('#hub-search').fill('E31');
    assert.ok((await page.locator('[data-hub-row]:visible').count()) > 0);
    await page.goto(base + '/ar/');
    await page.locator('#search').fill('Midea P7');
    assert.equal(await page.locator('#results tbody tr').count(), 1);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    for (const prefix of ['', 'fr/', 'ar/', 'es/']) {
      await page.goto(base + '/' + prefix);
      assert.ok(await page.locator('#finder-category').isEnabled());
      await page.click('#globe');
      assert.equal(
        await page.locator('#languages a[hreflang]:visible').count(),
        4,
      );
      await page.keyboard.press('Escape');
      assert.equal(await page.getAttribute('#globe', 'aria-expanded'), 'false');
      await page.click('#globe');
      await page.click('.warning');
      assert.ok(await page.locator('#languages').isHidden());
      await page.click('#theme');
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await page.locator('#finder-brand').selectOption('Bosch');
      await page.locator('#finder-category').selectOption('dishwasher');
      await page.fill('#search', 'E15');
      await page.locator('#results tbody td').evaluate((td) => {
        td.scrollIntoView({ block: 'center' });
        const { x, y, width, height } = td.getBoundingClientRect();
        document.elementFromPoint(x + width / 2, y + height / 2).click();
      });
      await page.waitForURL(
        base + '/' + prefix + 'codes/bosch-dishwasher-e15/',
      );
      assert.ok(await page.locator('.safe-reset').isVisible());
      assert.ok(await page.locator('.diagnostic-depth').isVisible());
      await page.locator('#consent-settings').click();
      if (!(await page.locator('#consent-panel').isVisible()))
        await page.locator('#consent-settings').click();
      await page.locator('[data-consent="reject"]').click();
      assert.equal(
        await page.evaluate(() => localStorage.getItem('ffc-consent-v1')),
        'reject',
      );
      assert.ok(await page.locator('#consent-panel').isHidden());
      await page.reload();
      assert.ok(await page.locator('#consent-panel').isHidden());
      await page.locator('#consent-settings').click();
      await page.locator('[data-consent="allow"]').click();
      assert.equal(
        await page.evaluate(() => localStorage.getItem('ffc-consent-v1')),
        'allow',
      );
      assert.equal(
        await page.locator('.safe-reset').getAttribute('data-reset-external'),
        '0',
      );
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    for (const prefix of ['', 'fr/', 'ar/', 'es/']) {
      await page.goto(base + '/' + prefix + 'brands/bosch/');
      const filter = page.locator('#hub-symptom');
      const value = await filter.locator('option').nth(1).getAttribute('value');
      await filter.selectOption(value);
      assert.ok((await page.locator('[data-hub-row]:visible').count()) > 0);
      assert.ok(
        await page
          .locator('[data-hub-row]:visible')
          .evaluateAll(
            (rows, v) => rows.every((r) => r.dataset.symptom === v),
            value,
          ),
      );
      await page.locator('#hub-sort').selectOption('appliance');
      await page.goto(base + '/' + prefix + 'codes/bosch-dishwasher-e15/');
      assert.ok(await page.locator('.technician-sheet').isVisible());
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            writeText: async (t) => {
              window.copied = t;
            },
          },
        });
        window.print = () => {
          window.printed = true;
        };
      });
      await page.locator('#copy-summary').click();
      assert.ok(
        await page.evaluate(
          () =>
            window.copied.includes('Bosch') && window.copied.includes('E15'),
        ),
      );
      await page.locator('#print-guide').click();
      assert.ok(await page.evaluate(() => window.printed));
      await page.emulateMedia({ media: 'print' });
      assert.ok(await page.locator('.technician-sheet').isVisible());
      assert.ok(await page.locator('header').isHidden());
      await page.emulateMedia({ media: 'screen' });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    for (const prefix of ['', 'fr/', 'ar/', 'es/']) {
      await page.goto(base + '/' + prefix + 'repair-vs-replace/');
      await page.locator('[name=age]').fill('8');
      await page.locator('[name=repair]').fill('300');
      await page.locator('[name=replace]').fill('600');
      await page.locator('#repair-decision button').click();
      assert.ok(await page.locator('#decision-result').textContent());
      assert.ok(await page.locator('#decision-link').isVisible());
      await page.locator('[name=severity]').selectOption('hazard');
      await page.locator('#repair-decision button').click();
      assert.ok(
        (await page.locator('#decision-result').textContent()).includes(
          await page.locator('#repair-decision').getAttribute('data-hazard'),
        ),
      );
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      await page.goto(base + '/' + prefix + 'sitemap/');
      assert.equal(await page.locator('.sitemap-codes a').count(), 669);
      await page.goto(base + '/' + prefix + 'brands/aeg/');
      assert.ok(await page.locator('.led-reference').isVisible());
    }
    for (const prefix of ['', 'fr/', 'ar/', 'es/']) {
      await page.goto(base + '/' + prefix);
      await page.locator('#finder-brand').selectOption('Samsung');
      await page.locator('#finder-category').selectOption('washer');
      for (const code of ['5E','SE','5C','SC','nd','1 5C','١-٥C','۵E']) {
        await page.locator('#search').fill(code);
        assert.ok(await page.locator('#results a[href$="/codes/samsung-washer-5e/"]').isVisible(), code);
      }
      await page.goto(base + '/' + prefix + 'codes/samsung-washer-5e/');
      assert.equal(await page.locator('.alias-pills bdi[dir=ltr]').count(),5);
      await page.locator('[name=fix-feedback][value=yes]').check();
      assert.ok(await page.locator('[data-feedback-status]').textContent());
      for (const slug of ['gree-ac-f1','vaillant-boiler-f22','obd-ii-engine-p0300']) {
        await page.goto(base + '/' + prefix + 'codes/' + slug + '/');
        assert.ok(await page.locator('.related-codes a').count() >= 3);
        await page.locator('[name=diag-1][value=yes]').check();
        const result=page.locator('[data-diagnostic-result]');
        assert.equal(await result.textContent(),await result.getAttribute('data-stop'));
        await page.evaluate(()=>{window.print=()=>{window.printed=true;};});
        await page.locator('[data-print-summary]').click();
        assert.ok(await page.evaluate(()=>window.printed));
      }
    }
    await page.close();
    console.log(width + 'px passed');
  }
} finally {
  await browser.close();
  server.close();
}
