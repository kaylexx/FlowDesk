# FlowDesk — Responsive Specification (Phase 9.4)

**Status:** **Approved 2026-12-09** (conditional approval closed the same day). Decisions **RS-06 → Option C** and **RS-08 → Option A** are applied (§17). Design-level only; browser checks are deferred to 9.6 (§20).
**Scope:** This phase specifies and verifies how the approved marketing homepage behaves from 320 px to 2560 px.
- It is **not a redesign.** Identity, IA, copy, functionality and claims are unchanged.
- Corrections were limited to narrow responsive fixes (§16).
- Two items needed a decision (§17). Both are now decided and applied: RS-06 Option C and RS-08 Option A.

**Sources:** PRD.md (authoritative), DESIGN_SYSTEM.md §15–16, COMPONENT_SPECIFICATION.md, WEBSITE_DESIGN.md Part 3, PRODUCT_VISUALS.md, ART_DIRECTION.md.

**Tags:**
- [PRD] = a requirement.
- [Interpretation] = how an approved decision is applied at a width that was not designed.
- [Recommendation] = proposed, needs approval.
- [Gap] = cannot be verified in Figma.

**Verification levels used in this document**
- **Figma-verified:** checked on Figma frames re-flowed to the rule. Methods:
  - a scripted bounding-box audit (page overflow, and text clipped by a clipping ancestor, split into product-visual and non-product-visual text);
  - property read-back;
  - visual review of exported screenshots.
- **Browser-pending:** cannot be shown in Figma (real text rendering, scrollbars, zoom, sticky, `vw` units, assistive technology). Listed in §20 for Phase 9.6. **Nothing in this document claims browser-level or WCAG conformance.**

## Contents
1. Breakpoints and global layout
2. Reference dimensions
3. Tokens used
4. Exact fluid formulas (§7.2)
5. Breakpoint boundaries (§7.3)
6. Large screens (§7.1)
7. Typography (§8)
8. Section-by-section rules (§9)
9. Components
10. Product visuals (§10)
11. Narrow-mobile product visual rules
12. Responsive waitlist form (§11)
13. Content resilience, overflow and wrapping (§12)
14. Short viewport heights
15. Figma architecture (§13)
16. Defects found and corrected in 9.4
17. Decisions needed
18. Verification matrix (20 widths)
19. Known limitations
20. Deferred browser checks (Phase 9.6)
21. CSS implementation guidance
22. Change log

---

## 1. Breakpoints and global layout

**Global breakpoints** (mobile-first `min-width`; unchanged from approved Q-01 / D9-01). No new global breakpoint is introduced.

| Range | Name | Columns · gutter | Side margin | Content width | Composition |
|---|---|---|---|---|---|
| 320–767 | Mobile | 4 · 16 | 20 | 100 % − 40 (280 at 320, 350 at 390, 727 at 767) | Mobile frame `62:3123` |
| 768–1023 | Tablet | 8 · 20 | 32 | 100 % − 64 (704 at 768, 959 at 1023) | Tablet frame `59:2082` |
| 1024–1439 | Desktop-fluid | 12 · 24 | 40 → 120 (fluid, §4) | 944 → 1199.4 | Desktop frame `43:5`, re-flowed |
| ≥ 1440 | Desktop | 12 · 24 | (W − 1200) / 2, ≥ 120 | 1200, centred | Desktop frame `43:5` |

**Media queries:** `(min-width: 768px)`, `(min-width: 1024px)`, `(min-width: 1440px)`.

**Component thresholds are not global breakpoints.** These apply to one component only and never change the global grid:

| Threshold | Component | Rule |
|---|---|---|
| width < 360 | Badge `14:156` | Label wraps to two lines (RS-04, closed in 9.3) |
| width < 390 | PV-01m | Width = `min(100%, 390px)`; below 390 it fills the viewport, cards stretch (§11) |
| content < 284 | PV-09 mobile tiles | Tiles wrap to one per row (each min 136) (§11) |
| 1024–1439 (any height) | S05 and S06 | **Tablet compositions** (S05 sequential rows, S06 single-column cards) in a centred block max 960, product visuals 1:1. Approved RS-06 Option C. Exception for S05 and S06 only; the global 1024 breakpoint is unchanged |
| width ≥ 1440 **and** height ≥ 760 | S05 sticky walkthrough | Sticky desktop composition only when both hold; otherwise the sequential composition. Approved RS-08 Option A (§14) |
| width ≥ 1440 | S06 bento | Desktop bento (no height condition) |
| width ≥ 1024 **and** height ≥ 400 | S08 sticky heading column | Column is 272 tall + top 112 |

## 2. Reference dimensions

These are the approved production frames. All values in this document reduce to them exactly at the reference widths.

| Frame | Node | Size | Notes |
|---|---|---|---|
| Desktop 1440 | `43:5` (page 04, section `22:782`) | 1440 × 8936 | Unchanged by 9.4 |
| Tablet 768 | `59:2082` (page 05, section `22:784`) | 768 × 10716 | Constraints and max-widths changed (§16), no visual change at 768 |
| Mobile 390 | `62:3123` | 390 × 12623 | Nav constraint changed, no visual change at 390 |
| Verification board | `107:3184` (page 05, below `22:784`) | 22566 × 23056 | Verification only, **not production** |

## 3. Tokens used

All tokens exist in Figma (`Layout`, `Dimension`, `Color` collections) unless marked *CSS-only*.

| Token | Mobile | Tablet | Desktop | Note |
|---|---|---|---|---|
| `layout/page-margin` | 20 | 32 | 120 | Fluid 1024–1439 (§4) |
| `layout/page-margin-min` | 20 | 32 | 40 | |
| `layout/container-max` | 350* | 704* | 1200 | *Reference value; tablet and mobile are fluid |
| `layout/grid-columns` | 4 | 8 | 12 | |
| `layout/grid-gutter` | 16 | 20 | 24 | |
| `layout/section-padding` | 56 | 72 | 128 | Per side; see DESIGN_SYSTEM §15.4 exceptions |
| `layout/header-height` | 72 | 72 | 72 | |
| `layout/anchor-offset` | 88 | 88 | 88 | |
| `layout/sticky-top` | n/a | n/a | 112 | |
| `--fd-measure-heading` *CSS-only, new* | — | 720 | 720 | Heading groups (eyebrow + heading + intro). RS-05 |
| `--fd-measure-answer` *CSS-only, new* | 660 | 660 | 660 | FAQ answers, ≈ 63ch at 17 px. RS-05 |
| `--fd-measure-cta-line` *CSS-only, new* | — | 720 | 792 (8 col) | S09 supporting line |

These measure caps are applied in Figma as `maxWidth`:
- on the FAQ component `14:230` (Answer, 660);
- on the Closing CTA component `14:317` (Tablet supporting line, 720);
- on the tablet heading-group instances.

They were not created as variables. Figma `maxWidth` can be variable-bound, but the existing collections hold no measure tokens, and adding a collection was out of scope.

## 4. Exact fluid formulas (desktop-fluid 1024–1439) — §7.2

W = viewport width (CSS: the layout width, excluding the scrollbar; see §21).

