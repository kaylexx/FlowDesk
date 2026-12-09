# FlowDesk: Developer Handoff and Implementation Readiness (Phase 9.8)

**Status:** **approved 2026-12-09 (D9-15)**; decisions applied in Phase 9.9. Development is authorised from D0 (IMPLEMENTATION_PLAN). Implementation progress is tracked in IMPLEMENTATION_PLAN §6, not here.

**Reader:** the engineer (Claude, in later sessions) who will build the site. This document translates and cross-references the approved specifications. It does not restate them: where a rule exists elsewhere, it is cited by section and ID. The ordered task list is in [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md).

**Tags:** [PRD], [Interpretation], [Recommendation], [Gap]. **Decision IDs** raised here: ST-01 (stack), HD-01 – HD-06, MD-01 – MD-02 (§17).

## Contents
1. Scope
2. Current repository and tooling
3. Source-of-truth map
4. Design references
5. Technology stack and architecture
6. Routes, anchors and page head
7. Component architecture
8. Product-visual engineering
9. Design-token implementation
10. Responsive implementation
11. Interaction and motion implementation
12. Metadata and SEO
13. Demonstration form architecture
14. Accessibility requirements
15. Asset integration and performance
16. Verification strategy (summary)
17. Outstanding decisions and dependencies
18. Implementation constraints
19. Documentation consistency check (9.8)
20. Change log

---

## 1. Scope

**In scope** [PRD §12, §16; D9-07]:
- the responsive marketing homepage (S00–S10);
- the concept privacy-notice page;
- a not-found page;
- page-head metadata, favicon and social image;
- the **simulated** demo waitlist form;
- progressive-enhancement interactions and motion (INTERACTION_SPECIFICATION).

**Out of scope** [PRD §5; CLAUDE.md]:
- the FlowDesk application;
- authentication, dashboards and onboarding;
- backend endpoints, databases, mailing lists and email sending;
- analytics, telemetry and cookies;
- payment, accounting, integrations, AI and e-signatures;
- any additional marketing page.

P1 features (contracts, expanded reporting, team collaboration) appear only as **planned** copy, exactly as designed.

## 2. Current repository and tooling (audited 2026-12-09)

| Item | State |
|---|---|
| Repository | `c:\Users\HP\Desktop\FlowDesk`. **Not a git repository.** [Recommendation] `git init` at D0 (with approval), so that implementation is reviewable |
| Application scaffold | **None.** No `package.json`, framework config, `src/`, lockfile, linter or test config |
| Specs at root | PRD, PRODUCT_CONTEXT, WEBSITE_IA, WEBSITE_COPY, VISUAL_STRATEGY, ART_DIRECTION, STYLE_EXPLORATIONS, REFERENCE_ANALYSIS, REFERENCE_TOKENS, DESIGN_SYSTEM, PRODUCT_VISUALS, COMPONENT_SPECIFICATION, RESPONSIVE_SPECIFICATION, INTERACTION_SPECIFICATION, ACCESSIBILITY_SPECIFICATION, ASSET_SPECIFICATION (+ ASSET_MANIFEST.json), DESIGN_AUDIT, WEBSITE_DESIGN, CLAUDE.md |
| Production assets | `assets/` (34 files, 171,838 B; ASSET_MANIFEST.json): `brand/` (wordmarks, favicon.svg / .ico, apple-touch-icon, og-image), `icons/` (23), `decorative/` (hero thread), `fonts/` (2 variable WOFF2 + 2 OFL texts) |
| Font files | **Present and verified** (ASSET_SPECIFICATION §19.2) |
| Reference exports | `exports/references/` (43 current + 7 superseded in `history/`) plus earlier phase exports `exports/P7A-…` to `P96-…` (evidence) |
| Research material | `references/` (Phase 2 screenshots; not used by the build) |
| Stray tool output | `.playwright-mcp/` (one Phase 2 snapshot). Exclude from the build and from git |
| Local tooling | Node 22.17.0, npm 11.6.2, Python 3.13.5, git 2.51.0. Windows 11 |
| MCP integrations | **Figma** (read/write, file `AvdezKqGvnT7unG3PWPDfO`); **Playwright** browser tools (navigate, resize, screenshot, evaluate, network requests, media emulation, accessibility snapshot, keyboard); Claude artifacts / docs (not needed) |
| Previously approved stack | **None.** No document approves a framework. ST-01 below is a recommendation |

## 3. Source-of-truth map

Precedence, highest first:
1. **PRD.md**, which is never modified.
2. Approved decisions (DESIGN_AUDIT §7 decision log D9-01 … D9-14, plus the AD/MC/AS decisions recorded in each spec).
3. The specification that owns the topic (table below).
4. Figma production frames.
5. Reference PNGs.

Where Figma and an approved spec disagree, the spec wins and the difference is logged as a finding.

