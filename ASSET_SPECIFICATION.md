# FlowDesk — Asset Specification (Phase 9.7)

**Status:** **Approved 2026-12-09 with closure decisions AS-01 – AS-07** (D9-14). The closure was applied the same day, together with the Phase 9.8 asset deliverables: fonts, favicon and social image (§19). Browser rendering, functional accessibility and website performance remain **unverified**.

**Scope.** This phase prepares assets and records asset decisions for the marketing homepage. It does not implement the website.
- No application code, routes, backend or waitlist functionality was created.
- No font files were downloaded or redistributed.
- No new brand symbol, favicon or logo variation was created.
- No measured performance figures are reported.

**Companion file.** [ASSET_MANIFEST.json](ASSET_MANIFEST.json) is the machine-readable version of §3 and §15.

**Authorities.**
- [PRD.md](PRD.md) is the product source of truth.
- [PRODUCT_VISUALS.md](PRODUCT_VISUALS.md) is authoritative for every product-visual record, figure and date (the "Added Feb 24" correction D9-05 is kept).
- Token values: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) §15.
- Layout: [RESPONSIVE_SPECIFICATION.md](RESPONSIVE_SPECIFICATION.md).
- Motion: [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md).
- Accessibility: [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md).

**Status vocabulary** used in this document:

| Term | Meaning |
|---|---|
| **Exported** | A file exists in the repository and was checked against its Figma source. |
| **Specified** | The asset is recorded as a decision (HTML/CSS or CSS) and has no file by design. |
| **Reference** | A PNG used only for visual comparison. It is never shipped. |
| **Decision needed** | Not produced; awaiting approval. |

**Tags:** [PRD], [Interpretation], [Recommendation], [Gap], as in PRODUCT_CONTEXT.md.

## Contents
1. Asset strategy
2. Source of truth and export method
3. Asset inventory
4. Product-visual decision matrix
5. Product-visual implementation rules
6. Brand assets (wordmark, favicon, social image, theme colour)
7. Icons
8. Decorative elements
9. Typography and fonts
10. Responsive asset rules
11. Motion-dependent layers
12. Asset accessibility (AX-04, AX-15)
13. SVG export and optimisation rules
14. Naming and directory structure
15. Reference exports
16. Performance budgets
17. Verification results
18. Findings, dependencies, decisions and change log
19. Phase 9.7 closure and Phase 9.8 asset additions

---

## 1. Asset strategy

**Hybrid, per D9-02** [Recommendation, approved in 9.1 as D9-02; applied per asset here]:

| Asset class | Implementation | Shipped file? |
|---|---|---|
| Product visuals (10 PV IDs, 20 compositions) | Non-interactive **HTML/CSS composition** with real text, plus **inline SVG** for icons and vector marks (option C, §4) | No: built from tokens. The Figma components are the source and the PNGs in `exports/references/product-visuals/` are the comparison targets |
| Wordmark (2 variants) | SVG file | **Yes**: `assets/brand/` |
| Icons (23 used) | SVG master files, inlined at build time, `currentColor` | **Yes**: `assets/icons/` |
| Hero thread (desktop) | Inline SVG path, geometry from the exported master | **Yes**: `assets/decorative/hero-thread-desktop.svg` (master geometry) |
| Glows, crop fades, thread rails, dots, connectors, hairlines | CSS (DESIGN_SYSTEM §15.6 recipes) | No: specified |
| Fonts | Self-hosted WOFF2 (recommended, AS-05) | **Missing dependency** (§9) |
| Favicon, social image | Decision needed (AS-02, AS-03) | No |
| Raster images | **None in production.** The homepage ships no photographs, screenshots or raster illustrations | — |

Principles:
- Real text wherever text carries information (AX-15).
- One icon implementation for the whole site.
- Nothing is flattened or re-drawn. Every shipped vector is exported from its approved Figma component, and every CSS recipe was read from the Figma node.
- Reference PNGs are evidence for comparison, not deliverables.

## 2. Source of truth and export method

| Item | Value |
|---|---|
| Figma file | `AvdezKqGvnT7unG3PWPDfO` (FlowDesk — MCP Sandbox) |
| Production frames | Desktop `43:5` 1440 × 8936 · Tablet `59:2082` 768 × 10716 · Mobile `62:3123` 390 × 12623 (unchanged in 9.7) |
| Archive | Page "99 — Phase 8 baseline": **not touched** |
| SVG export | Plugin `exportAsync({ format: 'SVG_STRING', svgIdAttribute: false, svgOutlineText: true, svgSimplifyStroke: true })` |
| Post-processing | Icons only: `#18201C` → `currentColor` (fill and stroke). Nothing else changed |
| Integrity check | Length and 32-bit rolling hash of the Figma string, compared with the file on disk (§17) |
| Reference PNGs | Figma `get_screenshot` at the node's native size (1×), downloaded unmodified |

**Figma export settings** (stored on the nodes so a designer can re-export from the Export panel):
- SVG on the 23 icon components, both Logo variants and the hero thread `43:7`.
- PNG 1× on the three production frames.
- PNG @2x on the 20 PV components.

## 3. Asset inventory

IDs are stable and match ASSET_MANIFEST.json. Columns:
- **Exp.**: Exported / Specified / Reference / Decision.
- **Verif.**: how the asset was or will be checked.

### 3.1 Brand

| ID | Name | Figma node | Section | Purpose | Size | Variants | Format | Exp. | A11y | Tokens | Motion | Destination | Verif. | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BR-01 | Wordmark, on light | `7:96` (set `82:8`) | S00 header, S10 footer | Brand, home link | 122 × 29 | On light | SVG, outlined text | Exported | Inside link "FlowDesk, back to top": `alt=""` (name comes from the link) | `text/primary` #18201C, `thread/marker` #FF7A33 | None | `assets/brand/flowdesk-wordmark-on-light.svg` | Hash match | **Exported** |
| BR-02 | Wordmark, on dark | `82:5` | Reserved (no dark surface uses it on this page) | Dark-surface use | 122 × 29 | On dark | SVG | Exported | Same | white, #FF7A33 | None | `assets/brand/flowdesk-wordmark-on-dark.svg` | Hash match | **Exported** |
| BR-03 | Favicon (SVG + ICO) | Component `157:2482` "Favicon / Thread dot" | `<head>` | Tab icon | SVG 32 viewBox; ICO 16 / 32 / 48 | — | SVG + ICO (transparent) | Exported | Decorative (browser chrome) | `thread/marker` #FF7A33 | None | `assets/brand/favicon.svg`, `assets/brand/favicon.ico` | SVG hash match; ICO rasterised from the SVG geometry | **Exported (AS-02)** |
| BR-03a | Apple touch icon | Frame `157:2490` | `<head>` | iOS home screen | 180 × 180, opaque White | — | PNG | Exported | — | `bg/page`, `thread/marker` | None | `assets/brand/apple-touch-icon.png` | Figma render; pixel check | **Exported (AS-02)** |
| BR-04 | Social image | Frame `157:2233` | `<head>` (`og:image`) | Link previews | 1200 × 630 | — | JPEG q85 (73 KB) | Exported | `og:image:alt` (§12) | Approved tokens and styles | None | `assets/brand/og-image-1200x630.jpg` | Figma render → JPEG; previews at 600 / 300 | **Exported (AS-03)** |
| BR-05 | Theme colour | `bg/page` | `<head>` | Browser UI tint | — | — | `<meta>` value | Specified | — | #FFFFFF | — | HTML head | Review | **Specified (AS-04 approved)** |

### 3.2 Icons (23 exported)

Shared properties:
- Format: SVG on a 24 × 24 `viewBox`.
- Stroke: round caps and joins, 1.75 in the master; rendered weight is set per context (§7.3).
- Colour: `currentColor`.
- Motion: none, except `spinner`, whose rotation is replaced by a static glyph under reduced motion (INT-FORM-07).
- Accessibility: decorative (`aria-hidden="true" focusable="false"`) unless stated in §7.4.

