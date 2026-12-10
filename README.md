# FixFaultCodes.com — Phase 1 MVP

Static appliance code encyclopedia, four languages (EN/FR/AR/ES), no origin server or database. Operator: BICHARA SERVICES LLC, support@fixfaultcodes.com (mailbox not independently tested).

## Build
Node 22+, npm install, npm run build, npm test. Browser tests: npx playwright install --with-deps chromium && npm run test:e2e.

## Cloudflare Pages
Connect this GitHub repo, production branch main, build command npm run build, output dist, project root /. Pages Functions middleware provides only host-based indexing/redirect handling, no application backend. Default noindex everywhere; set PUBLIC_RELEASE=1 for both build and runtime only after editorial review. Preview hosts remain noindex even if flag set. Attach apex and www separately when ready. No DNS or deployment changes are included.

## Dataset and editorial gate
69 candidate records across 10 brands and six categories. 21 records marked reference-listed based on manufacturer examples identified in the preceding research; model-level verification and source recheck remain necessary before public indexing. Remaining records are search-visible review placeholders with no diagnostic claims, noindex and excluded from sitemap. Generic support URLs are not evidence for specific codes. No probability rankings are asserted without reliable data. Do not enable PUBLIC_RELEASE before checking exact model documentation, translations and each diagnostic statement. Internal repairs, gas, refrigerant and electrical work are for qualified technicians. Affiliate slots and ads.txt are inactive. No AdSense approval is implied.