| Document | Authoritative for | Relationship / supersessions | Known conflicts | Implementation dependency |
|---|---|---|---|---|
| PRD.md | Product scope, features, non-goals | Highest | — | Copy must not exceed it |
| PRODUCT_CONTEXT.md | Interpretations, stakeholder clarifications (§A) | Below PRD | — | Tags |
| WEBSITE_IA.md | Section order, anchors, CTA inventory | 1280 breakpoints superseded by D9-01 | — | Page structure |
| WEBSITE_COPY.md | **All visible strings and metadata** | Form-state and success copy superseded by D9-08 / O-01 (marked in file); 9.8 additions awaiting approval | **MD-01** meta/social description vs D9-08 | Every string |
| DESIGN_SYSTEM.md | Tokens (§15 wins over §2–§6), text styles, CSS mapping (§15.8), motion tokens (§18), asset foundations (§20) | §4 breakpoints superseded by §15.5 | Font stacks extended by ASSET_SPECIFICATION §19.2 (alias) | `tokens.css` |
| COMPONENT_SPECIFICATION.md | Component anatomy, variants, states, form snippet (§3.D.2) | A11y rows summarise ACCESSIBILITY_SPECIFICATION | — | Component markup |
| PRODUCT_VISUALS.md | Every PV record, figure and date; alt texts | Feb 24 correction (D9-05); DC-04 intended | HD-04 alt amendments proposed | PV data modules |
| RESPONSIVE_SPECIFICATION.md | Breakpoints, fluid formulas, per-section rules, PV sizing, CSS guidance (§21) | RS-06 C, RS-08 A; §14 nav row corrected in 9.8 | — | Layout CSS |
| INTERACTION_SPECIFICATION.md | Timing, easing, behaviour, progressive enhancement, reduced motion | Supersedes WEBSITE_DESIGN §10 / §21 motion | — | Scripts, motion CSS |
| ACCESSIBILITY_SPECIFICATION.md | WCAG mapping, semantics, names, focus, live regions, fail-safe form (§11.6), test matrix AT-01 – AT-51 | Authoritative for a11y over the component rows | — | Markup and ARIA |
| ASSET_SPECIFICATION.md + ASSET_MANIFEST.json | Asset formats, files, fonts, icon rule, PV format (AS-01), budgets | — | — | Asset pipeline |
| DESIGN_AUDIT.md | Findings, statuses, decisions | §8.7 is current | — | What remains to verify |
| WEBSITE_DESIGN.md | Design-phase record (7A–8) | Motion and responsive details superseded by the 9.x specs | — | Context only |
| VISUAL_STRATEGY / ART_DIRECTION / STYLE_EXPLORATIONS / REFERENCE_* | Phase 2–4 rationale | Superseded by DESIGN_SYSTEM where values differ | — | None |
| CLAUDE.md | Working rules, phase log, resume point | — | — | Process |

## 4. Design references

| Reference | Figma node | PNG |
|---|---|---|
| Desktop 1440 | `43:5` (1440 × 8936) | `exports/references/full/REF-desktop-1440-full.png` |
| Tablet 768 | `59:2082` (768 × 10716) | `…/full/REF-tablet-768-full.png` |
| Mobile 390 | `62:3123` (390 × 12623) | `…/full/REF-mobile-390-full.png` |
| Menu open | `65:2060`, `65:2114` | `…/menus/` |
| Widths 320 / 375 / 1024 / 1280 / 1366 / 1439 / 1920 | Board `107:3184` | `…/widths/` |
| Boundary pairs, short viewport, forms, narrow PVs | Board `107:3184` | `exports/P94-final-*` |
| Component states | `92:439` | `…/components/` |
| Product visuals (20) | `43:4`, `47:1004`–`47:1012`, `55:2359`–`55:2368` | `…/product-visuals/` |
| Privacy page | `156:2095`, `156:2164` | `…/privacy/` |
| Not-found page | `162:2377`, `162:2455` | `…/not-found/` |
| **Frozen baseline** | All of the above | `exports/references/BASELINE.json` (SHA-256 per file, Phase 9.9) |
| Social image, favicon | `157:2233`, `157:2482` | `…/metadata/` |
| Accessibility annotations | `139:2082` | `…/accessibility/` |

The archived page "99 — Phase 8 baseline" is **not** a reference for implementation.

## 5. Technology stack and architecture

### 5.1 Requirements that drive the choice
- Static content (no server data).
- Two content pages plus a 404.
- Build-time reuse (20 PV compositions from 10 data modules; shared header and footer; 23 inline icons).
- **Zero JavaScript required for content** (INTERACTION §3.1).
- Fewer than 30 KB of progressive-enhancement scripts.
- A strict CSP (no inline script; `form-action 'none'`; `connect-src 'none'`).
- Self-hosted fonts.
- Deploys to any static host; the domain and host are unknown.

### 5.2 Options

| Option | Fit | Drawbacks |
|---|---|---|
| **Astro (static output), TypeScript, plain CSS** | Components render to static HTML at build time with no client runtime. Inline SVG and data modules at build. Bundled TypeScript scripts for enhancement. Scoped and global CSS. Static `dist/` for any host | One framework dependency; its script-inlining defaults must be configured for the CSP (§15) |
| Eleventy + Nunjucks | Equally static and lighter | Weaker TypeScript and component ergonomics for 20 PV compositions; more hand-wiring for script bundling |
| Hand-written HTML/CSS/JS | No dependencies | Duplicated markup (header, footer, icons, 20 PVs) breaks the "one data source" rule (ASSET_SPECIFICATION §5.3) |
| React meta-frameworks (Next.js etc.) | — | Client runtime and hydration are not needed; risk of hydration mismatches; overkill [CLAUDE.md: marketing site only] |

### 5.3 Recommendation (decision ST-01)
**Astro, static output only**:
- current stable major at D0, pinned in the lockfile;
- TypeScript `strict`;
- **plain CSS** with custom properties (no CSS framework, no CSS-in-JS);
- vanilla TypeScript modules for behaviour;
- **no UI or animation library** (CSS transitions plus IntersectionObserver, `matchMedia` and the Web Animations API where needed; §11);
- dev-only tooling:
  - `@playwright/test` (e2e, visual, network and storage checks);
  - `@axe-core/playwright` (automated a11y, a subset only);
  - `vitest` (pure logic: validation and the form state machine);
  - `html-validate` (markup);
  - optionally Lighthouse CI (lab performance).