| ID | File (`assets/icons/`) | Figma | Bytes | Site uses | PV uses | Notes |
|---|---|---|---|---|---|---|
| IC-01 | icon-arrow-right.svg | `6:5` | 230 | 18 | 0 | Button arrow (3 px hover nudge, INT-CMP) |
| IC-02 | icon-check.svg | `6:8` | 224 | 51 | 23 | Ticks, success |
| IC-03 | icon-plus.svg | `6:11` | 221 | 30 | 5 | FAQ toggle (rotates 45°), product "New" |
| IC-04 | icon-close.svg | `6:14` | 225 | 5 | 0 | Menu close |
| IC-05 | icon-menu.svg | `6:17` | 228 | 2 | 0 | Menu trigger |
| IC-06 | icon-alert-circle.svg | `6:21` | 444 | 6 | 4 | Field error, overdue |
| IC-07 | icon-info.svg | `6:25` | 443 | 6 | 4 | Notices |
| IC-08 | icon-half-circle.svg | `6:29` | 552 | 5 | 4 | Partially paid (stroke + fill) |
| IC-09 | icon-spinner.svg | `6:32` | 562 | 0 in frames (form Loading variant) | 0 | Static glyph under reduced motion |
| IC-10 | icon-lock.svg | `6:36` | 589 | 12 | 8 | Locked or billed records, private link |
| IC-11 | icon-search.svg | `6:40` | 458 | 2 | 1 | Product chrome |
| IC-12 | icon-clock.svg | `6:44` | 436 | 2 | 1 | Time |
| IC-13 | icon-stop.svg | `6:47` | 274 | 2 | 2 | Timer stop (filled) |
| IC-14 | icon-dashboard.svg | `6:53` | 1075 | 5 | 1 | Sidebar |
| IC-15 | icon-user.svg | `6:57` | 579 | 6 | 2 | Clients |
| IC-16 | icon-folder.svg | `6:60` | 568 | 3 | 2 | Projects |
| IC-17 | icon-file-text.svg | `6:64` | 367 | 3 | 2 | Proposals |
| IC-18 | icon-receipt.svg | `6:68` | 371 | 3 | 2 | Invoices |
| IC-19 | icon-sliders.svg | `6:73` | 666 | 2 | 1 | Settings |
| IC-20 | icon-link.svg | `6:76` | 684 | 5 | 2 | Carry-over indicator |
| IC-21 | icon-calendar.svg | `6:83` | 471 | 6 | 5 | Dates |
| IC-22 | icon-history.svg | `6:87` | 739 | 1 | 1 | Version history |
| IC-23 | icon-dot.svg | `6:90` | 249 | 8 | 5 | Status-chip dot (filled) |
| — | (not exported) `Icon/chevron-down` | `6:79` | — | 0 | 0 | No instances anywhere. Not exported, to avoid an unused asset |

Usage counts include every visible instance in the three production frames and both menu frames ("Site"), and in the 20 PV components ("PV"). Some PV instances also appear inside the production frames, so the two columns overlap.

### 3.3 Decorative

| ID | Name | Figma node(s) | Section | Purpose | Size (as built) | Breakpoints | Implementation | Exp. | A11y | Tokens | Motion | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DE-01 | Hero thread | `43:7` (+ dot `44:560`) | S01 → S02 | Connects the form to the product | 56 × 266 path, 2 px; dot 8 × 8 | ≥ 1024 (geometry recomputed below 1440) | Inline SVG from master | Exported (master) | `aria-hidden` | `thread/line`, `border/width/strong` | INT-HERO-05 draw-on | **Exported** `assets/decorative/hero-thread-desktop.svg` |
| DE-02 | Hero glow | `43:6` · `59:2084` | S01 | Atmosphere | 980 × 500 blur 240 · 600 × 380 blur 160 · mobile none | D / T | CSS `div` + `filter: blur()` | Specified | `aria-hidden` | `bg/accent-subtle`, opacity 0.6 | Static (INT-HERO-04) | **Specified** (DS §15.6) |
| DE-03 | S03 glow | `47:1304` · `59:2351` | S03 | Atmosphere | 720 × 520 blur 200 · 440 × 360 blur 140 | D / T | CSS | Specified | `aria-hidden` | Apricot, opacity 0.85 | Static | **Specified** |
| DE-04 | Preview crop fade | `43:542` (mask `43:540`) · `59:2346` · `64:1697` | S02 | Fades the product crop into the page | 1200 × 300 · 736 × 240 · 390 × 120 | All | CSS `mask-image` on the crop | Specified | None needed | `bg/page` | None | **Specified** |
| DE-05 | S05 thread rail and step dots | `49:987`–`49:991` (6 × 6, active 8 × 8) | S05 | Progress | 2 px rail; dots 6 / 8 | ≥ 1440 sticky; static stacked | CSS (pseudo-elements, `scaleY`) | Specified | `aria-hidden`; state also carried by ring + `aria-current` (AX-06) | `thread/marker`, `text/primary` ring | INT-S05-05/06 | **Specified** |
| DE-06 | Mobile thread segments | `62:3340`, `62:3389`, `62:3447`, `62:3497` | S05 mobile | Links steps | 2 × 40 inside 350 × 72 | < 768 (also 768–1439 stacked) | CSS border or pseudo-element | Specified | `aria-hidden` | `thread/line` | Static | **Specified** |
| DE-07 | Planned-note connector | `49:610` (D) · `60:636` (T) · none (M) | S05 planned note | Links the planned-contracts note | 2 × 38 | D / T | CSS | Specified | `aria-hidden` | `border/subtle` at every width where present (tablet corrected from Orange, AS-06) | Static | **Specified; DC-05 closed at design level** |
| DE-08 | Closing-CTA thread and end dot | `14:253` (Closing CTA component) | S09 | Thread end | 2 px line + 8 px dot | All | CSS | Specified | `aria-hidden` | `thread/line`, `thread/marker` | Static | **Specified** |
| DE-09 | Footer hairline | `50:1630` · `60:1472` · `64:2102` | S10 | Divider | 1200 · 704 · 350 × 1 | All | CSS `border-top` | Specified | Presentational | `border/subtle` | None | **Specified** |

### 3.4 Product visuals

There are 10 PV IDs and 20 compositions. Matrix in §4; rules in §5.

| ID | Composition | Figma | Size | Destination | Exp. | Status |
|---|---|---|---|---|---|---|
| PV-01-D | PV-01 dashboard, desktop / tablet / 1024–1439 | `43:4` | 1104 × 783 | HTML/CSS + inline SVG | Specified (+ reference) | **Specified** |
| PV-01-M | PV-01m card stack, < 768 | `55:2359` | 390 × 467 | Same | Same | **Specified** |
| PV-03-D / -M | Lead record | `47:1004` / `55:2360` | 680 × 560 / 350 × 368 | Same | Same | **Specified** |
| PV-04-D / -M | Proposal accepted | `47:1005` / `55:2361` | 680 × 560 / 350 × 377 | Same | Same | **Specified** |
| PV-05-D / -M | Proposal → project | `47:1006` / `55:2362` | 680 × 560 / 350 × 499 | Same | Same | **Specified** |
| PV-06-D / -M | Timer and entries | `47:1007` / `55:2363` | 680 × 560 / 350 × 292 | Same | Same | **Specified** |
| PV-07-D / -M | Invoice, partial payment | `47:1008` / `55:2364` | 680 × 560 / 350 × 402 | Same | Same | **Specified** |
| PV-08-D / -M | What needs attention | `47:1009` / `55:2365` | 690 × 380 / 350 × 356 | Same | Same | **Specified** |
| PV-09-D / -M | Fixed vs hourly | `47:1010` / `55:2366` | 486 × 380 / 350 × 455 | Same | Same | **Specified** |
| PV-10-D / -M | Version history | `47:1011` / `55:2367` | 486 × 380 / 350 × 292 | Same | Same | **Specified** |
| PV-11-D / -M | Client's shared view | `47:1012` / `55:2368` | 690 × 380 / 350 × 513 | Same | Same | **Specified** |
| PV-02 | Fragmented admin collage | — | — | — | — | **Omitted** (Phase 6B) |

### 3.5 Fonts

| ID | Family | Weights used | Roles | Licence | Status |
|---|---|---|---|---|---|
| FO-01 | Bricolage Grotesque | 600 (SemiBold), 500 (Medium) | Headings ≥ 24 px (the wordmark is outlined in its SVG and needs no font) | SIL OFL 1.1, **verified** in the file's name table and `assets/fonts/OFL-BricolageGrotesque.txt`; no Reserved Font Name | **Exported**: `assets/fonts/bricolage-grotesque-latin-wght500-600-opsz14.woff2` (33,624 B) |
| FO-02 | Inter | 400, 500, 600 | Body, UI, all PV text, financial figures (`tabular-nums`) | SIL OFL 1.1, **verified** (name table + `assets/fonts/OFL-Inter.txt`); no Reserved Font Name | **Exported**: `assets/fonts/inter-latin-wght400-600-opsz14.woff2` (28,676 B) |

**Totals (after 9.8):** 63 inventoried items (9.7: 61; 9.8 added BR-03a Apple icon and BR-03b favicon ICO). **Exported production files: 34, 171,838 bytes.** That is the 26 from 9.7, plus favicon.svg, favicon.ico, apple-touch-icon.png, og-image-1200x630.jpg, 2 WOFF2 fonts and 2 OFL licence texts. Source of truth for counts: ASSET_MANIFEST.json `totals`.

9.7 counts, for the record:
- 26 exported production files: 2 wordmarks, 23 icons and 1 decorative master.
- 1 unused icon was deliberately not exported.
- 8 decorative elements are specified as CSS.
- 20 PV compositions are specified as HTML/CSS (+ inline SVG). PV-02 is omitted.
- 2 font dependencies are missing.
- 4 head items need decisions: favicon, social image and theme colour (BR-03 to BR-05), plus the related PC-03.
- 37 reference PNGs are listed separately in §15.

## 4. Product-visual decision matrix

### 4.1 Options

| Option | Description |
|---|---|
| **A** | Pure HTML/CSS. Text and boxes in HTML/CSS; icons as external `<img>` SVGs or CSS masks |
| **B** | One SVG per composition (text as `<text>` or outlined paths) |
| **C** | **Hybrid**: HTML/CSS structure with real text, plus **inline SVG** for icons and vector marks (bars, rings, avatars, connectors) |
| **D** | Raster (WebP or AVIF at @1x and @2x) |

