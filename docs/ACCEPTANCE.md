# FELVERN acceptance

The browser evidence uses fictional pack assets and a **local test identity**. The normal local and preview Workers deny owner access. Provider handoffs and analytics observed in Playwright use intercepted requests. The Wrangler dry-run bundle excludes the fixture entry point and signing material, and migrations leave the catalog empty.

Local verification passed 75 Worker tests, 7 Chromium scenarios, and 10 smoke checks. The previous release verified D1 export and restore. All 42 screenshot hashes are distinct. In three uncached, throttled mobile fixture loads, median LCP was 820 ms, maximum CLS was 0.00029 and maximum transfer was 80844 bytes. The median first interaction was 64 ms, with samples from 56 to 64 ms. Production INP needs field data.

## FELVERN logo v2

| Check | Evidence | Status |
|---|---|---|
| Master hash, export dimensions and channels, ICO frames, and maskable safe circle | [Generator output](evidence/brand-v2/asset-report.txt) | PASS |
| Shared wordmark uses the original rounded tile at 40 CSS px with no added background or halo | [100% header](evidence/brand-v2/header-100.png), [100% footer](evidence/brand-v2/footer-100.png), [150% header](evidence/brand-v2/header-150.png), [150% footer](evidence/brand-v2/footer-150.png) | PASS |
| Versioned asset paths and manifest | Local responses match the public files byte for byte. `rg` found no retired paths in active source or configuration. Historical captures retain their original URLs. [HTTP and DOM checks](evidence/brand-v2/verification.json) | PASS |
| Browser tab favicon | Fresh Chromium selected `/favicon.ico?v=2`. Windows Computer Use could not verify the InPrivate window URL and stopped before capturing native browser chrome. [Browser result](evidence/brand-v2/verification.json) | SCREENSHOT NOT VERIFIED |
| Local bundle and code checks | Wrangler dry-run bundle, TypeScript, Biome on changed frontend files, and 75 Worker tests passed. `npm run build` still requires `scripts/ops.mjs`, which was already missing from the working tree. | DRY RUN PASS |

## Casting Studio home

- Chromium scrolled through the storefront at 1440×900, 1024×900, 768×900, 430×932, 390×844 and 360×800. Every section stayed visible, horizontal overflow was zero and home videos had no native controls. The 430 px page measured 4,402 px tall. At 360–430 px, the header measured 57 px and kept all three links visible. [Full-page desktop](evidence/casting-studio/home-1440.jpg) · [1024 px](evidence/casting-studio/home-1024.jpg) · [768 px](evidence/casting-studio/home-768.jpg) · [430 px](evidence/casting-studio/home-430.jpg) · [390 px](evidence/casting-studio/home-390.jpg) · [360 px](evidence/casting-studio/home-360.jpg) · [430 px before scrolling](evidence/casting-studio/430-unscrolled.jpg)
- The story completed three cycles on desktop and one on mobile. Its resting frame showed all reference slots and the scene previews with JavaScript disabled and with reduced motion. Keyboard checks covered every pack control, the ZIP, all trust details and the playback controls. Both Chromium and WebKit played muted hero and proof video. Scrolling the mobile proof strip paused the previous clip. [Browser results](evidence/casting-studio/browser-results.json) · [No JavaScript](evidence/casting-studio/no-js-resting.jpg) · [Reduced motion](evidence/casting-studio/reduced-resting.jpg)
- The timeline frames differ at each sampled second. Desktop [0](evidence/casting-studio/story-1440-0s.jpg), [2](evidence/casting-studio/story-1440-2s.jpg), [4](evidence/casting-studio/story-1440-4s.jpg), [6](evidence/casting-studio/story-1440-6s.jpg), [8](evidence/casting-studio/story-1440-8s.jpg). Mobile [0](evidence/casting-studio/story-430-0s.jpg), [2](evidence/casting-studio/story-430-2s.jpg), [4](evidence/casting-studio/story-430-4s.jpg), [6](evidence/casting-studio/story-430-6s.jpg), [8](evidence/casting-studio/story-430-8s.jpg).
- Decoding confirmed zero alpha at all four corners of the 21 view files. The masters are 2048×2560. FFprobe verified every clip has one video stream. [Media results](evidence/casting-studio/media-results.json) · [Composites](evidence/casting-studio/alpha-composites.jpg) · 2× edges [Hero](evidence/casting-studio/hero-edge-2x.jpg), [Kitchen](evidence/casting-studio/kitchen-edge-2x.jpg), [City](evidence/casting-studio/city-edge-2x.jpg), [Station](evidence/casting-studio/station-edge-2x.jpg)
- Lighthouse mobile measured Performance 60, Accessibility 100, Best Practices 100 and SEO 100 on the local production-mode Worker. The Performance score fell below the target of 90. The 22,472-byte hero poster and 269,623-byte initial transfer excluding video met both transfer budgets. [Lighthouse results](evidence/casting-studio/lighthouse-results.json)