| Quantity | Formula | 1024 | 1440 |
|---|---|---|---|
| Side margin m | 40 + (W − 1024) × 5 / 26 | 40 | 120 |
| Container C | W − 2m | 944 | 1200 |
| Column | (C − 11 × 24) / 12 | 56.67 | 77 |
| Span(s) | s × col + (s − 1) × 24 | 7 → 540.67 | 7 → 690 |
| Display (hero h1, S09 h2) | 60 + (W − 1024) × 3 / 52 | 60 | 84 |
| Section heading | 44 + (W − 1024) × 3 / 104 | 44 | 56 |
| S05 / S06 content block (RS-06 C) | min(C, 960), centred | 944 | (desktop composition) |
| PV-01 left crop | max(0, 1104 + 48 − C), right-anchored 48 inside the container | 208 | 0 |

**Endpoint check (computed):** at W = 1440 every formula reproduces the desktop frame (m 120.00, C 1200.00, col 77.00, Display 84.00, Section 56.00). At W = 1024, m 40, C 944, Display 60, Section 44.

**Computed values at the verified widths**

| W | m | C | col | 7-span | Display | Section | S05/S06 block | PV-01 crop |
|---|---|---|---|---|---|---|---|---|
| 1024 | 40.00 | 944.00 | 56.67 | 540.67 | 60.00 | 44.00 | 944 | 208.0 |
| 1100 | 54.62 | 990.77 | 60.56 | 567.92 | 64.38 | 46.19 | 960 | 161.2 |
| 1200 | 73.85 | 1052.31 | 65.69 | 603.82 | 70.15 | 49.08 | 960 | 99.7 |
| 1280 | 89.23 | 1101.54 | 69.79 | 632.54 | 74.77 | 51.38 | 960 | 50.5 |
| 1366 | 105.77 | 1154.46 | 74.21 | 663.46 | 79.73 | 53.87 | 960 | 0 (−2.5 → 0) |
| 1439 | 119.81 | 1199.38 | 77.95 | 689.64 | 83.94 | 55.97 | 960 | 0 |

**Correction to DESIGN_SYSTEM §15.4 / §15.8.**
- The published `19.23vw − 156.92px` is a rounded form of the exact line: 120.00 at 1440 only with 19.2308vw.
- It is replaced by the exact `calc()` form in §21.
- The Display and Section `clamp()` slopes (5.769vw, 2.885vw) are the same lines rounded to 3 decimals: under 0.05 px of error across the range.

## 5. Breakpoint boundaries — §7.3

Each pair was compared on frames side by side. Board groups:
- `116:17957` (767 | 768)
- `116:18303` (1023 | 1024)
- `116:18655` (1439 | 1440)

**767 → 768 (mobile → tablet). A step change by design.**
- Grid: 4 → 8 columns; gutter 16 → 20; margin 20 → 32.
- Type: Display 44 → 60; Section 26 → 34 (both Medium); S03 statement 26 → 44.
- Nav: menu-only bar (CTA in the menu) → bar with CTA + menu trigger.
- Hero form: Stacked → Inline 480.
- S02: PV-01m (390, centred) → PV-01 crop (sidebar trimmed, bleeds right).
- Section patterns stay as approved for tablet (S04 rows, S05 sequential rows, S06 single column, S07 2 × 4).
- Page height 11019 → 10716.
- Result: no overflow either side. 767 is the widest mobile width. PV-01m stays 390 centred with the page background either side, and body text measure is ≈ 85 characters at 767 (mobile type, 727 wide). [Interpretation] This is accepted. The mobile measure is long only in a 768-wide band, and capping it would add a component threshold for one pixel range.

**1023 → 1024 (tablet → desktop-fluid)**
- Grid: 8 → 12 columns; gutter 20 → 24; margin 32 → 40.
- Type: Display 60 → 60 (continuous); Section 34 Medium → 44 SemiBold (O-03 weight change, intended).
- Nav: trigger → four links + CTA.
- S02: PV-01 crop changes from left-anchored −220 (sidebar trimmed) to right-anchored 1:1 with a 208 crop. The 1024 view shows a 12 px sliver of the sidebar.
- S04: rows → 3 columns.
- S05 and S06: **unchanged across this boundary.** Both keep the tablet compositions until 1440 (RS-06 C); only the global tokens change (margin, section padding 72 → 128, heading 34 Medium → 44 SemiBold).
- S07: 2 × 4 → 4 × 2.
- S08: stacked → two columns with sticky heading.
- Page height 10633 → 11058 (after RS-06 C).
- Result: 0 overflow and 0 non-PV clipping on both sides. Two tablet defects were found here and fixed (D-04, D-05 in §16).

**1439 → 1440 (fluid → capped).** Continuous:
- m 119.81 → 120; C 1199.38 → 1200; Display 83.94 → 84; Section 55.97 → 56.
- Global values are continuous (maximum delta < 0.7 px).
- **S05 and S06 switch here** (RS-06 C): tablet compositions → desktop S06 bento and desktop S05 sticky walkthrough (sticky only at height ≥ 760; otherwise sequential, RS-08 A).
- Page height 11248 → 8936.

## 6. Large screens (≥ 1440) — §7.1

- **Content:** the container stays 1200, centred. The margin is (W − 1200) / 2: 168 at 1536, 360 at 1920, 680 at 2560. Nothing scales beyond the 1440 reference.
- **Type:** capped (Display 84, Section 56); measure caps unchanged.
- **Backgrounds:** section fills (`bg/page`, `bg/surface` on S03 and S07), the S09 band and the footer are full-bleed. The S09 dark block itself stays inside the container.
- **Decorations** anchor to the page centre, not the left edge:
  - hero glow centred;
  - hero thread line at x = 50 % + 240, dot at 50 % + 292;
  - S03 glow at 50 % + 260 (≥ 1440); at desktop-fluid widths it sits at W − 460.
- **Navigation:** the bar background is full-bleed; its content follows the 1200 container.
- **Verified** at 1440, 1536, 1920 and 2560: page height 8936 at every width; 0 overflow; 0 non-PV clipping. Visual review of `P94-1920-full.png`: content centred and backgrounds full width.
- [Gap] Ultra-wide (> 2560) and browser zoom-out are not covered; see §20.

## 7. Typography — §8

Weights are kept as approved: **SemiBold (600) desktop and desktop-fluid; Medium (500) tablet and mobile** for section headings; Display is SemiBold at every size (O-03).

| Role | Mobile 320–767 | Tablet 768–1023 | Desktop-fluid 1024–1439 | Desktop ≥ 1440 | Line height · tracking | Notes |
|---|---|---|---|---|---|---|
| Display (h1 hero, h2 S09) | 44 · 600 | 60 · 600 | 60 → 84 (§4) · 600 | 84 · 600 | 102 % (mobile 104 %) · −2 % (mobile −1.5 %) | Hero 2–3 lines; never a hard break |
| Section heading h2 | 26 · 500 | 34 · 500 | 44 → 56 · 600 | 56 · 600 | D 108 % −1.5 % · T 120 % −1 % · M 125 % −0.5 % | |
| S03 statement h2 | 26 · 500 | 44 · 600 | 44 → 56 · 600 | 56 · 600 | 108 % | Tablet exception (approved deviation) |
| Feature heading h3 | 18 | 20 | 20 | 20 | 135 % · −0.5 % | Inter 600 |
| Item heading (FAQ question) | 16 | 17 | 17 | 17 | 140 % | Inter 600 |
| Lead | 17 | 19 | 19 | 19 | 155 % | |
| Body | 16 | 17 | 17 | 17 | 155 % | |
| Supporting | 15 | 15 | 15 | 15 | 150 % | |
| Eyebrow | 14 | 14 | 14 | 14 | 140 % · +1 % | |
| Button · form label · nav | 16 · 14 · (menu 17) | 16 · 14 · 15 | 16 · 14 · 15 | 16 · 14 · 15 | 150 % / 140 % | |
| Caption · badge | 13 · 13 | 13 · 13 | 13 · 13 | 13 · 13 | 145 % / 140 % | |
| Product UI (inside PVs) | 12–18, 1:1 | 12–18, 1:1 | 12–18, 1:1 (RS-06 C) | 12–18, 1:1 | 135–145 % | Rule: ≥ 12 px effective, at every width |
| Financial figures | 13–28, 1:1 | 1:1 | as product UI | 1:1 | + tabular figures (TK-04) | |