### 4.2 Evidence common to every PV

Read from Figma in 9.7. Every PV component:
- contains **no image fills** (0 of 20);
- uses only Inter 400/500/600;
- has a minimum text size of 12 px;
- uses the custom icon set;
- has one or two effect layers (Elevation/Raised).

So nothing in any PV requires a raster or a single flattened vector. The evidence counts below are text nodes and characters, and vector nodes (icons included).

### 4.3 Matrix (one decision per PV ID, both compositions)

Scores: ✔ suitable · ~ possible with drawbacks · ✘ unsuitable.

| PV | Compositions (desktop / mobile) | Content evidence (D / M) | A | B | C | D | **Decision** | Rationale (specific to this PV) |
|---|---|---|---|---|---|---|---|---|
| **PV-01** | `43:4` 1104 × 783 / `55:2359` 390 × 467 | 91 text · 1174 chars · 31 vectors / 20 text · 4 vectors | ~ | ✘ | ✔ | ✘ | **C** | The densest PV and the page's main product image (likely LCP candidate). It carries essential financial data: four invoices, $6,450 total outstanding, one overdue. Real text keeps the figures resizable (AX-15) and lets PV-01 render at 1:1 with the 1024–1439 left crop (≤ 208 px) without re-export. B would ship ~1,200 characters as outlined paths, and D would blur at zoom and weigh most. Inline SVG is needed for the 31 vector marks (sidebar icons, status glyphs) so they take `currentColor` per status token |
| **PV-03** | `47:1004` / `55:2360` | 16 text · 257 chars · 3 vec / 14 · 200 · 3 | ✔ | ~ | ✔ | ✘ | **C** | Narrow-mobile rule C-41 needs the client block to **wrap** (Lead chip under the name), which only live layout can do. Keeps the corrected "Added Feb 24" as text. The tabs and the "Create proposal" button must render as inert spans (§5.1). C over A: icons follow the single inline-SVG implementation |
| **PV-04** | `47:1005` / `55:2361` | 35 · 506 · 3 / 14 · 162 · 2 | ✔ | ~ | ✔ | ✘ | **C** | Essential financial and status data ($4,800, "Accepted", Mar 3, 10:42 AM, v2). C-42 / C-45 need the header to wrap and the sheet to stretch with the event card pinned right, which is CSS layout. The mobile composition has almost no vectors, so A would also work; C is kept so the icon method stays single (§7) |
| **PV-05** | `47:1006` / `55:2362` | 32 · 317 · 13 / 14 · 199 · 5 | ~ | ~ | ✔ | ✘ | **C** | Workflow content: carry-over of client, scope and pricing ($80/h, est. 60 h) with three ticks and a link mark. The 13 vectors (ticks, link, calendar, avatars) need token colours (`status/success`); C-41 needs wrapping. The board crop on the right is a fixed composition and is clipped by the stage frame, not scaled |
| **PV-06** | `47:1007` / `55:2363` | 33 · 458 · 7 / 10 · 148 · 3 | ✔ | ~ | ✔ | ✘ | **C** | Timer value and billable / non-billable entries are meaningful text. The timer is **static** (no ticking, INT S05). Toggles render as static shapes in CSS (no `input`). Small vector count; C for consistency |
| **PV-07** | `47:1008` / `55:2364` | 33 · 364 · 3 / 12 · 172 · 3 | ✔ | ~ | ✔ | ✘ | **C** | Essential financial data: INV-0027, $2,400 total, $1,200 paid, $1,200 balance, "Partially paid" with the half-circle glyph. C-43 needs the title to wrap. "Record payment" is inert. Numbers use `tabular-nums` and `white-space: nowrap` (`.fd-amount`) so "$3, / 500"-type breaks cannot recur |
| **PV-08** | `47:1009` 690 × 380 / `55:2365` | 43 · 475 · 14 / 15 · 223 · 3 | ~ | ✘ | ✔ | ✘ | **C** | Two panels with a table of invoices and deadlines; the most text per area on S06. C-49 needs the "$6,450.00 total" header to **wrap** under the title at 320. The lower rows may disappear only under the existing fade (essential totals never cropped). B cannot reflow; D fails text resize |
| **PV-09** | `47:1010` 486 × 380 / `55:2366` | 20 · 294 · 4 / 17 · 236 · 4 | ✔ | ~ | ✔ | ✘ | **C** | C-48 needs the rate tiles to wrap one per row below 2 × 136 px. That is a CSS grid behaviour that no single SVG or raster can provide. Billed and not-billed state is text plus the lock icon |
| **PV-10** | `47:1011` 486 × 380 / `55:2367` | 15 · 298 · 9 / 9 · 187 · 6 | ✔ | ~ | ✔ | ✘ | **C** | Timeline of versions and locks. The 9 vectors are timeline connectors and nodes (CSS borders or inline SVG) plus history and lock icons. Text (versions, "Accepted", original amount preserved) is meaningful. Fixed composition; no wrapping rule needed. C rather than B because B would be the only SVG-with-text asset on the page, needing a second accessibility pattern (§12) |
| **PV-11** | `47:1012` 690 × 380 / `55:2368` | 16 · 298 · 4 / 16 · 298 · 4 | ✔ | ~ | ✔ | ✘ | **C** | Client view with "Accept proposal" / "Decline". These are the most button-like elements on the page, so they **must** be inert spans with no button role (AX-04). The browser bar shows a fictional private-link URL as plain text, never an `<a>`. Status chip "Private link" uses the lock icon |

**Result.** Option C for all 10 PV IDs and all 20 compositions.
- This is not a blanket rule. Each row above records why A, B or D lost for that visual.
- A was viable for PV-03/04/06/07/09/10/11. It lost only on implementation consistency: one icon method, inline SVG with `currentColor`.
- **Decision AS-01 needs approval.**

### 4.4 Information classification (AX-15, correction 2.2)

Classes:
- **Dec** decorative
- **Red** redundant illustrative (fictional UI chrome, labels repeated by section copy)
- **Mean** meaningful (records, names, dates)
- **Fin** essential financial
- **Stat** status
- **Flow** workflow (carry-over, versions, sequence)

| PV | Dec | Red | Mean | Fin | Stat | Flow | Consequence |
|---|---|---|---|---|---|---|---|
| PV-01 / 01m | Avatars, workspace mark "AD", glyphs | Sidebar labels, "New", search | Projects, clients, next deadline Mar 20 | Outstanding $6,450, invoice balances | Overdue, Partially paid, Active | "Next up" | Fin and Stat must be real text, `rem`, never cropped (PV-01 crop ≤ 208 px affects the sidebar only) |
| PV-03 | Avatar | Tabs, "Create proposal" | Fernhill Bakery, Priya Nair, email, notes, Added Feb 24 | — | Lead | Empty linked records | Mean as text; chip wraps (C-41) |
| PV-04 | — | Header actions | Proposal P-0014, client | $4,800 | Accepted | v2, Mar 3 10:42 AM | Fin, Stat and Flow as text |
| PV-05 | Avatars | View toggle, "Create project" | Website redesign, tasks | $80/h, est. 60 h | Active | From proposal P-0014 (v2); carry-over ticks | Ticks plus text label (not colour alone) |
| PV-06 | — | Toggles, "Add entry", stop | Task, entries | — | Running (static), billable / non-billable | — | Billable state as text, not colour |
| PV-07 | — | "Record payment" | INV-0027, client | $2,400 / $1,200 / $1,200 | Partially paid | Payment recorded | Fin as text, `tabular-nums` |
| PV-08 | — | Product button, "New" menu | Deadlines, invoices | $6,450.00 total, balances | Overdue | Due dates | Totals never cropped (lower rows may fade) |
| PV-09 | — | "Add 3 h…" | Projects | Fixed $3,500, hourly rates | Billed / not billed | Billed on INV-0027 | Tiles wrap (C-48); amounts `nowrap` |
| PV-10 | Timeline nodes | — | P-0014, invoice | Original amount preserved | Accepted, Locked | v1 → v2 → accepted; correction | Flow as ordered text |
| PV-11 | Browser chrome | "Accept proposal", "Decline" | P-0016, Arden Design | Proposal total | Private link | — | Buttons inert spans; URL plain text |

No PV is classed as decorative as a whole: all are informative (ACCESSIBILITY_SPECIFICATION §9). Decorative parts carry `aria-hidden` inside an already-hidden subtree, so they need no separate treatment.

### 4.5 Composition reconciliation (20 → 10)

Each PV ID has exactly one desktop and one mobile composition. The mapping of compositions to viewport ranges is in §10. Every PV ID except PV-02 appears in both lists. PV-01m is the mobile composition of PV-01 and has no separate ID. Checks:
- No composition is orphaned: 20 / 20 are placed in production frames (S02, S05 steps 1–5, S06 cards A–D).
- No placement lacks a composition.

## 5. Product-visual implementation rules