## Document 08

| Criterion | Implementation | Verification | Status |
|---|---|---|---|
| Home 1. Wordmark and My Squad visible at 320 px and 200% text size; Meet the Besties hides below 400 px | `src/pages.tsx`, `public/site.css` | Home at all four widths, keyboard path and responsive navigation. [Header](evidence/home/header.png) | PASS |
| Home 2. Featured proposition, Get to know the Bestie and standard and conditional opening price | `src/pages.tsx`, `src/store.ts` | Offer on and off test. [Hero and stills](evidence/home/hero-and-two-shots.png) | PASS |
| Home 3. Two labeled settings, actual workflow fields, drift, keyboard video and fallback | `src/pages.tsx`, `src/index.tsx` | On-demand video request, playback event, failed video and JavaScript-disabled disclosure. [Playback](evidence/home/inline-playback.png) | PASS |
| Home 4. Every published character once, sorted, descriptive card link and empty state | `src/pages.tsx`, `src/store.ts` | Draft/hidden isolation and [catalog](evidence/home/all-characters.png), [empty catalog](evidence/public/empty-catalog.png) | PASS |
| Home 5. Reduced reference sample, download contents, workflow steps and credit requirement | `src/pages.tsx` | [Inside a pack](evidence/home/inside-a-pack.png) and browser detail link. | PASS |
| Home 6. Usage, risk, refund, creator, Gumroad and support links | `src/pages.tsx` | Browser follows recovery, support and legal links. [Use, limits and support](evidence/home/license-risk-support.png) | PASS |
| Five external creators complete the home comprehension tasks | `src/pages.tsx` | Requires participants and an actual pack. | NOT VERIFIED |
| Shared detail shows name, role, two shots, original crop, tested workflow and limits | `src/pages.tsx` | Publishing gates and [desktop proof](evidence/character/proof-summary-purchase.png) | PASS |
| Buyer can see exact download manifest, dimensions, ZIP version and prompt purposes | `src/pages.tsx`, `src/store.ts` | Field gates and [manifest](evidence/character/pack-manifest-workflow.png) | PASS |
| Storefront displays price, tax explanation, license summary, refund and buyer obligations | `src/pages.tsx` | Buy/Notify and offer tests. [Mobile detail](evidence/character/detail-mobile.png) | PASS |
| Adopt and Unlock identify the paid pack and open native checkout with wanted=true | `src/pages.tsx`, `src/forms.tsx`, `src/store.ts` | Worker checks the default on older listings and the owner-selected wording. Chromium verifies the checkout URL and JavaScript-disabled link. [Purchase block](evidence/character/proof-summary-purchase.png) | PASS |
| Guest checkout price and tax, required Terms, optional follow-up, cancel/retry and payment declines | `docs/ops/launch-runbook.md` | Requires eligible Gumroad account, a real product and its native test facility. | NOT VERIFIED |
| Native receipt and protected download, usable ZIP on desktop and mobile | `docs/ops/launch-runbook.md` | Requires real approved pack and Gumroad receipts. | NOT VERIFIED |
| My Squad guides returning buyers to the character pack through their Gumroad receipt | `src/pages.tsx` | Browser verifies Download character pack, View content and the missing-receipt support route. [Recovery](evidence/public/purchase-recovery.png) | PASS |
| Owner verifies the sale, resends to the original address and uses verified email corrections | `docs/ops/launch-runbook.md` | Requires native Gumroad account and receipt. | NOT VERIFIED |
| Optional post-use path preselects the character and records shot outcome/contact permissions | `src/forms.tsx`, `src/index.tsx` | Browser form submission and inbox. [Post-use form](evidence/feedback/post-use-outcome.png) | PASS |
| Before-purchase feedback, errors retain input, confirmation follows storage | `src/forms.tsx`, `src/index.tsx` | Validation, storage failure, keyboard and no-JS. [Validation](evidence/feedback/keyboard-validation.png), [confirmation](evidence/feedback/stored-confirmation.png) | PASS |
| Notify mode uses separately consented email and shows standard price | `src/pages.tsx`, `src/forms.tsx`, `src/index.tsx` | Buy/Notify tests and [notify consent](evidence/feedback/notify-consent.png) | PASS |
| Actual Kling production workflow, attribution, commercial rights and independent reproduction | `src/store.ts`, `docs/ops/launch-runbook.md` | Requires the seller's source files, paid plan, actual generations and independent creator checks. | NOT VERIFIED |
| Owner add/edit drafts, private preview, media gating and visibility | `src/forms.tsx`, `src/index.tsx`, `src/store.ts` | Local test identity. [Draft preview](evidence/owner/draft-preview.png), [editor](evidence/owner/empty-listing-editor.png) | PASS |
| Store offer values and shared native operations are available | `src/forms.tsx`, `src/store.ts` | Local store settings and price tests. [Settings](evidence/owner/offer-settings.png) | PASS |
| Shared native USD 10 discount cap and exhaustion; owner checks twice daily | `docs/ops/launch-runbook.md` | Requires Gumroad account and test products. | NOT VERIFIED |
| Publish requires rights and tests, locks details, permits ordering, hides and republishes | `src/index.tsx`, `src/store.ts` | Individual gates, saved revision, published lock and browser lifecycle. [Published lock](evidence/owner/published-lock.png), [hidden listing](evidence/owner/hidden-listing.png) | PASS |
| Compact owner catalog with mobile labels | `src/forms.tsx`, `public/site.css` | Local test identity and responsive axe check. [Desktop](evidence/owner/catalog-desktop.png), [mobile](evidence/owner/catalog-mobile.png) | PASS |
| Native order lookup, export, resend and refund route, no local sales ledger | `src/forms.tsx`, `migrations/0001_store.sql` | Owner settings and catalog expose native tools. Actual operation requires Gumroad. | PASS |
| Owner inbox new-first, oldest first, labels, consented contact, private outcome and distinct reporters | `src/index.tsx`, `src/forms.tsx` | Local test identity with tagged reports. [Inbox](evidence/owner/feedback-inbox.png), [review](evidence/owner/feedback-review.png), [summary](evidence/owner/blocker-summary.png) | PASS |
| D1 catalog, private proof records, feedback, versioned license and Gumroad boundaries | `migrations/0001_store.sql`, `src/store.ts`, `src/pages.tsx` | Migration, publication/feedback tests and [license](evidence/legal/versioned-license.png) | PASS |
| Signed admin identity on reads and writes, host, issuer, audience, expiry and owner email | `src/security.ts`, `src/index.tsx` | JWT matrix, CSRF and [anonymous denial](evidence/owner/anonymous-disallowed.png). Local test identity. | PASS |
| Real Cloudflare Access owner sign-in and enforced MFA | `docs/ops/launch-runbook.md` | Cloudflare credentials and real Access application/owner identity unavailable. | NOT VERIFIED |
| Bounded inputs, same-origin and CSRF, text escaping, honeypot, rate limit, no binary uploads | `src/security.ts`, `src/index.tsx`, `src/store.ts` | Worker request tests, browser invalid input and no-JS submission. | PASS |
| Public caching, strict headers, media allowlist, byte ranges and private/noindex responses | `src/security.ts`, `src/index.tsx`, `src/store.ts` | Header and media tests, [failed video](evidence/character/failed-video-fallback.png) | PASS |
| Server-rendered layout, reserved media, offscreen deferral, poster, initial transfer and mobile lab timing | `src/pages.tsx`, `public/site.css`, `src/store.ts` | [Three uncached local mobile lab loads](evidence/mobile-lab.json) with test media. No media request before play. | PASS |
| Production p75 LCP/INP/CLS, actual catalog transfer and physical mobile network test | `test/browser.spec.ts`, `docs/ops/launch-runbook.md` | Live deployment, launch media and field sample unavailable. | NOT VERIFIED |
| WCAG browser checks, visible focus, keyboard, labeled controls, errors, 320 px reflow and 200% text resize | `src/forms.tsx`, `src/pages.tsx`, `public/site.css` | Playwright axe A/AA, keyboard path, responsive 320–1440 px. [Keyboard form](evidence/feedback/keyboard-validation.png), [200% text resize](evidence/home/text-resize-200.png) | PASS |
| Screen reader purchase path and hosted checkout accessibility | `docs/ops/launch-runbook.md` | Requires assistive-technology operator and active Gumroad product. | NOT VERIFIED |
| Unique canonical, title, description and social image, sitemap only public, private noindex | `src/index.tsx`, `src/pages.tsx` | Local canonical URL assertion and sitemap/robots tests. | PASS |
| Live shared-link and social card verification | `src/pages.tsx`, `docs/ops/launch-runbook.md` | Requires public domain deployment and actual listing. | NOT VERIFIED |
| Privacy notice, seller/contact configuration, retention and rights request route | `src/pages.tsx`, `src/index.tsx` | [Privacy notice](evidence/legal/privacy-notice.png), feedback scrub tests. Real controller/contact are required for deployment. | PASS |
| Analytics routes, consent preference, clean URLs and once-per-action goals | `public/analytics.js`, `src/security.ts`, `src/index.tsx` | Browser intercepts vendor endpoints, tests play/click/submission events and normal operation with tracking blocked. [Opt-out](evidence/public/analytics-opt-out.png) | PASS |
| Live Plausible event delivery | `docs/ops/launch-runbook.md` | Production Plausible URL and account unavailable. | NOT VERIFIED |