**Line-break policy**
- No hard line breaks (`<br>`) in any heading or paragraph.
- The approved line shapes come from measure caps (§3) plus `text-wrap: balance` on headings and `text-wrap: pretty` on body.
- The S03 statement's one-sentence-per-line rhythm on mobile is produced by the sentences being short at 26 px in 280–350 px. It is not forced.
- [Gap] Browsers balance differently from Figma, so the exact line count is browser-pending.

**Measure** (characters per line, Figma estimate)
- Body: at most ≈ 72 at tablet and ≈ 75 at desktop.
- FAQ answers: ≈ 63 (cap 660).
- Mobile: 34–45 at 320–430.
- Mobile at 767: ≈ 85 (accepted, §5).

## 8. Section-by-section rules — §9

Each section lists its rule across all four ranges, then what was verified.

### S00 Navigation
- **Mobile:** logo + 48 × 48 menu trigger. The "Join the waitlist" CTA lives in the menu panel.
- **Tablet:** logo + dark CTA + trigger.
- **≥ 1024:** logo, four anchor links, CTA.
- The bar is 72 tall at every width. The background is full-bleed. Content follows the page margin and the container.
- **9.4 fix (D-01):** the bar's horizontal constraint was `MIN` (fixed 1440 / 768 / 390 width) and did not stretch. It is now `STRETCH` in all three production frames.
- **Menu panel `56:368`:** full width under the bar. When its content is taller than the viewport it scrolls inside (`max-height: calc(100dvh − 72px); overflow-y: auto`) and page scroll stays locked.
- **Verified:** 320–2560, no overflow. Export `P94-navigation.png`.
- **Browser-pending:** menu at short heights, 200 % zoom.

### S01 Hero (+ form)
- **Mobile:** centred stack: badge (wraps below 360) → h1 → sub-copy (full width) → Stacked form (100 %).
- **Tablet:** sub-copy max 540, Inline form 480, glow 600 × 380 centred.
- **≥ 1024:** desktop composition, Display fluid, form Inline 480, thread line to S02.
- **Verified:** 320–2560; at 320 the h1 sets in 4 lines and the badge in 2; no overflow.

### S02 Product preview (PV-01 / PV-01m)
- **Mobile:** PV-01m = `min(100%, 390px)`, centred, 120 px fade over the third card.
- **Tablet:** the preview window fills from the left margin to the **right viewport edge** (bleed). PV-01 at 1:1, left edge at −220 (sidebar trimmed), bottom fade 240 at full window width. The caption block is centred on the page.
- **≥ 1024:** PV-01 1:1, right-anchored 48 inside the container, cropped from the left when C < 1200 (§4).
- **9.4 fixes:**
  - D-04: the tablet preview window was fixed at 736. Above 768 it stopped short of the edge and cut the dashboard at 736.
  - D-05: the caption block was fixed at 704 and sat off-centre above 768.
- **Verified:** 820 and 1023 after the fix. At 1023 the whole main area (to the deadlines panel) is visible and the dashboard edge sits at 916.

### S03 Problem
- **Mobile:** 26 px statement, static final colours, no glow.
- **Tablet:** 44 px statement, glow.
- **≥ 1024:** Section size fluid, the glow follows the decoration rules (§6).
- Statement max width: approved per frame (no change).
- **Verified:** all widths, no clipping.

### S04 Connected way
- **Mobile:** icon-left rows.
- **Tablet:** 3 editorial rows. Title column 210, description fills.
- **≥ 1024:** 3 columns (4 + 4 + 4 spans).
- Heading group max 720 from tablet up.
- **Verified:** all widths.

### S05 How it works
- **Mobile:** sequential blocks: "Step n of 5", title, description, then the mobile stage (fills content width) and caption. The thread segment joins the blocks.
- **Tablet:** sequential rows. Step text left; mobile stage right at 350.
- **1024–1439 (RS-06 C):** the tablet sequential composition (step text left, 350 mobile stage right at 1:1) in a centred block max 960. Global desktop tokens apply: section padding 128 / 64, fluid SemiBold heading.
- **≥ 1440 and viewport height ≥ 760 (RS-08 A):** the desktop sticky split. Step list in 5 columns (sticky, top 112), stage in 7 columns (sticky), 1:1.
- **≥ 1440 and viewport height < 760:** the sequential composition, as at 1024–1439.
- **Precedence:** if either the width rule or the height rule calls for the stacked presentation, the stacked presentation is used.
- The "Skip the walkthrough" link stays in every composition.
- **Verified:** 1024–1439 in the sequential composition: all five steps and visuals in order, smallest product text 12 px (`P94-final-walkthrough-1024.png`). 1440 sticky composition: `P94-walkthrough-1440.png`. *(The earlier `P94-walkthrough-1024.png` shows the superseded scaled option and is kept only as evidence.)*

### S06 Built for the details (bento)
- **Mobile:** single column, A → D, with visual-top and copy-top alternating.
- **Tablet:** single column, alternating sides, 350 visuals.
- **1024–1439 (RS-06 C):** the tablet single-column composition (four full-width cards, copy beside a 350 mobile visual, alternating sides, card D Apricot) in a centred block max 960, visuals 1:1.
- **≥ 1440:** 7 + 5 / 5 + 7 bento, stages 1:1. Rows are equal height: max(approved height, content). In code: grid `align-items: stretch`, no fixed heights.
- **D-06 (found in 9.4) is resolved by composition.** At 1:1 the desktop stages were cropped at 1024–1366, losing the "New" menu, the second rate tile, "Billed · INV-0027", "$1,200.00" and "Decline". The scaling emulation was removed.
- **Verified:** 1024–1439 single column, all values, statuses and actions visible at 1:1 (`P94-final-bento-1024.png`); 1440 bento (`P94-bento-1440.png`). *(`P94-bento-1024.png` shows the superseded scaled option.)*

### S07 What's included
- **Mobile:** 8 Row tiles, then Planned, then Not included.
- **Tablet:** 2 × 4 Stacked tiles, row-equalised.
- **≥ 1024:** 4 × 2 tiles, equal-height rows.
- Planned items are labelled as planned [PRD §15, P1]. Not-included items match §5 non-goals. Nothing changes by width.
- **Verified:** all widths.