### 5.1 Scope restriction: illustrations only [PRD: concept site; §5 non-goals]
- PVs contain **no functional controls**: no `<button>`, `<a>`, `<input>`, `<select>` or `<form>`, no `tabindex`, and no event listeners.
- Fictional buttons, tabs, toggles, menus and links are `<span>` / `<div>` styled to match, inside an `inert` subtree.
- No hover, focus or pressed styles, and no `cursor: pointer`.
- No PV fetches data, runs timers or animates its internals. Only the S05 stage transitions animate the PV as a whole (§11).
- Text strings must not suggest functionality outside the PRD. Strings are copied verbatim from Figma; no new UI text is to be added.

### 5.2 Fidelity
- **Data:** every record, figure, date and name comes from PRODUCT_VISUALS §2, as already built in Figma. This includes "Added Feb 24" (D9-05), "Next up" (DC-03) and "Payments recorded".
- Implementation compares against the PNGs in `exports/references/product-visuals/` and the Figma components.
- No value may be rounded, re-formatted or substituted.
- **Tokens:** colours, radii, borders and type roles use the `--fd-*` custom properties (DESIGN_SYSTEM §15.8). No hard-coded hex values except inside the SVG masters.
- **Typography:** Product and Financial styles are "fixed" in the sense of **not fluid across breakpoints**. They are still authored in `rem` (12 px = 0.75rem) so text-only resizing works (AX-15). Financial styles add `font-variant-numeric: tabular-nums`. Figma cannot set this feature (DESIGN_SYSTEM §9), so the code adds it.
- **Elevation:** `Elevation/Raised` on the product frame and stage cards only (DESIGN_SYSTEM §15.6).
- **No lower-quality replacement:** the Figma components stay the source of truth. Reference PNGs must never be shipped in place of the compositions.

### 5.3 Responsive rules per PV
- Effective text size is never below **12 px** (D9-09).
- At 1024–1439, S05 and S06 use the tablet compositions inside the **960 px** centred block (RS-06 → C, D9-09). Desktop stages appear from 1440 only.

| PV | < 390 | 390–767 | 768–1023 | 1024–1439 | ≥ 1440 |
|---|---|---|---|---|---|
| PV-01 | PV-01m fills the viewport; cards stretch (C-44) | PV-01m | PV-01 desktop 1:1, sidebar trimmed, bleeding right | PV-01 1:1, right-anchored, left crop ≤ 208 | PV-01 1:1 in the 1200 preview frame |
| PV-03 | Mobile, fill 280+, chip wraps (C-41); third tab may crop under the fade | Mobile 350 | Mobile composition 1:1 | Mobile composition 1:1 in the 960 block | Desktop stage 680 × 560 (sticky if height ≥ 760) |
| PV-04 | Header wraps; sheet stretches; event card pinned right (C-42, C-45) | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop stage |
| PV-05 | Client block wraps (C-41) | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop stage |
| PV-06 | Fill | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop stage |
| PV-07 | Title wraps (C-43) | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop stage |
| PV-08 | Header wraps (C-49) | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop card 690 × 380 |
| PV-09 | Tiles one per row (C-48) | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop card 486 × 380 |
| PV-10 | Fill | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop card 486 × 380 |
| PV-11 | Fill | Mobile | Mobile 1:1 | Mobile 1:1 | Desktop card 690 × 380 |

Additional rules:
- PVs are never scaled with `transform: scale()` or `zoom`. Below their composition width they reflow; above it they keep 1:1.
- **Revised at the 9.7 closure (2.2):** the earlier wording "only one composition is rendered at a time" was imprecise. Both compositions of a PV are present in the **server-rendered HTML** where a breakpoint can switch between them. Only one is **displayed** at a time: the other has `display: none`, which removes it from layout and from the accessibility tree. The switch is pure CSS (media queries). It uses no JavaScript viewport detection, so there is no hydration mismatch and no layout change at initialisation. Both compositions are generated from **one data module per PV** (DEVELOPER_HANDOFF §8), so figures cannot drift. The duplication cost is bounded and budgeted in §16.
- Both compositions should be generated from **one data source** (template partial) so figures cannot drift [Recommendation].

## 6. Brand assets

### 6.1 Wordmark (BR-01, BR-02): exported
- Exported from the approved Logo set `82:8`, with no redesign.
- Text is outlined, so the logo renders identically without Bricolage loaded and adds no font dependency.
- The dot is a native `<circle cx="118" cy="14.5" r="4">` in `#FF7A33` in both variants.
- Use the file inline or as `<img src alt="">` inside the home link "FlowDesk, back to top". The link provides the accessible name (ACCESSIBILITY_SPECIFICATION §3).
- **AD-05:** the 44 × 44 hit area comes from link padding (`padding-block: 7.5px; margin-block: -7.5px`), not from the SVG. Never pad the SVG `viewBox`.
- Colours are fixed in the file (Ink or white wordmark, Orange dot) and intentionally do not use `currentColor`. The two variants are the approved colourways.
- BR-02 (on dark) has no placement on the current page and is kept for completeness of the approved set.

### 6.2 Favicon (BR-03): exported (AS-02 approved)
- **Source:** component `157:2482` "Favicon / Thread dot". The approved wordmark dot is a circle in `thread/marker` #FF7A33, scaled uniformly to the favicon canvas (`circle cx=16 cy=16 r=15` in a 32 viewBox). It is not a new symbol and uses no other shape.
- **Files:**
  - `favicon.svg` (151 B; byte-identical to the Figma SVG export: length 151, hash 3821883961).
  - `favicon.ico` (2,772 B; 16 / 32 / 48 px, transparent). Rasterised from the SVG geometry at 16× supersampling, because Figma's screenshot service flattens transparency.
  - `apple-touch-icon.png` (180 × 180, 1,677 B). Opaque White ground (`bg/page`) with the dot at 120 px; iOS does not support transparency here.
- **Markup:**
  - `<link rel="icon" href="/favicon.ico" sizes="32x32">`
  - `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`
  - `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`

  The ICO lives at the site root for browsers that request it without a link.
- **Legibility check** (`exports/references/metadata/REF-favicon-legibility-16-32-light-dark.png`), at 16 and 32 px on Chrome-like tab backgrounds:

  | Background | Contrast |
  |---|---|
  | White tab | 2.60:1 |
  | Light strip #DFE1E5 | 1.98:1 |
  | Dark tab #35363A | 4.65:1 |
  | Dark strip #202124 | 6.20:1 |

  The filled disc stays clearly visible in all four because it is a solid, saturated shape. Light-mode contrast is low, though. Favicons are browser chrome, not page content, so WCAG 1.4.11 does not apply. Recorded, not changed: changing the colour would alter the approved brand mark.

### 6.3 Social image (BR-04): exported (AS-03 approved)
- **Source:** frame `157:2233` "Social image · Open Graph 1200 × 630" in section `156:2094` on page 04. It uses only approved elements:
  - Logo instance (On light, ×1.5);
  - hero badge `14:156` "Early access · Built for independent freelancers";
  - the approved H1 "From first enquiry to final invoice." in `Heading/Display/Tablet`;
  - a PV-01 instance (×0.62, cropped by the frame edge);
  - the hero glow (a clone of `43:6`);
  - the approved disclosure "Illustrative concept. All data shown is fictional." (`Body/Default/Desktop`, `text/muted`).

  It makes no new claims.
- **File:** `assets/brand/og-image-1200x630.jpg`, JPEG quality 85 (73,223 B; the PNG would be 136,297 B). Figma reference: `exports/references/metadata/REF-og-image-figma-1200x630.png`.
- **Reduced-size check** (`REF-og-image-preview-600.png`, `…-300.png`):
  - The wordmark, badge and H1 are legible at 600 and 300 px wide.
  - The disclosure line is legible at 600 px. At 300 px it is too small to read, but it is still present. The page itself carries the disclosure in text.
- **Use:** `og:image`, `og:image:width` 1200, `og:image:height` 630, `og:image:type` image/jpeg, `og:image:alt` (§12), `twitter:card` summary_large_image.
  - These need an **absolute URL**, so they depend on the production domain (DEVELOPER_HANDOFF §12).
  - The image is metadata. It is excluded from the "0 visible raster images" budget (§16).

### 6.4 Theme colour (BR-05): specified (AS-04 approved)
- `<meta name="theme-color" content="#FFFFFF">` = `bg/page`, which matches the header at rest.
- There is no dark website theme and none is introduced, so there is no `media` variant.

### 7.3 Stroke rule and exceptions (AS-07 approved; TK-06 closed at design and specification level)

**Rule.** Line icons render at **1.5 px at ≤ 16 px** and **1.75 px at 24 px**. At 32 px, the S04 principle icons scale the 24 px master, giving 2.33. No other weight is permitted.

**Explicit exceptions** (1.75 px at 14–16 px). There are exactly five, all inside product-UI components, where they match the 1.75 weight of the surrounding product chrome. The 9.7 closure scan of 40 icon contexts found that **every exception is applied uniformly**: no context mixes weights.

| # | Component context | Icon | Size | Instances (frames + PVs) |
|---|---|---|---|---|
| E1 | Sidebar `Item · Dashboard` | `dashboard` | 16 | 3 |
| E2 | `Product button` | `plus` | 16 | 8 |
| E3 | Carry-over `Indicator` | `link` | 14 | 2 |
| E4 | `Tick` | `check` | 14 | 15 |
| E5 | Lock marks: `Lock mark`, `Chip · Private link`, `Browser bar · private link` | `lock` | 14 | 5 + 2 + 3 |