## Document 12 launch gates

| Criterion | Implementation | Verification | Status |
|---|---|---|---|
| At least one original pack cleared for rights, workflow, independent use and ZIP handoff | `src/store.ts`, `docs/ops/launch-runbook.md` | Real assets, rights records and independent creators unavailable. | NOT VERIFIED |
| External visitors identify goods, workflow, limitations and credit responsibility | `src/pages.tsx`, `docs/ops/launch-runbook.md` | Requires five external creator sessions. | NOT VERIFIED |
| Approved Thai seller, payout, monitored support and tax and registration record | `docs/ops/launch-runbook.md` | Seller and monitored support inputs, bank/account verification and local tax decisions unavailable. | NOT VERIFIED |
| Live checkout SKU, price, shared cap, guest cancellation/payment, receipts, correct ZIP, recovery and owner remedies | `src/pages.tsx`, `src/forms.tsx`, `docs/ops/launch-runbook.md` | Requires native Gumroad products and test purchases. | NOT VERIFIED |
| Local mobile/keyboard, draft privacy, anonymous denial and simulated analytics without PII | `test/browser.spec.ts`, `test/worker.test.ts` | Local browser, Worker and axe tests. | PASS |
| Database export and recovery | `scripts/ops.mjs` | Local D1 SQL export and restore into an isolated database. | PASS |
| Remote smoke, version rollback, real owner login and mobile data | `scripts/ops.mjs`, `docs/ops/launch-runbook.md` | Production and preview credentials, domains and physical device unavailable. | NOT VERIFIED |
| Four campaign links and manual weekly reconciliation | `docs/ops/launch-runbook.md`, `docs/ops/weekly-tally.csv` | Tag templates and empty tally reviewed. Live campaign links require published listings. | PASS |
| Paid-validation and post-launch learning gates | `docs/ops/launch-runbook.md`, `docs/ops/weekly-tally.csv` | Requires genuine consenting creators, paid buyers and settlement activity. | NOT VERIFIED |