### S08 FAQ
- **Mobile and tablet:** stacked. Heading group, description and dark button, then the 9-item accordion at full width.
- **≥ 1024:** two columns. Heading column sticky (top 112, needs height ≥ 400); accordion in 7 columns.
- Question rows are at least 60 tall at every width; the whole row is the button.
- Answers are capped at 660 (RS-05).
- Answer copy as approved in 9.3 (FAQ 1, FAQ 9).
- **Verified:** 320 (`P94-faq-320.png`) and 1024 (`P94-faq-1024.png`). Questions wrap to two lines at 320 with the icon top-aligned and no clipping.

### S09 Closing CTA
- **Mobile:** Closing CTA · Mobile. Radius 24, padding 48/20, Stacked form, thread kept.
- **Tablet:** radius 32, padding 96/48, Inline form, supporting line max 720.
- **≥ 1024:** content `min(792, 8 columns)` centred, Inline Dark form.
- The microline and the underlined Privacy notice link (AX-10) wrap under the form at every width.
- **Verified:** 320 (`P94-closing-cta-320.png`), 820 and 1024 (`P94-closing-cta-1024.png`).

### S10 Footer
- **Mobile:** brand block, then two link columns (Product | Early access + Legal), hairline, disclosure.
- **Tablet:** brand on top, three columns.
- **≥ 1024:** brand left, link columns right. Link columns FILL the remaining width.
- Link targets are 47 px tall on touch layouts.
- **Verified:** all widths.

## 9. Components

Responsive behaviour of the shared components. Full state specs are in COMPONENT_SPECIFICATION.md.

| Component | Node | Responsive rule | 9.4 change |
|---|---|---|---|
| Navigation bar | S00 instance in each page frame (variants Desktop / Tablet / Mobile, Scrolled) | Stretches to viewport; content in container | Constraint → STRETCH (D-01) |
| Menu trigger | `7:105` | 48 × 48 at every width < 1024 | None |
| Menu panel | `56:368` | Full width; internal scroll when taller than viewport | Spec only |
| Badge | `14:156` | Hug; wraps < 360 | None (9.3) |
| Button | `7:46` | Hug; full width in Stacked form and in the mobile menu | None |
| Waitlist form | `8:329` (32 variants) | Inline ≥ 768, Stacked < 768 (§12) | None |
| FAQ item | `14:230` | Fill; answer max 660 | Answer maxWidth 660 (C-46) |
| Closing CTA | `14:317` | See S09 | Tablet supporting line maxWidth 720 (C-47) |
| Capability tile | Stacked / Row | Row < 768; Stacked ≥ 768; equal-height rows | None |
| Workflow step | Sticky / Sequential | Sequential < 1024 | None |
| Client block (PV) | `20:299` | Name row wraps (chip moves under the name) | WRAP, gap 4 (C-41) |
| Document header (PV) | `20:383` | Top row wraps (version tag to line 2) | WRAP, gap 6 (C-45) |

## 10. Product visuals — §10

PV-02 is omitted, as approved in Phase 6B. All PVs are **illustrations** [PRD: concept site, no live product]:
- Rendered as non-interactive **HTML/CSS compositions with inline SVG icons** (Phase 9.7, ASSET_SPECIFICATION §4, AS-01 approved 2026-12-09). The wrapper has `role="img"` and the alt text from PRODUCT_VISUALS.md; the subtree is `inert`. Real text in `rem`; no raster or flattened SVG in production. Earlier wording ("SVG or PNG") is superseded.
- Controls inside them are **illustrative**: not focusable, no hover or focus states, no pointer cursor, `aria-hidden` on their internals (§10.2).

Each PV is specified on 15 points:
1. Purpose
2. Desktop size
3. Tablet / mobile size
4. Component IDs
5. Sizing mode
6. Anchoring
7. Crop rule
8. Scale rule
9. Essential content (never cropped)
10. Non-essential content (may crop under a fade)
11. Narrow rule (< 390)
12. Minimum effective text
13. Accessibility
14. Large-screen rule
15. Verification

**Table A: PV-01, PV-01m, PV-03, PV-04, PV-05**

| # | PV-01 Dashboard | PV-01m Card stack | PV-03 Client record | PV-04 Proposal accepted | PV-05 Project from proposal |
|---|---|---|---|---|---|
| 1 | Hero: everything in one place | Mobile hero visual | S05 step 1 | S05 step 2 | S05 step 3 |
| 2 | 1104 × 783 | — | stage 612 × 560 | 646 × 560 | 680 × 560 (front card) |
| 3 | Tablet 1104 1:1 in bleed window | 390 × 467 (at 320) | 350 × 368 | 350 × 377 | 350 × 499 |
| 4 | `43:4` | `55:2359` | `47:1004` · `55:2360` | `47:1005` · `55:2361` | `47:1006` · `55:2362` |
| 5 | Fixed 1:1 | min(100 %, 390) | Fill content width | Fill | Fill |
| 6 | Tablet left −220; ≥ 1024 right-anchored 48 | Centred | Top-left | Sheet stretch; event card right (MAX) | Top-left |
| 7 | Sidebar (tablet), left crop ≤ 208 (fluid); bottom fade 240 | 3rd card faded (120) | Tabs row right edge under fade | Sheet foot under event card (layered, as approved) | 3rd board column (desktop, as approved) |
| 8 | Never scaled | Never scaled | Never scaled (desktop stage from 1440 only) | Never scaled | Never scaled |
| 9 | Metric row, invoice table incl. Fernhill row, overdue flag | Outstanding $6,450, overdue INV-0024, deadlines | Name, Lead chip, contact | Accepted status, v2 tag, total | Client, scope, pricing, Create project |
| 10 | Sidebar, lower panels | Recent activity card | 3rd tab "Invoices 0" | — | Done column |
| 11 | n/a (tablet+) | Fills viewport, cards stretch | Chip wraps under name | Header wraps (v2 to line 2) | Client block wraps |
| 12 | 12 (1:1) | 12 | 12 (mobile) | 12 | 12 |
| 13 | role="img", alt | role="img", alt | role="img" | role="img" | role="img" |
| 14 | 1:1, centred in container | n/a | 1:1 | 1:1 | 1:1 |
| 15 | 768–2560 ✓ | 320–767 ✓ | 320 ✓ (tab crop accepted) | 320 ✓ | 320 ✓ |

**Table B: PV-06 to PV-11**

| # | PV-06 Time | PV-07 Payment recorded | PV-08 Invoices + deadlines | PV-09 Billing models | PV-10 Version history | PV-11 Shared view |
|---|---|---|---|---|---|---|
| 1 | S05 step 4 | S05 step 5 | S06 card A | S06 card B | S06 card C | S06 card D |
| 2 | stage (S05) | stage (S05) | 690 × 380 | 486 × 380 | 486 × 380 | 690 × 380 |
| 3 | 350 × 292 | 350 × 402 | 350 × 356 | 350 × 455 | 350 × 292 | 350 × 513 |
| 4 | `47:1007` · `55:2363` | `47:1008` · `55:2364` | `47:1009` · `55:2365` | `47:1010` · `55:2366` | `47:1011` · `55:2367` | `47:1012` · `55:2368` |
| 5 | Fill | Fill | Fill | Fill | Fill | Fill |
| 6 | Top-left | Top-left | Top-left | Top-left | Top-left | Shared card centred, chip top-right |
| 7 | Bottom fade | Bottom fade | Bottom of deadlines list (fade) | Bottom of time panel | Bottom | — |
| 8 | Never scaled | Never scaled | Never scaled; desktop stage from 1440 (D-06 resolved) | Never scaled; from 1440 | Never scaled; from 1440 | Never scaled; from 1440 |
| 9 | Timer, entries, durations | Payment recorded, $1,200.00, balance due | Amounts, statuses incl. Overdue | Both rate tiles with amounts, Billed state | Versions, Accepted (v2), corrected amount | Private-link chip, total, Accept / Decline |
| 10 | — | — | Third deadline row | Third entry row | Original entry line | — |
| 11 | Fills 280 | Title fills + wraps | Panel header wraps (meta to line 2) | Tiles wrap one per row (min 136) | Fills 280 | Fills 280 |
| 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| 13 | role="img" | role="img" | role="img" | role="img" | role="img" | role="img"; P1 contracts not implied |
| 14 | 1:1 | 1:1 | 1:1 | 1:1 | 1:1 | 1:1 |
| 15 | 320 ✓ | 320 ✓ | 320 ✓ (after C-49) | 320 ✓ (after C-48) | 320 ✓ | 320 ✓ |