Filled icons (`dot`, `stop`) have no stroke weight. Implementation uses `--fd-icon-stroke: 1.5px` by default, `1.75px` at 24 px and in E1–E5 only (one class per exception context). There is no general override.

### 7.4 Icons with meaning
Icons never carry meaning alone. The meaning is always also in adjacent text:
- `alert-circle` next to field errors and "Overdue";
- `half-circle` next to "Partially paid";
- `lock` next to "Billed" / "Locked";
- `check` next to list items.

So every icon is `aria-hidden`. Exception: inside PVs, the whole subtree is already hidden (§12).

## 8. Decorative elements

| Element | Method | Why |
|---|---|---|
| Glows (DE-02, DE-03) | CSS: absolutely positioned `div`, `border-radius: 50%`, Apricot, opacity, `filter: blur()` at about half the Figma radius (120 / 80 / 100 / 70 px) | A blurred raster would be ~100 KB+ for a soft gradient. CSS is 0 bytes and resolution-independent. Values are starting points to confirm visually in 9.9 (Figma blur ≠ CSS standard deviation) |
| Crop fades (DE-04) | CSS `mask-image: linear-gradient(to top, transparent 0, #000 255px / 240px / 120px)` on the preview crop | The content under the fade stays real (HTML PV) |
| Hero thread (DE-01) | Inline SVG `<path>` | A curve with a defined corner radius (16) between two moving anchors; CSS borders cannot draw it cleanly at 1024–1439 |
| Rails, segments, connectors, hairlines (DE-05 – DE-09) | CSS borders / pseudo-elements | Straight 1–2 px lines |
| Dots | CSS circles | 6–8 px circles |

**Hero thread anchoring** (DE-01). The exported master is the ≥ 1440 geometry: start (960, 615) → horizontal 40 → radius-16 corner → vertical to y = 881, in frame coordinates. Implementation:
- Start point: 7 px right of the hero button's right edge (button 758–953 × 590–638), at its vertical centre (y 615). The vertical segment runs at x 1016 and ends at y 881, about 100 px below PV-01's top edge (779); the product frame overlaps the end, so the join is hidden by stacking order (thread below PV-01).
- Connection dot `44:560` (8 × 8) sits on the vertical segment at y 756–764, just above the PV-01 frame.
- At 1024–1439, PV-01 is right-anchored and the form is not, so the path is recomputed on resize from the two elements' bounding boxes (`getBoundingClientRect`). This keeps the 16 px corner radius and the 2 px stroke.
- Without JS, or below 1024, the thread is not rendered (`display: none`). It is decorative, so nothing is lost.
- `stroke: var(--fd-color-thread-line); stroke-width: 2; fill: none; aria-hidden="true"`; `pointer-events: none`.

## 9. Typography and fonts

| Item | Specification |
|---|---|
| Families | Bricolage Grotesque (display) and Inter (body, UI, PVs). No substitution of the approved typefaces. The `system-ui, sans-serif` fallback in `--fd-font-*` applies only while loading or on failure |
| Faces needed | Bricolage 500, 600 · Inter 400, 500, 600. Five faces. No italics are used |
| Licence | SIL Open Font License 1.1, **verified** in each font's name table (ID 13) and in the OFL texts shipped next to the files: `assets/fonts/OFL-Inter.txt` ("Copyright 2020 The Inter Project Authors"), `assets/fonts/OFL-BricolageGrotesque.txt` ("Copyright 2022 The Bricolage Grotesque Project Authors"). Neither declares a Reserved Font Name, so the subsetted files may keep the family names. Self-hosting and bundling are permitted with the licence text |
| Files | **Present** (§19.2): `assets/fonts/inter-latin-wght400-600-opsz14.woff2` (28,676 B) and `assets/fonts/bricolage-grotesque-latin-wght500-600-opsz14.woff2` (33,624 B), 62,300 B in total |
| Format | WOFF2 only (all target browsers support it) |
| Subsetting | U+0020-007E, U+00A0-00FF, U+0131, U+0152-0153, U+02C6, U+02DA, U+02DC, U+2010-2015, U+2018-201F, U+2022, U+2026, U+2030, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2190-2193, U+2212. **Verified:** every character used in the production frames, PVs and form (including · ’ – → × …) is present |
| Variable or static | **D2 correction (2026-12-10):** the opsz pin below was wrong. Figma renders with automatic optical sizing, so the shipped files keep `opsz` variable (Inter 14–32, Bricolage 12–96; `*-opszauto.woff2`, 43,816 B + 61,464 B) and rely on the default `font-optical-sizing: auto`; see IMPLEMENTATION_PLAN §8A and ASSET_MANIFEST. Original text: **Variable, decided on measured sizes:** Inter 28,676 B (wght 400–600) vs 56,960 B for three statics; Bricolage 33,624 B (wght 500–600) vs 42,128 B for two statics. **Axes pinned at build time:** `opsz` = 14 for both families and `wdth` = 100 for Bricolage. These are the coordinates of every named instance (Medium, SemiBold…) in both fonts, which is what Figma's named styles use. So `font-optical-sizing` cannot drift at display sizes, and no `font-variation-settings` is needed. Only `wght` remains variable |
| Hosting | **Self-hosted** (AS-05 approved). No runtime font CDN |
| Loading | `@font-face { font-display: swap; }`, one rule per family with `font-weight: 400 600` (Inter) / `500 600` (Bricolage). **Preload both files** (`<link rel="preload" as="font" type="font/woff2" crossorigin>`): each is a single variable file used above the fold (hero h1 and body), 62 KB in total |
| CLS | Metric-matched fallback faces, **computed from the actual files** (§19.2) against Windows' Arial / Arial Bold metrics. Android has no Arial; there `local()` fails and the unadjusted `system-ui` fallback applies (accepted; verify CLS in development) |
| Numerals | Financial roles: `font-variant-numeric: tabular-nums` (Inter supports `tnum`) |
| Wordmark | Outlined in the SVG: needs no font |

## 10. Responsive asset rules

| Range | Header and logo | S01 | S02 | S05 | S06 | Decorative |
|---|---|---|---|---|---|---|
| 320–389 | BR-01 | — | PV-01m stretches | Mobile compositions with narrow rules (§5.3); DE-06 segments | Mobile compositions | Fade 120; no glows |
| 390–767 | BR-01 | — | PV-01m | Mobile compositions | Mobile | Fade 120; no glows |
| 768–1023 | BR-01 | Glow 600 × 380 | PV-01 1:1 bleed | Mobile compositions 1:1 (tablet layout); DE-07 connector (AS-06) | Mobile compositions | Fade 240; S03 glow 440 × 360 |
| 1024–1439 | BR-01 | Glow (fluid `min(980px, 68vw)`); **hero thread recomputed** | PV-01 1:1 right-anchored, crop ≤ 208 | Tablet compositions in the 960 block | Same | Fade 255 |
| ≥ 1440 | BR-01 | Glow 980 × 500; thread = master geometry | PV-01 in the 1200 frame | Desktop stages; sticky if height ≥ 760 | Desktop bento | Fade 255; S03 glow 720 × 520 |

There are no breakpoint-specific raster files, so `srcset` / `<picture>` is not needed for any production asset.

## 11. Motion-dependent layers

| Layer | Assets | Motion (INTERACTION_SPECIFICATION) | Asset requirement | Reduced motion / no JS |
|---|---|---|---|---|
| Hero thread | DE-01 | INT-HERO-05 draw-on, 800 ms, `stroke-dashoffset` | Single `<path>` (so `pathLength="1"` can be set); no stroke caps that show before the draw | Drawn statically. No JS: not rendered |
| S02 preview | PV-01 / PV-01m | INT-S02-01 fade + 24 px rise (16 mobile) | One wrapper element; PV internals never animate | Visible (≤ 150 ms fade). The "wait for `decode()`" clause becomes **wait for `document.fonts.ready`, max 1 s**, because the PV is HTML, not an image |
| S05 stage | PV-03 – PV-07 desktop compositions stacked in one stage | INT-S05-04 cross-transition, 240 ms; at most 2 animating | All five compositions in the DOM, absolutely stacked. Inactive ones hidden from the a11y tree (`hidden` after transition, or `aria-hidden` + `visibility`) | Stacked mode: each step shows its own mobile composition; no transition |
| S05 rail and dots | DE-05 | INT-S05-05/06 `scaleY`, dot fill | CSS only | Static, fully drawn |
| S06 cards | PV-08 – PV-11 | INT-S06-01 reveal | Wrapper only | Visible |
| FAQ icon | IC-03 `plus` | INT-FAQ 45° rotation, 200 ms | Symmetric path centred in the 24 box (confirmed: the master is a centred cross) | Instant |
| Button arrow | IC-01 | INT-CMP 3 px nudge | — | None |
| Form loading | IC-09 `spinner` | Rotation | — | **Static glyph** (INT-FORM-07) |

## 12. Asset accessibility (AX-04, AX-15)

