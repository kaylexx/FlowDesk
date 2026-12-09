# FlowDesk — Phase 9.1 Design Audit

**Phase:** 9.1, a read-only audit of the documentation and the approved Figma designs.
**Date:** 2026-12-08
**Status:** **Approved 2026-12-08** (read-only audit and decision review). The tracker (§8) was last updated in Phase 9.8 (2026-12-09, §8.7; pending approval). The eight decisions are recorded in §7. Findings are tracked in §8 and are marked resolved only once their corrections are implemented and verified.
**Scope:** PRD.md, PRODUCT_CONTEXT.md, WEBSITE_IA.md, WEBSITE_COPY.md, PRODUCT_VISUALS.md, ART_DIRECTION.md, DESIGN_SYSTEM.md, WEBSITE_DESIGN.md, and Figma file `AvdezKqGvnT7unG3PWPDfO` (pages 02–05).
**Method:** documents were read and cross-checked by grep. Figma was inspected only with read-only Plugin API scripts that extracted text, variants, text-style usage and resolved variable values. Contrast was computed with the WCAG 2.x relative-luminance formula.
**Nothing was changed.** No Figma node was edited, and no document other than this one (and the phase log) was written.

**Severity scale**
- **P0:** implementation blocker.
- **P1:** must be resolved before handoff.
- **P2:** recommended refinement.
- **P3:** optional.

**Tags** (as in PRODUCT_CONTEXT.md): [PRD] · [Interpretation] · [Recommendation] · [Gap].

---

## 1. Summary

| Severity | Count | Areas |
|---|---|---|
| P0 | **0** | — |
| P1 | **11** | Breakpoint definition, laptop range, layout tokens, heading-style roles, semantic heading outline, skip link, focus states, product-visual inertness, logo, privacy-link destination, form submit behaviour |
| P2 | **16** | Data date, apostrophes, form error variants, non-text contrast of state indicators, scroll-spy cue, spacing doc conflict, tabular figures, fade/glow/thread spec, narrow-mobile rules, badge wrap, line length, component hygiene, scroll-spy spec, metadata and export assets |
| P3 | **6** | Minor data labels, pressed state, anchor naming, borderline contrast margin, inline target |
| **Total** | **33** | |

**Overall:** the design can be implemented. The financial data chain reconciles exactly across all 20 product-visual components. All text-colour token pairs pass WCAG AA. No scope-guardrail violation was found. The P1 items are mostly **missing specifications** rather than visual defects. The most important are:
- a single breakpoint table (the documents disagree);
- a fluid rule for 1024–1439;
- a semantic heading outline that is independent of the text styles;
- a decision on how product visuals are rendered, so their buttons are not interactive.

---

## 2. Existing design inventory

### 2.1 Documents

| Document | Role | Status |
|---|---|---|
| PRD.md | Authoritative requirements | Read-only |
| PRODUCT_CONTEXT.md | Interpretations, approved clarifications, gaps | Approved (Phase 1) |
| WEBSITE_IA.md · WEBSITE_COPY.md · PRODUCT_VISUALS.md | IA, copy, product-visual dataset and alt text | Approved (Phase 3) |
| VISUAL_STRATEGY.md · STYLE_EXPLORATIONS.md · ART_DIRECTION.md | Direction B "Thread" | Approved (Phase 4) |
| DESIGN_SYSTEM.md | Tokens, styles, components, node IDs (§1–14) | Approved (Phase 5), extended in 6–8 |
| WEBSITE_DESIGN.md | Desktop (§1–16) and responsive (§17–27) build records | 7A, 7B and 8 approved |
| REFERENCE_ANALYSIS.md · REFERENCE_TOKENS.md | Evidence only | Approved (Phase 2) |

### 2.2 Figma

| Area | Contents |
|---|---|
| Variables | 3 collections, 95 variables: 52 colour (primitive + semantic aliases), spacing (19 steps: 0–128, **no 10, 120 or 168**), radius (9) and others |
| Styles | 34 text styles, 3 effect styles (Elevation/Product frame, Focus/Ring, Focus/Ring on dark), 3 grid styles (1440/768/390) |
| Components (page 02) | 30 component sets + 35 standalone. Interactive sets audited are listed below. |
| Product visuals (page 03) | PV-01 `43:4`; desktop stages PV-03 → PV-11 `47:1004`–`47:1012`; mobile PV-01m `55:2359` and PV-03 → PV-11 `55:2360`–`55:2368`. PV-02 is intentionally omitted (note `40:1012`). |
| Desktop (page 04) | Frame `43:5` (1440 × 8848), S00–S10 + 11 spec annotations |
| Responsive (page 05) | Tablet `59:2082` (768 × 10671), mobile `62:3123` (390 × 12579), menu states `65:2060` / `65:2114`, width checks 320 / 375 / 430 / 820 / 1024 (`65:2173`, `65:2201`, `65:2229`, `65:2257`, `65:2328`), spec annotations |

**State coverage of the interactive components**

| Component | Variants found | Missing for handoff |
|---|---|---|
| Button `7:46` | Primary/Secondary × Default, Hover, Focus, Loading ("Joining…") | Pressed. Disabled is covered by Loading (copy: "disabled only while submitting"). |
| Text link `7:68` | On light/On dark × Default, Hover, Focus | — |
| Navigation item `7:88` | Default, Hover, Active, Focus | — (Active behaviour is not specified; see IX-01) |
| Mobile nav trigger `7:105` | Closed, Open | **Hover, Focus** |
| Email input `8:61` | Default, Focus, Filled, Error | Hover (optional) |
| Waitlist form `8:329` | Inline/Stacked × Light/Dark × Default, Focus, Error, Submitting, Success (20) | Error shows only the *invalid* message (see AX-05) |
| FAQ item `14:230` | Closed, Open | **Hover, Focus** |
| Footer link `14:330` | Default, Hover, Focus | — |
| Navigation bar `8:421` | Desktop/Tablet/Mobile × Top/Scrolled | **Skip link** (see AX-02) |
| Menu panel `56:368` | Mobile, Tablet | Link focus is shown only by the Nav item instances |

### 2.3 Data-chain verification (passed)

| Check | Expected | Found in Figma | Result |
|---|---|---|---|
| P-0014 | $4,800 = 60 h × $80 | PV-04: 10 h $800 + 30 h $2,400 + 20 h $1,600 = **$4,800.00**. PV-05: "Hourly, $80/h, est. 60 h" | ✅ |
| INV-0027 | $2,400 for 30 h | PV-07: 10 h $800 + 20 h $1,600 = **$2,400.00** | ✅ |
| Payment / balance | $1,200 recorded, $1,200 due | PV-07: "Payment recorded Mar 18 · $1,200.00". PV-01 balance $1,200.00 "Partially paid" | ✅ |
| Payment correction | $1,000 → $1,200 | PV-10: "$1,000 → $1,200 · Mar 18" | ✅ |
| Dashboard outstanding | $6,450 across 4 invoices | $960 + $1,750 + $1,200 + $2,540 = **$6,450.00**; "4 invoices · 1 overdue" (desktop and PV-01m) | ✅ |
| Payments recorded | $4,300 in March, 2 payments | INV-0023 $3,100 (Mar 6, dataset) + INV-0027 $1,200 (Mar 18) | ✅ |
| P-0016 | $2,880 = 36 h × $80 | PV-11: "(36 h × $80)", **$2,880.00** | ✅ |
| Unbilled time | 3 h | PV-06 "3 h 00 m + running"; PV-09 "Add 3 h to new invoice" | ✅ |
| "Today" | Mar 18 | PV-01m "Today, Mar 18"; timer entry Mar 18; payment "Today" | ✅ |
| Names | Fernhill Bakery, Halden & Co., Mosswood Books, Tessellate Labs, Brightwater Physio, Priya Nair | Spelled consistently in all 20 components | ✅ |

### 2.4 Contrast (computed from the resolved variable values)