No runtime dependency ships to the browser except the site's own scripts.

### 5.4 Architecture

```
Build (Astro, static)
  data/pv/*.ts ──► components/pv/PVxx.astro ──► desktop + mobile compositions (both in HTML, CSS switch)
  styles/tokens.css (DESIGN_SYSTEM §15.8) ──► base / layout / components / motion CSS
  assets/icons/*.svg ──(?raw import)──► <Icon name> inline <svg>
  pages/ index · privacy · 404  ──► dist/*.html (+ hashed CSS / JS)
Runtime (progressive enhancement only)
  init.ts: feature-detect → add state classes (fd-js, fd-reveal-ready …) only after successful init
  modules: header (scrolled state), menu, scroll-spy, reveal, thread, s05, faq, waitlist (demo)
```

Every page is complete and readable with JavaScript off (INTERACTION §3.1, D9-12 2.3).

## 6. Routes, anchors and page head

| Route | Source | Purpose | Head | Notes |
|---|---|---|---|---|
| `/` | Figma `43:5` / `59:2082` / `62:3123` | Homepage S00–S10 | Title, description, OG, favicon, theme colour, `lang="en"` | One `<h1>` (hero) |
| `/privacy` | Figma `156:2095` / `156:2164`; WEBSITE_COPY §Phase 9.8 | Concept privacy notice (D9-07, PC-01) | Title "Privacy notice · FlowDesk"; own description | Copy awaiting approval (HD-01). Links in the S01 / S09 microlines and the footer (COMPONENT_SPECIFICATION §3.D.2 already uses `href="/privacy"`) |
| `/404` (`404.html`) | Figma `162:2377` / `162:2455`; WEBSITE_COPY §Phase 9.8 | Not found | `noindex` | 404 numeral (decorative), h1, message, primary button to `/` over the apricot glow (HD-02) |
| Root files | `assets/brand/` | `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`, `/og-image-1200x630.jpg`, `/robots.txt` | — | §15 |

**Path form.** Serve `/privacy` without a redirect (Astro `build.format: 'file'` → `privacy.html`, plus host clean-URL support). Verify on the chosen host (D7).

**Anchors** (ACCESSIBILITY §3.3): `#top` (S01), `#main`, `#how-it-works` (S05), `#features` (S06), `#scope` (S07), `#faq` (S08), `#waitlist` (S09). From `/privacy` and `/404`, nav links are `/#how-it-works` etc. and the header CTA is `/#waitlist`.

**Link destinations (all approved links):**

| Link | Homepage | Other pages |
|---|---|---|
| Logo | `#top` (label "FlowDesk, back to top") | `/` (label "FlowDesk home") |
| Nav (4) | Anchors | `/#…` |
| Join the waitlist (6 CTAs) | `#waitlist`, or the form in place (WEBSITE_COPY CTA inventory) | — |
| Privacy notice (S01, S09, footer) | `/privacy` | Same; `aria-current="page"` on `/privacy` |
| "Skip the walkthrough" | `#features` | — |
| Skip link | `#main` | Same |

There are no external links (D-07).

## 7. Component architecture

**Granularity rule.** A component exists when it is reused or has state or behaviour. One-off layout stays inside its section. Figma IDs are the main components; acceptance criteria always include "matches the reference PNG at the reference widths" (§16).