Component IDs follow DESIGN_SYSTEM §13–14: desktop stages are `47:1004`–`47:1012`, mobile stages `55:2360`–`55:2368`. Check the exact mapping in the Figma layer names before implementation.

### 10.2 Illustrative controls
- Buttons inside PVs ("Create project", "Record payment", "Accept proposal", "Decline", "Add 3 h to new invoice", "+ New") are pictures of the product.
- They never receive focus, never show hover or focus, and are excluded from the touch-target audit.
- No PV control links anywhere. The only real controls on the page are the nav, CTAs, form, FAQ, skip link and footer links.

## 11. Narrow-mobile product visual rules (320–389)

D9-04 priority: 1. reflow; 2. controlled crop of non-essential content; 3. limited scaling. **Essential financial, status and product information is never cropped.** There is no horizontal page overflow.

| PV | Rule below 390 | How (Figma) | 9.4 change |
|---|---|---|---|
| PV-01m | Width = viewport; cards stretch with insets 36 / 28 / 20 | Card constraints STRETCH | C-44 |
| PV-03 | Fill 280; Lead chip wraps under the name; the third tab may crop under the fade | Client block WRAP | C-41 |
| PV-04 | Proposal sheet stretches; event card pinned right; header wraps | Constraints STRETCH / MAX; header WRAP | C-42, C-45 |
| PV-05 | Fill; client block wraps | — | C-41 |
| PV-06 | Fill; no change needed | — | — |
| PV-07 | Title fills and wraps | Text FILL + auto-height | C-43 |
| PV-08 | Panel header wraps ("$6,450.00 total" moves under the title) | Panel header WRAP, gap 2 | **C-49 (new in this pass)** |
| PV-09 | Rate tiles one per row when two don't fit at min 136 | Tiles WRAP, min width 136 | **C-48 (new in this pass)** |
| PV-10 | Fill; no change needed | — | — |
| PV-11 | Fill; no change needed | — | — |

Defects behind C-48 and C-49: at 320, "$3,500" broke across two lines ("$3, / 500"), and the PV-08 header total ran into the panel edge. The bounding-box audit could not catch either: a mid-number wrap is not a clip, and the panel header is not a clipping frame. Both were found by visual review of the narrow-PV row (`P94-narrow-mobile-pvs.png`). At 360 and above nothing changes, and the 390 and 768 references keep their heights (PV-09 455, PV-08 356).

## 12. Responsive waitlist form — §11

The form is component `8:329`: 32 variants = Layout (Inline / Stacked) × Theme (Light / Dark) × 8 visual states. There are 10 logical states; Valid = Populated and Retry = Submission error (approved in 9.3).

| Logical state | Mobile (Stacked, < 768) | Tablet / desktop (Inline ≥ 768) | Responsive rule |
|---|---|---|---|
| Default | Label, 48 px field (100 %), full-width button, microline + Privacy link | Label, pill field + button in one row (480; S09 ≤ 8 columns), microline below | The microline wraps; the Privacy link stays inline and underlined (AX-10) |
| Focus | Focus ring 2 px outside the field | Same | Ring must not be clipped by the parent: the parent has no overflow clip |
| Populated | Same as Default with the value | Same | Long emails scroll inside the field; they are never truncated with ellipsis while editing |
| Valid (= Populated) | Same visual | Same | — |
| Error: empty | Error text under the field with icon, field border 1.5 px error | Same; the error spans the full form width | Error text wraps; never truncates |
| Error: invalid | As above | As above | As above |
| Submitting | Button "Joining…", disabled, width unchanged | Same; button width fixed at its Default width to avoid reflow | Duplicate submits blocked |
| Success | In place: "You're all set." + demo message; focus moves to the heading | Same | Height may change; no layout jump above the form |
| Submission error | role="alert" message "Something went wrong. Please try again." above the microline; button "Try again" | Same | Email kept; editing clears the error and restores "Join the waitlist" (Decision 04) |
| Retry (= Submission error) | Same visual | Same | — |

**Other form rules**
- **Hit targets:** field and button are ≥ 48 tall at every width.
- **On-screen keyboard:** the field scrolls into view with `scroll-margin` = anchor offset.
- **Simulation only:** there is no transmission or storage (PC-02, D9-08). The deterministic error trigger is `?demo=error` or `error@example.com`.
- **Verified** in Figma at 320, 820 and 1024, hero and S09 (`P94-forms.png`), plus the variant board `92:439`.
- **Browser-pending:** autofill styling, iOS zoom on focus (prevented by the 16 px input text), and the keyboard overlapping the button.

## 13. Content resilience, overflow and wrapping — §12

- **No horizontal page overflow** at any width from 320 to 2560 (Figma-verified, 18 widths). In CSS, `overflow-x: clip` on `html` is **not** used to hide defects; it is applied only to the decorative glows and the PV-01 window.
- **Wrapping:** every text container wraps.
  - Nothing is truncated except illustrative secondary text inside PVs.
  - Numbers, prices and IDs never break inside: `white-space: nowrap` on amount and ID spans inside PVs; tiles and headers reflow instead (§11).
- **Longer copy (+30 %):** containers hug, so sections grow in height. No fixed heights are used outside PV stages and the S05 sticky stage.
- **200 % text zoom (WCAG 1.4.4) and 320 CSS px reflow (1.4.10)**
  - The 320 frame is the reflow reference.
  - At 200 % zoom on a 1280 viewport, the layout falls to the 640 (mobile) composition. That composition is verified at 320–767.
  - Text-only zoom (browser setting) is **browser-pending**.
- **Text spacing (1.4.12):** containers hug and line height is relative; browser-pending.
- **Accessibility at narrow widths:**
  - Touch targets ≥ 44 (nav trigger 48, footer links 47, skip link 44, FAQ rows ≥ 60). The inline Privacy link is exempt as an inline link.
  - Focus order equals DOM order in every composition. The S05 sequential and sticky layouts use the same DOM order.
- **Browser-level checks deferred to 9.6:** §20.

## 14. Short viewport heights