| Asset | Pattern | Accessible name |
|---|---|---|
| PV (all 20 compositions) | `<div class="fd-pv" role="img" aria-label="…">` wrapping an `inert` subtree whose internals are `aria-hidden="true"` | PRODUCT_VISUALS alt text (ACCESSIBILITY_SPECIFICATION §9). One per PV; both compositions share it |
| PV-01 in S02 | Inside `<figure>` with a visible `<figcaption>` "Illustrative concept. All data shown is fictional." | Same + caption |
| Wordmark | Inside the home link: `alt=""` / `aria-hidden` | The link: "FlowDesk, back to top" |
| Icons | `aria-hidden="true" focusable="false"` | None (meaning is in adjacent text) |
| Decorative layers | `aria-hidden="true"`, `pointer-events: none` | None |
| Social image | `og:image:alt` | "FlowDesk concept: the headline From first enquiry to final invoice beside an illustrative dashboard with fictional data." (approved strings only) |

**AX-04 (illustrative controls look interactive).** Resolved at asset-specification level by §5.1:
- no interactive elements;
- `inert` subtree;
- no hover or cursor;
- one accessible name.

Status: **Resolved in 9.7, pending approval.** Browser checks AT-20 and AT-21 remain.

**AX-15 (images of text).** The 9.7 decision removes images of text from production entirely:
- PV text is real HTML text in `rem`.
- Text-only enlargement (AT-34) and user text spacing (1.4.12) apply to it.
- Containers grow: no fixed heights inside PVs, only the outer composition frame clips, and only at the documented crop edges, where essential classes (Fin, Stat) are never placed.

Remaining risk: at 200 % text-only size, a fixed-width composition such as PV-01 at 1104 may overflow internally.
- Rule: rows grow vertically, and amounts stay `nowrap`.
- Overflow is clipped only on the decorative right or bottom edge under the fade.
- Must be verified in 9.9 (AT-21, AT-34).

**Status: stays Partial** (correction 2.2): not resolved until the implementation is verified.

**Closure review (2.1): image-like representation vs internal information.** See ACCESSIBILITY_SPECIFICATION §9.1. In summary:
- Each PV keeps **one** accessible name.
- Financial, status and workflow facts that carry the visual's point must appear in that name. The review found four approved alt texts that omit a figure the visual shows: PV-05 ($80/h), PV-08 ($6,450 total), PV-09 ($3,500 fixed, $80/h) and PV-11 ($2,880). Amendments are **proposed for approval** (HD-04); the approved texts stay in force until then.
- HTML text is a prerequisite for text resizing, not proof of conformance. AX-15 stays open until tested.

**Hidden duplicates.** The inactive composition (desktop or mobile) is `display: none`. In the S05 stage, inactive stage compositions are removed from the accessibility tree, so a screen reader meets each PV once per rendered state. Stacked mode shows one composition per step.

## 13. SVG export and optimisation rules

| Rule | Applied in 9.7 |
|---|---|
| Export from the component, not an instance, at 1× in its own `viewBox` | Yes |
| No IDs (`svgIdAttribute: false`) so inlined SVGs cannot collide | Yes |
| Text outlined (`svgOutlineText: true`) for the wordmark | Yes |
| Strokes kept as strokes (`svgSimplifyStroke: true`); not converted to fills, so stroke-width control (§7.2) works | Yes |
| Icons: Ink replaced by `currentColor`; no other colours present | Yes (23 / 23) |
| No raster data, `<image>`, filters, masks, scripts or external references inside any SVG | Yes (checked: 0 occurrences) |
| No `width`/`height` overrides in CSS that distort the `viewBox` ratio | Implementation rule |
| Optimisation | Masters are kept **byte-identical to the Figma export** (traceability). The build may minify with SVGO (`preset-default`, but **keep** `viewBox`, keep `vector-effect`, disable `removeUnknownsAndDefaults` for `currentColor`). Re-verify visually after minification |
| Decorative SVGs carry `aria-hidden="true"` at the point of use, not in the master | Implementation rule |

## 14. Naming and directory structure

```
assets/
  brand/        flowdesk-wordmark-on-light.svg, flowdesk-wordmark-on-dark.svg,
                favicon.svg, favicon.ico, apple-touch-icon.png, og-image-1200x630.jpg
  icons/        icon-<figma-name>.svg  (23)
  decorative/   hero-thread-desktop.svg
  fonts/        inter-latin-wght400-600-opsz14.woff2, bricolage-grotesque-latin-wght500-600-opsz14.woff2,
                OFL-Inter.txt, OFL-BricolageGrotesque.txt
  (no product-visuals/ folder: PVs are HTML/CSS, AS-01)
exports/
  references/
    full/              REF-<device>-<width>-full.png
    widths/            REF-width-<4-digit width>-full.png
    menus/             REF-<device>-<width>-menu-open.png
    product-visuals/   REF-PV-<id>-<desktop|mobile>.png
    components/        REF-component-review-board.png
    accessibility/     copies of the P95/P96 accessibility exports
    privacy/           REF-privacy-<desktop-1440|mobile-390>.png
    metadata/          social-image previews, favicon legibility check
    history/pre-DC-05-2026-12-09/   superseded references (kept as evidence)
  (verification/ is created only when browser captures exist)
```

Naming rules:
- Lowercase kebab-case for production files.
- The prefix names the class (`icon-`, `flowdesk-`).
- Icon names equal the Figma component name after `Icon/`.
- Reference files are prefixed `REF-`. Earlier phase exports keep their `P7A-` … `P96-` names in `exports/`.

## 15. Reference exports

All references are rendered by Figma at the node's **native size (1×)**. The screenshot service does not upscale: requests for 2× returned 1×. For 2× comparison images, use the stored @2x export settings on the PV components from Figma's Export panel. **These are not production assets.**

| File | Node | Viewport / composition | Scale | Pixels |
|---|---|---|---|---|
| `exports/references/full/REF-desktop-1440-full.png` | `43:5` | Desktop 1440 production | 1× | 1440 × 8936 |
| `exports/references/full/REF-tablet-768-full.png` | `59:2082` | Tablet 768 production | 1× | 768 × 10716 |
| `exports/references/full/REF-mobile-390-full.png` | `62:3123` | Mobile 390 production | 1× | 390 × 12623 |
| `exports/references/menus/REF-mobile-390-menu-open.png` | `65:2060` | 390 × 844, menu open | 1× | 390 × 844 |
| `exports/references/menus/REF-tablet-768-menu-open.png` | `65:2114` | 768 × 640, menu open | 1× | 768 × 640 |
| `exports/references/widths/REF-width-0320-full.png` | `107:3185` | 320 narrow (re-flowed clone) | 1× | 320 × 14264 |
| `exports/references/widths/REF-width-0375-full.png` | `107:4723` | 375 | 1× | 375 × 12848 |
| `exports/references/widths/REF-width-1024-full.png` | `115:3163` | 1024 (tablet S05/S06, RS-06 C) | 1× | 1024 × 11058 |
| `exports/references/widths/REF-width-1280-full.png` | `115:4244` | 1280 | 1× | 1280 × 11129 |
| `exports/references/widths/REF-width-1366-full.png` | `115:15526` | 1366 | 1× | 1366 × 11178 |
| `exports/references/widths/REF-width-1439-full.png` | `115:16607` | 1439 (last fluid width) | 1× | 1439 × 11248 |
| `exports/references/widths/REF-width-1920-full.png` | `115:18080` | 1920 (large screen) | 1× | 1920 × 8936 |
| `exports/references/components/REF-component-review-board.png` | `92:439` | Component states board (2800 × 8785) | 0.455× (downscaled to 4000 px tall) | 1275 × 4000 |
| `exports/references/product-visuals/REF-PV-01-desktop.png` | `43:4` | PV-01 (includes the shadow bleed) | 1× | 1176 × 855 |
| `…/REF-PV-03-desktop.png` – `REF-PV-07-desktop.png` | `47:1004` – `47:1008` | S05 desktop stages | 1× | 680 × 560 each |
| `…/REF-PV-08-desktop.png`, `REF-PV-11-desktop.png` | `47:1009`, `47:1012` | S06 wide cards | 1× | 690 × 380 |
| `…/REF-PV-09-desktop.png`, `REF-PV-10-desktop.png` | `47:1010`, `47:1011` | S06 narrow cards | 1× | 486 × 380 |
| `…/REF-PV-01m-mobile.png` | `55:2359` | PV-01m | 1× | 390 × 467 |
| `…/REF-PV-03-mobile.png` – `REF-PV-11-mobile.png` (9) | `55:2360` – `55:2368` | Mobile compositions | 1× | 350 × 292 – 513 |
| `exports/references/accessibility/P96-final-a11y-annotations.png` | `139:2082` | A11Y board after the 9.6 closure | 1× | 1200 × 1325 |
| `exports/references/accessibility/P96-final-menu-panel-current.png` | Menu panel `56:368` | AD-01 current row | — | 462 × 396 |
| `exports/references/accessibility/P95-final-nav-item-active-ink.png` | Nav item `7:88` | MC-07 Ink indicator | — | 800 × 52 |
| `exports/references/accessibility/P96-workflow-step-active-ring.png` | Workflow step `14:210` | AX-06 dot ring | — | 486 × 154 |