| Component | Responsibility | Spec | Figma | Inputs (props) | State | Responsive | A11y | Motion | Acceptance (beyond visual match) |
|---|---|---|---|---|---|---|---|---|---|
| `BaseLayout` | `<html lang="en">`, head, skip link, header, `<main id="main" tabindex="-1">`, footer | A11Y §3 | — | `title`, `description`, `path`, `robots` | — | — | Landmarks | — | One `main`; head per §12 |
| `SkipLink` | "Skip to content" | COMP §B; A11Y §7 | — | — | — | — | First focusable; visible on focus | Instant | AT-05 |
| `Header` (S00) | Logo, nav, CTA, menu trigger | COMP B.1–B.5; RESP §8; INT-NAV | `8:421` | `page: 'home' \| 'other'` | Top / Scrolled; menu open | < 1024 trigger; sticky except < 480 h (AD-02) | `<header>`; nav `aria-label="Main"` | INT-NAV-02 (24 px threshold, 200 ms) | AT-10, AT-51 |
| `Logo` | Wordmark link | DS §15.7 | `82:8` | `href`, `label` | — | — | `alt=""` in a named link; 44 × 44 hit area (AD-05) | — | AT-30 |
| `NavList` | One DOM list for the desktop bar and the menu panel (AD-01) | A11Y §3.2 | `7:88`, `56:368` | `items`, `current` | `aria-current="location"` on one item (scroll-spy) | Bar ≥ 1024; panel < 1024 | Single list, no duplicates | Indicator 200 ms | AT-11, AT-50 |
| `MenuPanel` | Mobile / tablet menu, scrim, CTA | COMP B.5; INT-NAV; A11Y §7.4 | `56:368` | — | open / closed | < 1024; max-height scroll | Modal treatment, background inert, Esc → trigger | Drop 8 px / 200 ms | AT-12, V-04 |
| `Button` | Primary / secondary CTA, arrow | COMP §A | `7:46` | `href \| type`, `variant`, `icon` | hover / pressed / focus / aria-disabled | 48 h | Real `<a>` or `<button type="button">` | Arrow nudge 3 px; press 1 px | — |
| `TextLink` | Inline and standalone links | COMP §C | `7:68` | `href`, `tone` | — | — | Persistent underline (AX-10) | 160 ms colour | — |
| `Icon` | Inline SVG from `assets/icons` | ASSET §7 | `6:*` | `name`, `size`, `stroke` (`default \| e1…e5`) | — | — | `aria-hidden`, `focusable="false"` | — | Stroke map §7.3 |
| `Badge`, `SectionLabel`, `HeadingGroup` | Typography groups | COMP; DS §15.3 | `14:156`, `7:115`, `8:45` | `level`, text | — | Fluid type (RESP §7) | Semantic level ≠ style (A11Y §4) | — | Outline matches A11Y §4 |
| `WaitlistForm` | Demo form, 4 contexts | COMP §D, §3.D.2; A11Y §11; INT-FORM | `8:329` | `context: hero \| s09`, `surface: light \| dark`, `idPrefix` | 10 logical states (§13) | Inline ≥ 768 / stacked | §11 regions; AD-03 notice | INT-FORM-01 – 13 | AT-24 – AT-28, AT-43 – AT-49 |
| `S01Hero` | Badge, h1, sub-copy, form, glow, thread anchor | RESP §8; INT-HERO | `43:8` | — | — | Fluid display type | `h1` | Thread draw (INT-HERO-05) | No entrance animation (MC-01) |
| `S02Preview` | `<figure>` with PV-01 / PV-01m, fade, caption | RESP §10; INT-S02 | `43:33` | — | revealed | PV-01 window rules (RESP §21-5) | figcaption "Illustrative concept…" | Reveal 24 px / 500 ms | Crop ≤ 208 at 1024 |
| `S03Problem` | Statement, glow | INT-S03 | `47:1303` | — | — | — | `h2` | Statement fill (INT-S03) | — |
| `S04Approach` | Three principles | — | `47:1310` | — | — | 3 → 1 columns | `h3` ×3 | Reveal | — |
| `S05Walkthrough` | Steps list, stage, rail, planned note, skip link | RESP §8, §14; INT-S05; A11Y §10 | `49:574` | `steps` (5 PV refs) | active step; mode sticky / stacked | Sticky only ≥ 1440 **and** ≥ 760 h; else stacked; 960 px block at 768–1439 | `<ol>`, `aria-current="step"` | INT-S05-01 – 14 | Both modes keep the DOM order; AT-16 – AT-19 |
| `S06Bento` | Four cards with PV-08 – PV-11 | RESP §8; INT-S06 | `49:994` | — | revealed | Bento ≥ 1440; single column 768–1439 (960 cap); mobile | `h3` ×4 | Reveal; row stagger 80 ms | — |
| `S07Scope` | Eight tiles plus a planned block | — | `50:1416` | — | — | Grid rules | `h3` ×8 + Planned | Reveal | P1 shown as planned only |
| `S08Faq` | Nine disclosures | COMP §E; INT-FAQ | `50:1484` | `items` | expanded per item | Sticky intro ≥ 1024 and ≥ 400 h | Button + region; expanded without JS | 240 ms height, 200 ms icon | INT-FAQ-08 find-in-page fallback |
| `S09Waitlist` | Closing block, Ink surface, form | INT-FORM | `50:1563` | — | — | — | `h2`; success `h3` | — | — |
| `Footer` (S10) | Brand line, three columns, disclosure | WEBSITE_COPY S10 | `50:1601` | `page` | — | Columns → stack | Footer `nav aria-label="Footer"` | — | No contact or legal entity (D-07) |
| `PrivacyPage` | Notice content | WEBSITE_COPY §Phase 9.8 | `156:2095` | — | — | 720 measure / 350 | `h1` + `h2` ×4 | None | Links back; footer link current |
| `Decor` (Glow, Fade, Thread, Rail, Dot) | Decorative layers | ASSET §8 | §3.3 nodes | `variant` | — | Per breakpoint | `aria-hidden` | Thread draw; rail `scaleY` | No layout impact |
| PV components | §8 | — | — | — | — | — | — | — | — |

## 8. Product-visual engineering

**Data:**
- `src/data/pv/dataset.ts` holds **only** the PRODUCT_VISUALS §2 records: clients, projects, tasks, proposals, time entries, invoices and activity.
- Per-PV view modules (`pv01.ts` … `pv11.ts`) select from the dataset and add composition-only labels (column headers, fictional button text), copied **verbatim** from the Figma components.
- No value is computed at runtime. Totals that appear in the designs (e.g. $6,450.00) are asserted equal to the sum of their rows in a unit test, which guards against drift without changing any displayed string.
- **DC-04** (intended): "Homepage design" (task) ≠ "Homepage design review" (milestone, Mar 20). Keep both.

**Primitives** (internal, inert, `src/components/pv/ui/`):
- `PvFrame` (raised product frame, Elevation/Raised);
- `PvPanel`;
- `PvTable` (`div` grid, not `<table>`, because the subtree is `aria-hidden`);
- `PvChip` (status chip, tokens `status/*`);
- `PvFauxButton` (`span`, never `button`);
- `PvTabs` (`span`s);
- `PvToggle` (static shape);
- `PvAvatar`;
- `PvTimeline`;
- `PvAmount` (`tabular-nums`, `nowrap`);
- `PvBrowserBar` (URL as text, never `<a>`).

Mapped from the product-UI section `22:779`.