| Element | Needs height | Rule |
|---|---|---|
| S05 sticky stage | 647 stage + 112 top ≈ **760** | **Approved RS-08 A:** `@media (min-width: 1440px) and (min-height: 760px)` enables the sticky composition. Otherwise S05 uses the sequential composition (ART_DIRECTION S05 fallback "otherwise mobile pattern") |
| S08 sticky heading | 272 + 112 ≈ 400 | Sticky only at `min-height: 400px`; otherwise static |
| Nav bar | 72 | Sticky (`position: sticky`), **except below 480 CSS px of viewport height, where it is not sticky** (AD-02, approved at the 9.6 closure; this row said "always fixed" until the 9.8 consistency check). Never hides content: anchors use `scroll-margin-top: 88px` (16 px when not sticky) |
| Mobile menu panel | content ≈ 380 | Internal scroll below that; scrim covers the page |
| Hero first screen | — | No `100vh` hero; the hero hugs its content, so nothing is cut at short heights |

**Width × height interaction (approved).**

| Viewport width | Height ≥ 760 | Height < 760 |
|---|---|---|
| < 768 | Mobile sequential blocks | Mobile sequential blocks |
| 768–1439 | Sequential rows (tablet composition) | Sequential rows |
| ≥ 1440 | **Sticky desktop walkthrough** | Sequential rows |

- **Height** is the available browser viewport height (the layout viewport: CSS `min-height` media query, `window.innerHeight`). It is not the screen resolution. A 1440 × 900 screen with browser chrome typically gives about 790–830 px and keeps sticky. A 1536 × 864 screen gives about 740–760, which is borderline.
- **Re-evaluation:** the condition is re-evaluated on resize, zoom and orientation change. Both presentations contain the same five steps and five visuals in the same DOM order. Only layout and sticky positioning change, so switching never removes content or moves focus (see INTERACTION_SPECIFICATION.md).
- **Precedence:** stacked wins whenever either condition fails.
- **Browser check:** verify on real devices and windows in 9.6 (B-05).

Board panel: "Short viewport" `116:17942`.

## 15. Figma architecture — §13

| Level | Rule as built |
|---|---|
| Page frames | Fixed width per reference; sections are Auto Layout (vertical), FILL width, HUG height. Nav is absolutely positioned at the top with a STRETCH constraint |
| Sections | Padding bound to `layout/page-margin`, `layout/section-padding`, `layout/hero-padding-top` |
| Heading groups | Instances, FILL with maxWidth 720 (tablet), centred |
| Grids | Desktop columns are fixed-width frames at 1440 (spans 690 / 588 / 486 / 282). In the verification frames they are set to the formula values; **in code they are CSS grid tracks**, not fixed widths |
| Cards and tiles | FILL; rows equalised (tile rows stretch) |
| Text | FILL + auto-height for paragraphs; HUG for labels and chips; no fixed-height text boxes |
| PV instances | Fixed reference sizes inside clipping stages; mobile stages FILL their column |
| Min / max | maxWidth: FAQ answer 660, CTA supporting line 720, heading groups 720. minWidth: PV-09 tiles 136 |
| Constraints | Nav STRETCH; PV-01 tablet MIN (left); PV-04 event card MAX; fades STRETCH |
| Tokens | Colours and dimensions bound to variables; no raw values added in 9.4. Measure caps are not variables (§3) |
| Detached / broken | 0 / 0 on all production frames after 9.4 |

**Limits of Figma emulation**
- Figma has no fluid units. The desktop-fluid frames are emulations: clones with column frames resized and text sizes set from the formulas. `rescale()` was used to emulate stage scaling while the options were being reviewed. Those scaled sections were removed at closure (RS-06 C), so no verification frame relies on scaling now.
- Production frames keep their styles.

## 16. Defects found and corrected in 9.4

| ID | Defect | Width found | Fix | Where | Visual change at reference widths |
|---|---|---|---|---|---|
| D-01 | Nav bar did not stretch (constraint MIN) | all non-reference widths | Constraint STRETCH | `43:5`, `59:2082`, `62:3123` | None |
| D-02 | Essential PV content clipped at 320: Lead chip, $4,800.00, v2 tag, PV-07 title | 320–375 | Internal reflow (C-41 to C-45) | `20:299`, `20:383`, `55:2359`, `55:2361`, `55:2364` | None |
| D-03 | Long measure at 820–1023 (≈ 108 characters) | 820–1023 | Measure caps 720 / 660 / 720 (RS-05) | `14:230`, `14:317`, tablet heading groups | None |
| D-04 | Tablet preview window fixed at 736; dashboard cut short of the viewport edge above 768 | 820–1023 | Window FILL to the right edge; PV-01 left-anchored; fade full width | `59:2082` + clones | None at 768 |
| D-05 | Tablet S02 caption block fixed at 704; off-centre above 768 | 820–1023 | FILL + right padding 32 | `59:2082` + clones | None at 768 |
| D-06 | S06 bento stage content cropped on the right at 1024–1366 (lost "$1,200.00", "Decline", menu, tile) | 1024–1366 | **Resolved by RS-06 C:** tablet compositions for S05/S06 at 1024–1439 (scaling emulation removed) | Fluid verification frames + boundary copies | None at 1440 |
| D-07 | PV-09 "$3,500" broke across lines; PV-08 header total hit the panel edge | 320 | Tiles WRAP min 136; header WRAP (C-48, C-49) | `55:2366`, `55:2365` | None at 390 / 768 |

## 17. Decisions (approved 2026-12-09)

**Outcome:** RS-06 → **Option C** and RS-08 → **Option A** were approved and applied on 2026-12-09. The options as originally presented are kept below for the record.

**Applied rules**
- **RS-06 C**
  - At 1024–1439, S05 and S06 use the tablet compositions (sequential rows; single-column cards) with 350 mobile visuals at 1:1, in a centred block of max 960.
  - Global desktop tokens apply (margin, section padding, fluid SemiBold heading).
  - From 1440 the desktop compositions return (S05 subject to RS-08).
  - The exception applies to S05 and S06 only; the global 1024 breakpoint is unchanged.
  - Product text never goes below 12 px.
  - D-06 is resolved by composition.
- **RS-08 A**
  - The sticky S05 runs only at width ≥ 1440 **and** available viewport height ≥ 760.
  - Otherwise the sequential presentation is used, and stacked always takes precedence (§14).
- **[Interpretation] (open for review)**
  - The 960 cap reproduces the verified 1023 tablet geometry. Without it, step text would run to ≈ 100 characters at 1439.
  - As a result, S05 and S06 content sits inset from the full container at 1100–1439, similar to the 8-column cap on S09.

**Original presentation**

**RS-06 (P1, new). Desktop-fluid stage scaling vs the 12 px rule.**
- **Conflict:**
  - S05 and S06 desktop stages are composed for 690 / 486 px columns. At 1024–1439 the columns are narrower.
  - Keeping 1:1 crops essential content (D-06). Scaling breaks DESIGN_SYSTEM §4: "product text is never smaller than 12 px effective" and ART_DIRECTION S05: "sticky split only if fragments stay ≥ 12 px".
- **Option A: scale.** This is shown on the board.
  - Effective smallest text: 9.4 px at 1024, 10.5 at 1200, 11.0 at 1280, 11.5 at 1366.
  - Composition kept.
  - Needs a rule amendment for illustrative desktop-fluid stages. They are role="img" with alt text, and every claim is in the adjacent copy.
  - **Recommended.**
- **Option B: component threshold 1280.**
  - Tablet compositions for S05 and S06 at 1024–1279; scaled desktop stages at 1280–1439 (≥ 11.0 px).
  - Smaller amendment, but adds a component threshold.
