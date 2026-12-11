# FlowDesk: Implementation Plan (Phase 9.8)

**Status:** **approved 2026-12-09 (D9-15)**; authoritative development roadmap. Progress: §6; D0 record: §7.

**Companion:** [DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md) holds the architecture, mappings and decisions. This file orders the work and defines when each step is done.

**Tags:** [PRD], [Interpretation], [Recommendation], [Gap].

## 0. Phase 9.9 scope and transition to development

### 0.1 What Phase 9.9 is (approved, HD-06)
The phase log lists 9.9 as the final step of Phase 9 ("final consolidation"). Several specs earlier said "browser verification (9.6 / 9.9)". Browser verification needs a working site, so it **cannot** happen in 9.9 without building the site first. Proposed clarification:

| Phase 9.9 includes (pre-development, no application code) | Moves to development (D0 – D7) |
|---|---|
| Final cross-document consistency pass after the 9.8 decisions (ST-01, HD-01 – HD-06, MD-01, MD-02) are applied to their specs | All implementation |
| Applying the approved HD-04 alt texts to PRODUCT_VISUALS / ACCESSIBILITY §9 and the HD-01 / HD-02 / MD-01 copy to WEBSITE_COPY | All browser verification (AT-, A-, B-, V- IDs; RESPONSIVE §18) |
| Final Figma QA: production frames, page 99 untouched, references current; file rename (open since Phase 5) | Lighthouse and lab performance |
| Freezing a **design baseline** (reference PNG set + manifest hashes) that D6 compares against | Closing AX-12, AX-15, PC-02 and the other "browser level" findings |
| Updating CLAUDE.md to "Phase 9 complete; development authorised from D0" | — |

Earlier mentions of "9.9 browser verification" are therefore read as **D6** (logged in DESIGN_AUDIT §8.7 and handoff §19).

### 0.2 Transition (approved)
Phase 9.9 flows directly into D0 without a separate approval unless a material blocker is found. From D0 onwards each D-phase ends with a concise, evidence-based checkpoint report and needs approval before the next.

**Working principles (D9-15):** working implementation over further planning; **browser verification runs incrementally in every phase** (smoke, visual and accessibility checks for what that phase builds), with the comprehensive matrix in D6; routine engineering decisions are made independently; approval is requested only for material design, architecture or scope changes.

## 1. Phase overview and ordering

```
D0 Foundation ─► D1 Shared primitives ─► D2 Static homepage sections ─┬─► D5 Interaction & motion ─► D6 Verification & optimisation ─► D7 Production readiness
                                    └──► D3 Product visuals ─────────┤
                                    └──► D4 Privacy, 404, metadata ──┘
```

| Phase | Sequential / parallel | Depends on |
|---|---|---|
| D0 | First | ST-01, HD-03 approved |
| D1 | After D0 | D0 |
| D2, D3, D4 | **Parallel** after D1 (separate files; D2 places PV slots that D3 fills) | D1; D3 needs HD-04; D4 needs HD-01, HD-02, MD-01 |
| D5 | After D2 + D3 (behaviour hooks into finished markup) | D2, D3 |
| D6 | After D4 + D5 | All |
| D7 | **Deferred** (hosting not authorised) | D6; domain, host |

## 2. Phases

### D0 Foundation
- **Objective:** an empty but correct project that builds static HTML with the approved tokens and fonts.
- **Dependencies:** ST-01, HD-03 approved.
- **Tasks:**
  1. `git init`. Add `.gitignore` (`node_modules`, `dist`, `.playwright-mcp`, `test-results`, `playwright-report`).
  2. Create the Astro project **in place**, without overwriting the spec files. Static output; TypeScript strict; `build.format: 'file'`; `build.inlineStylesheets: 'never'`.
  3. Create `src/styles/tokens.css` from DESIGN_SYSTEM §15.8, plus the aliases in handoff §9 (font stacks, z-index HD-05, motion §18, layout helpers).
  4. Font pipeline: `@font-face` and the metric-fallback faces from ASSET §19.2; preload both WOFF2 files; ship the OFL texts.
  5. Root assets in `public/`, plus a hash test against ASSET_MANIFEST.json.
  6. `BaseLayout` with `lang="en"`, the CSP meta baseline and `noindex` by default (MD-02 preview rule).
  7. Dev tooling: Playwright, axe, Vitest, html-validate. npm scripts: `dev`, `build`, `preview`, `test`, `test:e2e`, `check`.
- **Deliverables:** a building project; a blank page rendering the fonts; the test harness running one smoke test.
- **Acceptance:**
  - `npm run build` produces `dist/index.html` with no inline script or style.
  - Fonts load from `/fonts/` (network panel: 0 third-party requests).
  - The manifest hash test passes.
  - Computed `--fd-*` values equal DESIGN_SYSTEM §15.8.
- **Verification:** AT-03 (partial), font coverage spot check, CSP console clean.
- **Checkpoint:** structure review, then approval.

### D1 Shared primitives
- **Objective:** the reusable components of handoff §7, static.
- **Tasks:** `SkipLink`, `Header` (static: bar ≥ 1024, trigger < 1024 hidden without JS), `Logo`, `NavList`, `Button`, `TextLink`, `Icon` (stroke map E1–E5), `Badge`, `SectionLabel`, `HeadingGroup`, `Footer`, `Decor`, the `WaitlistForm` **static fail-safe markup** (handoff §13, no behaviour), and responsive layout utilities (container formula, gutters, fluid type).
- **Deliverables:** a component review page, dev only and excluded from the build (`src/pages/_dev/…`, or the Playwright fixture), showing each component's states.
- **Acceptance:**
  - Each component matches its board reference (`exports/references/components/`) at 1×.
  - Focus rings use the token.
  - 44 × 44 hit areas (AD-05).
  - The form markup has no `<form>`, no `name` and `aria-disabled`.