**Composition and responsiveness:**
- Each `PVxx.astro` renders a `<div class="fd-pv" role="img" aria-label={alt}>` wrapper with an `inert` inner `<div aria-hidden="true">`.
- Desktop and mobile compositions are two children toggled by CSS media queries (ASSET §5.3). No JS viewport detection; static HTML, so no hydration.
- Narrow rules (C-41 – C-49) are flex / grid wrap rules (RESPONSIVE §11). No `transform: scale` anywhere.

**Typography:**
- Product and Financial text styles in `rem` (12 px = 0.75rem), fixed across breakpoints (ASSET §5.2).
- Minimum 12 px at default settings.

**Icons:** `<Icon>` with the PV stroke exceptions (E1–E5).

**Accessible representation:** one name per PV from PRODUCT_VISUALS / A11Y §9. Pending HD-04 amendments, use the approved names. Inner content hidden.

**Motion:** PV internals never animate. Only wrappers participate in S02 / S05 / S06 transitions (ASSET §11).

**PV-01 fixed width, crop and zoom:**
- PV-01 keeps its 1104 px composition at 1:1 inside `.fd-pv01-window`:
  - right-anchored at 1024–1439, cropping up to 208 px of the **sidebar** on the left;
  - sidebar trimmed at 768–1023 (RESPONSIVE §21-5).
- Essential classes (financial, status) sit in the right-hand main area and are never in the crop zone.
- Under text-only enlargement:
  - rows grow vertically (no fixed heights inside);
  - amounts stay `nowrap`;
  - the frame clips only at its decorative bottom / right edges under the fade.
- Equivalence for zoom is guaranteed by the accessible name, which carries the PV-01 key figures ($6,450, four invoices, one overdue, Mar 20).
- Test: AT-20, AT-21, AT-33, AT-34. If 200 % text-only size pushes essential figures out of view, the fallback is to let `.fd-pv01-window` grow in height, **not** to scale the PV. That fallback is an implementation detail with no design change, but it must be reported.

## 9. Design-token implementation

| Group | Source | Implementation |
|---|---|---|
| Colour, dimension, radius, border, layout, breakpoints | DESIGN_SYSTEM §15.1 – §15.6, Figma variables (3 collections + `Layout`) | `src/styles/tokens.css` = DESIGN_SYSTEM §15.8 block verbatim (`--fd-` + variable path). Naming rule §15.8 |
| Typography roles | DS §15.3 | Custom properties for families and fluid sizes (RESPONSIVE §21-3 `clamp()` with `cqi`); role classes `.fd-display`, `.fd-section`, … |
| Font stacks | ASSET §19.2 | **Alias** replacing the §15.8 stacks: adds `"Inter Fallback"` / `"Bricolage Fallback"` |
| Shadows, focus | DS §15.6 | `--fd-shadow-raised`, `--fd-focus-ring`, `--fd-focus-ring-inverse` |
| Motion | INTERACTION §2.5 / DS §18 | Copied verbatim into `motion.css`; `--fd-demo-submit-delay: 800ms` |
| Layout helpers | RESPONSIVE §21-1 | `--fd-gutter`, `--fd-margin`, `--fd-cols`, `--fd-header`, `--fd-anchor`, `--fd-sticky-top`, measures |
| Icon stroke | ASSET §7.3 | `--fd-icon-stroke` (1.5px; 1.75px at 24 and E1–E5) |
| Interaction thresholds | INTERACTION §2.4 | **TS constants**, not CSS: nav threshold 24, reveal 0.2, scroll-spy line, S05 line 50 % |
| Breakpoints | DS §15.5 | Media queries use literal values (768 / 1024 / 1440; heights 480 / 760 / 400). CSS custom properties cannot be used in media queries. A TS `breakpoints.ts` mirrors them for `matchMedia` |
| **z-index (HD-05, approved)** | This document | Minimal scale: `--fd-z-decor: -1` (glows, thread; inside an isolated section stacking context) · `--fd-z-content: 0` · `--fd-z-sticky: 1` (S05 stage / S08 intro) · `--fd-z-header: 2` · `--fd-z-scrim: 3` · `--fd-z-menu: 4` · `--fd-z-skip: 5` (above the header, COMP §B). Sections use `isolation: isolate` so decorative layers never need large values. No visual change |

Component-specific values (PV geometry, optical offsets listed in DS §15.1 "remaining raw values") stay local to the component's CSS with a comment citing the Figma node. They are not promoted to tokens.

## 10. Responsive implementation

The rules live in RESPONSIVE_SPECIFICATION. The strategy:

| Concern | Mechanism |
|---|---|
| Breakpoints 768 / 1024 / 1440, minimum 320 | Mobile-first `min-width` media queries; boundaries tested at 767/768, 1023/1024, 1439/1440 |
| Container and fluid desktop (1024–1439) | RESPONSIVE §21-2: exact formula with `%`, not `vw` |
| Fluid type | `clamp()` with `cqi` on a full-width container (§21-3) |
| Navigation | CSS shows the bar ≥ 1024 and the trigger < 1024. The menu needs JS; without JS the trigger is hidden and the nav list is shown as a wrapped row (INTERACTION §3.1 fallback) |
| S05 / S06 composition switch | Pure CSS (§21-6, -7): tablet compositions + 960 cap at 768–1439; desktop from 1440; S05 sticky only with `(min-width:1440px) and (min-height:760px)`. JS reads the same query via `matchMedia` **only** to enable step tracking (no layout decisions in JS) |
| Short heights | `(max-height:479.98px)` header non-sticky (AD-02); S08 sticky intro needs `min-height:400px` |
| Narrow mobile 320–389 | Wrap rules (§11); no horizontal overflow (tested at 320) |
| PV cropping | `overflow: clip` windows (§21-5); fades via `mask-image` |
| 12 px minimum | Product text never scaled; verified by the computed-style check (§16) |