- **Option C: strict 12 px.**
  - Tablet compositions for S05 and S06 across 1024–1439.
  - No rule change, but common laptop widths lose the sticky walkthrough and the bento.

**RS-08 (P2, new). Short-viewport S05.**
- **Option A:** sticky only at height ≥ 760, else sequential (as in §14).
- **Option B:** additionally scale the stage by height, floor 0.85. This interacts with RS-06.
- **Option C:** sticky at every height ≥ 1024 wide, accepting a cropped stage bottom on short screens. Not recommended.
- **Recommendation: A.**

## 18. Verification matrix (20 widths)

**Methods**
- **F:** representative full-page frame re-flowed to the rule.
- **R:** production reference frame.
- **S:** section-level check.
- **A:** scripted audit (page overflow, non-PV clipped text, PV clips listed and classified).
- **V:** visual review of an exported screenshot.

**Result: "Pass"** means 0 overflow, 0 non-PV clipping, and every PV clip classified as an intended crop.

| Width | Range | Method | Frame | Height | Result | Notes |
|---|---|---|---|---|---|---|
| 320 | Mobile | F · A · V | `107:3185` | 14264 | Pass (after D-02, D-07) | 4 PV clips: PV-01m faded card ×2, PV-03 third tab ×2 |
| 360 | Mobile | F · A | `107:3954` | 13162 | Pass | 1 PV clip (PV-01m faded card) |
| 375 | Mobile | F · A | `107:4723` | 12848 | Pass | as 360 |
| 390 | Mobile ref | R · A | `62:3123` | 12623 | Pass | Production |
| 414 | Mobile | F · A | `107:5492` | 12464 | Pass | PV-01m centred 390 |
| 430 | Mobile | F · A | `107:6261` | 12390 | Pass | as 414 |
| 767 | Mobile | F · A · V | `107:7030` | 11019 | Pass | Boundary; measure ≈ 85 characters accepted |
| 768 | Tablet ref | R · A · V | `59:2082` | 10716 | Pass | Production; boundary |
| 820 | Tablet | F · A · V | `112:9918` | 10687 | Pass (after D-03 to D-05) | PV clips = PV-01 crop and fades |
| 1023 | Tablet | F · A · V | `112:10099` | 10633 | Pass (after D-03 to D-05) | Boundary |
| 1024 | Desktop-fluid | F · A · V | `115:3163` | 11058 | Pass (RS-06 C) | Boundary; S05/S06 tablet compositions; min product text 12 px; `P94-final-walkthrough-1024.png`, `P94-final-bento-1024.png` |
| 1100 | Desktop-fluid | F · A | `115:13364` | 11043 | Pass (RS-06 C) | min product text 12 px |
| 1200 | Desktop-fluid | F · A | `115:14445` | 11042 | Pass (RS-06 C) | min product text 12 px |
| 1280 | Desktop-fluid | F · A · V | `115:4244` | 11129 | Pass (RS-06 C) | `P94-final-1280-full.png` |
| 1366 | Desktop-fluid | F · A · V | `115:15526` | 11178 | Pass (RS-06 C) | `P94-final-1366-full.png` |
| 1439 | Desktop-fluid | F · A · V | `115:16607` | 11248 | Pass (RS-06 C) | Boundary; `P94-final-1439-vs-1440.png` |
| 1440 | Desktop ref | R · F · A · V | `43:5` · `115:17688` | 8936 | Pass | Production |
| 1536 | Large | F · A | `115:17884` | 8936 | Pass | |
| 1920 | Large | F · A · V | `115:18080` | 8936 | Pass | `P94-1920-full.png` |
| 2560 | Large | F · A | `115:18276` | 8936 | Pass | |

**Limits of the audit**
- The audit cannot detect a mid-word or mid-number wrap, or overlap between siblings. These were covered by visual review of the 320 PV row, the boundary pairs, the bento at 1024 and 1440, and the form and navigation rows.
- Widths not exported were audited but not visually reviewed: 360, 375, 414, 430, 1100, 1200, 1536 and 2560. Their rules are the same as the exported neighbours.

**Exports** (`exports/`)
- `P94-board-full`, `P94-320-full`, `P94-767-vs-768`, `P94-1023-vs-1024`
- `P94-1280-full`, `P94-1366-full`, `P94-1439-vs-1440`, `P94-1920-full`
- `P94-navigation`, `P94-forms`
- `P94-walkthrough-1024`, `P94-walkthrough-1440`
- `P94-bento-1024`, `P94-bento-1440`
- `P94-narrow-mobile-pvs`
- `P94-faq-320`, `P94-faq-1024`
- `P94-closing-cta-320`, `P94-closing-cta-1024`

## 19. Known limitations

1. Figma cannot render fluid units, `clamp()`, sticky or container queries. Desktop-fluid frames are emulations, not designs to maintain.
2. Text in Figma wraps differently from browsers (font hinting, `text-wrap: balance`). Line counts are approximate (±1 line).
3. The verification frames are clones. They are not linked to later production edits and are **not** a source of truth: delete or archive them after approval if preferred.
4. During the option review, stage scaling was emulated with `rescale()`. Those clones were replaced at closure, so no current verification frame contains scaled content.
5. Tabular figures cannot be set through the plugin API (Pre-5 limitation). Number widths in Figma are proportional.
6. The 767 px mobile measure (≈ 85 characters) is accepted, not capped (§5).

## 20. Deferred browser checks (Phase 9.6)

> **Phase 9.6:** these checks keep their IDs and are consolidated into the accessibility verification matrix (ACCESSIBILITY_SPECIFICATION §16, AT-01 to AT-51). Accessibility requirements for reflow, zoom, text spacing, orientation, touch, short viewports and on-screen keyboards are authoritative in ACCESSIBILITY_SPECIFICATION §12. AX-13 (AD-02, approved 2026-12-09): the header is non-sticky below 480 CSS px of viewport height (initial threshold, subject to browser verification AT-51); there is no change at the reference sizes.

| # | Check | Why it can't be done in Figma |
|---|---|---|
| B-01 | Every width in §18 in Chrome, Safari, Firefox; iOS Safari and Android Chrome at 320 / 375 / 390 / 430 | Real rendering |
| B-02 | Scrollbar effect on `vw` formulas (use `%` / container units, §21) | Scrollbars |
| B-03 | 200 % browser zoom and text-only zoom; 400 % reflow at 1280 | Zoom |
| B-04 | Text spacing override (WCAG 1.4.12) | CSS override |
| B-05 | Sticky S05 and S08 at heights 600–900; RS-08 fallback | Sticky and viewport height |
| B-06 | Mobile menu at short heights and landscape phones (e.g. 844 × 390) | Viewport |
| B-07 | Form: on-screen keyboard, autofill, focus ring not clipped, `role="alert"` announcement | Device and AT |
| B-08 | Screen readers: PV `role="img"` and alt, heading outline (AX-01) | AT |
| B-09 | Keyboard focus order equals DOM order in all compositions | Interaction |
| B-10 | Large screens > 2560 and zoom-out to 50 % | Viewport |
| B-11 | Contrast of the underlined Privacy link in real rendering (AX-10) | Anti-aliasing |
| B-12 | Reduced motion at every breakpoint | Motion (9.5 spec) |

## 21. CSS implementation guidance