- **Verification:** visual diff against the component references; AT-05, AT-08 (partial), AT-30.
- **Checkpoint:** approval.

### D2 Static homepage sections (parallel with D3, D4)
- **Objective:** S00–S10 complete and readable with **no JavaScript**.
- **Tasks:**
  1. Sections in order, with the copy verbatim from WEBSITE_COPY.
  2. Landmarks and outline per ACCESSIBILITY §3 – §4.
  3. Anchor IDs.
  4. Responsive CSS per RESPONSIVE §8, §21, including the S05 / S06 composition switch, the 960 cap and the RS-08 query.
  5. PV slots with fixed aspect boxes, so there is no CLS when D3 fills them.
  6. S08 FAQ expanded by default.
- **Acceptance:**
  - Section screenshots match the desktop, tablet and mobile references within the D6 threshold, at 1440 / 768 / 390.
  - There is no horizontal overflow from 320 to 2560.
  - With JS disabled, all content is present (A-10).
- **Verification:** AT-01, AT-02, AT-04, AT-06, AT-31; RESPONSIVE §18 width matrix (static part).
- **Checkpoint:** visual review per section, then approval.

### D3 Product visuals (parallel with D2, D4)
- **Objective:** 10 PV IDs and 20 compositions as HTML/CSS with inline SVG (AS-01).
- **Dependencies:** HD-04 decided.
- **Tasks:**
  1. `dataset.ts` from PRODUCT_VISUALS §2, plus the per-PV view modules.
  2. Unit tests: totals equal the sum of rows; dates match the records; DC-04 kept.
  3. The `Pv*` primitives.
  4. Compositions in this order: PV-01 → PV-03 … PV-07 (S05) → PV-08 … PV-11 (S06), then the mobile compositions.
  5. `role="img"` wrapper with the approved name; inner `inert` and `aria-hidden`.
  6. PV-01 window and crop rules.
  7. Narrow wrap rules C-41 – C-49.
- **Acceptance:**
  - Each composition matches `exports/references/product-visuals/` at 1× (fonts aside).
  - 0 focus stops inside PVs; computed font-size ≥ 12 px for every text node.
  - No `transform: scale`.
  - Every figure, name and date appears in PRODUCT_VISUALS (scripted string check).
- **Verification:** AT-14, AT-20, AT-21, A-08.
- **Checkpoint:** PV-by-PV review, then approval.

### D4 Privacy, 404 and metadata (parallel with D2, D3)
- **Objective:** `/privacy`, `/404` and every page head.
- **Dependencies:** HD-01, HD-02, MD-01 decided.
- **Tasks:**
  1. Privacy page from the Figma `156:2095` / `156:2164` and WEBSITE_COPY copy.
  2. 404 page from the Figma `162:2377` / `162:2455` (numeral `aria-hidden`; one h1; primary button link to `/`).
  3. Per-page title, description and robots.
  4. OG and Twitter tags, gated on `SITE_URL` (omitted when unset).
  5. Icons and `theme-color`.
  6. `robots.txt` (`Disallow: /` for preview builds).
  7. No sitemap unless MD-02 = index.
- **Acceptance:**
  - The privacy and 404 pages match their references (`privacy/`, `not-found/`).
  - The footer Privacy link carries `aria-current="page"` on `/privacy`.
  - Nav links resolve to `/#…`.
  - html-validate is clean.
  - No absolute URL is emitted without `SITE_URL`.
- **Verification:** AT-03, AT-15, AT-29; OG preview check when the domain exists (D7).
- **Checkpoint:** approval.

### D5 Interaction and motion
- **Objective:** every INT-* behaviour as progressive enhancement (handoff §11), plus the demo form logic (handoff §13).
- **Order** (each module independently safe):
  1. init framework (feature detection, ready classes, cleanup);
  2. header scrolled state;
  3. menu;
  4. anchors and scroll-spy;
  5. FAQ;
  6. form state machine and UI;
  7. reveals;
  8. hero thread;
  9. S03 statement;
  10. S05 sticky (last; most complex).
- **Acceptance:**
  - Each INT-* acceptance criterion holds.
  - With JS off, with init throwing, and without IntersectionObserver, the page equals D2.
  - Reduced motion follows every INTERACTION §14 row.
  - Form: 800 ms delay, both error triggers, no requests, no storage.
  - No console errors.
- **Verification:** V-01 – V-12; A-01 – A-10; AT-07, AT-10 – AT-12, AT-17 – AT-19, AT-22 – AT-28, AT-39 – AT-41, AT-43 – AT-51 (first pass, Playwright-automatable parts).
- **Checkpoint:** behaviour demo per group, then approval.

### D6 Verification and optimisation
- **Objective:** run the full matrix (§3), measure performance and fix defects.
- **Tasks:**
  1. Run every automated suite in Chromium, Firefox and WebKit.
  2. Run the manual matrix (screen readers, devices, zoom, forced colours).
  3. Lab performance: Lighthouse mobile, median of three runs.
  4. Check DOM count, HTML weight and inline-icon repetition (sprite decision, handoff §15).
  5. Try `content-visibility` only if measurements justify it.
  6. Log every result against its ID.
- **Acceptance:**
  - Every H-priority row is run and recorded.
  - Failures are either fixed or logged as findings with a decision.
  - Budgets: lab LCP ≤ 2.5 s, CLS ≤ 0.1 and TBT reported (INP is a field metric; there is no field data, so it is stated as unmeasured), DOM ≤ 2,000, HTML ≤ 100 KB.
- **Deliverable:** `VERIFICATION_REPORT.md`, with results per ID, evidence screenshots and the browser and AT versions used.
- **Checkpoint:** approval. Only now can findings move to "browser verified".