| Pair | Ratio | Requirement | Result |
|---|---|---|---|
| text/primary `#18201C` on white / surface `#F4F4EF` | 16.64 / 15.08 | 4.5 | ✅ |
| text/on-accent `#18201C` on primary `#FF7A33` / hover `#F26A21` | 6.40 / 5.43 | 4.5 | ✅ |
| text/secondary `#535B56` on white / surface / surface-alt | 7.00 / 6.35 / 5.83 | 4.5 | ✅ |
| text/muted `#646C67` on white / surface / surface-alt / accent-subtle | 5.41 / 4.90 / **4.50** / 4.59 | 4.5 | ✅ (surface-alt has no margin; see AX-08) |
| text/accent `#84430A` on white / accent-subtle / surface | 7.53 / 6.39 / 6.83 | 4.5 | ✅ |
| text/inverse, inverse-muted `#C5CBC6`, error-inverse `#FF9C8F` on inverse `#18201C` | 16.64 / 10.09 / 8.24 | 4.5 | ✅ |
| Status fg on status bg (success, warning, error, info, neutral) | 5.58 / 5.61 / 5.55 / 6.16 / 5.83 | 4.5 | ✅ |
| Non-text: border/field `#868D88` on white | 3.40 | 3.0 | ✅ |
| Non-text: focus ring `#18201C` against primary button | 6.40 | 3.0 | ✅ |
| Non-text: orange `#FF7A33` (thread, step dot, badge dot) on white / Mist | **2.60 / 2.35** | 3.0 if it conveys state | ⚠ See AX-06 |
| Non-text: border/subtle `#DEE0D8` on white; Mist on white | 1.33 / 1.10 | Decorative only | OK if decorative |
| S03 unfilled lines (text/secondary on Mist) | 6.35 | 4.5 | ✅ (fixes the reference's 3.05:1) |

### 2.5 Scope and content-integrity scan (passed)

All visible page text outside the product visuals was scanned on all three frames for the following terms:
- payment and processing
- reminders
- integrations
- signing
- apps
- AI
- team
- tax and accounting
- pricing and dates

**Results**
- Every match is compliant. For example:
  - "Payment processing · Accounting, tax or payroll · Native mobile apps" appears under *Not included*.
  - "Team collaboration for small studios" appears under *Planned*.
  - "Planned features aren't scheduled yet."
- There is no pricing, launch date, testimonial, statistic or logo.
- PV-07 has "Record payment" and "Payment instructions: Bank transfer…" but no pay-now action.
- PV-11 has "Accept proposal / Decline". This is acceptance on a private link, not e-signing.
- The footer concept disclosure and the S02 "Illustrative concept" caption are present on all three frames.

---

## 3. Findings

Each finding lists its ID, severity, the affected nodes, the evidence, the recommended correction and the expected impact. **No correction has been applied.**

### 3.1 Responsive and layout (RS)

**RS-01 · P1 · The breakpoint boundaries conflict between documents.**
- **Affected:** all frames; nav `8:421`; S05 sticky behaviour.
- **Evidence:**
  - DESIGN_SYSTEM.md §4 says "desktop styles apply at ≥ 1280, tablet at 768–1279".
  - WEBSITE_DESIGN.md §10 (S05) and §21 say "Desktop (≥ 1024)".
  - ART_DIRECTION §1.1 lists a 1280 "small desktop" with a 40 px minimum margin.
  - Width check `65:2328` shows that the desktop composition can't reflow at 1024, and that the tablet composition at 1024 gives lines of about 90 characters (WEBSITE_DESIGN §23).
- **Correction:** [Recommendation] publish one breakpoint table in the handoff spec:
  - mobile < 768
  - tablet 768–1023
  - desktop ≥ 1024, with a fluid layout up to 1440
  - Type styles switch at the same points. Needs a decision (Q-01).
- **Impact:** removes the main ambiguity that would block writing CSS media queries.

**RS-02 · P1 · The laptop range (1024–1439) is not defined.**
- **Affected:** desktop frame `43:5`.
- **Evidence:**
  - The frame is a fixed 1440 with raw 120 margins and fixed-width columns.
  - No 1280 frame exists, although ART_DIRECTION names 1280 as a tested viewport.
- **Correction:** specify fluid rules rather than drawing new frames:
  - `margin = clamp(40px, …, 120px)`
  - content max 1200
  - the 12-column grid stays
  - sticky S05 stage at ≥ 1024
  - the S06 bento keeps its 7 + 5 split
  - Optionally add one 1280 verification frame in 9.4.
- **Impact:** most real laptop viewports are covered without a redesign.

**RS-03 · P2 · There is no rule for mobile product visuals below 350 px.**
- **Affected:** `55:2359`–`55:2368`; width check 320 `65:2173`.
- **Evidence:**
  - The mobile PVs are a fixed 350 wide.
  - The content width at 320 is 280.
  - The 320 check was resolved only in the clone.
- **Correction:** specify "scale proportionally to the container below 350 (a minimum of about 0.8 keeps the 12 px product text ≥ 9.6 px effective, a documented exception for illustrative images), or allow horizontal crop with a fade". This needs a decision (Q-04).
- **Impact:** removes overflow on small phones.

**RS-04 · P2 · The badge wrap rule exists only in the 320 clone.**
- **Affected:** Badge `14:156` (fixed width 333); hero S01 on all frames.
- **Evidence:** WEBSITE_DESIGN §23 says the badge overflowed at 320 and was fixed in the clone only.
- **Correction:** make the badge hug its content with a max width of 100 % and allow the label to wrap below 360. Implement this in the component in 9.3.
- **Impact:** the component stays correct at every width.

**RS-05 · P2 · Long lines at 820–1024.**
- **Affected:** tablet S05 / S06 text at the 820 and 1024 checks.
- **Evidence:** WEBSITE_DESIGN §23 measured about 90 characters.
- **Correction:** add `max-width: 62ch` to body text in the tablet layouts.
- **Impact:** better readability; no visual change at 768.

### 3.2 Tokens and type (TK)

**TK-01 · P1 · There are no layout or container tokens.**
- **Affected:** all page frames.
- **Evidence:**
  - Side margins of 120 are raw values (WEBSITE_DESIGN §11, deviation 9).
  - Content max 1200, product stage ≈ 1104, nav height 72, anchor offset 88 and sticky top 112 exist only as numbers in prose.
- **Correction:** define `layout/*` tokens in 9.2:
  - `container-max 1200`
  - `margin-desktop 120 / min 40`
  - `margin-tablet 32`
  - `margin-mobile 20`
  - `nav-height 72`
  - `anchor-offset 88`
  - `sticky-top 112`

  The spacing scale stays unchanged.
- **Impact:** developers get named values, and Figma loses the raw values.

**TK-02 · P1 · The text-style names don't match their roles, and the mapping changes by breakpoint.**
- **Affected:** S03–S09 headings in `43:5`, `59:2082` and `62:3123`; the Heading group `8:45`.
- **Evidence (text-style usage read from Figma):**

  | Heading | Desktop | Tablet | Mobile |
  |---|---|---|---|
  | Hero | Display/Desktop | Display/Tablet | Display/Mobile |
  | S03 statement | H1/Desktop 56 | H1/Tablet 44 | H2/Mobile 26 |
  | S04, S05, S07, S08 | **H1/Desktop 56** | H2/Tablet 34 | H2/Mobile 26 |
  | S06 | **H2/Desktop 40** | H2/Tablet 34 | H2/Mobile 26 |
  | S09 | Display/Desktop | Display/Tablet | Display/Mobile |

  DESIGN_SYSTEM §4 defines H1 as the "Section headline" and H2 as the "S03 statement". On tablet and mobile the build uses the opposite mapping, and on desktop S06 differs from its sibling sections.
- **Correction:**
  - (a) Rename or alias the styles by role in 9.2 (for example `Heading/Section`, `Heading/Statement`, `Heading/Display`), with one value per breakpoint, so each role steps down consistently: Section 56 → 34 → 26.
  - (b) Confirm whether S06 at 40 is intended. WEBSITE_DESIGN §8.5 describes the split title but doesn't mention the smaller size. If it isn't intended, set it to the section style (Q-03).
- **Impact:** a predictable type scale for CSS. Fixes a visible inconsistency on desktop.

**TK-03 · P2 · The section-spacing rule conflicts between documents.**
- **Affected:** all section frames.
- **Evidence:**
  - ART_DIRECTION §1.2: "Space between sections 128 (64 + 64)".
  - The build uses 128 padding on *each* side (WEBSITE_DESIGN §7), trimmed at white-to-white joins to `space/56` (S04 bottom) and `space/64` (S05 bottom).
- **Correction:** document the as-built rule in the tokens spec:
  - section padding 128 / 96 / 72
  - joins between sections on the same background are reduced (the listed exceptions)
  - ART_DIRECTION is superseded on this point
- **Impact:** developers match what was approved visually.

**TK-04 · P2 · Tabular figures are not applied in Figma.**
- **Affected:** Financial/* text styles; every amount column.
- **Evidence:** `setRangeOpenTypeFeatures` is unavailable through the API (CLAUDE.md, Pre-5).
- **Correction:** the handoff spec requires `font-variant-numeric: tabular-nums` on the Financial/* and Product/Meta styles.
- **Impact:** amounts align in the implementation.

**TK-05 · P2 · The fades, glow and thread have no implementation spec.**
- **Affected:**
  - the S01 apricot glow (layer blur)
  - the PV crop fades (S02 at 720, the PV-01m third card, the S06 crops)
  - the hero thread vector
  - the S09 thread dot
- **Evidence:** these are built as Figma layer blurs, gradient rectangles and absolutely positioned vectors. Their values are not documented as CSS.
- **Correction:** in 9.2 and 9.7, record each one as a CSS recipe:
  - the gradient stops, using the variable colours
  - the blur radius and ellipse size
  - the SVG path behaviour (anchored to the form and the dashboard, redrawn on resize)
- **Impact:** removes guesswork; protects the identity.

### 3.3 Accessibility (AX), target WCAG 2.2 AA [PRD §11]

**AX-01 · P1 · There is no semantic heading outline.**
- **Affected:** all frames.
- **Evidence:**
  - Heading levels are implied only by the style names, which don't map to levels (TK-02).
  - The S03 statement uses a heading style, but its semantic role is undefined.
  - WEBSITE_IA §11 (risk 5) requires a visible H1 → H2 step.
- **Correction:** [Recommendation] in the handoff spec:
  - one `<h1>` (the hero)
  - every section title is `<h2>` (including the S09 Display headline)
  - the S03 statement is `<h2>`, with the eyebrow as a preceding label (or `<p>` + `aria-labelledby`, Q-03)
  - S04 principles, S05 steps, S06 card titles, S07 groups and FAQ questions are `<h3>`
  - the footer column titles are `<h2 class="visually-styled">`, or the footer gets a labelled `<nav>`
- **Impact:** a correct screen-reader outline (SC 1.3.1, 2.4.6).

**AX-02 · P1 · The "Skip to content" link is not designed.**
- **Affected:** Nav bar `8:421`; S00 on every frame.
- **Evidence:**
  - WEBSITE_COPY S00 lists "Skip to content (first focusable element)", citing PRD §11.
  - A text scan of all frames finds only "Skip the walkthrough" (S05).
- **Correction:** add a focus-only skip-link state to the nav component (or document it in the spec). It is visually hidden until focused, then appears top-left as a dark pill with the focus ring, and targets `#main`.
- **Impact:** SC 2.4.1 (bypass blocks).

**AX-03 · P1 · Several controls have no focus state.**
- **Affected:** FAQ item `14:230`; Mobile nav trigger `7:105`; the close control inside Menu panel `56:368`.
- **Evidence:** the variant lists in §2.2.
- **Correction:** add Focus variants (Focus/Ring or Focus/Ring on dark) in 9.3. Add Hover for the FAQ item and the trigger.
- **Impact:** SC 2.4.7 and 2.4.11 (focus visible and not obscured).

**AX-04 · P1 · Product visuals contain controls that look interactive.**
- **Affected:** PV components on page 03 and all their page instances.
- **Evidence:** the PVs include:
  - PV-01: "New", "Search clients"
  - PV-03: "Create proposal"
  - PV-05: "Create project"
  - PV-06: "Add entry"
  - PV-07: "Record payment"
  - PV-11: "Accept proposal", "Decline"
  - List/Board tabs

  If they are built in HTML, keyboard and screen-reader users will reach dead controls.
- **Correction:** render each PV as one non-interactive image unit:
  - an exported SVG/PNG, or HTML wrapped in `role="img"` with `aria-label` and an `inert`/`aria-hidden` subtree
  - the alt text comes from PRODUCT_VISUALS.md (R13; already written for each PV)
  - the rendering method needs a decision (Q-02)
- **Impact:** SC 1.1.1 and 4.1.2. Also avoids implying a live product [PRD §12].

**AX-05 · P2 · The error states are only partly represented in Figma.**
- **Affected:** Waitlist form `8:329`, Error variants.
- **Evidence:**
  - Every Error variant shows "Enter an email address like name@example.com."
  - WEBSITE_COPY (lines 235–237) and WEBSITE_DESIGN §10 specify three errors: empty, invalid, and server. The server error keeps the entered email.
  - The behaviour is fully documented.
- **Correction:** add an `Error type` text property, or show the three messages in an annotation. In particular, confirm where the server error appears: under the field, or above the form.
- **Impact:** completeness of the states required by PRD §11.

**AX-06 · P2 · Orange state indicators fall below 3:1.**
- **Affected:** S05 step dots and thread (desktop sticky active state; the Sequential steps); the badge dot.
- **Evidence:** `#FF7A33` measures 2.60:1 on white and 2.35:1 on Mist. On desktop the active step is indicated by the dot filling orange.
- **Correction:** don't rely on colour alone:
  - the active step also changes text weight or colour (already true: the description expands)
  - add `aria-current="step"`
  - give the dot a 1 px `text/primary` outline, or keep it decorative and say so in the spec

  The thread line itself is decorative.
- **Impact:** SC 1.4.1 and 1.4.11, with no palette change.

**AX-07 · P2 · The scroll-spy current item needs a non-colour cue.**
- **Affected:** Nav item `7:88`, Active state.
- **Evidence:** the Active variant exists, but its behaviour and accessible state aren't specified (see IX-01).
- **Correction:** `aria-current="true"` (or `"location"`) on the active link; the Active styling must not rely on colour alone.
- **Impact:** SC 1.4.1.

**AX-08 · P3 · Muted text on surface-alt has no contrast margin.**
- **Evidence:** text/muted on surface-alt measures exactly 4.50:1.
- **Correction:** restrict this pairing to text ≥ 14 px, or use text/secondary (5.83) on surface-alt.
- **Impact:** a safety margin against rendering differences.

**AX-09 · P3 · The inline privacy link is a small target.**
- **Evidence:** it is 19 px tall (WEBSITE_DESIGN §23). It's exempt under SC 2.5.8 because it's inline in a sentence.
- **Correction:** document the exemption, and keep ≥ 8 px between the link and the button.
- **Impact:** none if documented.

### 3.4 Data and content consistency (DC)

**DC-01 · P2 · The client was added after its proposal was shared.**
- **Affected:**
  - PV-03 `47:1004` and `55:2360`: "Added Feb 28"
  - PV-10 `47:1011` and `55:2367`: "v1 shared Feb 27"
  - The source dataset, PRODUCT_VISUALS.md lines 62 and 168
- **Evidence:** a client must exist before a proposal is shared with it.
- **Correction:**
  - change "Added Feb 28" to "Added Feb 24" in PV-03 (both components)
  - record the change in the change log
  - PRODUCT_VISUALS.md needs the same correction; it is approved, so this needs approval (Q-05)
- **Impact:** keeps the followed-client story credible for attentive reviewers.

**DC-02 · P2 · Apostrophes are inconsistent.**
- **Affected:**
  - Waitlist form `8:329`, Dark microline: "We'll only use your email…" (S09 on all three frames)
  - Success copy: "You're on the list.", "We've saved…"
- **Evidence:** six other page texts and every PV use curly ’ (for example "aren’t", "can’t"). This is WEBSITE_DESIGN §15, weakness 9.
- **Correction:** replace the straight apostrophes in the component (the instances then update). Rule: curly apostrophes in all shipped copy.
- **Impact:** typographic polish; no copy change.

**DC-03 · P3 · The "Next 7 days" label omits a task in range.**
- **Affected:** PV-01m `55:2359`.
- **Evidence:** the card lists Mar 20 and Mar 21, but "Final print files, Mar 25" (on the desktop PV-01) is inside 7 days of Mar 18.
- **Correction:** change the label to "Next up".
- **Impact:** removes a small logical slip.

**DC-04 · P3 · Two similar task names.**
- **Affected:** PV-05 and PV-06 use "Homepage design"; PV-01, PV-01m and PV-08 use "Homepage design review" (also Mar 20).
- **Evidence:** both match PRODUCT_VISUALS.md, and they can be read as a task and its review milestone.
- **Correction:** no change. Note it in the handoff as intended.
- **Impact:** none.

### 3.5 Components (CP)

**CP-01 · P1 · The logo is a placeholder.**
- **Affected:** Logo `7:96`, in the nav and footer of every frame.
- **Evidence:**
  - "FlowDesk" is a raw Bricolage SemiBold 24 with no text style.
  - OQ-08 and DR-03 are still open.
- **Correction:** decide before handoff (Q-06):
  - (a) ship the wordmark as the official lockup: add a `Logo/Wordmark` text style and an SVG export; or
  - (b) run a separate logo task (outside 9.x).
- **Impact:** the only unstyled text in the file; an asset the implementation needs.

**CP-02 · P2 · The Feature card component is unused.**
- **Affected:** Feature card `14:188`.
- **Evidence:** S06 uses local frames because of the slot limitation (DESIGN_SYSTEM §13).
- **Correction:** mark it deprecated, or exclude it from the handoff inventory. Document the S06 bento card as a spec-only component (its padding, radius, surfaces and visual stage).
- **Impact:** developers won't build an unused component.

**CP-03 · P2 · Heading group has no breakpoint variants.**
- **Affected:** Heading group `8:45`.
- **Evidence:** instances override text styles per frame.
- **Correction:** add a `Breakpoint` variant, or document it as a layout pattern. Address together with TK-02.
- **Impact:** fewer overrides and a clean mapping to code.

**CP-04 · P3 · The Button has no Pressed state.**
- **Correction:** optional: specify the pressed state in the spec (for example the hover colour plus translateY 1 px) instead of adding a variant.

### 3.6 Interaction and motion (IX)

**IX-01 · P2 · Scroll-spy is not specified.**
- **Evidence:**
  - WEBSITE_IA §6.4 (line 443): "The current section is highlighted in the nav."
  - There are no thresholds, no behaviour at the top of the page or in S09/S10, and no mobile-menu behaviour.
- **Correction:**
  - define it with an IntersectionObserver
  - a section is active when its top crosses 88 px plus 40 % of the viewport
  - nothing is active in S01–S03 and S09–S10
  - the active item is reflected in the menu panel
  - `aria-current`
- **Impact:** removes an undefined behaviour.

**IX-02 · P3 · Anchor naming is inconsistent.**
- **Evidence:**
  - Tablet and mobile label S01 `#top`; desktop S01 has no anchor label.
  - S07 is `#scope`, while its nav label is "What's included" (that's fine, but should be recorded).
- **Correction:** list every anchor and its target in the handoff spec: `#top`, `#main`, `#how-it-works`, `#features`, `#scope`, `#faq`, `#waitlist`.
- **Impact:** consistent IDs.

The existing interaction spec is otherwise complete:
- WEBSITE_DESIGN §10 and §21 cover anchors, form states, reveals, S05, the FAQ (`aria-expanded`), the menu (Esc, scrim, `aria-expanded`) and reduced motion.
- 9.5 will consolidate it. It is not a finding.

### 3.7 Privacy, content and assets (PC)

**PC-01 · P1 · The "Privacy notice" link has no destination.**
- **Affected:** S01 and S09 microlines (Text link instances); S10 Legal column.
- **Evidence:**
  - D-03 reserves the space with no policy text, and G-23 is open.
  - AS-01 allows a privacy-notice page.
  - WEBSITE_COPY: placeholders "must not ship as written".
- **Correction:** decide (Q-07). Options:
  - (a) link to a placeholder page that states the concept status and that no data is collected; or
  - (b) remove the link and keep a plain statement.

  No policy text is to be invented.
- **Impact:** satisfies PRD §12, "appropriate privacy information".

**PC-02 · P1 · The form's submission behaviour is not decided.**
- **Evidence:** D-03 says the forms "do not collect real personal information"; D-02 specifies an on-screen success state only.
- **Correction:** decide (Q-08). [Recommendation] Client-side validation with simulated success. Nothing is transmitted or stored. A code comment marks where a real endpoint would go.
- **Impact:** a blocker for implementing the form logic.

**PC-03 · P2 · Metadata assets are missing.**
- **Evidence:** WEBSITE_COPY defines the title, description and social copy, but there is no favicon, social image (1200 × 630) or theme colour.
- **Correction:** list them in the 9.7 asset manifest. Derive them from existing assets: the wordmark and the PV-01 crop with an "Illustrative concept" label.
- **Impact:** a complete `<head>`.

**PC-04 · P2 · The asset export list is not yet defined.**
- **Evidence:** the icons are components (`Cell · Icon/*`), and the PVs, glow and thread are Figma-native. There is no export manifest or naming.
- **Correction:** address in 9.7: format per asset (SVG for icons, wordmark and thread; SVG or WebP @1x/@2x for PVs per Q-02), file names, and alt-text mapping.

---

## 4. Outstanding questions (need a decision)

| ID | Question | Recommended default | Blocks |
|---|---|---|---|
| Q-01 | Breakpoints: confirm mobile < 768, tablet 768–1023, desktop ≥ 1024 with a fluid layout to 1440 (this replaces DESIGN_SYSTEM's 1280 boundary) | Yes | RS-01, RS-02, TK-02 |
| Q-02 | How should product visuals be rendered: as exported images (SVG/WebP) or as HTML marked `role="img"` and inert? | Exported SVG (crisp, inert by design, alt text from PRODUCT_VISUALS) | AX-04, PC-04 |
| Q-03 | Is the S06 desktop heading at 40 px (H2/Desktop) intended? Should the S03 statement be a semantic `<h2>`? | S06 → section style (56); S03 = `<h2>` | TK-02, AX-01 |
| Q-04 | Below 350 px, should mobile PVs scale or crop? | Scale to the container | RS-03 |
| Q-05 | May PRODUCT_VISUALS.md (approved) be corrected for DC-01 (Feb 28 → Feb 24)? | Yes, with a change-log entry | DC-01 |
| Q-06 | Logo: ship the current wordmark as the final lockup, or treat it as a separate task? | Ship the wordmark as a styled lockup for this experiment | CP-01 |
| Q-07 | What should the privacy-notice link point to? | A placeholder page stating the concept status and that no data is collected | PC-01 |
| Q-08 | What should the form do on submit? | Client-side validation with simulated success; no data sent | PC-02 |

**Documentation conflicts found, for the record**
1. Breakpoint boundary: DESIGN_SYSTEM (1280) vs WEBSITE_DESIGN (1024). See RS-01.
2. Section spacing: ART_DIRECTION (64 + 64) vs the build (128 per side). See TK-03.
3. Text-style roles: DESIGN_SYSTEM (H1 = section, H2 = statement) vs the tablet and mobile build. See TK-02.
4. Data: PRODUCT_VISUALS client-added date vs proposal date. See DC-01.

No conflict with PRD.md was found.

---

## 5. Proposed workstream allocation

| Workstream | Findings |
|---|---|
| 9.2 Tokens | TK-01, TK-02, TK-03, TK-04, TK-05 (CSS recipes), AX-08 |
| 9.3 Components | AX-02, AX-03, AX-05, CP-01, CP-02, CP-03, CP-04, RS-04, DC-02, DC-03, DC-01 |
| 9.4 Responsive | RS-01, RS-02, RS-03, RS-05 |
| 9.5 Interaction | IX-01, IX-02, AX-07 |
| 9.6 Accessibility | AX-01, AX-04, AX-06, AX-09 (checklist) |
| 9.7 Assets | PC-03, PC-04, TK-05 (exports), Q-02 |
| 9.8 Handoff | PC-01, PC-02, DC-04, all specs consolidated |
| 9.9 QA | Re-run the data, contrast, scope and state scans from this audit |

Every correction above keeps the approved identity, typography, palette, section order, copy, compositions and scope. None of them is a redesign.

---

## 6. Phase 9.1 completion criteria

| Criterion | Status |
|---|---|
| Existing design inventory (docs, variables, styles, components, PVs, frames) | ✅ §2 |
| Findings grouped by category, with IDs and P0–P3 severity | ✅ §3 (33 findings) |
| Affected frames or components and evidence for each finding | ✅ §3 |
| Recommended correction and expected impact for each finding | ✅ §3 |
| Cross-screen data consistency checked (P-0014, INV-0027, payment, balance, $6,450, P-0016) | ✅ §2.3: all reconcile; one date conflict (DC-01) |
| Contrast computed from token values | ✅ §2.4 |
| Scope-guardrail scan | ✅ §2.5: no violations |
| Outstanding questions listed | ✅ §4 (8) |
| Figma file not modified; no Phase 9.2 work started; no implementation | ✅ |

---

## 7. Approved decisions (decision log, 2026-12-08)

These decisions are authoritative. Where they differ from earlier documentation, they supersede it.

| ID | Question | Approved decision | Supersedes / affects |
|---|---|---|---|
| **D9-01** | Q-01 Breakpoints | Mobile < 768 (minimum 320) · Tablet 768–1023 · Fluid desktop 1024–1439 · Full desktop ≥ 1440. Keep the 1200 maximum content width and the documented section exceptions. Define fluid gutters, typography, grid proportions and product-visual sizing for 1024–1439. | **Supersedes** DESIGN_SYSTEM §4 "≥ 1280 / 768–1279" and ART_DIRECTION §1.1's 1280 small desktop. Refines WEBSITE_DESIGN §21. Implemented as tokens in DESIGN_SYSTEM §15.5. |
| **D9-02** | Q-02 Product-visual rendering | **Hybrid.** Non-interactive HTML/CSS for text-heavy visuals where responsive adaptation, legibility and maintainability benefit. SVG for icons, decorative elements and fixed compositions. There is no blanket SVG export. The per-asset decision is made in 9.7. Illustrative controls stay non-interactive, with no focus stops. | Replaces the 9.1 recommendation (exported SVG). Affects AX-04, PC-04. |
| **D9-03** | Q-03 Headings | S06 desktop heading 40 → 56 px, subject to a fit check. **Done in 9.2:** it fits on 2 lines. The S03 statement is a semantic `<h2>`. Exactly one `<h1>`; logical h2/h3 hierarchy; visual styles separated from semantic levels; responsive type consolidated into a role-based system. | Supersedes DESIGN_SYSTEM §4 style roles (renamed, §15.3). Affects TK-02, AX-01. |
| **D9-04** | Q-04 Narrow mobile visuals | Support down to 320. Priority: 1. adaptive reflow; 2. controlled crop of non-essential secondary content; 3. limited proportional scaling. Never crop essential financial, status or product information. No horizontal page overflow. Don't just shrink desktop visuals. | Replaces the 9.1 recommendation (scale). Affects RS-03 (9.4). |
| **D9-05** | Q-05 Fernhill client date | Change "Added Feb 28" to **Feb 24** in PRODUCT_VISUALS.md and every affected Figma component or frame. All other records and figures stay. Recorded as an approved consistency correction to approved content. | Supersedes PRODUCT_VISUALS.md line 168 ("added Feb 28"). Applied with DC-01 in its assigned workstream (9.3). |
| **D9-06** | Q-06 Logo | Keep the existing wordmark and Orange dot as the final concept logo; no branding exploration. Formalise it as a reusable component with light and dark variants, minimum size, clear space, colour use, placement and export requirements. **Done in 9.2** (DESIGN_SYSTEM §15.7). | Closes OQ-08 / DR-03 for this concept. Resolves CP-01. |
| **D9-07** | Q-07 Privacy notice | A **dedicated privacy-notice page** suited to a fictional design concept. It explains that the demonstration waitlist does not transmit or store submitted email addresses. No legal entity, data controller, address or operational practices are invented. A production policy is needed if real collection is ever introduced. Destination and navigation are documented in the relevant workstream. | Resolves the D-03 placeholder destination and G-23 for the concept. Affects PC-01 (9.8). WEBSITE_IA AS-01 already allows this page. |
| **D9-08** | Q-08 Form behaviour | Simulated client-side submission. States: Default · Focused · Empty-field error · Invalid-email error · Valid input · Submitting · Simulated success · Testable submission error · Retry. No email is transmitted or persistently stored. The success message must make clear that this is a demonstration and must not imply joining a real list. No backend, database, mailing-list integration or external service without separate approval. | **Supersedes** WEBSITE_COPY's success copy ("You're on the list… We've saved your place…"), which implies an operational list. New wording is needed (open item O-1). Affects AX-05, PC-02. |
| **D9-09** (2026-12-09, Phase 9.4 approval) | RS-06 Product-visual readability | **Option C.** Keep the 12 px minimum. Tablet compositions for S05 and S06 throughout 1024–1439; desktop compositions from 1440 (S05 subject to D9-10). Exception for S05/S06 only; the global desktop breakpoint is unchanged. No cropping of financial values, statuses, actions or context. | Resolves D-06 by composition; the scaling emulation is withdrawn. |
| **D9-10** (2026-12-09, Phase 9.4 approval) | RS-08 Short viewport | **Option A.** Below 760 px of available browser viewport height, use the stacked step-by-step S05 instead of the sticky walkthrough. Height = browser viewport, not screen resolution. Where either the width or height rule requires stacked, stacked takes precedence. All five steps and visuals stay available in the same order. | Affects S05 interaction (INTERACTION_SPECIFICATION). |
| **D9-11** (2026-12-09, Phase 9.5 approval) | Motion changes MC-01 – MC-08 | MC-01 no hero entrance · MC-02 preview 24 px / 500 ms / no delay · MC-03 no S06 hover lift · MC-04 S05 state-triggered 240 ms · MC-05 nav threshold 24 px · MC-06 success crossfade 200 ms + static icon, focus independent of animation · MC-07 Ink nav Active indicator (applied in Figma) · MC-08 5 × 80 vh **provisional and tunable** | Supersedes WEBSITE_DESIGN §10 / §21 values and the 8 px recommendation in COMPONENT_SPECIFICATION B.2. Resolves AX-07 at design level. |
| **D9-12** (2026-12-09, Phase 9.5 approval) | Additional 9.5 decisions | 2.1 S05/S06 960 px block at 1024–1439 approved (12 px minimum kept; browser verification required) · 2.2 static loading indicator under reduced motion · 2.3 reveal content visible by default; animation states only after successful initialisation (JS off, init failure, no IntersectionObserver, reduced motion, anchors, scroll restoration) · 2.4 FAQ find-in-page kept as intended behaviour, browser-dependent, with fallback | INTERACTION_SPECIFICATION §3.1, INT-FORM-07, INT-FAQ-08; RESPONSIVE_SPECIFICATION §17 |
| **D9-13** (2026-12-09, Phase 9.6 approval) | AD-01 – AD-05 and corrections 2.1 – 2.4 | AD-01 menu current row, Ink bar + `aria-current="location"` (desktop and mobile alike) · AD-02 header non-sticky below 480 CSS px (initial) · AD-03 no-JS notice copy · AD-04 `lang="en"` · AD-05 44 × 44 hit areas (logo, desktop skip-walkthrough) · 2.1 fail-safe form: no `<form>` in served HTML, inert until ready, CSP defence, AT-43 – AT-48 · 2.2 AX-15 stays Partial until verified · 2.3 conditional error announcement, AT-49 · 2.4 tracker reconciliation (§8.5) | ACCESSIBILITY_SPECIFICATION §11, §12.4, §13, §18; COMPONENT_SPECIFICATION D.1 / §3.D.2. Resolves AX-11, AX-13, AX-14 at their levels; revises AX-12. |
| **D9-14** (2026-12-09, Phase 9.7 approval) | AS-01 – AS-07 and closure requirements 2.1 – 2.5 | AS-01 PVs HTML/CSS + inline SVG (10 IDs / 20 compositions; PV-02 omitted) · AS-02 favicon from the wordmark dot · AS-03 social image 1200 × 630 in 9.8 · AS-04 theme colour `#FFFFFF`, no dark theme · AS-05 self-hosted fonts with verified licences and computed fallback metrics · AS-06 tablet planned-contracts connector → neutral grey · AS-07 1.5 stroke rule with five explicit exceptions · 2.1 AX-15 needs functional verification · 2.2 rendering strategy documented, no JS viewport detection · 2.3 budgets are targets; asset bytes ≠ page weight; lab ≠ field · 2.4 references re-exported, history kept · 2.5 tracker reconciliation (§8.7) | ASSET_SPECIFICATION §5.3, §6, §7.3, §16, §19; DEVELOPER_HANDOFF. Closes DC-05, TK-06 and TK-05 / AX-04 / PC-04 at their levels |
| **D9-15** (2026-12-09, Phase 9.8 approval) | ST-01, HD-01 – HD-06, MD-01, MD-02; hosting deferred | ST-01 Astro static + TypeScript + native CSS + vanilla TS; Playwright, axe-core, Vitest, html-validate, Git; no React / Tailwind / UI or animation library / backend / database without a genuine requirement · HD-01 privacy copy approved with ⚑ caveats kept · HD-02 404 page approved, Figma desktop `162:2377` + mobile `162:2455` added in 9.9 · HD-03 local Git at D0, no remote · HD-04 PV names amended (re-verified against Figma) · HD-05 minimal z-index scale · HD-06 Phase 9.9 = pre-development QA only; browser verification in D0–D6, comprehensive in D6 · MD-01 meta/social descriptions replaced · MD-02 `noindex` by default, no domain · Hosting, domain and public deployment deferred; local development only | DEVELOPER_HANDOFF §17; IMPLEMENTATION_PLAN §0 |

---

## 8. Findings tracker

All 33 findings are kept with their original IDs, severities and workstreams. **AX-10** was added in Phase 9.3 (found while specifying the text-link states), and **RS-06, RS-07 and RS-08** were added in Phase 9.4, so 37 are tracked.

**Status values**
- **Open:** not started.
- **Partial:** part of the correction was delivered; the remainder is owned by the named workstream.
- **Resolved – pending approval:** implemented and verified in the workstream; it closes when that workstream is approved.
- **Closed:** resolved and approved.
- **Closed at design / specification / asset level** (added in 9.6–9.8): approved at that level. **Browser-level verification is still required** wherever the row names tests. None of these is a conformance or browser claim.
- **Resolved in 9.8 – pending approval:** delivered in Phase 9.8 at the stated level; it closes at that level when 9.8 is approved.

**Updated:** Phase 9.3 closure and Phase 9.4, 2026-12-09. The 9.3 resolutions were approved on 2026-12-09 and are now Closed. Phase 9.2 was approved on 2026-12-08: its six resolved findings are now **Closed**. The 9.3 resolutions and their evidence are in §8.1.

| ID | Sev | Workstream | Status | Approved resolution | Docs affected | Figma affected | Verification | Evidence |
|---|---|---|---|---|---|---|---|---|
| RS-01 | P1 | 9.4 | **Closed at design level** (approved 2026-12-09); browser verification open (9.6) | D9-01 breakpoint table; boundaries 767/768, 1023/1024, 1439/1440 verified; component thresholds separated from global breakpoints | RESPONSIVE_SPECIFICATION §1, §5; DESIGN_SYSTEM §15.5 | Board `107:3184` (boundary pairs `116:17957`, `116:18303`, `116:18655`) | Figma re-flow + audit + visual review; browser B-01 pending | §8.2 |
| RS-02 | P1 | 9.4 | **Closed at design level** (approved 2026-12-09); browser verification open (9.6); stage scaling split out as RS-06 | Exact formulas (margin, container, columns, type, PV-01 crop) verified at endpoints; per-section rules 1024–1439 | RESPONSIVE_SPECIFICATION §4, §8; DESIGN_SYSTEM §15.8 (corrected) | Fluid frames 1024, 1100, 1200, 1280, 1366, 1439 | Figma emulation + audit; browser B-01, B-02 pending | §8.2 |
| RS-03 | P2 | 9.4 | **Closed at design level** (approved 2026-12-09); browser verification open (9.6) | D9-04 applied: reflow first; only non-essential content crops under fades; no scaling below 390 | RESPONSIVE_SPECIFICATION §10–11; PRODUCT_VISUALS | `55:2359`, `55:2361`, `55:2364`, `55:2365`, `55:2366`, `20:299`, `20:383` | 320/360/375 frames + narrow-PV row review | §8.2 |
| RS-04 | P2 | 9.3 | **Closed** (approved 2026-12-09) | The badge hugs its label, max-width 100 %, and the label wraps below 360 | DESIGN_SYSTEM §16 C-27; COMPONENT_SPECIFICATION §E.1 | Badge `14:156` | Component read-back (hug) | §8.1 |
| RS-05 | P2 | 9.4 | **Closed at design level** (approved 2026-12-09); browser verification open (9.6) | Measure caps: heading groups 720, FAQ answers 660, tablet CTA line 720 | RESPONSIVE_SPECIFICATION §3, §7 | `14:230`, `14:317`, tablet heading groups | 820 / 1023 frames; references unchanged | §8.2 |
| RS-06 | **P1** | 9.4 (new) | **Closed at design level** (approved 2026-12-09); browser verification open (9.6). Decision **D9-09 = Option C** | Tablet compositions for S05/S06 at 1024–1439 (350 mobile visuals 1:1, centred block max 960); desktop compositions from 1440; 12 px rule kept; D-06 resolved by composition | RESPONSIVE_SPECIFICATION §1, §8, §17; DESIGN_SYSTEM §17 C-53 | Fluid frames 1024–1439; boundary copies `129:25926`, `129:26104`; panel `124:23238` | Re-flow + audit (min product text 12 px; 0 overflow; 0 non-PV clipping) + visual | §8.2 closure |
| RS-07 | P2 | 9.4 (new) | **Closed at design level** (approved 2026-12-09); browser verification open (9.6) | Tablet S02 preview window and caption were fixed at the 768 widths; now FILL (bleed right; caption centred) | RESPONSIVE_SPECIFICATION §8 S02, §16 D-04/D-05 | `59:2082` S02 + clones | 820 / 1023 read-back + visual; 768 unchanged | §8.2 |
| RS-08 | P2 | 9.4 (new) | **Closed at design level** (approved 2026-12-09); browser verification open (9.6). Decision **D9-10 = Option A** | Sticky S05 only at width ≥ 1440 and available viewport height ≥ 760; stacked takes precedence | RESPONSIVE_SPECIFICATION §14, §17; INTERACTION_SPECIFICATION IX-S05 | Board panel `116:17942` | Calculation and spec; **browser B-05 required** | §8.2 closure |
| TK-01 | P1 | 9.2 | **Closed** (approved 2026-12-08) | `Layout` tokens; raw 120 and 168 replaced | DESIGN_SYSTEM §15.4 | `Layout` collection; 51 paddings bound on `43:5`, `59:2082`, `62:3123`; explicit modes | Script read-back: bound, values identical; heights 10671 / 12579 unchanged | DESIGN_SYSTEM §15.9 C-04, C-13. Follow-through in 9.3: C-30 (306 gaps and paddings, 34 radii bound) |
| TK-02 | P1 | 9.2 | **Closed** (approved 2026-12-08) | Role-based styles (D9-03); S06 → 56 | DESIGN_SYSTEM §15.3; WEBSITE_DESIGN status note | 20 styles renamed; `H2/Desktop` retired; `49:999` | Fit test (2 lines, 96 → 120 px); screenshot | `exports/P92-desktop-S06-heading-56.png`. O-03: weights kept as intentional (§15.3) |
| TK-03 | P2 | 9.2 | **Closed** (approved 2026-12-08) | As-built 128 / 72 / 56 per side, documented joins | DESIGN_SYSTEM §5, §15.4 | `layout/section-padding` | Values read from the frames | §15.4, plus the unambiguous top / bottom / combined / internal / exception table added in 9.3 (clarification 2.2) |
| TK-04 | P2 | 9.2 | **Closed** (approved 2026-12-08; spec) | `font-variant-numeric: tabular-nums` on Financial/* and Product/Meta | DESIGN_SYSTEM §15.3, §15.8 | Style descriptions | Implementation check in 9.9 | Style descriptions |
| TK-05 | P2 | 9.2 + 9.7 | **Closed at asset level** (approved 2026-12-09, D9-14: DE-01 exported and hash-verified; DE-02 – DE-09 specified as CSS); browser visual comparison open (D6) | CSS recipes (done); hero thread exported as SVG master (DE-01); glows, fades, rails, dots, connectors, hairlines specified as CSS (DE-02 – DE-09) | DESIGN_SYSTEM §15.6; ASSET_SPECIFICATION §3.3, §8 | `43:7` export setting | Hash match of `assets/decorative/hero-thread-desktop.svg`; visual comparison in 9.9 | §15.6 recipe table; ASSET_MANIFEST DE-01 – DE-09 |
| TK-06 | P3 | 9.7 (new) | **Closed at design and specification level** (AS-07 approved 2026-12-09 with clarification: 1.5 general rule, five explicit exceptions, verified uniform) | DESIGN_SYSTEM §15.6 says "1.5 at ≤ 16"; five contexts use 1.75 at 14–16 px. As-built stroke map documented; implementation follows it | ASSET_SPECIFICATION §7.3; DESIGN_SYSTEM §15.6 note | — (no change) | Instance walk of 5 frames + 20 PVs | ASSET_SPECIFICATION §17 |
| TK-07 | P3 | 9.7 closure (new) | **Closed at design level** (2026-12-09) | Six bound paints had a stale stored colour that Figma rendered instead of the variable: `60:636` (rendered black, not Orange), scrims `65:2067`, `65:2122`, `116:24439` (black, not Ink 40 %), Waitlist form value text `90:360`, `90:414` (black, not Ink). Refreshed with the same binding | ASSET_SPECIFICATION §19.1; DESIGN_SYSTEM C-61 | Nodes listed | Stored-vs-resolved scan of 8,265 bound paints on pages 01–05: 0 remaining | Pixel diff of the replaced references |
| AX-01 | P1 | 9.6 | **Closed at specification level** (approved 2026-12-09, Phase 9.6); browser verification open (AT-01, AT-02) | D9-03 plus the full S00–S10 outline, landmarks and success-heading levels | ACCESSIBILITY_SPECIFICATION §3–4 | Annotation board `139:2082` | Specification review; browser AT-01, AT-02 | §8.4 |
| AX-02 | P1 | 9.3 | **Closed** (approved 2026-12-09) | Skip link component (visually hidden until focused) → `#main` | COMPONENT_SPECIFICATION §B.1; WEBSITE_DESIGN 9.3 note | Skip link `90:898`; Navigation bar `8:421` description | See §8.1 | §8.1 |
| AX-03 | P1 | 9.3 | **Closed** (approved 2026-12-09) | Hover and focus-visible variants on every interactive component | COMPONENT_SPECIFICATION §5 matrix | `14:230`, `7:105`, `7:46`, `7:68`, `7:88`, `14:330`, `8:61`, `8:329` | See §8.1 | §8.1 |
| AX-04 | P1 | 9.6 / 9.7 | **Closed at specification level** (AS-01 approved 2026-12-09, D9-14); browser verification open (AT-20, AT-21) (decision D9-02) | Hybrid rendering; one accessible name per PV; inert subtree; no focus stops; alt from PRODUCT_VISUALS | ACCESSIBILITY_SPECIFICATION §9; PRODUCT_VISUALS | PV components | 9.7 asset table; AT-20, AT-21 | — |
| AX-05 | P2 | 9.3 | **Closed** (approved 2026-12-09) | Nine D9-08 states, plus Valid = Populated (documented) | WEBSITE_COPY form states; COMPONENT_SPECIFICATION §D | Waitlist form `8:329` (36 variants) | See §8.1 | §8.1 |
| AX-06 | P2 | 9.6 | **Closed at design level** (approved 2026-12-09, Phase 9.6); browser verification open (AT-17) | 1 px Ink outside ring on the Active dot (14.11:1 on Peach) + `aria-current="step"` + expanded description | ACCESSIBILITY_SPECIFICATION §10; COMPONENT_SPECIFICATION E.3 | Workflow step `14:210` Active (`14:203`), 7 instances | Figma read-back (stroke 1 px OUTSIDE on 7/7 instances); `exports/P96-workflow-step-active-ring.png`; browser AT-17 | Token note on `color/orange/500` |
| AX-07 | P2 | 9.5 | **Closed at design level** (MC-07 approved and applied 2026-12-09); browser verification open | `aria-current="location"` + 2 px Ink Active indicator (16.64:1 on White, the only nav background) | INTERACTION_SPECIFICATION INT-NAV-07; ACCESSIBILITY_SPECIFICATION §5.3 | Nav item `7:88` Active (`7:82` bound to `text/primary`); instance `92:566` | Figma read-back; `exports/P95-final-nav-item-active-ink.png`; browser AT-11 | — |
| AX-08 | P3 | 9.2 | **Closed** (approved 2026-12-08, subject to the contrast verification, done in 9.3) | Superseded by the stricter **≥ 4.75:1 safety-margin rule**: `text/muted` only on White, Raised and Mist; `text/secondary` on surface-alt and Peach. The 14 px floor is a legibility rule, not a WCAG exemption | DESIGN_SYSTEM §15.2 | `color/text/muted` description | Unrounded computation 4.504810:1; Figma scan: 0 live muted texts on surface-alt or Peach | DESIGN_SYSTEM §15.2 safety-margin table |
| AX-09 | P3 | 9.6 | **Closed at specification level** (approved 2026-12-09, Phase 9.6) | Inline exemption (2.5.8) documented; ≥ 8 px from the button | ACCESSIBILITY_SPECIFICATION §13 | — | Figma measurement 87 × 19; AT-30 | — |
| AX-10 | P1 | 9.3 (closure) → 9.6 / 9.9 | **Closed at design level** (Decision 01 of the 9.3 approval, applied at the 9.3 closure; status corrected in the 9.6 reconciliation, §8.5); browser verification open (B-11 / AT-15) | Decision 01: persistent underline on the inline Privacy notice link, light and dark, every form context and state. Hover = colour shift (underline kept); focus = Focus/Ring / Focus/Ring on dark | COMPONENT_SPECIFICATION §C.2, §13 CL-1 | `8:329` (32 variants, so all 20 instances); `7:68` description; board cells | Figma read-back `textDecoration = UNDERLINE` on 32/32 variants; contrast computed on the actual backgrounds (accent 7.53 on white, 6.39 on Peach; inverse-muted 10.09 on Ink) | `exports/P93-final-waitlist-form-states.png`, `P93-final-desktop-S01-hero-microline.png`. **Browser-level** (rendered underline, 200 % zoom, forced colours) is still required in 9.6 / 9.9 |
| AX-11 | P3 | 9.6 (new) | **Closed at design and specification level** (AD-01 approved and applied 2026-12-09: Menu panel `56:368`); browser verification open (AT-11, AT-50) | Menu-panel rows have no designed current-section state; proposed `aria-current="location"` + 2 px Ink bar under the label | ACCESSIBILITY_SPECIFICATION §2, §18 | Menu panel `56:368` (unchanged) | AT-11 | — |
| AX-12 | **P1** | 9.6 (new) | **Closed at specification level** (approved; architecture revised at the 9.6 closure, correction 2.1); **functional verification required** (AT-28, AT-43 – AT-48) | No-JS native submit would have sent `?email=…` (input had `name="email"`), violating D9-08. Now: no `name`, no `action`/`method`, JS adds `novalidate`, empty live regions at load, `<noscript>` note (AD-03) | ACCESSIBILITY_SPECIFICATION §11.6; COMPONENT_SPECIFICATION D.1, §3.D.2 snippet | — | Specification review; browser AT-28 (JS on and off) | Related PC-02 |
| AX-13 | P2 | 9.6 (new) | **Closed at specification level** (AD-02 approved 2026-12-09; 480 px initial threshold); browser verification open (AT-10, AT-33, AT-51) | Sticky 72 px header obscures focus and content at 400 % zoom and on landscape phones; proposed non-sticky below 480 px viewport height | ACCESSIBILITY_SPECIFICATION §12.4 | — (no visual change at reference sizes) | AT-10, AT-33 | — |
| AX-14 | P3 | 9.6 (new) | **Closed at specification level** (AD-05 approved 2026-12-09; logo and desktop skip link 44 × 44); browser verification open (AT-30, AT-51) | Desktop "Skip the walkthrough" 130 × 19 passes 2.5.8 only via spacing; 44 px hit area via padding | ACCESSIBILITY_SPECIFICATION §13 | — | Figma measurement; AT-30 | — |
| AX-15 | P2 | 9.6 (new) → 9.7 | **Partial**: functional verification required (9.7 closure 2.1). HTML text is a prerequisite, not evidence. 9.7 closure review in ACCESSIBILITY_SPECIFICATION §9.1; accessible-name amendments proposed (HD-04). Open tests: AT-21, AT-33, AT-34, AT-35 | PV images of text don't respond to text-only resize or spacing; key figures must be in the alt text; HTML PVs use `rem` and wrap | ACCESSIBILITY_SPECIFICATION §9, §12.3 | — | AT-21, AT-34 | D9-02 |
| DC-01 | P2 | 9.3 | **Closed** (approved 2026-12-09) | Feb 28 → Feb 24 | PRODUCT_VISUALS.md | `47:1004`, `55:2360` (+ instances) | See §8.1 | §8.1 |
| DC-02 | P2 | 9.3 | **Closed** (approved 2026-12-09) | Curly apostrophes | WEBSITE_COPY | `8:329` | See §8.1 | §8.1 |
| DC-03 | P3 | 9.3 | **Closed** (approved 2026-12-09) | "Next up" label | DESIGN_SYSTEM §16 C-26 | `55:2359` | See §8.1 | §8.1 |
| DC-04 | P3 | 9.8 | **Closed at documentation level** (9.8 approved 2026-12-09, D9-15; documentation level: recorded as intended in PRODUCT_VISUALS §8 and DEVELOPER_HANDOFF §8; no change to data) | Record as intended | Handoff | — | — | — |
| DC-05 | P3 | 9.7 (new) | **Closed at design level** (AS-06 approved and applied 2026-12-09: 15 nodes on page 05 → `border/subtle`; references replaced, old ones kept in `exports/references/history/`) | S05 "Planned note · contracts" connector: desktop `border/subtle` (`49:610`), tablet `thread/line` Orange (`60:636`), none on mobile. Orange can imply contracts (P1, planned) are in the first-release flow. Recommended: tablet → `border/subtle` | ASSET_SPECIFICATION §3.3 DE-07, §18.1 | `60:636` (not changed) | Variable-binding read-back | — |
| CP-01 | P1 | 9.3 → **9.2** | **Closed** (approved 2026-12-08) | D9-06 Logo component (brought forward by the 9.2 brief §4.6) | DESIGN_SYSTEM §15.7 | `82:8` (`7:96`, `82:5`); cover `21:300` | 12 + 2 instances linked; screenshot | `exports/P92-logo-component-set.png`. SVG exports in 9.7. |
| CP-02 | P2 | 9.3 | **Closed** (approved 2026-12-09) | Deprecated and excluded from the handoff | DESIGN_SYSTEM §16 C-28; COMPONENT_SPECIFICATION §E.6 | `14:188` | See §8.1 | §8.1 |
| CP-03 | P2 | 9.3 | **Closed** (approved 2026-12-09) | Documented as a pattern (role-style swap); no breakpoint variants | COMPONENT_SPECIFICATION §E.2 | `8:45` description | See §8.1 | §8.1 |
| CP-04 | P3 | 9.3 | **Closed** (approved 2026-12-09) | Pressed variants bound to the pressed tokens | DESIGN_SYSTEM §16 C-19 | Button `7:46` | See §8.1 | §8.1 |
| IX-01 | P2 | 9.5 | **Closed at specification level** (approved 2026-12-09); browser verification open (AT-11) | Scroll-spy: activation line 88 px + 40 % of the remaining viewport; tracks 4 sections; none current in S01–S04 / S09–S10; mirrored in the menu panel | INTERACTION_SPECIFICATION INT-NAV-07 | — | Specification review; browser AT-11 | — |
| IX-02 | P3 | 9.5 | **Closed at specification level** (approved 2026-12-09); browser verification open (AT-06) | Anchor map: `#top`, `#main`, `#how-it-works`, `#features`, `#scope`, `#faq`, `#waitlist`; offset 88; focus to target heading | INTERACTION_SPECIFICATION §4, INT-NAV-06 | — | Specification review; browser AT-06 | — |
| PC-01 | P1 | 9.8 | **Closed at design and copy level** (HD-01 conditionally approved 2026-12-09, D9-15; design and copy level: Figma `156:2095` / `156:2164`, WEBSITE_COPY §Phase 9.8; ⚑ hosting-dependent statements flagged). Route not built; AT-29 open | Concept privacy-notice page | Handoff, WEBSITE_COPY | Possibly a page frame (to be scoped) | — | — |
| PC-02 | P1 | 9.8 | **Closed at specification level** (9.8 approved 2026-12-09, D9-15; specification level: fail-safe architecture ACCESSIBILITY_SPECIFICATION §11.6 + DEVELOPER_HANDOFF §13). **Functional verification required** (AT-28, AT-43 – AT-49), as for AX-12 | Simulated submission, no data | Handoff | — | — | — |
| PC-03 | P2 | 9.7 | **Closed at asset level** (9.8 approved 2026-12-09, D9-15; asset level: favicon SVG / ICO, Apple icon and social image exported; theme colour `#FFFFFF` specified; AS-02 – AS-04 approved). `<head>` integration untested | Favicon, social image, theme colour | ASSET_SPECIFICATION §6; ASSET_MANIFEST BR-03 – BR-05 | — | — | — |
| PC-04 | P2 | 9.7 | **Closed at specification level** (approved 2026-12-09, D9-14; manifest regenerated after the closure) | Export list per D9-02 | ASSET_SPECIFICATION; ASSET_MANIFEST.json (61 items) | Export settings on 49 nodes | Manifest generated from the files on disk (sizes + SHA-256) | `assets/`, `exports/references/` |

**P1 summary (12, including AX-10), after the 9.3 closure**
- Closed: 5 (TK-01, TK-02, CP-01, AX-02, AX-03).
- Resolved at design level: 1 (AX-10).
- Partial: 3 (RS-01, RS-02, AX-01).
- Open: 3 (AX-04, PC-01, PC-02).

**All 34 tracked findings by status, after the 9.3 closure** (33 original + AX-10; the 9.4 changes are in §8.2):
- Closed: 16.
- Resolved at design level – pending approval: 1 (AX-10).
- Partial: 4.
- Open: 13.

**After Phase 9.4 (pending approval): 37 tracked** (+ RS-06, RS-07, RS-08)

P1 (13):
- Closed: 5.
- Resolved at design level: 3 (AX-10, RS-01, RS-02).
- Partial: 1 (AX-01).
- Open: 4 (AX-04, PC-01, PC-02, and RS-06, which needs a decision).

All 37 findings:
- Closed: 16.
- Resolved at design level – pending approval: 6 (AX-10, RS-01, RS-02, RS-03, RS-05, RS-07).
- Partial: 2.
- Open: 13, including RS-06 and RS-08, which need a decision.

**After the Phase 9.4 closure (approved 2026-12-09): 37 tracked**

P1 (13):
- Closed: 5.
- Closed at design level (browser verification open): 3 (RS-01, RS-02, RS-06).
- Resolved at design level – pending approval: 1 (AX-10).
- Partial: 1 (AX-01).
- Open: 3 (AX-04, PC-01, PC-02).

All 37 findings:
- Closed: 16.
- Closed at design level: 7 (RS-01, RS-02, RS-03, RS-05, RS-06, RS-07, RS-08).
- Resolved at design level – pending approval: 1 (AX-10).
- Partial: 2.
- Open: 11.

**After Phase 9.5 (pending approval): 37 tracked.** P1 counts are unchanged.
- Closed: 16.
- Closed at design level: 7.
- Resolved at design or specification level – pending approval: 4 (AX-10, IX-01, IX-02, AX-07; AX-07 also needs decision MC-07).
- Partial: 2.
- Open: 8 (AX-06 now has specification input from 9.5).

**After the Phase 9.5 closure (approved 2026-12-09): 37 tracked**
- Closed: 16.
- Closed at design or specification level (browser verification open): 10 (RS-01, RS-02, RS-03, RS-05, RS-06, RS-07, RS-08, AX-07, IX-01, IX-02).
- Resolved at design level – pending approval: 1 (AX-10).
- Partial: 2 (TK-05, AX-01).
- Open: 8.

**After Phase 9.6 (pending approval): 42 tracked** (+ AX-11 to AX-15)

P1 (14, + AX-12):
- Closed: 5.
- Closed at design level: 3 (RS-01, RS-02, RS-06).
- Resolved at design or specification level – pending approval: 3 (AX-10, AX-01, AX-12).
- Partial: 1 (AX-04).
- Open: 2 (PC-01, PC-02; scheduled for 9.8).

All 42 findings:
- Closed: 16.
- Closed at design or specification level: 10.
- Resolved at design or specification level – pending approval: 6 (AX-10, AX-01, AX-06, AX-09, AX-12, AX-14).
- Partial: 3 (TK-05, AX-04, AX-15).
- Open: 7 (AX-11 and AX-13 need decisions AD-01 / AD-02; DC-04; PC-01 to PC-04).

**No finding is closed at browser level.** Browser verification for all accessibility findings is tracked in ACCESSIBILITY_SPECIFICATION §16 (AT-01 to AT-51).

All P1 findings must be closed before the final handoff.

**Open item O-1 (from D9-08): resolved.** The approved O-01 copy was applied in 9.3 ("You're all set." / "You've completed the FlowDesk waitlist demo. No email address has been submitted or stored."). Original note: The approved success copy ("You're on the list." / "We've saved your place on the early-access list.") implies a real list, so it conflicts with D9-08. Replacement wording for the demonstration needs drafting and approval. It is proposed in 9.3 with AX-05 and is not changed yet.

**Open item O-2 (from D9-07 and D9-08): resolved.** The approved O-02 microline was applied in 9.3, and FAQ 9 was aligned with it. The hero microline needed no change. Original note: The S09 / dark-form microline "We'll only use your email for FlowDesk early-access updates." describes an email use that the demonstration doesn't perform. It needs review together with O-1. The S01 microline ("In development, with no launch date yet.") is unaffected.

### 8.1 Phase 9.3 resolutions and evidence

| ID | Resolution | Figma | Docs | Verification method | Verification result | Dependencies |
|---|---|---|---|---|---|---|
| AX-02 | **Skip link** component: visually hidden at rest (clip pattern), shown on focus at top 12 / left = page margin above the sticky bar. Target `<main id="main" tabindex="-1">`; `scroll-margin-top` = `layout/anchor-offset` | `90:898` (new); `8:421` description | COMPONENT_SPECIFICATION §B.1 | Component read-back; review-board screenshot | 158 × 48 pill, `bg/inverse`, Label/Button, Focus/Ring. `exports/P93-navigation-states.png` | 9.6 keyboard pass; 9.9 implementation check |
| AX-03 | Hover and focus-visible states on every interactive component: FAQ, menu trigger and close, nav links, buttons, text and privacy links, footer links, the input and the form | `14:230` (6 variants), `7:105` (6), `7:46` (10), `7:68`, `7:88`, `14:330`, `8:61`, `8:329` | COMPONENT_SPECIFICATION §5 state matrix | Variant inventory script; screenshots | All present. FAQ focus ring fixed so it renders (C-33). `exports/P93-faq-states.png`, `exports/P93-button-link-states.png` | Timing and easing in 9.5 |
| AX-05 | Waitlist form states: Default, Focus, Populated (= Valid), Error empty, Error invalid, Submitting, Success, Submission error, Retry. Errors pair an icon and text; the field border is 1.5 px `status/error/fg` | `8:329`: 36 variants (Inline / Stacked × Light / Dark × 9) | COMPONENT_SPECIFICATION §D; WEBSITE_COPY form states | Text read-back of every variant | All 9 states × 4 combinations present; copy matches WEBSITE_COPY. `exports/P93-waitlist-form-states.png` | PC-02 (9.8 handoff of the simulated logic) |
| RS-04 | The badge hugs its label; in code `max-width: 100%` and wrapping below 360 px | `14:156` | COMPONENT_SPECIFICATION §E.1 | Component read-back | Hug sizing confirmed (333 at the current label) | 320 check in 9.4 |
| DC-01 | "Added Feb 24" | `47:1004`, `55:2360` | PRODUCT_VISUALS line 169 | Text scan of pages 02–05 | 12 occurrences of "Added Feb 24", 0 of "Added Feb 28" (archive excluded). `exports/P93-product-visuals-corrected.png` | — |
| DC-02 | Curly apostrophes in all shipped copy | `8:329` and instances | WEBSITE_COPY | Regex scan for `[A-Za-z]'[A-Za-z]` | 0 straight apostrophes on pages 02–05 | — |
| DC-03 | "Next up" | `55:2359` | DESIGN_SYSTEM §16 C-26 | Text scan | 3 occurrences of "Next up", 0 of "Next 7 days" | — |
| CP-02 | Deprecated; 0 instances; excluded from the handoff | `14:188` renamed | COMPONENT_SPECIFICATION §E.6 | Instance count | 0 instances | — |
| CP-03 | Documented pattern: swap Heading/Section/{Desktop,Tablet,Mobile}; the semantic level is set in code | `8:45` description | COMPONENT_SPECIFICATION §E.2 | Description read-back | Done | 9.6 heading outline |
| CP-04 | Pressed variants (Primary and Secondary) bound to `interactive/*-pressed`, plus `translateY(1px)` in code | `7:46` | COMPONENT_SPECIFICATION §C.1 | Binding read-back | Bound. `exports/P93-button-link-states.png` | 9.5 motion |

**Cross-checks (2026-12-09, pages 02–05; archive page 99 excluded)**
- Instances: 0 broken or missing main components.
- Text styles: 0 references to missing text styles.
- Copy:
  - 0 occurrences of the superseded success copy or microline in the design. The three spec annotations that still quoted them were updated (C-32).
  - 42 occurrences of the demo microline (component variants, instances and nested).
  - 9 "You're all set." success headings.
  - The FAQ 9 answer was read through component properties on all 3 instances and is correct.
- Frame heights: desktop **8891** (+19 from the O-02 microline wrap), tablet 10671, mobile 12579. Section `22:782`: 9131.

**Phase 9.3 closure corrections (2026-12-09).** The approval's Decisions 01–07 were applied:
- AX-10 underline
- submission-error copy
- "Try again" and the edit-clears-error behaviour
- FAQ 1 and FAQ 9 answers
- the demo microline in every form context

The 4 duplicate Retry variants were merged into Submission error: 36 → 32 variants, with no instance affected. Frame heights are now:
- Desktop 8936: S01 739, keeping the approved 48 px gap above the dashboard; S08 1002.
- Tablet 10716.
- Mobile 12623.

Re-verified on pages 02–05:
- 0 broken instances, 0 detached instances, 0 missing styles.
- 0 old microline, error or FAQ copy left.

Evidence: COMPONENT_SPECIFICATION.md §13; `exports/P93-final-*.png`.


### 8.2 Phase 9.4 resolutions and evidence (2026-12-09, pending approval)

**Verification level.** All results below are **design-level** (Figma):
- re-flowed verification frames;
- a scripted bounding-box audit;
- property read-back;
- visual review of exports.

**None is browser-level.** Browser checks B-01 to B-12 are deferred to 9.6 (RESPONSIVE_SPECIFICATION §20).

| ID | Severity | Resolution | Components / frames | Docs | Verification method | Result | Dependencies |
|---|---|---|---|---|---|---|---|
| RS-01 | P1 | Global breakpoints confirmed (768 / 1024 / 1440); component thresholds listed separately; three boundaries compared | Board `107:3184`; pairs `116:17957`, `116:18303`, `116:18655` | RESPONSIVE_SPECIFICATION §1, §5 | Side-by-side frames, audit, visual | 0 overflow, 0 non-PV clipping on both sides of every boundary; 1439 → 1440 delta < 0.7 px | Browser B-01 |
| RS-02 | P1 | Exact formulas for margin, container, columns, Display, Section and PV-01 crop; section rules for 1024–1439; nav stretch (D-01); equal-height S06 / S07 rows | Fluid frames `115:3163`, `115:13364`, `115:14445`, `115:4244`, `115:15526`, `115:16607`; nav constraint in `43:5`, `59:2082`, `62:3123` | RESPONSIVE_SPECIFICATION §4, §8, §21; DESIGN_SYSTEM §15.4, §15.8 | Endpoint computation; re-flow; audit | Endpoints exact (40 / 120; 60 / 84; 44 / 56); all fluid widths pass | RS-06 for stage scaling; browser B-02 |
| RS-03 | P2 | Narrow-mobile PV rules per PV (reflow first) | `55:2359`, `55:2361`, `55:2364`, `55:2365`, `55:2366`, `20:299`, `20:383` | RESPONSIVE_SPECIFICATION §10–11; PRODUCT_VISUALS | 320 / 360 / 375 frames; audit; visual review of the narrow-PV row `116:23902` | Essential content intact at 320. Two defects found by visual review and fixed (D-07: "$3,500" mid-number wrap; PV-08 header). 390 / 768 heights unchanged | Browser B-01 |
| RS-05 | P2 | Measure caps 720 / 660 / 720 | `14:230`, `14:317`, tablet heading groups in `59:2082` | RESPONSIVE_SPECIFICATION §3, §7 | Read-back at 768 / 820 / 1023 | Measure ≤ ≈ 75 characters at tablet and fluid widths; 768 unchanged (704) | Browser B-03 |
| RS-06 (new) | P1 | **Decision needed.** Options A / B / C | Board panel `124:23238`; fluid frames show option A | RESPONSIVE_SPECIFICATION §17 | Emulated scaling on clones; visual | Option A: all content visible at 1024 (`P94-bento-1024.png`); smallest product text 9.4 px effective | Approval; amends DESIGN_SYSTEM §4 rule if A or B |
| RS-07 (new) | P2 | Tablet S02 preview window FILL to the right edge (PV-01 left-anchored, fade full width); caption FILL + padding | `59:2082` + 820 / 1023 clones | RESPONSIVE_SPECIFICATION §8, §16 | Read-back + visual (`P94-1023-vs-1024.png`) | Caption centred (511.5 = page centre at 1023); dashboard edge at 916; 768 unchanged | — |
| RS-08 (new) | P2 | **Decision needed.** Sticky S05 only at height ≥ 760 (recommended) | Board panel `116:17942` | RESPONSIVE_SPECIFICATION §14, §17 | Calculation (stage 647 + top 112) | Common laptop viewports (1366 × 768, 1536 × 864) would get the sequential layout | Browser B-05 |

**Cross-checks after 9.4**
- Production frames are unchanged in size: desktop `43:5` 1440 × 8936, tablet `59:2082` 768 × 10716, mobile `62:3123` 390 × 12623.
- 0 broken and 0 detached instances.
- Page 99 (Phase 8 baseline) was not touched.

**Exports:** `exports/P94-*.png` (19 files; list in RESPONSIVE_SPECIFICATION §18).
**Phase 9.4 closure (2026-12-09).** Phase 9.4 was conditionally approved. Decisions D9-09 (RS-06 → Option C) and D9-10 (RS-08 → Option A) were then applied the same day. The §8.2 rows above are kept as the original evidence. The closure evidence is below.

| ID | Closure action | Frames / components | Verification method | Result (design level) | Browser-level |
|---|---|---|---|---|---|
| RS-06 | S05 and S06 in the six desktop-fluid frames were replaced by the verified tablet compositions (Tablet layout mode kept inside the section; desktop margin, section padding 128 / 64 and the fluid SemiBold heading applied; content block max 960, centred). The scaled sections were removed. The 1024 and 1439 boundary copies were refreshed | `115:3163`, `115:13364`, `115:14445`, `115:4244`, `115:15526`, `115:16607`; `129:25926`, `129:26104` | Scripted audit + minimum PV text-size scan + visual review | Minimum product text **12 px** at every fluid width. 0 overflow, 0 non-PV clipping. All values, statuses and actions visible (`P94-final-bento-1024.png`, `P94-final-walkthrough-1024.png`, `P94-final-1280-full.png`, `P94-final-1366-full.png`, `P94-final-1439-vs-1440.png`). Page heights 11042–11248 | B-01 (real widths) |
| RS-08 | Rule specified: sticky only at `(min-width:1440px) and (min-height:760px)`; stacked takes precedence; width × height matrix; resize, zoom and orientation re-evaluation | Board panel `116:17942` | Specification review | Documented (RESPONSIVE_SPECIFICATION §14; INTERACTION_SPECIFICATION IX-S05) | **B-05 required.** Figma cannot show viewport height or sticky |
| D-06 | Resolved by composition (RS-06 C) | as RS-06 | as RS-06 | No cropping of essential content at 1024–1439 | B-01 |

Production frames are unchanged: `43:5` 1440 × 8936, `59:2082` 768 × 10716, `62:3123` 390 × 12623. Page 99 was not touched.

The superseded option-A exports (`P94-walkthrough-1024`, `P94-bento-1024`, `P94-1280-full`, `P94-1366-full`) are kept as evidence of the review.

### 8.3 Phase 9.5 resolutions (2026-12-09; approved at the 9.5 closure, see §8.4)

These are **specification-level** resolutions in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md). Nothing was prototyped in Figma or implemented in a browser.

| ID | Resolution | Where | Verification method | Result | Browser-level |
|---|---|---|---|---|---|
| IX-01 | Scroll-spy behaviour, threshold, tracked sections, menu mirroring, `aria-current="location"` | INT-NAV-07 | Specification review | Specified | V-05 (9.9) |
| IX-02 | Anchor map, offset 88, focus to target heading, hash handling | §4, INT-NAV-06 | Specification review | Specified | V-05 (9.9) |
| AX-07 | Programmatic state specified; the visual fix (Ink Active bar) needs decision MC-07 before the `7:88` variant changes | INT-NAV-07, §15 MC-07 | Contrast computed: Orange 2.60:1 on white (fails 3:1); Ink 16.64:1 | Pending decision | A-02 (9.6) |
| AX-06 (input) | S05 active step: dot ring, expanded description, `aria-current="step"` | INT-S05-05 | Specification review | Input to 9.6 | A-01, A-02 (9.6) |

Motion conflicts found while consolidating are listed in INTERACTION_SPECIFICATION §15 (MC-01 to MC-08) and need approval.

### 8.4 Phase 9.5 closure and Phase 9.6 resolutions (2026-12-09)

**9.5 closure (approved).** D9-11 and D9-12 applied. Figma: Nav item `7:88` Active indicator bound to `text/primary` (instance `92:566` inherits it). INTERACTION_SPECIFICATION updated (status approved; §3.1, INT-FORM-07, INT-FAQ-01/08, §15, V-11, V-12). COMPONENT_SPECIFICATION B.2 threshold 24 px.

**9.6 (pending approval).** Deliverable: [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md).

| ID | Resolution | Level | Evidence | Browser-level |
|---|---|---|---|---|
| AX-01 | Full semantic outline S00–S10, landmarks, success-heading levels | Specification | §3–4; board `139:2082` | AT-01, AT-02 |
| AX-03 (addition) | Forced-colours focus fallback (transparent outline) | Specification | §7.1 | AT-09 |
| AX-04 | Per-PV accessible treatment; format left to 9.7 | Specification (partial) | §9 | AT-20, AT-21 |
| AX-06 | Ink ring on the Active dot; `aria-current="step"` | **Design** + specification | `14:210`; `exports/P96-workflow-step-active-ring.png` | AT-17 |
| AX-07 | Ink Active indicator (MC-07) | **Design** | `7:88`; `exports/P95-final-nav-item-active-ink.png` | AT-11 |
| AX-08 (confirmation) | PV text scan: 476 segments, min 4.90:1, 0 below 4.75 | Design-level evidence | §5.4 | AT-14 |
| AX-09 | Inline exemption documented | Specification | §13 | AT-30 |
| AX-11 – AX-15 | New findings (see tracker) | Specification; AX-11 / AX-13 need decisions | §2, §18 | See tracker |

Production frames unchanged (8936 / 10716 / 12623). Page 99 was not touched.

### 8.5 Phase 9.6 closure and tracker reconciliation (2026-12-09)

**Reconciliation method.** Every tracker row was parsed and counted by status; the counts were compared with the summaries in §8 and the 9.6 completion report.

| Question | Finding |
|---|---|
| Was **CP-01** reopened? | **No.** CP-01 (Logo component, P1) has been **Closed** since the 9.2 approval (2026-12-08) and is unchanged. The 9.6 report listed "PC-01 to PC-04" as open: those are the **PC** (privacy and production content) findings (privacy page, simulated submission, favicon / social image / theme colour, export list). The similar prefix caused the confusion; no ID or status was changed. |
| **AX-10** status | **Inconsistency corrected.** AX-10 showed "Resolved at design level – pending approval" although its fix was the user's own Decision 01 at the 9.3 approval and was applied at the 9.3 closure. It is now "Closed at design level"; browser verification (B-11 / AT-15) stays open. Severity (P1) and evidence are unchanged. |
| Other rows | All statuses match their phase approvals. No reopened findings. |

**9.6 closure (approved).** D9-13 applied.

| ID | Closure action | Level | Evidence | Browser-level |
|---|---|---|---|---|
| AX-11 | Menu panel `56:368`: row Nav items hug their label; current row = State=Active (Ink bar). Demo on review-board instance `92:617` | Design + specification | `exports/P96-final-menu-panel-current.png` | AT-11, AT-50 |
| AX-12 | Fail-safe form architecture (no `<form>`, inert until ready, shared button/Enter handler, CSP, no storage/analytics, notice) | Specification | ACCESSIBILITY_SPECIFICATION §11.6 | AT-28, AT-43 – AT-48 (**functional verification required**) |
| AX-13 | Non-sticky header below 480 px; offsets 16 | Specification | §12.4; RESPONSIVE_SPECIFICATION §21 | AT-10, AT-33, AT-51 |
| AX-14 | 44 × 44 hit areas via padding + negative margin | Specification | §13 | AT-30, AT-51 |
| AX-15 | Kept Partial; information classes defined for 9.7 | Specification (partial) | §2, §12.3 | AT-21, AT-34 |
| AX-05 / AX-12 (feedback) | Conditional error announcement route | Specification | §11.2 | AT-49 |

**Counts after the 9.6 closure: 42 tracked**
- Closed: 16.
- Closed at design or specification level (browser verification open): 18 (RS-01, RS-02, RS-03, RS-05, RS-06, RS-07, RS-08, AX-01, AX-06, AX-07, AX-09, AX-10, AX-11, AX-12, AX-13, AX-14, IX-01, IX-02).
- Partial: 3 (TK-05, AX-04, AX-15).
- Open: 5 (DC-04, PC-01, PC-02, PC-03, PC-04).

P1 (14): Closed 5 (TK-01, TK-02, AX-02, AX-03, CP-01); Closed at design or specification level 6 (RS-01, RS-02, RS-06, AX-01, AX-10, AX-12); Partial 1 (AX-04); Open 2 (PC-01, PC-02).

### 8.6 Phase 9.7 resolutions (2026-12-09, pending approval)

| Finding | Resolution | Level | Evidence |
|---|---|---|---|
| TK-05 | Hero thread exported (SVG master, hash match). Glows, fades, rails, dots, connectors and hairlines specified as CSS | Asset / specification | `assets/decorative/hero-thread-desktop.svg`; ASSET_SPECIFICATION §8 |
| AX-04 | PVs are inert HTML/CSS compositions with no interactive elements and one accessible name each | Specification | ASSET_SPECIFICATION §5.1, §12 |
| AX-15 | No images of text in production; information classified per PV. **Stays Partial** until verified (AT-21, AT-34) | Specification (partial) | ASSET_SPECIFICATION §4.4, §12 |
| PC-03 | Theme colour specified; favicon and social image need decisions | Open | ASSET_SPECIFICATION §6 |
| PC-04 | Asset specification + manifest | Specification | ASSET_MANIFEST.json |
| DC-05 (new) | Connector colour inconsistency recorded; not changed | Open (AS-06) | ASSET_SPECIFICATION §18.1 |
| TK-06 (new) | Icon stroke context map documented | Specification | ASSET_SPECIFICATION §7.3 |

Withdrawn during 9.7: a suspected unbound `#000000` connector fill (`60:636`) was a stored fallback colour behind a valid `color/thread/line` binding. It is not a finding; the real issue is DC-05. **[Corrected in §8.7: the connector did render black; see TK-07.]**

**Counts after Phase 9.7 (pending approval): 44 tracked** (+ DC-05, TK-06)
- Closed: 16.
- Closed at design or specification level (browser verification open): 19 (the 18 listed in §8.5 + TK-06).
- Resolved in 9.7 – pending approval: 3 (TK-05, AX-04, PC-04).
- Partial: 1 (AX-15).
- Open: 5 (DC-04, DC-05, PC-01, PC-02, PC-03).

P1 (14): Closed 5; Closed at design or specification level 6; Resolved in 9.7 – pending approval 1 (AX-04); Open 2 (PC-01, PC-02).

### 8.7 Phase 9.7 closure and Phase 9.8 reconciliation (2026-12-09)

**Method.** Every tracker row was parsed by script and compared with the 9.7 report (§8.6) and the earlier summaries (§8.3 – §8.5). IDs, severities, workstreams, evidence and decision records are preserved. No finding was renamed or reopened, and none was closed without the change named below.

| Finding | Sev | Status after 9.7 (§8.6) | Status now | Level reached | Still required |
|---|---|---|---|---|---|
| TK-05 | P2 | Resolved in 9.7 – pending | Closed at asset level | Asset | Browser visual comparison (D6) |
| TK-06 | P3 | Closed at spec level – pending | Closed at design + spec level | Design, specification | — (implementation follows §7.3) |
| TK-07 | P3 | — (new) | Closed at design level | Design | — |
| AX-04 | P1 | Resolved in 9.7 – pending | Closed at specification level | Specification | AT-20, AT-21 |
| AX-12 | P1 | Closed at specification level | **Unchanged** | Specification | **Functional verification**: AT-28, AT-43 – AT-49 |
| AX-15 | P2 | Partial | **Partial** (unchanged) | Specification (partial) | AT-21, AT-33, AT-34, AT-35; HD-04 decision |
| DC-04 | P3 | Open | Resolved in 9.8 – pending | Documentation | — |
| DC-05 | P3 | Open | Closed at design level | Design (+ references) | — |
| PC-01 | P1 | Open | Resolved in 9.8 – pending | Design, copy | Copy approval; route build; AT-29; ⚑ hosting review |
| PC-02 | P1 | Open | Resolved in 9.8 – pending | Specification | Functional verification (as AX-12) |
| PC-03 | P2 | Open | Resolved in 9.8 – pending | Asset | `<head>` integration check (D4 / D6) |
| PC-04 | P2 | Resolved in 9.7 – pending | Closed at specification level | Specification | — |
| All other rows | — | As in §8.5 | Unchanged | — | Browser tests as listed per row |

**Correction to §8.6.** The 9.7 report withdrew the "raw `#000000`" reading of connector `60:636` as a stored fallback with no effect. The before/after pixel comparison shows the connector **did render black**: the stale stored colour won over the binding. This is now recorded as TK-07 (with five more nodes) and corrected. DC-05's resolution is unaffected.

**Counts after the 9.7 closure and 9.8 (pending 9.8 approval): 45 tracked** (+ TK-07)
- Closed: 16.
- Closed at design, specification or asset level (browser verification open where tests are named): 24.
- Resolved in 9.8 – pending approval: 4 (DC-04, PC-01, PC-02, PC-03).
- Partial: 1 (AX-15).
- Open: 0.

P1 (14): Closed 5; Closed at a level 7 (RS-01, RS-02, RS-06, AX-01, AX-04, AX-10, AX-12); Resolved in 9.8 – pending 2 (PC-01, PC-02).

**No finding is browser-verified.** Every design-, specification- and asset-level closure that names an AT-, A-, B- or V- test still needs that test in development (IMPLEMENTATION_PLAN D6).

**Scheduling note (9.8, pending approval as HD-06).** Earlier rows and specs label browser tests "(9.9)" or "(9.6 / 9.9)". Browser tests need a built site, so under the proposed Phase 9.9 scope (IMPLEMENTATION_PLAN §0.1) these labels are read as **development phase D6**. No row's ID, severity, evidence or status is changed by this note.

**New decision IDs raised in 9.8 (pending):** ST-01 (stack), HD-01 privacy copy, HD-02 404 page, HD-03 repository initialisation, HD-04 PV accessible-name amendments, HD-05 z-index scale, HD-06 Phase 9.9 scope, MD-01 meta/social description wording, MD-02 production indexing. See DEVELOPER_HANDOFF §17.

### 8.8 Phase 9.9 final pre-development reconciliation (2026-12-09)

9.8 approved (D9-15). Status changes only; IDs, severities and evidence unchanged:

| ID | Was | Now | Level | Still required |
|---|---|---|---|---|
| DC-04 | Resolved in 9.8 – pending | Closed at documentation level | Documentation | — |
| PC-01 | Resolved in 9.8 – pending | Closed at design and copy level | Design, copy | Route build (D4); AT-29; ⚑ hosting review if ever deployed |
| PC-02 | Resolved in 9.8 – pending | Closed at specification level | Specification | **Functional verification** (AT-28, AT-43 – AT-49), as AX-12 |
| PC-03 | Resolved in 9.8 – pending | Closed at asset level | Asset | `<head>` integration (D0 / D4) |
| AX-15 | Partial | **Partial (unchanged)** | Specification | AT-20, AT-21, AT-33 – AT-35; HD-04 names now applied |

**Counts after 9.9: 45 tracked.** Closed 16 · Closed at design, specification, documentation or asset level 28 · Partial 1 (AX-15) · Open 0. P1 (14): Closed 5 · Closed at a level 9. **No finding is browser-verified;** browser tests now run incrementally in D0 – D5 and comprehensively in D6 (HD-06).