**Verification widths:** the 20 of RESPONSIVE §18 (320 → 2560) plus the boundary pairs, and heights 479 / 480 / 481, 759 / 760, 399 / 400.

## 11. Interaction and motion implementation

Principles:
- CSS transitions for every state change.
- JS only toggles state attributes or classes.
- No animation library. The single `stroke-dashoffset` draw uses CSS or the Web Animations API.
- Every module:
  - feature-detects;
  - adds its "ready" class only after successful init (D9-12 2.3);
  - registers its listeners and observers in a single `AbortController` / disconnect list, so a failed or partial init leaves the static page intact.

| Group | Spec | Mechanism / APIs | State | Keyboard | Failure behaviour | Reduced motion | Verify |
|---|---|---|---|---|---|---|---|
| Header scrolled | INT-NAV-02 | Passive `scroll` + rAF, or an IntersectionObserver sentinel at 24 px | `data-scrolled` | — | Stays "Top" | Colour change instant | V-01, V-08 |
| Scroll-spy | INT-NAV-07 | IntersectionObserver on sections with the root margin from the scroll-spy line | One `aria-current="location"` | — | No current item | — | AT-11, V-05 |
| Anchors | INT-NAV-06 | Native anchors; `scroll-padding-top`; focus the target heading after navigation (`tabindex="-1"`) | — | Enter on the link | Native jump | `scroll-behavior: auto` | AT-06, V-05 |
| Mobile menu | INT-NAV, A11Y §7.4 | `button[aria-expanded][aria-controls]`; `inert` on the background; Esc; focus return; closes on a 1024 crossing or at < 480 h | `open` | Tab trap via `inert`; Esc | Without JS: nav visible, trigger hidden | Instant | AT-12, V-04 |
| Hero thread | INT-HERO-05 | Path computed from `getBoundingClientRect` (ASSET §8); `ResizeObserver`; draw with `stroke-dashoffset` (`pathLength="1"`) once after the S02 reveal | drawn | — | Not rendered | Drawn statically | V-01, V-07 |
| S02 reveal | INT-S02-01 | IntersectionObserver (0.2); waits for `document.fonts.ready` (max 1 s) | revealed | — | Visible by default | ≤ 150 ms fade | V-01, V-11 |
| S03 statement | INT-S03 | Scroll-linked fill (INT-S03); IntersectionObserver plus a progress variable | — | — | Fully filled | Static, filled | V-01, V-07 |
| S05 sticky | INT-S05-01 – 14 | CSS sticky; IntersectionObserver per step marker (`rootMargin -50%`); `matchMedia` for the mode; `pageshow` recompute | active index, mode | "Skip the walkthrough" link; never moves focus | Stacked mode (static) | Stacked; no transitions | AT-16 – AT-19, V-02, V-03 |
| S05 stacked | INT-S05 | Pure CSS | — | — | — | — | — |
| Reveals | INT-REV | One shared IntersectionObserver; unobserve after the reveal | revealed | — | Visible | Fade ≤ 150 ms | V-07, V-08, V-11 |
| FAQ | INT-FAQ | `button[aria-expanded]` + region. Markup expanded without JS; collapsed after init; `beforematch` / `hidden="until-found"` where supported (INT-FAQ-08) | per item | Enter / Space | All expanded | Instant height | AT-22, AT-23, V-12 |
| Form | INT-FORM; A11Y §11 | §13 | state machine | Enter = button | Inert + notice (AD-03) | Static glyph | AT-24 – AT-28, AT-43 – AT-49, V-06 |
| Microinteractions | INT-CMP | CSS `:hover` / `:active` / `:focus-visible` | — | Focus instant | — | Off | V-09, V-10 |

## 12. Metadata and SEO

| Item | Homepage | Privacy | 404 |
|---|---|---|---|
| `<title>` | FlowDesk: from first enquiry to final invoice | Privacy notice · FlowDesk | Page not found · FlowDesk |
| Description | WEBSITE_COPY (MD-01 proposes a fix) | WEBSITE_COPY §Phase 9.8 | — |
| `lang` | `en` (AD-04) | `en` | `en` |
| Open Graph | `og:type website`, `og:title` (social title), `og:description`, `og:image` (+ width, height, type, alt), `og:url` | Title and description | — |
| Twitter | `summary_large_image` | — | — |
| Icons | `favicon.ico` (32), `favicon.svg`, `apple-touch-icon.png` | Same | Same |
| `theme-color` | `#FFFFFF` (AS-04) | Same | Same |
| Canonical | `<link rel="canonical">`, absolute | Same | None |
| Robots | MD-02 | MD-02 | `noindex` |
| Structured data | **None.** No Organization, Product or Review schema: it would misrepresent a fictional concept | — | — |
| Headings | A11Y §4 outline | h1 + h2 ×4 (+ footer h2s) | h1 |

**Production domain** [Gap]: unknown and **not invented**. `og:url`, `og:image` and the canonical need absolute URLs.
- Build-time config `SITE_URL`.
- If unset, the build **omits** canonical, `og:url` and `og:image` rather than emitting relative or placeholder URLs.