### D7 Production readiness
- **Status:** **deferred** (D9-15): no domain, paid hosting, public deployment or remote repository. The production build must stay portable static output so D7 can run later.
- **Dependencies:** domain and host chosen, and deployment authorised.
- **Tasks:**
  1. Set `SITE_URL`.
  2. Canonical, OG absolute URLs.
  3. CSP and security headers as response headers (`frame-ancestors 'none'`).
  4. `X-Robots-Tag` on previews.
  5. Clean-URL behaviour for `/privacy`; 404 wiring.
  6. Re-check the privacy-page ⚑ statements against the host's actual logging.
  7. Re-run the smoke and form-privacy suites on the deployed preview.
- **Acceptance:**
  - Headers verified on the deployed URL.
  - The social preview renders in a validator.
  - ⚑ statements are true for the host.
- **Checkpoint:** approval before any public deployment. Deployment itself is outside this plan unless authorised.

## 3. QA strategy

**IDs are preserved exactly.** No new ID replaces an existing one. New implementation checks use the prefix `IMP-` only where no ID exists.

| ID family | Source | Run in |
|---|---|---|
| AT-01 – AT-51 | ACCESSIBILITY §16 (umbrella matrix; includes the original A-, B-, V- IDs) | D2 – D6 |
| A-01 – A-10, V-01 – V-12 | INTERACTION §16 – §17 | D5 – D6 |
| B-01 – B-12 | RESPONSIVE §20 | D2, D6 |
| 20-width matrix | RESPONSIVE §18 | D2, D6 |
| Asset checks | ASSET §17 (hashes, strokes, PV minimum size) | D0, D3 |

### 3.1 Automated (Playwright, run locally and in the Playwright MCP review)
- **Visual comparison:**
  - per-section `locator.screenshot()` at 1440 / 768 / 390 (DPR 1) against `exports/references/` (desktop, tablet and mobile full references cropped by section bounds, plus the PV and component references);
  - a `maxDiffPixelRatio` threshold set at D2 after a calibration run, because browser text rasterisation differs from Figma;
  - an HTML side-by-side report for human review.

  A pixel threshold is an aid, not an acceptance on its own. Every section also gets a human review (Playwright MCP screenshots shown at the checkpoint).
- **Layout:** the 20 widths; boundary pairs 767/768, 1023/1024, 1439/1440; heights 479/480/481, 759/760, 399/400; assertions on `scrollWidth ≤ clientWidth`, sticky state and header position.
- **Accessibility:**
  - axe on each page and state (menu open, FAQ states, form states);
  - accessibility-tree snapshots for names, roles, `aria-current` and `aria-expanded`;
  - tab-order capture compared with A11Y §6;
  - computed font-size ≥ 12 px inside PVs;
  - hit-area geometry.
- **Behaviour:** menu, Esc and focus return; scroll-spy; FAQ; S05 step tracking; reduced motion via `emulateMedia`.
- **Progressive enhancement:** `javaScriptEnabled: false`; module blocked by route abort; IntersectionObserver deleted through an init script.
- **Form privacy:**
  - request listener asserts 0 requests after page load during every form path;
  - storage, cookie and IndexedDB snapshots before and after;
  - URL unchanged;
  - console has no value logged.
- **Unit (Vitest):** form validation and state machine; PV dataset integrity; asset hash checks.
- **Static:** html-validate, TypeScript `--noEmit`, a lint rule banning `fetch`, `XMLHttpRequest`, `sendBeacon`, `localStorage`, `sessionStorage`, `indexedDB` and `document.cookie` in `src/`.

### 3.2 Manual
- **Screen readers:** NVDA + Firefox and Chrome (Windows, available locally); VoiceOver + Safari macOS and iOS (needs Apple hardware; dependency).
- **Devices:** iOS Safari, Android Chrome (B-01, B-06, AT-36 – AT-38).
- **Display modes:** browser zoom 200 % / 400 %, text-only 200 %, Windows forced colours (AT-09).
- **Motion:** OS reduced-motion setting.
- **Review:** design review of each visual diff.

### 3.3 Reporting rules
- A test is "passed" only when it has been executed against the built site, with the browser and version recorded.
- Statuses: Not run · Pass · Fail · Blocked (dependency) · N/A with reason.
- Findings keep the DESIGN_AUDIT levels: design → spec → asset → **browser verified**.
- No WCAG conformance claim is made at any point (D9-13). The report states the target and the results only.

## 4. Proposed project structure (created at D0, not before)

```
FlowDesk/
  (existing specs, assets/, exports/, references/ — unchanged)
  package.json, astro.config.mjs, tsconfig.json, playwright.config.ts, vitest.config.ts, .gitignore
  public/            favicon.ico, favicon.svg, apple-touch-icon.png, og-image-1200x630.jpg, robots.txt  (copies, hash-tested)
  src/
    pages/           index.astro, privacy.astro, 404.astro
    layouts/         BaseLayout.astro
    components/      Header, NavList, MenuPanel, Footer, Button, TextLink, Icon, Badge, … , WaitlistForm
    sections/        S01Hero … S09Waitlist
    components/pv/   PV01 … PV11 + ui/ primitives
    data/pv/         dataset.ts, pv01.ts … pv11.ts
    scripts/         init.ts, header.ts, menu.ts, scrollspy.ts, faq.ts, waitlist.ts, reveal.ts, thread.ts, statement.ts, s05.ts, breakpoints.ts
    styles/          tokens.css, fonts.css, base.css, layout.css, motion.css
    assets/fonts/    (imported from /assets/fonts at build, or copied; decided at D0)
  tests/             e2e/, visual/, a11y/, unit/
```

Nothing in this tree exists yet. Directories are created only when their first real file is written.

## 5. Risks

| Risk | Mitigation |
|---|---|
| Browser text rendering ≠ Figma | Calibrated thresholds plus a human review; fonts are the same files |
| S05 sticky complexity | Built last in D5; stacked mode is the default and always correct |
| DOM size with duplicated compositions | Measured in D6. If over budget: trim hidden decorative nodes, switch icons to a `<symbol>` sprite, then raise with the user before changing the both-compositions strategy (ASSET §5.3) |
| CSP vs framework defaults | Verified in D0 (no inline output) |
| Hosting-dependent privacy statements | Re-checked at D7 |
| Missing Apple hardware for VoiceOver | Listed as a dependency; results "Blocked" until available |