This is guidance for the development phases (IMPLEMENTATION_PLAN.md D2–D6). **No application code was written in Phase 9.** Font stacks: ASSET_SPECIFICATION §19.2.

```css
/* 1. Tokens */
:root{
  --fd-gutter:16px; --fd-margin:20px; --fd-cols:4;
  --fd-measure-heading:720px; --fd-measure-answer:660px;
  --fd-header:72px; --fd-anchor:88px; --fd-sticky-top:112px;
  --fd-section-weight:500;
}
@media (min-width:768px){ :root{ --fd-gutter:20px; --fd-margin:32px; --fd-cols:8; } }
@media (min-width:1024px){ :root{ --fd-gutter:24px; --fd-cols:12; --fd-section-weight:600; } }

/* 2. Container: exact fluid margin (1024–1439), 1200 cap from 1440.
   Use % of the full-width parent, not vw (vw includes the scrollbar). */
.fd-container{ width:calc(100% - 2 * var(--fd-margin)); margin-inline:auto; }
@media (min-width:1024px){
  .fd-container{ width:min(1200px, calc(100% - 2 * (40px + (100% - 1024px) * 5 / 26))); }
}

/* 3. Fluid type: exact lines. For font-size, % is not usable, so use
   container-query units on a full-width container (cqi excludes the scrollbar),
   or accept vw (≤ 0.3 px error from a 15 px scrollbar). */
body{ container-type:inline-size; }
.fd-display{ font-size:44px; }
@media (min-width:768px){ .fd-display{ font-size:60px; } }
@media (min-width:1024px){ .fd-display{ font-size:clamp(60px, 60px + (100cqi - 1024px) * 3 / 52, 84px); } }
.fd-section{ font-size:26px; font-weight:var(--fd-section-weight); }
@media (min-width:768px){ .fd-section{ font-size:34px; } }
@media (min-width:1024px){ .fd-section{ font-size:clamp(44px, 44px + (100cqi - 1024px) * 3 / 104, 56px); } }
h1,h2,h3{ text-wrap:balance; } p{ text-wrap:pretty; }   /* no <br> in copy */

/* 4. Measure caps (RS-05) */
.fd-heading-group{ max-width:var(--fd-measure-heading); margin-inline:auto; }
.fd-faq__answer{ max-width:var(--fd-measure-answer); }

/* 5. PV-01 window */
.fd-pv01-window{ overflow:clip; }
@media (min-width:768px) and (max-width:1023px){
  .fd-pv01-window{ margin-right:calc(-1 * var(--fd-margin)); } /* bleed right */
  .fd-pv01{ width:1104px; margin-left:-220px; }               /* sidebar trimmed */
}
@media (min-width:1024px){
  .fd-pv01-window{ display:flex; justify-content:flex-end; padding-right:48px; }
  .fd-pv01{ flex:none; width:1104px; }  /* overflows to the left when container < 1200 */
}
.fd-pv01m{ width:min(100%, 390px); margin-inline:auto; }

/* 6. S05 / S06 composition switch (RS-06 C). Product visuals are never scaled.
   Default (< 1440, or a short viewport for S05): sequential / single-column composition
   with the 350 px mobile visuals at 1:1. From 768 the block is capped and centred. */
@media (min-width:768px){ .fd-s05__inner, .fd-s06__inner{ max-width:960px; margin-inline:auto; } }
@media (min-width:1440px){
  .fd-s06__inner{ max-width:none; }   /* desktop bento with desktop visuals 1:1 */
}
/* 6b. Short-viewport header (AD-02, AX-13): not sticky below 480 CSS px of viewport height */
@media (max-height:479.98px){ .fd-header{ position:relative; } html{ scroll-padding-top:16px; } }
/* 7. Sticky walkthrough (RS-08 A): width AND height; stacked wins otherwise */
@media (min-width:1440px) and (min-height:760px){
  .fd-s05__inner{ max-width:none; }
  .fd-steps, .fd-stage{ position:sticky; top:var(--fd-sticky-top); }
}
/* Mobile and desktop visual variants are separate HTML compositions (9.7). Hide the unused one with
   display:none, which also removes it from the accessibility tree. JS reads
   matchMedia('(min-width:1440px) and (min-height:760px)') to enable step tracking
   (INTERACTION_SPECIFICATION.md §7, INT-S05). */
@media (min-width:1024px) and (min-height:400px){
  .fd-faq__intro{ position:sticky; top:var(--fd-sticky-top); }
}
[id]{ scroll-margin-top:var(--fd-anchor); }

/* 8. Rows and resilience */
.fd-bento, .fd-tiles{ display:grid; align-items:stretch; } /* equal-height rows, no fixed heights */
.fd-amount, .fd-doc-id{ white-space:nowrap; }              /* numbers never break */
.fd-menu-panel{ max-height:calc(100dvh - var(--fd-header)); overflow-y:auto; }
```

## 22. Change log

| Date | Change |
|---|---|
| 2026-12-09 | 9.7 closure / 9.8: AS-01 approved. The S05 planned-contracts connector is `border/subtle` at 768–1439 (DC-05; tablet frame and verification clones); references re-exported. PV rendering strategy in ASSET_SPECIFICATION §5.3 (both compositions server-rendered, CSS switch, no JS viewport detection). Implementation strategy: DEVELOPER_HANDOFF §10. No layout rule changed. |
| 2026-12-09 | Phase 9.7: §10 rendering updated to HTML/CSS + inline SVG (ASSET_SPECIFICATION §4, AS-01, pending approval); §21 comment aligned. Per-range composition table in ASSET_SPECIFICATION §5.3 and §10. No layout rule changed. |
| 2026-12-09 | Phase 9.6 closure: AD-02 short-viewport header rule added to §21 CSS (section 6b) and §20. |
| 2026-12-09 | Phase 9.5 closure: the 960 px S05/S06 block is approved (D9-12 2.1), subject to browser verification (B-01). Phase 9.6: B-01 to B-12 mapped into ACCESSIBILITY_SPECIFICATION §16; AX-13 proposal referenced (§20). No layout rule changed. |
| 2026-12-09 | Phase 9.5 cross-references: S05 mode selection and re-evaluation (§14) are specified behaviourally in INTERACTION_SPECIFICATION §7.2 and INT-S05-12; responsive interaction rules are in INTERACTION_SPECIFICATION §13. No layout rule changed. |
| 2026-12-09 | Closure: RS-06 → Option C and RS-08 → Option A approved and applied. Fluid verification frames 1024–1439 and the boundary copies now use the tablet S05/S06 compositions; the scaling emulation is removed. D-06 resolved. The earlier `P94-walkthrough-1024`, `P94-bento-1024`, `P94-1280-full` and `P94-1366-full` exports show the superseded option A and are kept as evidence; the `P94-final-*` exports are current. |
| 2026-12-09 | Created (Phase 9.4). Verification board `107:3184` with 18 re-flowed frames, 3 boundary pairs, navigation, form and narrow-PV rows. Defects D-01 to D-07 found; D-01 to D-05 and D-07 corrected; D-06 pending RS-06. New findings: RS-06 (stage scale vs 12 px rule, decision), RS-07 (tablet S02 fixed widths, resolved), RS-08 (short-viewport S05, decision) (DESIGN_AUDIT §8.2). Exact fluid formulas replace the rounded §15.8 margin expression. |