**Indexing:**
- **Development and preview builds:** always `noindex, nofollow`, via meta and the `X-Robots-Tag` header where the host allows.
- **Production:** decision MD-02. [Recommendation] `noindex` too. The site is a fictional concept, and the name "FlowDesk" may be used by real businesses, so indexing could mislead searchers. If indexing is approved, add `sitemap.xml` (`/`, `/privacy`) and `robots.txt` with a sitemap line.

## 13. Demonstration form architecture

The specification is ACCESSIBILITY §11 (F-1 – F-10) with COMPONENT §3.D.2. In engineering terms:

- **Served HTML:**
  - `<div class="fd-form" data-state="static">` (no `<form>`);
  - the input has **no `name`**;
  - `<button type="button" aria-disabled="true">`;
  - three empty live regions (status, alert, validation);
  - a `<noscript>` notice (AD-03);
  - an init-failure notice revealed after 2 s unless init succeeded.
- **Init (`waitlist.ts`):**
  - attach one handler to the button click and one to Enter in the input (`keydown` Enter → the same handler);
  - remove `aria-disabled`;
  - set `data-state="idle"`;
  - only then hide the init notice.

  If any step throws, the controls stay inert and the notice shows.
- **State machine** (unit-tested with Vitest):

  ```
  idle → (submit) validate → error-empty | error-invalid | submitting
  submitting → (800 ms) success | submit-error
  submit-error → (submit) submitting · (edit) idle
  ```

  - **Failure trigger:** `?demo=error` or `error@example.com` (COMPONENT §D).
  - **Duplicate submits:** a guard flag.
  - **Validation** runs on submit, then on edit once errors are shown (A11Y §11.2).
  - **Error routing:** a focus move *or* the validation live region, never both (correction 2.3).
- **Privacy guarantees and how they are verified:**

  | Guarantee | Verification |
  |---|---|
  | No `fetch` / XHR / beacon / form submission in the code | Lint rule plus code review |
  | CSP `connect-src 'none'; form-action 'none'` | Header or meta check; zero requests on submit (AT-46, AT-28) |
  | The value is never written to the URL, `localStorage`, `sessionStorage`, IndexedDB, cookies or the console | Playwright: storage and cookie dumps unchanged (AT-47); URL unchanged; console clean; JS off (AT-43); init failure by blocking the script (AT-44); Enter key (AT-45); repeated submission (AT-48); error feedback while focused (AT-49) |
  | No analytics | None installed |

- **Reduced motion:** static loading glyph (INT-FORM-07).
- **AX-12 and PC-02 stay "functional verification required"** until AT-28 and AT-43 – AT-49 pass in a real browser.

## 14. Accessibility requirements

Authoritative: ACCESSIBILITY_SPECIFICATION (target WCAG 2.2 AA; **no conformance claimed**). The checklist for implementation:
- §3 landmarks and anchor IDs;
- §4 heading outline;
- §5 contrast tokens only;
- §6 keyboard;
- §7 focus (ring tokens, not obscured, focus moves);
- §8 screen reader;
- §9 / §9.1 PVs (HD-04);
- §10 S05;
- §11 form;
- §12 responsive (AD-02);
- §13 targets (AD-05);
- §14 motion.

Automated tools (axe) cover only a subset. Manual NVDA and VoiceOver passes are required (§16).

## 15. Asset integration and performance

| Asset | Integration |
|---|---|
| Icons | Imported as raw SVG at build. The `Icon` component injects `aria-hidden`, `focusable`, size and stroke class. One inline copy per use. Measure the repeated-markup weight in D6; switch to an inline `<symbol>` sprite with `<use>` if repetition exceeds about 15 KB of HTML |
| Wordmarks | Inline SVG in the header and footer (two uses) |
| Fonts | Served from `/fonts/…` (hashed via Vite import or copied to `public/fonts/`); `@font-face` + preload per ASSET §19.2; OFL texts shipped alongside |
| Favicon, Apple icon, OG image | Copied to the site root (`public/`). A unit test asserts that each copy's SHA-256 equals ASSET_MANIFEST.json, so `assets/` stays the master |
| Decorative | CSS (ASSET §8). The hero thread path comes from the SVG master geometry |
| References | **Never** copied into the build (`exports/` excluded) |

**Build-time transformations:** none on the masters. Optional SVGO minification at build (ASSET §13 settings), with a visual re-check.

**CSP compatibility** (A11Y §11.6):
- Configure Astro so that scripts and styles are emitted as files, not inlined: `build.inlineStylesheets: 'never'`, and check the script output. Otherwise use hash-based CSP.
- Baseline `<meta http-equiv="Content-Security-Policy">` with `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`.
- Move to response headers when the host is known (adds `frame-ancestors 'none'`).

**Performance plan** (budgets in ASSET §16; targets, not results):
- **DOM:** ≤ 2,000 elements; measure in D6. Figma estimate is about 1,050 desktop + 373 mobile-PV nodes.
- **Hidden duplicates:** `display: none` compositions cost parse time and memory, not layout. Below-the-fold sections may use `content-visibility: auto` with `contain-intrinsic-size`, verified for anchor jumps and find-in-page.
- **Fonts:** two preloaded files, 62 KB in total.
- **Animation:** only `transform` / `opacity`, plus one `stroke-dashoffset` and height transitions limited to FAQ and S05 descriptions (INTERACTION §3). No continuous animation.
- **Measurement:** lab only (Lighthouse mobile, simulated 4G, three runs, median). Field data is unavailable by design, since there is no telemetry.

## 16. Verification strategy (summary)