## 6. Progress tracker

| Phase | Status | Date | Evidence / notes |
|---|---|---|---|
| 9.9 Pre-development QA | **Approved** | 2026-12-09 | CLAUDE.md phase log; DESIGN_AUDIT §8.8; `exports/references/BASELINE.json` |
| D0 Foundation | **Approved** | 2026-12-09 | §7; commit `4d84c50`; dependency correction §7.1, commit `11fc1ac` |
| D1 Shared components | **Approved** | 2026-12-10 | §8; dev-only review at `/_dev/components`; evidence `exports/d1/` |
| D2 Homepage · D3 Product visuals · D4 Privacy, 404, metadata | **Approved** | 2026-12-10 | §8A; evidence `exports/d2/` |
| D5 Interaction · D6 Verification (one milestone, as instructed) | **Approved** (local completion; HTML size deviation accepted); P2 corrections closed (`fec75a0`); **final technical acceptance 2026-12-11** | 2026-12-10 | §8B; evidence `exports/d6/` |
| D7 | Deferred | — | Hosting not authorised |

## 7. D0 record (2026-12-09)

**Environment:** Windows 11, Node 22.17.0, npm 11.6.2, git 2.51.0. Local only: no remote, no deployment.

**Dependencies (exact versions, lockfile committed):**

| Package | Version | Type | Purpose |
|---|---|---|---|
| astro | 6.4.8 | runtime (build) | Static site generator; ships no client runtime |
| typescript | 6.0.3 | dev | Type checking |
| @astrojs/check | 0.9.12 | dev | `.astro` type checking (language server pinned, below) |
| @types/node | 22.x | dev | Types for tests and config |
| @playwright/test | 1.65.2 | dev | E2E, visual, network and storage checks (Chromium, Firefox, WebKit installed) |
| @axe-core/playwright | 4.14.1 | dev | Automated accessibility subset |
| vitest | 5.1.2 | dev | Unit tests |
| html-validate | 11.27.0 | dev | Markup validation of `dist/` |

**Deviations and issues (logged; none changes design, scope or the approved architecture):**

| # | Item | Decision |
|---|---|---|
| D0-01 | ~~Astro 7 requires Node ≥ 22.23.4; this machine has 22.17.0~~ **Wrong premise, resolved in §7.1** (machine has 22.23.5) | Astro **6.4.8** (Node ≥ 22.12) pinned. Same static-output architecture. Upgrade path: update Node, then Astro 7 (routine). |
| D0-02 | `npm audit`: advisories on astro ≤ 7.4.6, its esbuild (dev server, Windows file read) and sharp | Applicability: SSR, adapter, island, image-endpoint and JSX/MDX advisories do not apply (static, no islands, no MDX, no adapter); sharp avoided (`passthroughImageService`); dev server bound to `localhost` only. **Residual risk: local dev server only.** Fix requires D0-01's Node update. **Recommend updating Node before D2.** |
| D0-03 | `astro check` crashed (language server 2.17.3 loads an ESM/WASM package that fails on Node 22.17) | `overrides` pins `@astrojs/language-server` 2.16.16; check now reports 0 errors. Remove the override after the Node update. |
| D0-04 | Astro CLI telemetry is on by default | Disabled (`astro telemetry disable`, user-level Astro setting). |
| D0-05 | CSS minifier writes `800ms` as `.8s` | Equivalent value; tests compare durations numerically. |
| D0-06 | **WebKit fetched each font twice** (preload not reused); Chromium and Firefox once | Recorded as a D6 performance item (Playwright annotation). Do not remove the preload without measurement. |
| D0-07 | html-validate `no-redundant-role` flags `<ul role="list">` | Rule disabled: the role is deliberate (WebKit drops list semantics under `list-style: none`). |
| D0-08 | CSP meta is production-only | The dev server needs inline styles and a WebSocket; all e2e tests run against the production build. |
| D0-09 | Headed Windows browsers have a 15 px classic scrollbar, so a 1440 window gives a 1425 px layout | As specified (container/type use `%` and `cqi`). **D2 visual comparisons must size the viewport so the layout width equals the reference width** (or run headless without a scrollbar). |
| D0-10 | Git identity: none configured globally | Repo-local `user.name` "FlowDesk" with the account email; change with `git config --local` if preferred. |

**Structure created** (no empty directories):
```
astro.config.mjs · tsconfig.json · package.json · package-lock.json · vitest.config.ts · playwright.config.ts · .htmlvalidate.json · .gitignore · .gitattributes
public/   favicon.svg · favicon.ico · apple-touch-icon.png · og-image-1200x630.jpg · robots.txt (Disallow: /) · fonts/ (2 WOFF2 + 2 OFL)
src/layouts/BaseLayout.astro     head (title, description, robots noindex, theme colour, icons, font preloads, production CSP; OG/canonical only with SITE_URL), skip link, <main id="main">
src/pages/index.astro            TEMPORARY foundation page (replaced in D2)
src/styles/  tokens.css (generated, DS §15.8) · motion.css (generated, INT §2.5) · fonts.css (ASSET §19.2) · aliases.css (layout helpers, icon stroke, z-index HD-05) · base.css (reset, type roles, container, focus, skip link)
tools/tokens.mjs                 regenerates/checks the token files from the specs
tests/unit/foundation.test.ts    13 tests · tests/e2e/smoke.spec.ts 14 tests × 3 browsers
```

**Verification (run 2026-12-09 against the production build unless noted):**

