# Blueprint review

Based on e5b3fc2 and the written design brief. The uploaded prototype and separate sample were unavailable. The repository contains 672 records across 18 brands. This branch preserves the existing release settings. Review in isolation before merging. The Worker bundles the generated search index and same-origin GET forms are now permitted by the CSP.

## Build and test

Use Node 22 or newer. Run `npm install`, `npm run build`, `npm test`, then `npx playwright install chromium` and `npm run test:e2e`. To use an installed Chromium, set CHROME to its executable path. For local Worker testing run `npx wrangler dev` after building. A plain static file server only supports the initial eight rows and client filtering.

Run `node src/validate.mjs > report.json` or pass a JSON array of catalog records as the first argument. Inspect audit-before.json and audit-after.json. Wrong appliance counts records using English keyword rules. Missing fields count individual fields. Leaks count record-language pairs. Duplicates count normalized description groups per language. Siblings count pairs with the same appliance, code and description per language across Bosch/Siemens and Whirlpool/Maytag. These checks cannot establish technical accuracy or detect every near-duplicate.

Six Samsung dryer records now use a distinct stuck-button description per [Samsung](https://www.samsung.com/us/support/troubleshoot/TSG10001006/). Separating them from oven records adds one repeated group per language. [Electrolux](https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i50) groups i50 through i5F including i5H under a wash motor or pump malfunction. Specific component distinctions need verification. Keep shared meanings until model-specific manuals support differences. The remaining 240 localized sibling matches need editorial review. No expansion of coverage without sources.

Optional record fields are reviewer, credentials, reviewed, sources (URL array falling back to source), and policy (URL). Existing review dates come from the catalog. No independent confirmation of those dates or other records is implied.

## Manual checks before release

- [ ] At 320, 390 and 768 px check warning, filters, code, brand and appliance, all row targets, zoom and overflow. Try E15, a symptom and a nonsense string. Expect three example links for no matches.
- [ ] Disable JS on the Worker and submit brand Bosch, dishwasher and E15. Confirm localized HTML, canonical and noindex for the query.
- [ ] Check light and dark system settings, toggle persistence, contrast, focus and reduced motion on home, brand, code and legal pages.
- [ ] In Arabic check reading order, alignment, isolated codes, count order, drawing labels and switching to the same page in all languages.
- [ ] With keyboard only, Tab through controls, open languages with Enter, close with Escape, follow a result and return. Check outside click too.
- [ ] In VoiceOver or NVDA verify one H1, warning first, field names, expanded state, live counts and full link names.
- [ ] Verify production redirects, cache behavior, consent, real-device Core Web Vitals and a full accessibility audit before release. Compare with original HTML when available.