The full plan is in IMPLEMENTATION_PLAN.md D6. **Every existing ID is preserved:**
- AT-01 – AT-51 (ACCESSIBILITY §16);
- A-01 – A-10, B-01 – B-12, V-01 – V-12 (INTERACTION §16 – §17);
- the RESPONSIVE §18 width matrix;
- ASSET §17 checks.

| Category | Automated (Playwright and tools) | Manual |
|---|---|---|
| Visual fidelity | Section screenshots at the reference widths (DPR 1) compared with `exports/references/` (pixel diff with threshold, plus a side-by-side report) | Designer-eye review of differences; font rasterisation differs between Figma and browsers |
| Responsive | 20 widths, boundary pairs, heights 479 / 480 / 481, 759 / 760; horizontal-overflow assertion | Real devices (B-05, B-06) |
| Keyboard and focus | Tab-order snapshot vs A11Y §6; focus visible (computed outline / box-shadow); menu trap; Esc | Full keyboard pass |
| Screen reader | Accessibility-tree snapshots (names, roles, `aria-current`, one name per PV) | NVDA + Firefox / Chrome; VoiceOver + Safari (macOS and iOS) |
| Reduced motion | `emulateMedia({ reducedMotion: 'reduce' })` | Visual check |
| Zoom / text size / spacing | 200 % via viewport and DPR emulation; text-spacing CSS injection (AT-35) | Browser text-only 200 % (AT-34), 400 % zoom (AT-33) |
| JS disabled / init failure | `javaScriptEnabled: false`; script blocking via route abort | Review |
| Form privacy | Network log, storage dumps, URL check, console check (AT-43 – AT-49) | DevTools spot check |
| Contrast | axe colour-contrast + computed-style token check | Review of overlays and images |
| Performance | Lighthouse CI (lab) | — |
| Cross-browser | Playwright Chromium, Firefox, WebKit | Real Safari, iOS Safari, Android Chrome |

No test has passed yet, because nothing exists to test.

## 17. Outstanding decisions and dependencies

| ID | Decision / dependency | Recommendation | Blocks |
|---|---|---|---|
| **ST-01** | Technology stack | **Approved** (D9-15) | — |
| **HD-01** | Privacy-page copy | **Approved, conditional**: ⚑ caveats kept; final hosting wording only if deployed | — |
| **HD-02** | 404 page | **Approved**; Figma frames added in 9.9 | — |
| **HD-03** | Local Git | **Approved** for D0; no remote | — |
| **HD-04** | PV accessible-name amendments | **Approved**; applied to ACCESSIBILITY §9 and PRODUCT_VISUALS | — |
| **HD-05** | z-index scale | **Approved** (minimal scale, §9) | — |
| **HD-06** | Phase 9.9 scope | **Approved**: pre-development QA only; browser verification incremental from D0, comprehensive in D6 | — |
| **MD-01** | Meta and social descriptions | **Approved**; applied to WEBSITE_COPY | — |
| **MD-02** | Indexing | **Approved**: `noindex` by default | — |
| Deferred | Production domain, hosting, public deployment | **Deferred by decision**; not a blocker for local development. No domain is invented; the build stays portable static output | D7 only if deployment is ever authorised |
| Dependency | Real devices and screen readers for manual tests | — | D6 |

## 18. Implementation constraints
- Never modify PRD.md, the archived page 99 or the approved Figma production frames. Report any Figma or spec discrepancy as a finding.
- No backend, endpoint, storage, analytics, cookies, third-party requests or runtime font CDN.
- No functional product features; PV controls are inert.
- No new copy, claims, testimonials, statistics, pricing or certifications beyond WEBSITE_COPY.
- No scaling of PVs and no product text below 12 px.
- No animation library or scroll-jacking (INTERACTION P4).
- Every phase in IMPLEMENTATION_PLAN ends with a review checkpoint and needs approval before the next.

## 19. Documentation consistency check (9.8)

| # | Finding | Resolution |
|---|---|---|
| 1 | RESPONSIVE §14 "Nav bar: always fixed" contradicted AD-02 (non-sticky below 480 h) | **Corrected** in RESPONSIVE §14 from the approved AD-02 |
| 2 | RESPONSIVE §21 said "guidance for Phase 9.9 implementation" | **Corrected**: development phases D2–D6 |
| 3 | DESIGN_SYSTEM §15.8 font stacks lack metric fallbacks | Alias documented (ASSET §19.2, DS §20.1); families unchanged |
| 4 | Meta and social descriptions imply real early access (conflict with D9-08 / Decision 06) | **Escalated** as MD-01 (not changed) |
| 5 | Four PV accessible names omit figures the visuals show | **Escalated** as HD-04 |
| 6 | No z-index scale in any spec | **Proposed** as HD-05 |
| 7 | ASSET §5.3 "only one composition rendered" was imprecise | Corrected at the 9.7 closure (2.2) |
| 8 | DESIGN_AUDIT §8.6 withdrawal of the black-connector reading was wrong | Corrected in §8.7 (TK-07) |
| 9 | Superseded sections (WEBSITE_IA 1280, DESIGN_SYSTEM §4 breakpoints, WEBSITE_DESIGN §10 / §21 motion, WEBSITE_COPY form copy) | Already marked in their files; listed in §3 |

No other conflicts were found between the specifications listed in §3.

## 20. Change log

| Date | Change |
|---|---|
| 2026-12-09 | Created (Phase 9.8). |
| 2026-12-09 | Phase 9.9: decisions D9-15 applied (status, §6 404 frames, §9 z-index scale, §17). |