| Check | Result |
|---|---|
| `npm run build` | Pass: 1 page, no inline `<script>`/`<style>`/`style=""` |
| `npm run check` (astro check + html-validate) | Pass: 0 errors |
| `npm test` (Vitest) | 13 / 13 pass: public copies and all 32 manifest hashes match; tokens/motion files equal the specs; #84430A; 800 ms; no network/storage APIs in `src/` |
| `npm run test:e2e` (Playwright: Chromium, Firefox, WebKit) | 41 pass, 1 skipped (WebKit Tab-to-link needs Option+Tab; manual pass). Covers: head and `noindex`; CSP present; first-party requests only; no console errors; fonts load (5 faces); token values; skip link (AT-05 partial); no overflow at 320 / 390 / 768 / 1024 / 1440 / 2560 (AT-31 partial); container formula; axe 0 violations (foundation page only) |
| Browser smoke (Playwright MCP, dev server, Chromium) | Pass: page renders with Inter and Bricolage loaded, only `localhost` requests, 0 console warnings; 1440: display 83.1 px (fluid, 1425 layout width), container 1191; 390: display 44 px, section weight 500, container 335, no overflow |

These are foundation checks only; no AT-/A-/B-/V- ID is closed by D0.

### 7.1 Dependency correction (2026-12-09, after D0 approval)

**Correction to D0-01.** The D0 report said this machine ran Node 22.17.0. That value came from an earlier session note and was not re-checked. The installed machine-wide Node (`C:\Program Files\nodejs`, file dated 2026-11-11) is **v22.23.5**, which already meets Astro 7's requirement (`node >=22.23.4`, from the astro@7.4.14 package metadata). No machine-level change was needed. (A checksum-verified portable Node 22.24.0 was downloaded during the investigation and then deleted, unused.)

| Item | Before | After |
|---|---|---|
| astro | 6.4.8 | **7.4.14** (latest stable; Vite 8.4.2) |
| `@astrojs/language-server` override | 2.16.16 | **Removed** (2.17.3 works on Node 22.23.5) |
| `engines.node` | >=22.12.0 | **>=22.23.4**, enforced by `.npmrc` `engine-strict=true` |
| `npm audit` | 3 (1 low, 1 high, 1 critical) | **0 vulnerabilities** (all dependencies, dev included) |
| Other dependencies | — | Unchanged |

D0-01, D0-02 and D0-03 are **resolved**. New note D0-11: the Vite 8 CSS minifier lowercases and shortens hex values (`#FFFFFF` → `#fff`); the smoke test compares normalised hex.

**Recommended, not required:** update the machine-wide Node to **22.24.0** (security release, 2026-12-07) when convenient (download `https://nodejs.org/dist/v22.24.0/node-v22.24.0-x64.msi`, check it against `SHASUMS256.txt` in the same folder, and run it; the installer asks for administrator approval and upgrades `C:\Program Files\nodejs` in place). Node 22 is in maintenance until April 2027; plan a move to Node 24 LTS after the project's current phase.

**Regression after the upgrade:** build pass · astro check 0 errors · html-validate 0 errors · Vitest 13/13 · Playwright 41 pass, 1 skipped (same as D0) · CSP present, no inline code · fonts load in all three engines (WebKit still fetches each font twice: D0-06 open).

### 7.2 Open limitations carried forward (not resolved without evidence)

| Item | Where verified |
|---|---|
| AX-15 and all remaining browser-dependent accessibility tests (AT-, A-, B-, V- IDs) | D2–D6 |
| D0-06 WebKit duplicate font requests (preload not reused) | D6 performance |
| Manual keyboard navigation (incl. WebKit Option+Tab link focus) | Each phase; full pass D6 |
| D0-09 Windows classic scrollbar: **visual comparisons must set the viewport so the layout width (`documentElement.clientWidth`) equals the reference width** | Every visual comparison |
| Real devices (iOS Safari, Android Chrome) and screen readers (NVDA, VoiceOver) | D6 (VoiceOver needs Apple hardware) |
| Hosting-dependent privacy statements (⚑), CSP as headers, domain, deployment | Deferred (D7) |
| npm audit 2026-12-10: 4 moderate (`css-what` ≤ 8.0.0 via `css-select` → `svgo` → `astro` 7.4.14; GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff). Build-time SVG optimisation only; the site inlines SVGs with `?raw`, so svgo never processes them, and nothing ships to the browser. The only offered fix is `npm audit fix --force` → astro 5.15.9 (breaking, not applied per instruction). Re-check for an upstream astro/svgo release before D6 | D6 / next dependency review |
| D1-03 error-border rendering (1 px border + 0.5 px inset instead of a 1.5 px border) | D6 visual pass; real devices |
| D1-04 Email-input hover token `border/strong` does not exist | **Resolved** 2026-12-10: no hover state; INT-CMP corrected |
| D1-12 Firefox launch/context timeouts under parallel load (tests pass serially) | D6 test infrastructure |

## 8. D1 record (2026-12-10)

**Scope delivered:** the reusable components of DEVELOPER_HANDOFF §7 and the shared product-visual primitives, static, with a development-only review page. No homepage section, PV assembly, supporting page or behaviour module (menu, scroll-spy, FAQ toggle, form state machine) was built: those are D2–D5.

### 8.1 Components (`src/components/`)

