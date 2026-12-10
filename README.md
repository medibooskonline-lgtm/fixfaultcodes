# FixFaultCodes.com — Phase 1 MVP

Static appliance code encyclopedia, four languages (EN/FR/AR/ES), no origin server or database. Operator: BICHARA SERVICES LLC, support@fixfaultcodes.com (mailbox not independently tested).

## Build
Node 22+, npm install, npm run build, npm test. Browser tests: npx playwright install --with-deps chromium && npm run test:e2e.

## Cloudflare Pages
Connect this GitHub repo, production branch main, build command npm run build, output dist, project root /. Pages Functions middleware provides only host-based indexing/redirect handling, no application backend. Default noindex everywhere; set PUBLIC_RELEASE=1 for both build and runtime only after editorial review. Preview hosts remain noindex even if flag set. Attach apex and www separately when ready. No DNS or deployment changes are included.

## Phase 2 catalog and editorial gate
146 code records; 146 reference-listed against manufacturer tables/support excerpts accessed 2026-12-10. Each listed record includes source URL, localized model-family scope, and review date. Some source pages were available as search excerpts rather than complete pages; do not claim independent model-by-model certification. Codes and aliases are records, not distinct failure mechanisms. Model-dependent interpretation must be confirmed against the owner manual. The shared safety-first FAQ and diagnostic templates remain intentionally conservative; no fabricated likelihood rankings or component replacement instructions. Further original code-specific editorial review is recommended before enabling PUBLIC_RELEASE. No ads/analytics/affiliate links active. The middleware imports the generated publication manifest at build time; no asset subrequest needed. The custom domain www redirect preserves path and query. CI pins Ubuntu 24.04 for Playwright 1.56.1 compatibility. No domain or DNS writes in this phase.