**Added or replaced at the 9.7 closure / 9.8:**

| File | Node | Note |
|---|---|---|
| `full/REF-tablet-768-full.png`, `widths/REF-width-{1024,1280,1366,1439}-full.png` | `59:2082`, `115:3163`, `115:4244`, `115:15526`, `115:16607` | **Replaced** after DC-05; previous files in `history/pre-DC-05-2026-12-09/` |
| `menus/REF-{mobile-390,tablet-768}-menu-open.png` | `65:2060`, `65:2114` | **Replaced** after the stale scrim fix (TK-07); previous files in `history/` |
| `privacy/REF-privacy-desktop-1440.png` | `156:2095` | 1440 × 1646, 1× |
| `privacy/REF-privacy-mobile-390.png` | `156:2164` | 390 × 1922, 1× |
| `metadata/REF-og-image-figma-1200x630.png` | `157:2233` | Figma render (PNG) of the social image |
| `metadata/REF-og-image-preview-{600,300}.png` | — | Reduced-size legibility check |
| `metadata/REF-favicon-legibility-16-32-light-dark.png` | — | Favicon at 16 / 32 on light and dark tab colours (3× nearest-neighbour enlargement) |

The component review board reference was re-exported after the form-variant fix and is byte-identical (the changed variant text is not visible at the board's scale), so it was kept.

Other widths already have references from 9.4, which are still valid:
- `exports/P94-final-1023-vs-1024.png`
- `P94-1439-vs-1440.png` / `P94-final-1439-vs-1440.png`
- `P94-767-vs-768.png`
- `P94-final-board-full.png` (all 18 widths)
- `P94-narrow-mobile-pvs.png` (narrow PV row)

**Totals (after 9.8):** 43 current reference files + 7 superseded files in `history/`.

## 16. Performance budgets (targets, not measurements)

No site exists, so **nothing here is measured**. The Core Web Vitals targets were accepted at the 9.7 closure. The SVG and font budgets are accepted as **engineering targets, subject to implementation evidence**. The thresholds are the published "good" Core Web Vitals values. They are assessed at the 75th percentile of real users (**field** data). Before launch only **lab** measurements (Lighthouse, WebPageTest) are possible, and lab results are not field results. The site has no analytics or telemetry by design (D9-08), so field data can only come from public sources such as CrUX, if the site ever has enough traffic.

**Scope of the asset figures.** The figures below cover **exported production asset files only**. They do **not** include HTML, CSS, JavaScript, repeated inline SVG markup (each inlined icon is duplicated per use), social metadata assets or runtime rendering costs. DOM size, markup duplication, font loading and animation cost are planned in DEVELOPER_HANDOFF §15 and IMPLEMENTATION_PLAN D6.

| Metric | Budget | Basis |
|---|---|---|
| LCP | ≤ 2.5 s (p75, mobile, simulated 4G) | CWV "good". The LCP element will likely be the hero h1 or PV-01 (text), so fonts are the critical path |
| CLS | ≤ 0.1; font-swap contribution ≈ 0 | Metric-matched fallbacks (§9); PV boxes have intrinsic sizes |
| INP | ≤ 200 ms | Little JS: menu, FAQ, S05, form |
| Visible raster images on the page | **0 bytes** | No rasters by design. Metadata rasters (favicon.ico, apple-touch-icon, og-image) are excluded: they are not page content |
| SVG asset files | ≤ 25 KB uncompressed | **Actual files: 23.1 KB** (wordmarks 12.1 KB + icons 10.7 KB + thread 0.2 KB + favicon 0.2 KB). Inlined copies in the HTML are counted in the HTML budget |
| Fonts | ≤ 160 KB total WOFF2, ≤ 2 preloaded | **Actual files: 105.3 KB, 2 files** (D2 correction: opsz axis kept variable, see §19 note; transfer to be measured) |
| CSS | ≤ 50 KB uncompressed | Tokens + layout + PV compositions |
| JS | ≤ 30 KB uncompressed, no framework required | Progressive enhancement (INTERACTION §3.1) |
| Third-party requests | **0** | Self-hosted fonts; no analytics (D9-08, AX-12 F-safeguards) |
| HTML (homepage) | ≤ 100 KB uncompressed; ≤ 2,000 DOM elements | Both PV compositions plus inline SVG. Figma node counts as an input estimate: desktop frame 1,048 nodes (PVs included) + mobile PV compositions 373. Lighthouse's DOM-size diagnostic warns above 1,400 elements; that is a diagnostic, not a Core Web Vital. Measure in D6 |
| Total initial transfer | ≤ 300 KB compressed | Sum of the above, excluding metadata assets |

## 17. Verification results

| Check | Method | Result |
|---|---|---|
| Wordmarks vs Figma | Length + hash of the `exportAsync` string vs the file | **Match** 2 / 2 (6046 and 6044 bytes) |
| Icons vs Figma | Same, after the `currentColor` substitution applied to both sides | **Match** 23 / 23 (221–1075 bytes; total 10,655) |
| Hero thread vs Figma | Same | **Match** (190 bytes, hash 396319210) |
| SVG content safety | Scan for `<image`, `<script`, `href=`, `filter`, `mask` | 0 occurrences |
| Icon usage | Walk of 5 frames + 20 PVs | 23 used; `chevron-down` unused |
| Icon strokes | Rendered stroke per instance | 5 contexts deviate from the documented rule (TK-06, §7.3) |
| PV composition check | Image fills, fonts, minimum size, text and vector counts | 0 image fills; Inter only; min 12 px in all 20 |
| Decorative nodes | Name walk of the 3 frames; variable bindings | 15 / 7 / 13 nodes recorded; connector mismatch found (DC-05) |
| Reference PNGs | PNG header dimensions vs node size | All match the node's native size (PV-01 +72 px for the shadow; review board downscaled by request) |
| Visual check | Opened REF-PV-05-desktop and the A11Y board | Render correctly; no missing fonts |
| Production frames | Heights | 8936 / 10716 / 12623: unchanged (also after the 9.7 closure) |
| Favicon SVG vs Figma | Length + hash | **Match** (151, 3821883961) |
| Favicon ICO / Apple icon | Pixel check | ICO corners alpha 0, centre #FF7A33 at 16 / 32 / 48; Apple icon opaque, corner #FFFFFF, centre #FF7A33 |
| Fonts | fontTools: axes, glyph coverage, features | Inter wght 400–600, 382 glyphs, `tnum` `case` `zero` `frac` present; Bricolage wght 500–600, 267 glyphs, `tnum` present; 0 missing characters vs the Figma text inventory |
| DC-05 references | Pixel diff old vs new | Only the connector changed: rendered (0,0,0) → (222,224,216) = `border/subtle` #DEE0D8, at 768 / 1024 / 1280 / 1366 / 1439 |
| Stale-paint scan | Stored colour vs resolved variable, pages 01–05 | 8,265 bound paints checked; 6 stale found (60:636 + 5, TK-07) and refreshed; 0 remaining |
| Archive page 99 | Not opened for writing | Unchanged |

Not verified here (9.9): rendered fidelity of the HTML/CSS PVs, CSS blur equivalence, font metrics, and all browser and AT behaviour.

## 18. Findings, dependencies, decisions and change log

### 18.1 Findings

| ID | Priority | Finding | Status |
|---|---|---|---|
| **DC-05** (new) | P3 | The S05 "Planned note · contracts" connector is `border/subtle` on desktop (`49:610`), `thread/line` Orange on tablet (`60:636`), and absent on mobile. The Orange thread on tablet can read as contracts being part of the first-release flow, but contracts are P1 / planned [PRD] | **Closed at design level** (AS-06 applied; §19.1); reference exports replaced |
| **TK-06** (new) | P3 | Icon stroke rule in DESIGN_SYSTEM §15.6 ("1.5 at ≤ 16") does not describe five as-built contexts (1.75 at 14–16) | **Closed at design and specification level** (AS-07; §7.3) |
| **TK-07** (new, 9.7 closure) | P3 | Six bound paints had stale stored colours that Figma rendered instead of the variable (black instead of Orange / Ink) | **Closed at design level** (§19.1) |
| TK-05 | P2 | Export decorative assets | **Closed at asset level** (DE-01 exported and verified; DE-02 – DE-09 specified as CSS); browser visual comparison open (D6) |
| AX-04 | P1 | Illustrative controls | **Closed at specification level** (AS-01 approved); browser tests AT-20 / AT-21 open |
| AX-15 | P2 | Images of text | **Partial**: no images of text in production; verification open |
| PC-03 | P2 | Favicon, social image, theme colour | **Closed at asset level** (favicon, Apple icon, social image exported; theme colour specified); `<head>` integration verification open |
| PC-04 | P2 | Export list | **Closed at specification level** (approved) |

**Correction at the 9.7 closure.** The 9.7 report "withdrew" the raw `#000000` reading of the tablet connector. That was wrong. The before/after reference comparison shows the connector **rendered black (0, 0, 0)**, not Orange: the paint's stored colour was stale and Figma rendered it despite the `thread/line` binding. The same stale-paint condition was found on 5 other nodes (TK-07, §19.1). DC-05 and TK-07 are both closed at design level.

### 18.2 Missing dependencies (after the 9.7 closure and 9.8)
1. ~~Font files~~: **resolved in 9.8** (§19.2).
2. ~~Favicon and social-image sources~~: **resolved in 9.8** (§6.2, §6.3).
3. ~~Fallback metric overrides~~: **computed in 9.8** (§19.2).
4. **Production domain** (absolute URLs for `og:image`, `og:url`, canonical): deployment dependency (DEVELOPER_HANDOFF §12).
5. Browser verification for every visual and behavioural claim (development phase D6).

### 18.3 Decisions (approved 2026-12-09, D9-14)

| ID | Decision | Outcome |
|---|---|---|
| **AS-01** | PV format | **Approved**: HTML/CSS + inline SVG for all 10 PV IDs / 20 compositions; PV-02 omitted; 12 px minimum and the RS-06 C / 960 px rules preserved |
| **AS-02** | Favicon | **Approved and delivered**: Orange thread dot (§6.2) |
| **AS-03** | Social image | **Approved and delivered** in 9.8 (§6.3) |
| **AS-04** | Theme colour | **Approved**: `#FFFFFF`; no dark theme |
| **AS-05** | Font hosting | **Approved and delivered**: self-hosted WOFF2 + OFL texts (§9, §19.2) |
| **AS-06** | DC-05 connector colour | **Approved and applied**: tablet → `border/subtle` (§19.1) |
| **AS-07** | Icon stroke | **Approved with clarification**: 1.5 general rule, five explicit exceptions (§7.3) |

### 18.4 Change log

| Date | Change |
|---|---|
| 2026-12-09 | **9.7 closure and 9.8 assets.** AS-01 – AS-07 approved (D9-14). Applied: DC-05 (15 connector nodes on page 05 → `border/subtle`); stale paints refreshed (TK-07). Fonts acquired, subset and verified; favicon, Apple icon and social image created in Figma and exported. References replaced, with old files kept in `history/`. §5.3 rendering wording revised (2.2); §16 scope clarified (2.3); §7.3 rule and exceptions (AS-07). |
| 2026-12-09 | Created (Phase 9.7). 26 production files exported and verified; 37 reference PNGs; Figma export settings on 49 nodes; PV matrix (AS-01); findings DC-05, TK-06; decisions AS-01 – AS-07. |

## 19. Phase 9.7 closure and Phase 9.8 asset additions (2026-12-09)

### 19.1 Figma corrections at the 9.7 closure

| ID | Change | Nodes | Level |
|---|---|---|---|
| DC-05 / AS-06 | S05 planned-contracts connector → `color/border/subtle`, matching desktop `49:610`. The tablet production frame plus every verification and boundary clone on page 05 were changed (15 nodes): `60:636`, `65:2282`, `65:2353`, `112:9978`, `112:10159`, `129:23255`, `129:23703`, `129:24151`, `129:24599`, `129:25047`, `129:25495`, `116:18187`, `116:18364`, `129:25992`, `129:26170`. Mobile has no connector and is unchanged. Page 99 (`79:3763`) is **not** changed | Page 05 | Design |
| TK-07 (new, closed) | Stale bound paints (stored colour ≠ variable value; Figma rendered the stale colour). Refreshed with the same binding: menu scrims `65:2067`, `65:2122`, `116:24439` (`bg/inverse`, rendered black → Ink at 40 %); Waitlist form value text `90:360`, `90:414` (`text/primary`, black → Ink); plus `60:636` above | Pages 02, 05 | Design |
| AS-07 | No geometry or stroke changed. Exceptions documented (§7.3) | — | Specification |

The planned-contracts note stays distinguishable from the first-release thread: it has a grey connector (no Orange thread), "Planned" wording, and sits outside the five numbered steps.

### 19.2 Fonts (AS-05)

| Item | Inter | Bricolage Grotesque |
|---|---|---|
| Source | `https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf` | `https://raw.githubusercontent.com/google/fonts/main/ofl/bricolagegrotesque/BricolageGrotesque%5Bopsz%2Cwdth%2Cwght%5D.ttf` |
| Repository state | google/fonts commit `dbfdcd6cf817c18d0ea706577a40d9c490f2d821` (last change to `ofl/inter`) | google/fonts commit `f2b2c93db528b83e98aba39a5d17ca0decd5ca63` (last change to `ofl/bricolagegrotesque`) |
| Upstream | rsms/inter (via googlefonts/inter) at `66647c0bb` | ateliertriay/bricolage |
| Version (name ID 5) | 4.001;git-66647c0bb | 1.001 |
| Source file SHA-256 | `29160a80ff49ddcab2c97711247e08b1fab27a484a329ce8b813d820dc559031` (876,576 B) | `413e7357809ddd12fd80a96a8a396de0e401638d4acd3cb3e37532f0472ac682` (408,496 B) |
| Source axes | opsz 14–32 (default 14), wght 100–900 | opsz 12–96 (default 96), wght 200–800, wdth 75–100 |
| Shipped file | `assets/fonts/inter-latin-wght400-600-opsz14.woff2` | `assets/fonts/bricolage-grotesque-latin-wght500-600-opsz14.woff2` |
| Size | 28,676 B | 33,624 B |
| SHA-256 | `3bf610c532881ddad5fbea78270f1e6e5ac98cfa0a94ef1bbc1e5a54cdb13b8b` | `d222e7cca94fd70f068ff71813db3dc3557605673cff3028a2d3bf5d2e8ecac5` |
| Shipped axes | wght 400–600 (opsz pinned 14) | wght 500–600 (opsz pinned 14, wdth pinned 100) |
| Glyphs / features | 382 · `calt case dnom frac locl numr tnum zero` (+ `kern` in GPOS) | 267 · `case dnom frac locl numr tnum` (+ GPOS) |
| Licence | OFL 1.1 · `assets/fonts/OFL-Inter.txt` | OFL 1.1 · `assets/fonts/OFL-BricolageGrotesque.txt` |

**Build** (reproducible; dev tooling only, not a site dependency):
- fontTools 4.69.1 with brotli, in a throwaway virtual environment.
- `varLib.instancer` limits the axes as above, then `subset` runs with the §9 Unicode ranges, `flavor=woff2`, hinting dropped and desubroutinised. The fonts are unhinted variable outlines, so dropping hinting changes nothing.
- Static builds were also produced to compare sizes (§9) and were not kept.

**@font-face and fallbacks.** Metric overrides were computed with fontTools from the shipped files at each weight, against Windows `arial.ttf` / `arialbd.ttf`. Method:
- `size-adjust` = the ratio of average advance widths over an English sample;
- `ascent-override` / `descent-override` = hhea metrics ÷ (UPM × size-adjust);
- line gap = 0.

```css
@font-face{ font-family:"Inter"; src:url("/fonts/inter-latin-wght400-600-opsz14.woff2") format("woff2");
  font-weight:400 600; font-style:normal; font-display:swap; }
@font-face{ font-family:"Bricolage Grotesque"; src:url("/fonts/bricolage-grotesque-latin-wght500-600-opsz14.woff2") format("woff2");
  font-weight:500 600; font-style:normal; font-display:swap; }
/* Metric-matched fallbacks (computed 2026-12-09 from the shipped files) */
@font-face{ font-family:"Inter Fallback"; src:local("Arial"); font-weight:400;
  size-adjust:108.00%; ascent-override:89.70%; descent-override:22.33%; line-gap-override:0%; }
@font-face{ font-family:"Inter Fallback"; src:local("Arial"); font-weight:500;
  size-adjust:109.29%; ascent-override:88.64%; descent-override:22.07%; line-gap-override:0%; }
@font-face{ font-family:"Inter Fallback"; src:local("Arial Bold"); font-weight:600;
  size-adjust:102.76%; ascent-override:94.27%; descent-override:23.47%; line-gap-override:0%; }
@font-face{ font-family:"Bricolage Fallback"; src:local("Arial Bold"); font-weight:500;
  size-adjust:99.47%; ascent-override:93.49%; descent-override:27.14%; line-gap-override:0%; }
@font-face{ font-family:"Bricolage Fallback"; src:local("Arial Bold"); font-weight:600;
  size-adjust:100.86%; ascent-override:92.21%; descent-override:26.77%; line-gap-override:0%; }
:root{
  --fd-font-display:"Bricolage Grotesque","Bricolage Fallback",system-ui,sans-serif;
  --fd-font-body:"Inter","Inter Fallback",system-ui,sans-serif;
}
```

- Preload both WOFF2 files (`crossorigin` is required even for same-origin fonts).
- `font-display: swap`.
- These are starting values: verify swap CLS in development (D6). The `--fd-font-*` stacks replace the DESIGN_SYSTEM §15.8 values; this is an implementation alias with the same families plus the fallback faces.

### 19.3 Favicon and social image
See §6.2 and §6.3.

**Figma sources (section `156:2094` on page 04):**
- component `157:2482` "Favicon / Thread dot";
- raster frames `157:2484` (16), `157:2487` (48), `157:2490` (Apple 180);
- social image `157:2233`.

**Export settings:** SVG + PNG on `157:2482`, PNG on `157:2490`, JPG + PNG on `157:2233`.