| Component | Figma | Variants and states (real or static presentation) |
|---|---|---|
| `SkipLink` | `90:898` | Clip-hidden at rest; fixed pill 12 × 20, 48 high, above the header on focus (corrected from D0) |
| `Logo` | `82:8` | On light / On dark; link (`#top` "FlowDesk, back to top" or `/` "FlowDesk home") with 44 px hit area; static mark |
| `Icon` | `6:*` | 23 masters inlined from `assets/icons/` (`?raw`); `aria-hidden`; stroke 1.5 ≤ 16, 1.75 > 16, `exception` (E1–E5), `scale` (S04) |
| `Button` | `7:46` | Primary / Secondary × Default, Hover, Pressed, Focus, Loading (`data-loading` + `aria-disabled`); `<a>` or `<button type="button">`; arrow; block |
| `TextLink` | `7:68` | Inline (underlined, AX-10) / Standalone × On light / On dark × Default, Hover, Focus; `aria-current="page"` |
| `NavList` (+ nav item) | `7:88` | One list for bar and panel (AD-01); Default, Hover, Active (`aria-current="location"` + Ink bar), Focus |
| `MenuTrigger` | `7:105` | Closed / Open × Default, Hover, Focus; one button, `aria-expanded`, `aria-controls="site-menu"` |
| `Header` (bar + menu panel + scrim) | `8:421`, `56:368` | Desktop / Tablet / Mobile × Top / Scrolled; menu ready / open; current item; no-JS fallback; AD-02 non-sticky < 480 h; `page: home | other` |
| `FooterLink`, `Footer` | `14:330`, `50:1601` | 27 / 47 px links; desktop, tablet, mobile; `page: home | other`; privacy link current |
| `Badge`, `SectionLabel`, `HeadingGroup` | `14:156`, `7:115`, `8:45` | Accent / On dark; Center / Left × Light / Dark; heading level ≠ style; Section / Display roles |
| `WaitlistForm` | `8:329`, `8:61` | Fail-safe served HTML; 8 visual states (Default, Focus, Populated, Error empty, Error invalid, Submitting, Success, Submission error) × Light / Dark × Stacked < 768 / Inline ≥ 768 |
| `FaqItem` | `14:230` | Served (heading + answer, expanded, no button) / enhanced (button + region) × Closed / Open × Default, Hover, Focus |
| `WorkflowStep` | `14:210` | Sequential (served) / Active (`aria-current="step"`) / Inactive; "Step n of 5" + h3 |
| `CapabilityTile` | `14:248` | White / Mist × Stacked ≥ 768 / Row < 768 |
| `Decor` | ASSET §8 | Glow (size and blur per section, D2), thread dot |
| `pv/ui/*` | `22:779` | `PvFrame` (`role="img"`, inner `aria-hidden` + `inert`), `PvPanel`, `PvChip` (5 tones), `PvTag` (2), `PvAvatar` (3), `PvFauxButton` (3 × 2, `span`), `PvInput` (+ drawn focus), `PvToggle` (on/off), `PvProgress` (25–100), `PvSidebarItem` (default/active, E1 option), `PvTimelineEvent` (3 tones), `PvAmount` (4 financial roles, tabular) |

Shared data: `nav-items.ts` (labels and anchors), `icon-names.ts`. Type roles added to `base.css` (labels) and `styles/product.css` (Product / Financial). No new tokens; no colour, duration or easing literals in component CSS (unit-tested).

### 8.2 Development-only review

- Routes `/_dev/components` and `/_dev/frame/<name>` live in `src/dev/` (not `src/pages/`) and are injected by an integration in `astro.config.mjs` **only** under `astro dev` or `FD_SHOWCASE=1` (built to `.showcase/`, git-ignored).
- **Local URL:** `npm run dev` → http://localhost:4321/_dev/components. Built variant (production CSS and CSP): `FD_SHOWCASE=1 npx astro build && FD_SHOWCASE=1 npx astro preview --port 4323` → http://127.0.0.1:4323/_dev/components.
- **Excluded from production:** `npm run build` writes `dist/index.html` only; the smoke test asserts `/_dev/components` and `/_dev/frame/*` return 404 and that no element carries `data-sim` or a showcase class.
- Simulated states use the showcase-only `data-sim` attribute or static props and are labelled "Simulated". Viewport-dependent components are shown in iframes whose CSS layout width equals the reference width (no border, checked by test).

### 8.3 Deviations, interpretations and rendering differences

| ID | Type | Item |
|---|---|---|
| D1-01 | Implementation | Showcase via injected routes (above). `.showcase/` is a separate output directory. |
| D1-02 | Implementation | The `[data-sim]` hook selectors (one generic focus rule plus per-component hover / pressed rules) ship in production CSS, inert (< 1 KB); no production element carries the attribute (tested). |
| D1-03 | Rendering difference | A 1.5 px border is snapped to 1 px by Chromium and Firefox at DPR 1 and 2, and by WebKit at DPR 1 (measured). The error emphasis is drawn as a 1 px `status/error/fg` border + 0.5 px inset shadow (1.5 px visual); the inline error pill is 62 high (Figma 63). Icon + text + border cue unchanged. |
| D1-04 | **Resolved** 2026-12-10 (D1 approval): no email-input hover; INTERACTION_SPECIFICATION INT-CMP corrected. | INT-CMP gives the email input a hover border `border/strong`; no such token exists and Figma `8:61` has no Hover variant. No hover was implemented. |
| D1-05 | Interpretation | No-JS header < 1024 (handoff §10 "wrapped row"): the links wrap in a row below the bar, the trigger is hidden, and the header is not sticky in that mode so anchors stay clear. |
| D1-06 | Per spec | FAQ served HTML is a heading + answer (INT-FAQ-01, no dead button); the enhanced markup is provided for D5. `role="region"` only on open enhanced items (§3.E.4 ≤ 6 rule). html-validate's `prefer-native-element` flags the spec's `div role="region"`; it appears only in enhanced specimens, never in served HTML. |
| D1-07 | Figma inconsistency | Dark Submission-error pill (`90:411`) has a `border/field` stroke that dark Default lacks; the spec ("border unchanged") was followed. Light and dark field error borders use `status/error/fg` (Figma `8:174`, `8:306`); error text on dark uses `fg-inverse`. |
| D1-08 | Rendering | D0's global `p { text-wrap: pretty }` breaks lines differently from Figma. The form microline uses normal wrapping to match its approved 2-line break; elsewhere `pretty` is kept and line breaks are to be reviewed per section in D2. |
| D1-09 | Copy | "What’s included" uses the typographic apostrophe as in Figma (WEBSITE_COPY shows a straight one). |
| D1-10 | Engine fix | Footer link columns: explicit 588 px nav width ≥ 1024 (Firefox and WebKit sized the `display: contents` group too narrow and overflowed by 85 px). |
| D1-11 | Open for D3 | E1: library Sidebar item `17:341` draws 1.5 px; ASSET §7.3 E1 lists 1.75 px for the PV sidebar "Item · Dashboard". `PvSidebarItem stroke="exception"` supports both; D3 applies it per context. Timeline Muted title colour (`text/secondary`) is an interpretation. |
| D1-12 | Test infrastructure | Playwright workers capped at 4; Firefox still had launch / context-close timeouts under parallel load (8 in the full run); all 8 pass when re-run serially. |
| D1-13 | Tooling | The Playwright MCP browser stopped responding (30 min); verification used local Playwright scripts and the test suite instead. |
| D1-14 | Rendering difference | Text widths differ from Figma by up to ~2 px (Button 193.3 vs 195; Loading 144.3 vs 142; skip link 156.2 vs 158) and text-box heights by < 2 px (Figma rounds line boxes). |

### 8.4 Verification (2026-12-10)

- **Geometry vs Figma** (`tests/e2e/components.spec.ts`): 32 component boxes and 13 frame boxes at exact layout widths (1440 / 768 / 390), tolerance 2.5–4 px; all pass in Chromium and WebKit, and in Firefox (3 of them only on the serial re-run, D1-12). Key values: nav bar 72; menu panel 390 × 323 / 768 × 251 (Figma 324 / 252); menu rows 55; inline form 480 × 135 (136), error 162 (164), success 73 (74); stacked 350 × 177 (178); FAQ 588 × 60 / 171 (170); steps 486 × 121 / 175 / 79 (122 / 177 / 79); tile 282 × 174 (175), row 350 × 103 (104); footer 1440 × 389 (388); chips 55 / 104 / 79 × 23.
- **Pixel comparison** with Figma renders (`exports/d1/D1-compare-*.png`: Figma, code, inverted difference): footer 1.98 % of pixels differ by > 32 levels, nav bar 3.26 %, inline form 5.44 %. Differences are glyph rasterisation and the ±2 px text-advance offsets above; no layout difference. Menu panel compared side by side (Figma render includes shadow bounds).
- **Semantics:** form fail-safe (no `<form>`, no `name`, `type="button"` + `aria-disabled`, empty live regions, describedby order), header landmarks and names, one nav list, `aria-current`, footer h2 groups and no contact / ©, FAQ served vs enhanced, PV inert images with no focus stops and ≥ 12 px text, icon stroke map.
- **Focus / keyboard:** token rings on light and dark; Tab order desktop (skip → logo → 4 links → CTA) and tablet (skip → logo → trigger → CTA); skip link 48 high at top 12. WebKit keyboard tests skipped (Option+Tab, D0-05).
- **Reduced motion:** spinner static (`animation: none`), nudge distance 0; rotating otherwise.
- **Responsive:** no overflow at 320 for all frames; layout switches at 768 / 1024 asserted.
- **axe** (WCAG 2.0–2.2 A/AA rule sets) on the review page and 5 frames: 0 violations in all three engines (the review page in Firefox on the serial re-run). Not a conformance claim.
- **Results:** Vitest 34 / 34. Playwright full run 223 passed, 3 skipped (WebKit keyboard), 8 Firefox infrastructure failures that pass serially (D1-12). astro check 0 errors; html-validate on `dist/` 0 errors.

## 8A. D2 – D4 record (2026-12-10)

Built together as authorised at D1 approval. Static, no JavaScript shipped; waitlist stays demo-only and inert (D5 adds behaviour).

- **D2:** `src/components/sections/S01Hero` … `S09Waitlist`, assembled in `src/pages/index.astro` with Header/Footer; copy in `src/content/home.ts`. Section heights match Figma within ~15 px at 1440 / 768 / 390 except the JS-gated items below.
- **D3:** PV-01, PV-01m, PV-03 – PV-11 (desktop + mobile) in `src/components/pv/`, shared patterns in `src/styles/pv.css`, data in `src/data/pv.ts` (reconciliation test `tests/unit/pv-data.test.ts`). Compared 1:1 against `exports/references/product-visuals/`; dev gallery `/_dev/frame/pv`.
- **D4:** `/privacy`, `/404` (noindex), per-page title/description, robots noindex, no OG/canonical without `SITE_URL`.
- **Material corrections during build:**
  - **Fonts (AS-05):** Figma renders Bricolage and Inter with automatic optical sizing (measured: 84 px heading 624 px wide = opsz 84; 56 px = opsz 56). The opsz-14 pin made every heading ~10 % too wide. Fonts rebuilt with the opsz axis variable (`*-opszauto.woff2`, 105 KB total, budget ≤ 160 KB); fallback metrics recomputed; ASSET_MANIFEST updated.
  - D1-04 resolved: no email-input hover; INTERACTION_SPECIFICATION INT-CMP corrected.
  - PvFrame inner wrapper now inherits the root flex layout; WorkflowStep renders note/aside slots only when non-empty; PvTimelineEvent spacing 16 → 8 (matches PV-01/PV-10 references).
- **Spec-driven differences from Figma (until D5):** S05 is stacked at ≥ 1440 (sticky needs `data-mode="sticky"` from JS; static sticky state verified in `/_dev/frame/s05-sticky`); FAQ fully expanded; header below 1024 shows the wrapped no-JS nav (menu trigger is D5); hero thread is static CSS.
- **Verification:** `npm test` 52/52 (incl. 4 new); `astro check` 0/0/0; html-validate clean; Playwright 303 tests across Chromium/Firefox/WebKit: 292 passed, 4 skipped, 7 Firefox timeouts under load, all 7 passed on rerun. New `tests/e2e/site.spec.ts` covers D2–D4 acceptance (structure, no-JS content, PV inert/≥ 12 px/no scale, privacy/404, overflow 320–2560, axe on all pages at 390/1440). Not a conformance claim; full browser/AT verification is D6.

## 8B. D5 – D6 record (2026-12-10)

Run as one milestone (instruction at D2–D4 approval). Progressive enhancement throughout: without JS, with a module throwing, or without IntersectionObserver the page is the D2 page.

**D5 – implemented** (`src/scripts/`, one bundled module + `public/fd-early.js` classic head script; CSP unchanged, no inline script/style):
- `nav.ts`: scrolled state (24 px sentinel); menu < 1024 (open/close animation 200/160 ms, scrim, `inert` outside, scroll lock with stable gutter, focus first link / return to trigger; closes on Esc, scrim, link, resize ≥ 1024, height < 480, popstate); in-page anchors (offset 88 / 16, smooth unless reduced, focus target heading; `#waitlist` → email field or success heading); scroll-spy (`aria-current="location"`, line 88 + 40 %).
- `faq.ts`: upgrades static Q/A to buttons; item 1 open; independent; grid-rows 240 ms; `hidden="until-found"` + `beforematch` where supported, else `hidden`; `role="region"` only when open.
- `form.ts`: demo state machine (validate on submit; empty/invalid messages; live-region vs focus routing; busy 800 ms "Joining…" + spinner, readonly, `aria-busy`; `?demo=error` / `error@example.com` → alert + "Try again"; editing clears; success focuses heading). No request, no storage. F-9 init-failure notice via `fd-early.js`.
- `motion.ts`: scroll reveals (threshold 0.2, once, stagger, above-fold instant, 3 s fail-safe); S02 preview reveal after fonts; hero thread SVG drawn 800 ms after it; S03 line fill ≥ 768.
- `walkthrough.ts`: S05 sticky at ≥ 1440 × ≥ 760 with motion allowed — steps and stage pin at 112, 5 × max(80vh, 640) segments, active step = segment at the 50 % line (rAF-throttled scroll read; the IO zero-height root proved unreliable), one `aria-current="step"`, transform-based card stack 240 ms, descriptions collapse via grid rows (stay in the a11y tree); mode re-evaluated on media change (150 ms) keeping the current step.
- Reduced motion: no reveal transforms, static thread, static spinner, S05 stacked, instant anchors.

**D6 – verification and fixes**
- Defects fixed: S05 track measured from the sticky list (page grew while scrolling) → measured from the static intro; anchor focus fallback fired mid-scroll on long jumps (600 → 2000 ms when `scrollend` exists); permanent `scrollbar-gutter` broke the fluid-margin test → only while locked; `[hidden]` reset blocked `until-found`.
- HTML weight: inline icons replaced by one `<symbol>` sprite (`IconSprite.astro`; stroke rule unchanged, inherited non-scaling stroke): homepage 131.1 → 119.5 KB (gzip ≈ 21 KB). **Budget 100 KB not met** — the remainder is the product visuals, including S05's mobile + desktop variants required by the one-DOM sticky/stacked design. Decision needed only if the budget is strict.
- Lab performance (Playwright Chromium, 390 × 844, 4× CPU, ~1.6 Mbps/150 ms; median of 3; **not Lighthouse**, which is not installed): FCP/LCP 1.94 s (≤ 2.5 ✓), CLS 0.06 (≤ 0.1 ✓), TBT 1.41 s (reported; almost entirely layout — same with JS off — mainly `text-wrap: balance/pretty` matching Figma line breaks; kept), DOM 1,710 (≤ 2,000 ✓), transfer 150 KB.
- `npm audit`: unchanged 4 moderate (css-what via svgo → astro 7.4.14, build-time only). astro 7.5.0 still depends on svgo ^4 and svgo latest still on css-what ^7: no upstream fix; `--force` not used.
- Tests: `npm test` 52/52; `npm run check` 0 errors/warnings, html-validate clean; Playwright 371 tests × Chromium/Firefox/WebKit (new `tests/e2e/interaction.spec.ts`, 23 per browser): 365 passed, 4 skipped first run; 1 Firefox launch timeout (passed on rerun), 2 WebKit test-side issues fixed (busy state read in the click task; WebKit Tab skips links by default → that test skipped in WebKit); final Chromium run 124/124, WebKit + Firefox rerun 47 passed / 1 skipped.
- Visual: enhanced states captured in `exports/d6/` (hero, full pages 1440/768/390 with JS, menu open, S05 sticky steps 1/3/5, FAQ, form empty-error/busy/success/demo-error) and reviewed against the Figma references; static layout unchanged from the approved D2 comparison.
- **Not run (cannot be completed here):** screen readers (NVDA/JAWS/VoiceOver/TalkBack), real mobile devices, Lighthouse, 200/400 % zoom and Windows forced-colours manual passes, field INP. No WCAG conformance is claimed; these items stay open for manual verification.

## 9. Change log

| Date | Change |
|---|---|
| 2026-12-09 | Created (Phase 9.8). |
| 2026-12-09 | Approved (D9-15); 9.9 scope and transition applied; D7 deferred; 404 added to D4; progress tracker §6 and D0 record §7. |
| 2026-12-10 | 9.9 and D0 approved; D1 record §8 (complete, awaiting approval). |
| 2026-12-10 | D2–D4 approved; D5 + D6 record §8B (complete, awaiting approval). |
| 2026-12-10 | D5 + D6 approved for local completion; HTML size deviation accepted; advisories and manual verification remain open; D7 deferred. |
| 2026-12-11 | P2 corrections (S05 sticky step oscillation; S00 menu scroll-lock layout shift) fixed in `fec75a0`, independently verified and closed. Final technical acceptance of the local frontend, subject to the user's visual review; accepted deviations and documented limitations unchanged; D7 deferred. |
