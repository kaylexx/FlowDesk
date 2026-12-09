# FlowDesk — Accessibility Specification (Phase 9.6)

**Status:** **Approved 2026-12-09** (Phase 9.6), with closure decisions AD-01 to AD-05 and corrections 2.1–2.4 applied the same day (§18, §19). Functional conformance remains **unverified** until the website is implemented and tested (§16).

**Purpose:** this is the implementation-ready accessibility reference for the FlowDesk marketing homepage. The target is **WCAG 2.2 Level AA** [PRD §11].

**This document does not claim conformance.** Conformance can only be established by testing a functional website (§16). Three levels are kept apart throughout:

| Level | Meaning | Examples in this phase |
|---|---|---|
| **Documented** | A requirement written here, with acceptance criteria | Everything in §3–§15 |
| **Figma (design level)** | A correction applied to components or frames | Nav item `7:88` Active indicator → Ink (MC-07); Workflow step `14:210` Active dot ring (AX-06); Menu panel `56:368` current row (AD-01); annotation board `139:2082` (§17.3) |
| **Browser (functional)** | Verified on an implemented site with tools and assistive technology | **None yet.** All of §16 is pending |

**Single source of truth.** Each requirement has one authoritative home; other documents cross-reference it.

| Topic | Authoritative document |
|---|---|
| WCAG mapping, semantics, names, roles, states, keyboard, focus, contrast rules, targets, verification matrix | **This document** |
| Timing, easing, interaction behaviour, reduced-motion mechanics | INTERACTION_SPECIFICATION.md |
| Breakpoints, layout, reflow geometry | RESPONSIVE_SPECIFICATION.md |
| Tokens and colour values | DESIGN_SYSTEM.md §15, §18 |
| Component anatomy, variants, HTML snippets | COMPONENT_SPECIFICATION.md |
| Product-visual content and alt text | PRODUCT_VISUALS.md |
| Copy | WEBSITE_COPY.md |

**Tags:** [PRD] · [Approved] earlier decision · [Decision] made here within approved rules · [Recommendation] · [Gap] needs browser verification · [Needs approval] listed in §18.

## Contents
1. Objectives and conformance target
2. Audit findings (consolidated)
3. Semantic document structure
4. Heading hierarchy
5. Colour and contrast
6. Keyboard interaction
7. Focus management and visibility
8. Screen-reader semantics
9. Product-visual accessibility inventory
10. S05 walkthrough accessibility
11. Waitlist form accessibility
12. Responsive accessibility
13. Target sizes
14. Motion accessibility
15. Implementation guidance
16. Verification matrix
17. Known limitations and Figma record
18. Outstanding decisions
19. Change log

---

## 1. Objectives and conformance target

| # | Objective |
|---|---|
| O-1 | Meet **WCAG 2.2 Level AA** for the single-page homepage, the concept privacy-notice page (D9-07, scoped in 9.8), and every state of the demo waitlist form [PRD §11]. |
| O-2 | Every piece of meaningful content and every function is available to keyboard-only, screen-reader, magnification, voice-control and reduced-motion users, with or without JavaScript. |
| O-3 | Illustrative product visuals communicate their point accessibly. They never expose fictional controls as real ones [D9-02, PRD §12]. |
| O-4 | The demo form never transmits or stores an email address, in any mode, including without JavaScript [D9-08]. |
| O-5 | Keep the approved design. Accessibility corrections are minimal and listed (§17, §18). |

**Conformance scope:** WCAG 2.2 A and AA success criteria. AAA criteria are used as best practice only where noted (2.3.3, 2.4.13).

**Conformance claim:** none is made. A claim needs the full matrix in §16 executed on the implemented site, including manual and assistive-technology testing. Automated tools alone (axe-core, Lighthouse) are **not** sufficient evidence.

## 2. Audit findings (consolidated)

This section consolidates every accessibility-related finding from DESIGN_AUDIT.md.
- IDs, severities and history are preserved there.
- New findings found in 9.6 are **AX-11 to AX-15**.
- "Spec" = resolved at specification level; "Design" = corrected in Figma; "Browser" = still to be verified.
- Verification IDs refer to §16.

| ID | WCAG | Sev. | Affected | Existing resolution | Additional correction (9.6) | Status after 9.6 | Required behaviour · acceptance | Verify |
|---|---|---|---|---|---|---|---|---|
| AX-01 | 1.3.1, 2.4.6, 2.4.10 (AAA, n/a) | P1 | All sections | D9-03: one h1; section titles h2 (incl. S03, S09); feature titles h3 | Full outline S00–S10 (§4), landmarks (§3), success-message levels | **Closed at spec level** (approved); browser open | The heading list in §4 matches the DOM exactly; no skipped levels | AT-01, AT-02 |
| AX-02 | 2.4.1 | P1 | S00 | Skip link component `90:898` → `#main` (closed 9.3) | None | Closed (design); browser open | First Tab stop; moves focus to `main` | AT-05 |
| AX-03 | 2.4.7, 2.4.11 | P1 | All interactive components | Focus variants on every interactive component (closed 9.3) | **Forced-colours fallback:** a `box-shadow` ring disappears in forced-colours mode, so every `:focus-visible` also sets `outline: 2px solid transparent; outline-offset: 2px` (it becomes visible as a system colour) (§7.1) | Closed (design); spec addition; browser open | Focus visible in normal and forced-colours modes | AT-08, AT-09 |
| AX-04 | 1.1.1, 4.1.2, 2.1.1 | P1 | All PVs | D9-02 hybrid rendering; inert; alt text from PRODUCT_VISUALS | Per-PV strategy and treatment (§9); 9.7 format: HTML/CSS + inline SVG, inert, no interactive elements (ASSET_SPECIFICATION §4, §5.1, §12; AS-01) | **Closed at specification level** (AS-01 approved 2026-12-09, D9-14); browser tests AT-20 / AT-21 open | 0 focus stops inside PVs; one accessible name per visual | AT-20, AT-21 |
| AX-05 | 3.3.1, 3.3.3, 4.1.3 | P2 | Waitlist form | All D9-08 states (closed 9.3) | Live regions present at load (§11) | Closed (design); browser open | Each state announced once | AT-24–AT-27 |
| AX-06 | 1.4.1, 1.4.11, 4.1.2 | P2 | S05 active step | 9.5 spec input | **Applied in Figma:** 1 px Ink outside ring on the Active dot (`14:210`, 7 instances); `aria-current="step"`; expanded description | **Closed at design level** (approved); browser open | The active step is identifiable without colour; ring 14.11:1 on Peach | AT-17, AT-18 |
| AX-07 | 1.4.1, 1.4.11, 4.1.2 | P2 | Nav item `7:88` Active | MC-07 approved | **Applied in Figma:** Ink 2 px indicator (16.64:1 on White); `aria-current="location"` | **Design + spec resolved**; browser open | Exactly one current link at most; matches the visual | AT-11 |
| AX-08 | 1.4.3 | P3 | `text/muted` usage | ≥ 4.75:1 safety-margin rule (closed 9.2) | Rule confirmed for PV text: all 476 text segments in 20 PV components ≥ 4.90:1 (§5.4) | Closed | — | AT-14 |
| AX-09 | 2.5.8 | P3 | Inline Privacy link (19 px high) | Inline exemption noted | **Documented** here (§13): the inline exemption applies; ≥ 8 px from the button | **Closed at spec level** (approved) | — | AT-30 |
| AX-10 | 1.4.1 | P1 | Inline Privacy link | Persistent underline (design level, 9.3) | None | Resolved at design level; browser open (B-11) | Underline renders at 100 %–400 % zoom and in forced colours | AT-15 |
| RS-03 | 1.4.10 | P2 | Narrow PVs | Reflow first (closed at design level) | — | Design; browser open | No horizontal scroll at 320 | AT-31 |
| RS-06 | 1.4.4 (related), 1.4.10 | P1 | S05/S06 at 1024–1439 | D9-09: tablet compositions, 1:1, 12 px minimum | The 12 px minimum does **not** replace zoom support (§12.3) | Design; browser open | — | AT-31, AT-33 |
| RS-08 | 1.4.10, 2.4.11 | P2 | Sticky S05 at short heights | D9-10: stacked below 760 high | — | Design; browser open (B-05) | — | AT-19 |
| IX-01 | 1.3.1, 4.1.2 | P2 | Scroll-spy | INT-NAV-07 (9.5) | — | Spec; browser open | — | AT-11 |
| IX-02 | 2.4.1, 2.4.3 | P3 | Anchors | Anchor map (9.5) | Focus to the target heading | Spec; browser open | — | AT-06 |
| **AX-11** (new) | 1.3.1, 1.4.1, 4.1.2 | P3 | Menu panel `56:368` | — | The panel rows had **no designed current-section state**, although INT-NAV-07 mirrors scroll-spy into the panel. **AD-01 applied:** the current row's Nav item uses State=Active (2 px Ink bar, label width) + `aria-current="location"`; row nav items hug their label | **Closed at design and spec level** (AD-01); browser open | The current row is identifiable visually and programmatically | AT-11 |
| **AX-12** (new) | — (privacy, D9-08); 3.3.x | **P1** | Waitlist form, no-JS and init failure | — | COMPONENT_SPECIFICATION gave the input `name="email"`; a native submit would have put the email in the URL. Removing `name` alone is **not** a safeguard: a form without `action` still submits to the current URL (closure correction 2.1). **Revised (§11.6): fail-safe architecture with no `<form>` element in the served HTML**, so native submission is impossible; JS handlers own button and Enter; controls are `aria-disabled` until the handler initialises; CSP `form-action 'none'` and `connect-src 'none'` as defence in depth; no storage, analytics or telemetry; AD-03 notice | **Closed at spec level; functional verification required** | No path (button, Enter, repeated submit, JS off, init failure) transmits or stores the email | AT-28, AT-43 – AT-48 |
| **AX-13** (new) | 2.4.11, 1.4.10 | P2 | Sticky header (72 px) | — | At 400 % zoom on a 1280 × 720 window the viewport is 320 × 180 CSS px, and the sticky header would cover 40 % of it. **AD-02 applied:** non-sticky below 480 CSS px viewport height (initial threshold, subject to browser verification); anchor offset 16 there (§12.4) | **Closed at spec level** (AD-02); browser open | Focused elements are never hidden behind the header at any zoom | AT-10, AT-33 |
| **AX-14** (new) | 2.5.8 | P3 | Desktop "Skip the walkthrough" link (130 × 19); logo link (122 × 29) | — | **AD-05 applied:** both get ≥ 44 × 44 hit areas via padding offset by equal negative margin (no layout shift, no visual change, no overlap) (§13) | **Closed at spec level** (AD-05); browser open | Hit areas ≥ 44 × 44; layout identical | AT-30 |
| **AX-15** (new) | 1.4.4, 1.4.5, 1.1.1 | P2 | PV text when rendered as an image | — | Raster or SVG images of text do not respond to text-only resizing or user text spacing. **Alt text alone is not a sufficient resolution** (closure correction 2.2). Each PV's information is classified (decorative, redundant illustrative, meaningful, essential financial, status, workflow) and real text is preferred where the visual is structured UI. Per-asset decisions: ASSET_SPECIFICATION §4.4, §12 (Phase 9.7): no images of text in production; PV text is real HTML text in `rem` | **Partial**: not resolved until the chosen implementation is verified | Key figures are available as text at every zoom and text size | AT-21, AT-34 |

Findings outside accessibility are not repeated here. PC-01 and PC-02 (privacy page, 9.8) are a dependency: the Privacy links must resolve before launch (AT-29).

## 3. Semantic document structure

### 3.1 Document level

| Item | Specification |
|---|---|
| Doctype and language | `<!doctype html>` · `<html lang="en">` [**AD-04 approved**: no region subtag unless a regional convention becomes an explicit requirement] |
| Title | `<title>FlowDesk: from first enquiry to final invoice</title>` (WEBSITE_COPY). The privacy page: `Privacy notice · FlowDesk` (9.8) |
| Viewport | `<meta name="viewport" content="width=device-width, initial-scale=1">`. **Never** `maximum-scale` or `user-scalable=no` (1.4.4) |
| Colour scheme | Light only. No `color-scheme: dark` claim |
| Scroll offset | `html{ scroll-padding-top: var(--fd-layout-anchor-offset) }` (88). Below 480 CSS px viewport height (header not sticky, AD-02): 16 |

### 3.2 Landmark and section skeleton

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>               <!-- first focusable -->
  <header class="fd-header">                                          <!-- banner -->
    <a href="#top" class="fd-logo" aria-label="FlowDesk, back to top">…wordmark (svg aria-hidden)…</a>
    <nav aria-label="Main">                                           <!-- one nav landmark for desktop list AND menu panel -->
      <button class="fd-menu-trigger" aria-expanded="false" aria-controls="site-menu">…</button>  <!-- < 1024 only -->
      <div id="site-menu">                                            <!-- inline list ≥ 1024; panel < 1024 -->
        <ul>
          <li><a href="#how-it-works">How it works</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#scope">What's included</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <a href="#waitlist" class="btn btn--secondary fd-cta--panel">Join the waitlist</a>   <!-- mobile panel only -->
      </div>
    </nav>
    <a href="#waitlist" class="btn btn--secondary fd-cta--bar">Join the waitlist</a>        <!-- ≥ 768 only -->
  </header>
  <main id="main" tabindex="-1">
    <section id="top" aria-labelledby="hero-h"> … S01 hero + S02 preview … </section>
    <section aria-labelledby="problem-h"> … S03 … </section>
    <section aria-labelledby="approach-h"> … S04 … </section>
    <section id="how-it-works" aria-labelledby="s05-h"> … S05 … </section>
    <section id="features" aria-labelledby="features-h"> … S06 … </section>
    <section id="scope" aria-labelledby="scope-h"> … S07 … </section>
    <section id="faq" aria-labelledby="faq-h"> … S08 … </section>
    <section id="waitlist" aria-labelledby="waitlist-h"> … S09 … </section>
  </main>
  <footer>                                                            <!-- contentinfo -->
    <nav aria-label="Footer"> … three link groups … </nav>
    <p>FlowDesk is a fictional product design concept. …</p>
  </footer>
</body>
```

**Rules**
- **One element per role at a time.**
  - The bar CTA and the panel CTA are separate elements. Each is removed with `display:none` outside its breakpoint, so only one is ever in the accessibility tree and the tab order.
  - The nav links exist once: the desktop inline list and the mobile panel are the **same** `<ul>` in `#site-menu`, restyled by breakpoint. Below 1024 with the menu closed, the panel is `hidden`, so there are never two sets of nav links in the accessibility tree.
- **Current-section semantics (AD-01).** Within the "Main" navigation, the link for the section under the scroll-spy line carries `aria-current="location"` (not `"page"`: these are in-page section links on a single-page site). Exactly 0 or 1 link carries it; JS removes the attribute (it does not set `"false"`) from every other link on each update. The Ink 2 px indicator is drawn from the same attribute (`a[aria-current="location"]`), so the visual and programmatic states cannot drift apart. Desktop links and menu rows are the same elements, so the semantics are identical at every breakpoint. The footer navigation never carries `aria-current`. Scroll-spy changes are **never** announced through a live region.
- **Landmarks:** banner, `navigation` "Main", `main`, `navigation` "Footer", `contentinfo`. Each `<section>` is named by its heading through `aria-labelledby`, so it becomes a region landmark. That gives 8 regions, all named, which is acceptable for a long single page.
- **Forms are not named,** so they are not exposed as additional landmarks.
- **`#top`** is on the hero section, so the logo link has a real target. **`#main`** is the skip target.
- **The S02 preview** is inside the hero section; it has no heading of its own (§4).

### 3.3 Anchor IDs (IX-02)

The IDs are `#top`, `#main`, `#how-it-works`, `#features`, `#scope`, `#faq` and `#waitlist` (INTERACTION_SPECIFICATION §4).
- IDs are unique.
- Duplicated component instances (two forms, two CTAs) use context-prefixed IDs (`hero-email`, `s09-email`).

## 4. Heading hierarchy

Visual text styles are **not** heading levels (DESIGN_SYSTEM §15.3). The levels below are semantic. The visual style column only shows what each heading looks like.

| Section | Level | Text (WEBSITE_COPY) | Visual style | Notes |
|---|---|---|---|---|
| S00 | — | No headings in the header | — | Skip link, logo, nav |
| S01 | **h1** | From first enquiry to final invoice. | Heading/Display | The only h1. The badge ("Early access · Built for independent freelancers") is a `<p>` **before** it; its dot is `aria-hidden` |
| S01 form success | h2 | You're all set. | (success style) | Inserted on success; `tabindex="-1"`; level follows context (hero → h2) |
| S02 | — | (no heading) | — | `<figure>` with `<figcaption>` "Illustrative concept. All data shown is fictional."; audience line `<p>` |
| S03 | **h2** | A proposal in one doc. Hours in a spreadsheet. Invoices in another app. And the only thing connecting them is you. | Heading/Section · Statement | Eyebrow "The problem" is a `<p>` before the h2 [Approved D9-03]. The long heading is accepted |
| S04 | **h2** | Enter it once. Use it all the way through. | Heading/Section | Eyebrow "The connected way" `<p>` |
| S04 | h3 ×3 | One record per client · Details carry forward · See what's due and owed | Heading/Feature | In a `<ul>` |
| S05 | **h2** | One thread, from enquiry to paid. | Heading/Section | `id="s05-h"` |
| S05 | h3 ×5 | Capture the enquiry · Send a proposal they can accept · Turn it into a project · Track your time · Invoice, then record what's paid | Heading/Feature | Inside the `<ol>`; "Step n of 5" is a `<p>` before each h3 |
| S06 | **h2** | The details that keep the business side honest. | Heading/Section | |
| S06 | h3 ×4 | See what needs you today · Fixed-price or hourly · Every proposal version, on record · Clients see only what you share | Heading/Feature | |
| S07 | **h2** | Everything from enquiry to invoice, in the first release. | Heading/Section | |
| S07 | h3 ×8 | Clients · Proposals · Projects and tasks · Time tracking · Invoices · Payment records · Dashboard · Workspace settings | Capability tile title | In a `<ul>` |
| S07 | h3 | Planned | (secondary label) | Followed by a `<ul>` of 3 items. "Not included" is a `<p>` with `<strong>` (one line, no heading) [Decision] |
| S08 | **h2** | Questions, answered. | Heading/Section | |
| S08 | h3 ×9 | The nine questions | Heading/Item/Large | Each h3 contains the disclosure `<button>` |
| S09 | **h2** | Bring the business side of your work together. | Heading/Display | Display style, h2 level [Approved D9-03] |
| S09 form success | h3 | You're all set. | (success style) | Level follows context (S09 → h3) |
| S10 | h2 ×3 | Product · Early access · Legal | Footer column title | Inside `<nav aria-label="Footer">`; each group is a `<ul>` |

**Outline check:** h1 → h2 (×8 in main) → h3. No level is skipped. Footer h2s sit after `main`.

## 5. Colour and contrast

### 5.1 Requirements

| Content | WCAG | Minimum | FlowDesk rule |
|---|---|---|---|
| Normal text | 1.4.3 | 4.5:1 | **≥ 4.75:1 unrounded** (approved safety margin, DESIGN_SYSTEM §15.2) |
| Large text (≥ 24 px, or ≥ 18.66 px bold) | 1.4.3 | 3:1 | Held to ≥ 4.75 as well. No FlowDesk heading relies on the large-text relaxation |
| UI component boundaries needed to identify a control; state indicators; meaningful graphics | 1.4.11 | 3:1 against adjacent colours | ≥ 3:1. Where a value is marginal, add a second cue |
| Decorative elements | — | none | Must be `aria-hidden` and never the only carrier of meaning |
| Focus indicators | 2.4.7 (AA), 2.4.13 (AAA, best practice) | Visible | 2 px Ink + 2 px White gap ≈ 2.4.13 |

### 5.2 Text pairs (approved tokens)

| Pair | Ratio | Result |
|---|---|---|
| `text/primary` Ink on White · Mist · Peach · surface-alt | 16.64 · 15.08 · 14.11 · 13.86 | Pass |
| `text/secondary` on White · Mist · surface-alt · Peach | 7.00 · 6.35 · 5.83 · 5.94 | Pass |
| `text/muted` on White · Mist | 5.41 · 4.90 | Pass (≥ 4.75) |
| `text/muted` on surface-alt · Peach | 4.50 · 4.59 | **Not permitted** (rule) |
| `text/accent` Deep Orange on White · Peach · Mist · surface-alt | 7.53 · 6.39 · 6.83 · 6.27 | Pass |
| `text/on-accent` Ink on Orange · Orange hover | 6.40 · 5.43 | Pass |
| White on Ink · `text/inverse-muted` on Ink | 16.64 · 10.09 | Pass |
| `status/error/fg` on White · Mist; `fg-inverse` on Ink | 6.57 · 5.96 · 8.24 | Pass |
| Status chips (fg on own tint): success · warning · error · info · neutral | 5.58 · 5.61 · 5.55 · 6.16 · 5.83 | Pass |
| Placeholder `text/muted` on the field (White) | 5.41 | Pass. Placeholder is never the label |
| White on Orange | 2.60 | **Forbidden** (never used) |
| Orange as text on light surfaces | 2.16–2.60 | **Forbidden** (never used) |

### 5.3 Non-text indicators and components

| Element | Foreground vs adjacent | Ratio | Role | Result |
|---|---|---|---|---|
| Field border `border/field` on White | #868D88 / #FFFFFF | 3.40 | Identifies the input | Pass |
| Field border on Mist · on surface-alt | | 3.08 · 2.83 | — | The field never sits directly on surface-alt; on Mist it is inside the White pill. Keep it that way (rule) |
| Error field border 1.5 px `status/error/fg` | on White | 6.57 | State + icon + text | Pass |
| **Nav Active indicator** 2 px Ink (MC-07) | on White (Top and Scrolled states; the only nav background, verified in Figma: nothing overlaps the 72 px nav zone in `43:5`, `59:2082`, `62:3123`) · on White panel | **16.64** | State indicator + `aria-current` | Pass |
| Nav Hover indicator `border/subtle` | on White | 1.33 | Hover feedback only (not a required state) | Acceptable (not relied on) |
| **S05 Active dot** Orange + 1 px Ink ring (AX-06) | ring on Peach card | **14.11** | State indicator + card + expanded text + `aria-current` | Pass |
| S05 Inactive dot outline `border/field` | on White | 3.40 | Step marker | Pass |
| S05 thread and connectors (Orange) | | 2.60 / 2.20 | Decorative | `aria-hidden`; never the only cue |
| Primary button fill Orange on White | | 2.60 | The **label** identifies the control (6.40); the fill boundary is not required by 1.4.11 | Pass (label) |
| Primary button on Ink (S09) | Orange vs Ink | 6.40 | | Pass |
| Secondary button Ink on White | | 16.64 | | Pass |
| Menu trigger `bg/surface` pill + Ink icon (1.75 px) | icon on Mist | 15.08 | The icon identifies the control | Pass |
| FAQ plus/close icon Ink | on White / Mist | 16.64 / 15.08 | State indicator (+ `aria-expanded`) | Pass |
| Focus ring Ink (outer) on White · White ring on Ink | | 16.64 · 16.64 | Focus | Pass |
| Focus ring around an Orange button | Ink ring beyond a 2 px White gap | 16.64 vs White gap; 6.40 vs Orange | | Pass |
| Status chip boundary | tint vs White | < 3 | The **word** carries the status | Pass (text) |
| Billable toggle (product illustration) | | n/a | Illustration; row text states billable / non-billable | n/a |
| Hairlines `border/subtle`, glows, badge dot, logo dot | | ≤ 2.6 | Decorative | n/a |

### 5.4 Product illustrations

**Product content is not exempt** from readability requirements just because it is illustrative.

**Figma scan (2026-12-09, read-only, design level).** The scan checked every visible text segment in the 20 PV components (PV-01, PV-01m, PV-03 to PV-11 in desktop and mobile versions) against its nearest opaque background.
- 476 segments were checked.
- The minimum is **4.90:1** (`text/muted` on Mist, PV-05).
- **0 segments are below 4.75:1.**
- Sizes: 12 px (223), 13 (131), 14 (98), 18–28 (24).

**Limit:** text over gradients or images was not present and was not evaluated. This is not browser evidence (AT-14).

The 12 px minimum (D9-09) is a legibility floor for illustrations. It does not replace zoom and text-resizing support (§12.3, AX-15).

### 5.5 Rules for implementation
- **Use tokens only.** No raw hex values in CSS.
- **`text/muted` never on surface-alt or Peach.**
- **No meaning by colour alone.** Status chips pair a word with colour; errors pair an icon, text and a border; the nav and S05 active states pair a shape with ARIA.
- **Forced colours** (`@media (forced-colors: active)`):
  - draw indicators (nav Active bar, S05 ring, error border) as **borders or outlines**, not backgrounds, so they map to system colours;
  - give buttons `border: 2px solid transparent` so their boundaries appear;
  - decorative glows and threads may disappear.

## 6. Keyboard interaction

| Component | Keys | Behaviour | Notes |
|---|---|---|---|
| Skip to content | Tab (first stop), Enter | Visible on focus; moves focus to `main` | INT-NAV-09 |
| Logo link | Enter | Scrolls to `#top`; focus moves to the h1 (`tabindex="-1"`) | |
| Desktop nav links (≥ 1024) | Tab / Shift+Tab, Enter | Native anchors; focus to the target section heading (INT-NAV-06) | No arrow-key menu pattern (these are links, not a menubar) |
| Bar CTA "Join the waitlist" | Enter | Goes to `#waitlist`; focus to the S09 email field | INT-NAV-08 |
| Menu trigger (< 1024) | Enter, Space | Toggles the panel; open → focus to the first panel link | `<button>` |
| Menu panel | Tab / Shift+Tab within bar + panel; **Esc** closes (focus → trigger) | Background `inert` while open | §7.4 |
| Hero / S09 form | Tab: field → button → Privacy link; Enter submits from the field or button | Validation on submit only | §11 |
| Privacy notice link | Enter | Navigates to the concept privacy page | |
| S05 CTA, "Skip the walkthrough" | Enter | Skip → `#features`, focus to the S06 heading | No other stops in S05 |
| PVs | — | **No tab stops** | AX-04 |
| FAQ question | Tab, Enter / Space | Toggles its answer | Each item is independent |
| S08 CTA | Enter | → `#waitlist` | |
| Footer links | Tab, Enter | Native | |
| Space / PageDown / arrows | | Native scrolling everywhere, including the S05 track | No scroll interception |

**Focus order = DOM order = reading order**, at every breakpoint (B-09). Visual reordering is not used: CSS `order` and grid placement never change the sequence of focusable elements.

**Full tab sequence (desktop):**
1. Skip link
2. Logo
3. Nav links ×4
4. Bar CTA
5. Hero field, button and Privacy link
6. S05 CTA, then "Skip the walkthrough"
7. FAQ questions ×9, then the S08 CTA
8. S09 field, button and Privacy link
9. Footer links ×6

**Mobile:** skip, logo, menu trigger, then the same order from step 5 (the bar CTA is absent; the panel CTA appears only when the menu is open).

**No keyboard trap:**
- The menu is escapable with Esc and the trigger.
- S05 never captures focus or scroll.
- Sticky positioning never removes focusable content from the sequence (2.1.2).

## 7. Focus management and visibility

### 7.1 Indicator

| Property | Value |
|---|---|
| Light surfaces | `Focus/Ring`: 2 px White gap + 2 px Ink (`box-shadow: 0 0 0 2px #FFF, 0 0 0 4px #18201C`) |
| Dark surfaces (S09 block, Ink pill) | `Focus/Ring on dark`: 2 px Ink gap + 2 px White |
| Thickness · offset | 2 px ring at a 2 px offset (via the gap) |
| Contrast | Ink ring vs White 16.64; vs Mist 15.08; White ring vs Ink 16.64 (≥ 3:1 against both adjacent colours) |
| Radius | Follows the component: pill `radius/full`, FAQ row 14, text and nav links 4 |
| Trigger | `:focus-visible` only; instant (never animated) |
| **Forced colours (AX-03 addition)** | Also set `outline: 2px solid transparent; outline-offset: 2px` on `:focus-visible`. In forced-colours mode the box-shadow is removed and the transparent outline renders in the system highlight colour |
| Never | `outline: none` without a replacement; hover-only styling; a focus style that relies on colour change alone |

### 7.2 Focus not obscured (2.4.11)
- **Sticky header (72 px):**
  - `scroll-padding-top: 88` on `html`, so keyboard-scrolled and anchored targets land below the bar.
  - Tabbing to an element under the bar scrolls it clear: browsers honour `scroll-padding` for focus scrolling [Gap: verify per browser, AT-10].
- **Short viewports and high zoom:** the header stops being sticky below 480 CSS px viewport height (AX-13, AD-02 approved); `scroll-padding-top` drops to 16 there.
- **S05 sticky column and stage:**
  - They contain no focusable elements.
  - The two S05 links sit above the track.
  - S06 content is never under the sticky elements, because sticky positioning releases at the section end.
- **Menu panel:**
  - It overlays the page only while open.
  - The page behind it is `inert`, so nothing focusable is hidden behind it.
- **Skip link:** while focused, it overlaps the bar on purpose. It is itself the focused element.

### 7.3 Focus moves (all user-initiated)

| Event | Focus goes to | Notes |
|---|---|---|
| Skip link | `main` (`tabindex="-1"`) | |
| Any in-page anchor | The target section's heading (`tabindex="-1"`, `preventScroll`) | INT-NAV-06 |
| "Join the waitlist" links | The S09 email field (or the S09 success heading if S09 already succeeded) | INT-NAV-08 |
| Menu open | First panel link | |
| Menu close (Esc, trigger, scrim) | Trigger | Closing via a link sends focus to that link's target |
| Menu auto-close at ≥ 1024 resize | Stays on the focused element if it is still visible; otherwise the first nav link | Never `<body>` |
| Form validation error | The field (already focused, or moved to it) | §11 |
| Simulated success | The success heading, when the delay ends (not after the crossfade) | MC-06 |
| Simulated submission error | Stays on the button (now "Try again"); the alert announces | |
| Page load with a hash | Native scroll; **no** forced focus | Avoids an unexpected focus change on load |

**No focus change on:** scroll-spy updates, S05 step changes, reveals, S03 fill, nav state change, resize, or mode switch (3.2.1, 3.2.2).

### 7.4 Mobile menu: modal treatment

While the menu is open it behaves as a modal overlay, without using the dialog pattern:
- **Background inert:** `inert` on `main` and `footer`, plus the bar CTA if present.
- **Contained focus:** focus is limited to the header (trigger, logo, panel). The **trigger stays reachable as the close control**, so no JS focus loop is needed. Tab past the last panel link leaves the document (browser UI); that is acceptable and not a trap.
- **Esc** closes from anywhere in the header.
- **Focus returns** to the trigger on close.
- **Scroll lock:** `overflow: hidden` on `html`, with the scrollbar gutter reserved.
- **Not `role="dialog"`:** it is a disclosure navigation (`aria-expanded` on the trigger). `aria-modal` is not used.
- **[Gap]:** verify that VoiceOver and NVDA virtual cursors do not reach inert content (AT-12).

No other component traps focus. The FAQ, the forms and S05 are non-modal.

## 8. Screen-reader semantics

Native HTML is preferred. ARIA is used only where it adds missing state or relationships.

| Element | Role · name | States and properties | Announced as (indicative) |
|---|---|---|---|
| Skip link | link "Skip to content" | — | "Skip to content, link" |
| Logo | link "FlowDesk, back to top" (the visible "FlowDesk" starts the name, 2.5.3) | — | |
| Nav links | link + visible text | `aria-current="location"` on the current section only; removed otherwise | "Features, current location, link" |
| Menu trigger | button "Open menu" / "Close menu" | `aria-expanded` false/true; `aria-controls="site-menu"` | "Open menu, button, collapsed" |
| Close control | The same button (no separate close button) | | |
| Panel links | The same `<a>` elements as the desktop links (one list) | `aria-current="location"` on the current one only (AD-01); visual = 2 px Ink bar under the label | Announced only when the user reaches the link |
| CTA links "Join the waitlist" | **link** (they navigate) styled as a button | — | Not `role="button"` |
| FAQ question | `<h3><button aria-expanded aria-controls>` | `aria-expanded` true/false | "Does FlowDesk process payments?, button, collapsed, heading level 3" |
| FAQ answer | `role="region"` + `aria-labelledby` the button | `hidden="until-found"` or `hidden` when collapsed | |
| Email input | textbox, name from `<label>` "Email address" | `aria-required="true"`; no `name`; `aria-invalid` only during an error; `aria-describedby` = error (first) + microline; `autocomplete="email"` | "Email address, required, edit text, This is a demo waitlist…" |
| Submit button | `<button type="button">` "Join the waitlist" → "Joining…" → "Try again" | `aria-disabled="true"` until the handler initialises (§11.6 F-2) and while submitting (keeps focus, unlike `disabled`) | Without JS: "Join the waitlist, button, unavailable" |
| Field error | `<p id>` text + `aria-hidden` icon | Always referenced by `aria-describedby`. Announced **either** by moving focus to the input (submit from the button) **or** through the validation live region (Enter in the already-focused input), never both (§11.2) | "Email address, invalid entry, Enter your email address." |
| Validation live region | `<div aria-live="assertive" aria-atomic="true" class="visually-hidden">`, present and empty at load | Used only when focus was already on the input | The error text once |
| No-JS / init notice | `<p>` (inside `<noscript>`, or revealed on init failure) | Plain text | Read in reading order |
| Submitting status | `role="status"` (polite), present and empty at load | Text "Joining the waitlist demo…" | Announced once |
| Submission error | `role="alert"`, present and empty at load | Text inserted on failure; removed on edit | Announced once |
| Success | Heading (h2 hero / h3 S09) `tabindex="-1"` + body `<p>` | Focus moves to the heading; the status region is cleared **first** (no double announcement) | "You're all set., heading level 2" |
| Retry | The same submit button relabelled | Its name change is not announced on its own (the alert covers it) | |
| S05 step list | `<ol>` | Sticky mode: `aria-current="step"` on the active `<li>` | |
| PVs | `role="img"` + `aria-label` or `<img alt>` | Subtree `inert` / `aria-hidden` | §9 |
| Decorative (thread, glows, badge dot, icons beside text) | `aria-hidden="true"` | | Silent |

**Avoid:**
- extra live regions;
- announcing scroll-spy, step changes, reveals or the S03 fill;
- `aria-label` on links that already have visible text, except the logo;
- `title` tooltips;
- `role="button"` on links.

## 9. Product-visual accessibility inventory

**General treatment (AX-04, D9-02).**
- Each PV is **one** non-interactive image unit with **one** accessible name: its PRODUCT_VISUALS alt text (R13: states the point, starts with "Illustrative", repeats the key figures).
- Fictional controls, inputs, tabs and menus inside are **never exposed**: no focus stops, no roles, no pointer cursor, no hover.
- The internal text is **not** exposed separately. This avoids reading dozens of fragments and fictional button names.
- A long description is **not required**. Each visual sits next to section copy that states the same capability, and the alt text carries the figures. All PVs are classed as **informative**; none is complex enough to need a separate data table, because none presents data the visitor must analyse.
- **Format decided in 9.7** (ASSET_SPECIFICATION §4, AS-01, approved 2026-12-09): every PV is an HTML/CSS composition with inline SVG icons, so the second pattern below applies. The first pattern is kept only for a future image-based asset (for example the social image). Accessible behaviour is identical for both:
  - `<img alt>`; or
  - `<div role="img" aria-label="…">` with an `inert` subtree.
- **Responsive variants** (desktop stage and mobile stage) share one alt text. Only the displayed variant is in the accessibility tree (`display:none` on the other).

| PV | Section | Purpose | Class | Treatment | Alt text (PRODUCT_VISUALS) | Nearby equivalent | Internal text / controls exposed? | Responsive notes |
|---|---|---|---|---|---|---|---|---|
| PV-01 / PV-01m | S02 | Show the connected dashboard at a glance | Informative | Single image unit inside `<figure>` + `<figcaption>` (the fiction disclosure stays visible text) | "Illustrative FlowDesk dashboard with fictional data: three active projects, the next deadline on March 20, and four outstanding invoices totalling $6,450, one of them overdue." | Hero sub-copy, S04 principle 3 | No | PV-01m on < 768; one alt |
| PV-02 | (S03) | Optional collage | Decorative | **Omitted** from the build (Phase 6B); if ever used: `alt=""` | — | Statement | — | — |
| PV-03 | S05 step 1 | Lead record | Informative | Image unit in the step's `<figure>` | "Illustrative client record for the fictional Fernhill Bakery, marked as a lead, with contact details and an option to create a proposal." | Step 1 text | No ("Create proposal", local tabs inert) | Desktop stage ≥ 1440 sticky; 350 mobile elsewhere |
| PV-04 | S05 step 2 | Accepted proposal with version and timestamp | Informative | Same | "Illustrative proposal for Fernhill Bakery totalling $4,800, accepted by the client on March 3 at 10:42 AM, with version 2 recorded." | Step 2 text | No | Same |
| PV-05 | S05 step 3 | Proposal → project carry-over | Informative | Same | "Illustrative project created from accepted proposal P-0014, carrying over the client, scope and hourly pricing of $80 an hour, with tasks on a board." | Step 3 text | No (view toggle, "Create project" inert) | Same |
| PV-06 | S05 step 4 | Timer and billable entries | Informative | Same | "Illustrative time tracker with a timer running on the Fernhill Bakery homepage design task, and entries marked billable or non-billable." | Step 4 text | No (timer stop, toggles, "Add entry" inert) | Same. The running timer is **static**: no ticking animation |
| PV-07 | S05 step 5 | Partial payment recorded | Informative | Same | "Illustrative invoice INV-0027 for $2,400, marked partially paid after a $1,200 payment was recorded, leaving a balance of $1,200." | Step 5 text ("never processes them") | No ("Record payment" inert) | Same |
| PV-08 | S06 card A | What needs attention | Informative | Image unit in the card | "Illustrative dashboard cards showing three upcoming deadlines and four outstanding invoices totalling $6,450, one overdue." | Card A text | No | Tablet composition 768–1439 (RS-06 C) |
| PV-09 | S06 card B | Fixed vs hourly; billed lock | Informative | Same | "Illustrative comparison of a fixed-price project at $3,500 and an hourly project at $80 an hour, with hourly time entries marked as billed on invoice INV-0027 or not yet billed." | Card B text | No ("Add 3 h…" inert) | 320: tiles wrap (C-48) |
| PV-10 | S06 card C | Version history and locked records | Informative | Same | "Illustrative history showing proposal P-0014 moving from version 1 to version 2 and being accepted, an invoice locked after it was issued, and a corrected payment with its original amount preserved." | Card C text | No | Same |
| PV-11 | S06 card D | Client's private view | Informative | Same | "Illustrative client view of proposal P-0016 from Arden Design for $2,880, opened through a private link, with options to accept or decline." | Card D text | No ("Accept proposal" / "Decline" inert) | Same |

**Alt-text length:** 104–224 characters. That is within reason for informative images; the alt text must not grow to list UI details. PV-10 (the longest) is acceptable because it covers three distinct records.

### 9.1 Closure review: image-like representation vs internal information (9.7 closure 2.1)

**Model.** Each PV is one `role="img"` unit with an accessible name; its internal text is hidden from assistive technology. The model was re-checked against the closure requirements:

| Requirement | How it is met | Residual risk / test |
|---|---|---|
| Meaningful information has an accessible equivalent | The accessible name states the visual's point and its key figures. Nearby section copy states the capability (§9 table, "Nearby equivalent"). Internal UI chrome (sidebar labels, fictional buttons, tabs) is redundant illustrative content and intentionally not exposed | Name coverage gaps below |
| Financial and workflow information is not lost | Checked per PV against the Figma text (9.7 closure). **Four approved names omit a figure the visual shows:** PV-05 ($80/h), PV-08 ($6,450 total), PV-09 ($3,500 fixed, $80/h), PV-11 ($2,880). Amendments **approved 2026-12-09 (HD-04, D9-15)** and applied to the §9 table; figures re-verified against the Figma components at 9.9 | AT-21 compares the shipped names with PRODUCT_VISUALS |
| Fictional controls stay non-interactive | `inert` subtree; no `button`/`a`/`input`; no `tabindex` (ASSET_SPECIFICATION §5.1) | AT-20 |
| No unnecessary focus stops | 0 inside PVs | AT-20, keyboard pass in D6 |
| No redundant announcements | One name per PV; inner text `aria-hidden`; desktop and mobile compositions share one name and only the displayed one is in the tree (`display: none`) | Screen-reader pass (NVDA, VoiceOver) in D6 |
| Responsive variants keep essential information | The mobile compositions crop only secondary rows (PRODUCT_VISUALS §7). The accessible name is identical for both, so assistive technology users get the same facts at every width | Visual check at 320 / 390 / 768 |
| Text-only resizing and zoom | HTML text in `rem` is the prerequisite, **not** evidence. Explicit tests: AT-21, AT-34 (text-only 200 %), AT-33 (400 % zoom), 1.4.12 text spacing (AT-35) | **AX-15 stays Partial** until these pass |

**Accessible-name amendments (HD-04, approved 2026-12-09; applied to §9 above).** Changes are in bold. Each stays within the 104–224 character range of §9. PV-08's total is the sum of the four amounts shown (the visual shows no total line).

| PV | Proposed name |
|---|---|
| PV-05 | "Illustrative project created from accepted proposal P-0014, carrying over the client, scope and hourly pricing **of $80 an hour**, with tasks on a board." |
| PV-08 | "Illustrative dashboard cards showing three upcoming deadlines and four outstanding invoices **totalling $6,450**, one overdue." |
| PV-09 | "Illustrative comparison of a fixed-price project **at $3,500** and an hourly project **at $80 an hour**, with hourly time entries marked as billed on invoice INV-0027 or not yet billed." |
| PV-11 | "Illustrative client view of proposal P-0016 from Arden Design **for $2,880**, opened through a private link, with options to accept or decline." |

All figures are verified against the Figma text: PV-08 balances 960 + 1,750 + 1,200 + 2,540 = 6,450.

**9.7 coordination:**
- Whichever format is chosen must keep the single accessible name.
- An HTML/CSS composition must be `inert` and `aria-hidden` inside, with `role="img"` on the wrapper.
- Text in an HTML/CSS composition uses `rem` (AX-15).
- SVGs with `<text>` must still be exposed as one image (`role="img"` + `<title>` or `aria-label` on the `<svg>`, internal `aria-hidden`).

## 10. S05 walkthrough accessibility

| Topic | Requirement |
|---|---|
| Structure | `<section id="how-it-works">` › h2 › intro › CTA link › "Skip the walkthrough" link › `<ol>` of 5 `<li>`. Each holds "Step n of 5", an h3 title, a description, and the `<figure>` (visual + caption). Step 2 also holds the planned-contracts note as text |
| Reading order | Identical in stacked and sticky mode: step 1 text → step 1 visual → … → step 5. The mode switch changes CSS only (INTERACTION_SPECIFICATION §7.1) |
| All steps available | Inactive steps in sticky mode stay in the accessibility tree. Descriptions collapse to height 0 with `overflow:hidden` (**not** `hidden` or `display:none`). Inactive visuals are at opacity 0 (**not** `visibility:hidden` or `aria-hidden`) |
| Active-step cues (AX-06) | `aria-current="step"`; the expanded description; the Peach card; the dot with an Ink ring (14.11:1). Colour is never the only cue. **Figma: applied to `14:210`** |
| Announcements | Step changes are **not** announced (no live region). Screen-reader users read the list in order; the visual stage is a sighted enhancement |
| Keyboard | Two stops only (CTA, Skip). Native keys scroll through the track. No trap; focus never moves on a step change |
| Skip | "Skip the walkthrough" is visible in every mode, before the list, and goes to `#features` with focus on the S06 h2 |
| Sticky stage | No focusable content; never overlaps S06; releases at the section end |
| Stacked layout | Default (no JS, reduced motion, < 1440 wide, or < 760 high). All descriptions visible; visuals inline |
| Reduced motion | Stacked (INTERACTION_SPECIFICATION §7.2) |
| No JS | Stacked |
| Zoom | At 200 % the CSS viewport halves (for example 1440 → 720 wide), so the page falls below 1440 and S05 is stacked automatically |
| Text size and spacing | The track is sized by content (INT-S05-01). Under WCAG text-spacing overrides (1.4.12), descriptions wrap and the stage never clips text. Sticky mode re-evaluates if the content no longer fits (ResizeObserver: if any step's content plus the stage exceeds the viewport, fall back to stacked) [Decision] |
| Short viewports | Stacked below 760 high (D9-10) |
| Duplication | One DOM. The hidden image variant uses `display:none`, so there are no duplicate announcements or focus stops |

## 11. Waitlist form accessibility

### 11.1 Label, purpose, required
- **Label:** visible `<label for>` "Email address" in all 4 contexts. The placeholder "you@example.com" is a hint only.
- **Input:** `type="email"`, `autocomplete="email"` (1.3.5), `aria-required="true"`.
  - **No `name` attribute** and no `<form>` owner (§11.6), so the value can never be serialised.
  - No native `required`: validation is done by the JS handler; native constraint UI would otherwise run on a control that cannot submit.
  - No `inputmode` (redundant with `type="email"`).
- **Required indication:** the form has one field, and the label and button make it obvious. No asterisk is needed [Decision]. `aria-required` exposes it programmatically.

### 11.2 Validation timing, association and announcement (revised at the 9.6 closure, correction 2.3)
- **On submit only** (button activation or Enter in the field). Not while typing, not on blur.
- **After a field error,** the error clears as soon as the value becomes valid (INT-FORM-06).
- **Messages:** empty "Enter your email address."; invalid "Enter an email address like name@example.com." (the example doubles as the suggestion, 3.3.3).
- **Programmatic association (always):**
  - `aria-invalid="true"` on the input while an error shows;
  - the visible error `<p id="…-error">` is **first** in the input's `aria-describedby`, so anyone who reaches the field later hears it;
  - the icon is `aria-hidden`; the 1.5 px error border is a second visual cue.
- **Announcement: one route per submission, chosen by where focus is.** Re-focusing an already-focused input is **not** relied on, because it does not reliably re-read a new description.

  | Focus when the user submits | Action | What is announced |
  |---|---|---|
  | On the **button** (click, Enter or Space on the button) | Move focus to the input | Label, invalid state and the error (via `aria-describedby`). **No** live message, so nothing is duplicated |
  | Already on the **input** (Enter in the field) | Focus is not moved | The error text is written to the form's **validation live region** (`aria-live="assertive"`, `aria-atomic="true"`, visually hidden, present and empty at load) |

- **Repeated identical error:** the live region is cleared, then refilled on the next animation frame (≈ 50 ms), so a second Enter with the same error is announced again. It is cleared again when the error clears.
- **The validation live region is separate** from the submission `role="alert"` and the `role="status"`. At most one of the three speaks per submission.
- [Gap] Real announcement order and timing in NVDA, JAWS, VoiceOver and TalkBack must be verified (AT-24, AT-49).

### 11.3 Submitting
- **Button:** label "Joining…" plus spinner; `aria-disabled="true"`. It stays focusable, and focus stays on it.
- **Field:** `readonly`.
- **Status:** `role="status"` text "Joining the waitlist demo…" (polite), once.
- **Duplicate submits:** ignored by a guard flag; Enter in the field follows the same guard.
- **Reduced motion:** a **static** loading glyph replaces the rotating spinner (D9-12 2.2). The text carries the meaning.
- **Delay:** 800 ms (`--fd-demo-submit-delay`).

### 11.4 Outcomes
- **Success:**
  - when the delay ends, the status region is cleared;
  - the form is replaced by the success heading and body;
  - focus moves to the heading (not dependent on the crossfade, MC-06).
  - The copy states that nothing was submitted or stored (O-01). No real registration is implied.
- **Submission error:**
  - `role="alert"` text "Something went wrong. Please try again." is inserted;
  - the email is kept;
  - the button reads "Try again";
  - focus stays on the button.
- **Retry:** returns to Submitting.
- **Edit after error:** the alert text is removed, the button reverts to "Join the waitlist", and nothing is announced (INT-FORM-12).

### 11.5 Live-region rules
- The three regions (`role="status"`, `role="alert"`, the validation region) exist **empty in the initial HTML**. Only their text changes. A region inserted together with its text, or revealed from `hidden`, is not announced reliably.
- At most one announcement per state change. Focus moves are never paired with a live message saying the same thing.

### 11.6 Fail-safe demonstration form (AX-12, revised at the 9.6 closure, correction 2.1)

**Principle: the served HTML cannot submit.** Removing `name` is not enough: a `<form>` without `action` still submits to the current URL, and a single-field form submits on Enter even without a submit button (implicit submission). So the served markup contains **no `<form>` element**.

| # | Safeguard | How |
|---|---|---|
| F-1 | No native submission path exists | Controls are wrapped in a `<div class="fd-form" data-state="static">`, not a `<form>`. With no form owner, a `type="button"` button and Enter in the field do nothing natively |
| F-2 | Controls are not operational until the handler is ready | The button ships as `<button type="button" aria-disabled="true">`. The form module attaches its `click` and `keydown` (Enter) handlers, **then** removes `aria-disabled` and sets `data-state="ready"`. Until then, activation is a no-op |
| F-3 | Button and Enter share one path | Both call the same `handleSubmit()`. It validates, runs the 800 ms simulation and shows the outcome. It never reads the value except for validation, and keeps it only in the DOM input |
| F-4 | No serialisation | No `name` on the input; no `FormData`, `URLSearchParams` or query-string building in the module |
| F-5 | No transmission | The module contains **no** `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, image-pixel or `location`/`history` writes that include the value. **No analytics or telemetry scripts on the page** [Decision]. Code review gate plus AT-46 |
| F-6 | No persistence | No `localStorage`, `sessionStorage`, `IndexedDB`, cookies or Cache API writes. Because nothing is natively submitted, browsers do not offer to save the entry as form history. The success and error states are DOM-only and reset on reload |
| F-7 | Defence in depth (server config) | HTTP header `Content-Security-Policy` including `form-action 'none'` (blocks any form submission, even if a `<form>` is ever added) and `connect-src 'none'` (blocks script network requests). Fonts and images are governed by `font-src` and `img-src 'self'`, so the static site is unaffected [Recommendation; verify with AT-46] |
| F-8 | JS disabled | `<noscript><p class="fd-form__notice">The demo waitlist needs JavaScript to run. Nothing you enter is submitted or stored.</p></noscript>` inside each form block, after the microline (AD-03). The button stays `aria-disabled` and inert |
| F-9 | JS enabled but the form module fails to initialise | The same notice copy exists as `<p class="fd-form__notice" data-fd-init-notice hidden>`. A tiny inline guard reveals it if `data-state` is not `ready` 2 s after `DOMContentLoaded` or if the module throws. The controls stay inert |
| F-10 | Approved states preserved | Validation, submitting, success, submission error, retry and editing-after-error behave exactly as INT-FORM-01 to INT-FORM-13 |

**Never add:** a `<form>` element, `action`, `method`, a `name` on the input, a backend endpoint, a third-party form service, or any listener that copies the value elsewhere.

**Notice styling:** `Body/Supporting`, `text/secondary` on light and `text/inverse-muted` on Ink, under the microline. It appears only without JS or after an init failure, so the approved layouts are unchanged.

### 11.7 Contexts
All 4 contexts behave identically (hero inline and stacked; S09 inline and stacked on Ink). The dark contexts use `Focus/Ring on dark` and `status/error/fg-inverse` (8.24:1). Each form has unique ids.

## 12. Responsive accessibility

| Topic | Requirement | Verify |
|---|---|---|
| Reflow 320 (1.4.10) | No horizontal page scrolling at 320 CSS px (equivalent to 1280 at 400 %). Product visuals reflow (D9-04). Only the decorative S02 bleed and non-essential crops are allowed | AT-31 |
| Zoom 200 % | Text and layout scale; no clipping, no overlap; the breakpoints change composition as for narrower windows | AT-32 |
| Zoom 400 % | 1280 → 320 CSS width: mobile layout; header non-sticky because height < 480 (AD-02) | AT-33 |
| Text size | Type tokens in `rem` (base 16 px) so the browser font-size setting scales text. Layout tokens may stay in px. Containers grow with content; no fixed heights on text containers (the S01 fixed height in Figma, CL-6, becomes `min-height` in code) | AT-34 |
| Text spacing (1.4.12) | With line height 1.5, paragraph spacing 2×, letter spacing 0.12 em and word spacing 0.16 em: no clipped or overlapping text (buttons, pills, chips, FAQ rows, nav, PV HTML text). Use `min-height`, not `height`; `overflow: visible` on text containers | AT-35 |
| Orientation (1.3.4) | No orientation lock. Landscape phones (for example 844 × 390): menu panel scrolls internally; header non-sticky (AX-13) | AT-36 |
| Touch and coarse pointer | Hover effects gated by `@media (hover:hover)`; nothing requires hover. Targets per §13 | AT-37 |
| Fine pointer | Pointer cancellation (2.5.2): actions fire on click (up-event), native | — |
| Short viewports | S05 stacked < 760 high; S08 intro not sticky < 400 high; header non-sticky < 480 high (AX-13) | AT-19, AT-10 |
| On-screen keyboard | Focused field scrolls into view above the keyboard (`scroll-margin-bottom`); the sticky header does not cover it; no `position:fixed` element covers the form | AT-38 |
| Horizontal overflow | `overflow-x: clip` on the decorative-bleed containers only, never on `body` (so content is never silently cut) | AT-31 |
| Focus across breakpoints | Same ring at every breakpoint; ring never clipped by `overflow` (keep a 4 px inset where clipping containers exist, for example the S02 window and the FAQ list) | AT-08 |

### 12.3 The 12 px rule versus zoom
The 12 px product-text minimum (D9-09) guarantees legibility at 100 %. It does **not** satisfy 1.4.4 or 1.4.10 on its own. Those are met by:
- page zoom scaling images and text together;
- real HTML text in `rem` for product visuals wherever practical (ASSET_SPECIFICATION §4, Phase 9.7);
- alt text carrying the key figures, which is **necessary but not sufficient** on its own (AX-15, correction 2.2).

### 12.4 Sticky header at short heights (AX-13, AD-02 approved)
```css
@media (max-height: 479.98px){   /* below 480 CSS px of viewport height */
  .fd-header{ position: relative; }
  html{ scroll-padding-top: 16px; }
}
```
- **Effect at 480 px or taller:** none, so the approved reference designs are unchanged.
- **Effect below 480 px** (high zoom, landscape phones): the bar scrolls away with the page. It is still reachable at the top and through the skip link.
- **Anchor offset:** `scroll-padding-top` 16 (no bar to clear). The JS that focuses anchor targets reads the computed value; it does not hard-code 88.
- **Focus not obscured:** with no sticky bar, nothing can cover focused content (2.4.11). The S05 sticky mode is already off below 760 high.
- **Navigation:** the scrolled-state fade (INT-NAV-02) is not applied while static. The menu trigger scrolls away with the bar; the menu can be opened at the top of the page. If the viewport crosses 480 while the menu is open, the menu closes and focus returns to the trigger (as on resize to ≥ 1024).
- **Threshold:** 480 is an initial implementation value, **subject to browser verification** (AT-10, AT-33, AT-36).

## 13. Target sizes

**Rules**
- **2.5.8 (AA):** ≥ 24 × 24 CSS px, or the spacing exception (a 24 px circle centred on the target does not intersect another target or its circle), or the inline exception.
- **FlowDesk floor:** **44** for stand-alone touch targets on touch layouts (`size/target/min`).
- Measured in Figma on the production frames, 2026-12-09.

| Control | Desktop (visual = hit) | Tablet / mobile | 2.5.8 | FlowDesk 44 floor | Notes |
|---|---|---|---|---|---|
| Skip to content | 44 high | 44 high | Pass | Pass | |
| Logo link | 122 × 29 visual; **122 × 44 hit area** (AD-05) | same | Pass | Pass | `padding-block: 7.5px; margin-block: -7.5px` keeps the 72 px bar layout identical |
| Nav items | 37–122 × 37 ("FAQ" 37 × 37); 32 px gaps | — | Pass | n/a (pointer layout) | |
| Bar and section CTAs | 195 × 48 | 195 × 48 | Pass | Pass | |
| Menu trigger | — | 48 × 48 | Pass | Pass | |
| Menu panel rows | — | full width × 55 | Pass | Pass | |
| Email field, submit button | ≥ 48 high | ≥ 48 high (stacked: full width) | Pass | Pass | |
| Inline Privacy link | 87 × 19 | 87 × 19 | **Inline exception** | Exempt (inline) | ≥ 8 px from the button (AX-09) |
| "Skip the walkthrough" | 130 × 19 visual; **130 × 44 hit area** (AD-05) | 130 × 44 | Pass | Pass | `padding-block: 12.5px; margin-block: -12.5px`; the row is 48 high, so the hit area stays inside it and never overlaps the 24 px-distant button |
| FAQ question rows | 588 × 60 | 704 / 350 × 60–84 | Pass | Pass | |
| Footer links | 33–116 × 27 | 33–116 × 47 | Pass | Touch: pass | "FAQ" 33 wide |
| PV fictional controls | n/a | n/a | **Not targets** | — | Inert illustrations; excluded from the target audit |

**Visual versus hit area:** hit areas may exceed the visual by transparent padding (logo, skip walkthrough), offset by an equal negative margin so layout does not shift. They must not overlap neighbouring hit areas, and the focus ring follows the visual element, not the padding (apply the ring to an inner span or use `outline-offset: -…`) [Decision].

## 14. Motion accessibility

INTERACTION_SPECIFICATION §14 is the authority for the mechanics. This table maps each motion to WCAG.

| Motion | Default | Under `prefers-reduced-motion: reduce` | WCAG relevance |
|---|---|---|---|
| Hero content | None (MC-01) | None | Content first |
| S02 preview reveal | 24 px + fade, 500 ms (MC-02) | Visible (≤ 150 ms fade) | 2.3.3 (best practice) |
| Hero thread | Draws once, 800 ms | Static | Decorative |
| S03 statement fill | Line-by-line colour | Filled | Text is readable in every state (Moss ≥ 6.35) |
| S05 walkthrough | Sticky, 240 ms swaps (MC-04) | Stacked | 2.2.2 not triggered (user-driven); 1.4.1 cues |
| S06 and other reveals | 24/16 px + fade, 500 ms, once | ≤ 150 ms fade | — |
| FAQ | 240 ms height; icon 200 ms | Instant | State via `aria-expanded` |
| Navigation | 200 ms bar fade; menu 200 / 160 ms | Instant | — |
| Form messages | 4 px + fade 200 ms | Fade ≤ 150 ms | Focus and announcements don't wait for animation |
| Loading | Spinner rotates, 800 ms total | **Static glyph** + text | 2.2.2 (< 5 s anyway) |
| Anchor scrolling | Smooth | Instant | 2.3.3 |

**Guarantees**
- No flashing anywhere (2.3.1).
- No auto-playing or looping animation at rest; the running-timer PV is static (2.2.2).
- No scroll hijacking.
- No focus changes caused by motion.
- Content is visible without JS and if initialisation fails (INTERACTION_SPECIFICATION §3.1).

## 15. Implementation guidance

**Defaults**
1. **Native elements first:** `<a>`, `<button>`, `<label>`, `<input>`, `<ol>`, `<ul>`, `<figure>`, headings, landmarks. ARIA only as listed in §8.
2. **CSS:**
   - `:focus-visible` with the ring plus a transparent outline;
   - `@media (hover:hover)` for hover;
   - `@media (prefers-reduced-motion: reduce)`;
   - `@media (forced-colors: active)` (§5.5);
   - `scroll-padding-top`;
   - `scrollbar-gutter: stable`;
   - `rem` type.
3. **JS:** small vanilla modules (INTERACTION_SPECIFICATION §3.4). Each module must leave the page fully usable if it throws.
4. **Use `inert`** for the menu background and for HTML PV subtrees, with no `tabindex="-1"` sprinkling.
5. **No external libraries are needed for accessibility.**

**Snippets**

```css
:where(a,button,input,summary,[tabindex]):focus-visible{
  outline: 2px solid transparent; outline-offset: 2px;          /* forced-colours fallback (AX-03) */
  box-shadow: 0 0 0 2px var(--fd-color-neutral-0), 0 0 0 4px var(--fd-color-border-focus);
}
.fd-on-dark :focus-visible{ box-shadow: 0 0 0 2px var(--fd-color-neutral-900), 0 0 0 4px var(--fd-color-neutral-0); }
.fd-nav a[aria-current="location"]{ border-bottom: 2px solid var(--fd-color-text-primary); }  /* border, so forced colours keep it */
@media (forced-colors: active){
  .btn{ border: 2px solid transparent; }
  .fd-step[aria-current="step"] .fd-step__dot{ outline: 1px solid CanvasText; }
}
.visually-hidden{ position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip:rect(0 0 0 0); clip-path:inset(50%); white-space:nowrap; }
```

**Review checklist for pull requests**
- Heading outline unchanged (§4).
- No new tab stops inside PVs.
- Every new interactive element has a name, a role, a state, a focus style and a target ≥ 24.
- Text pairs ≥ 4.75.
- Nothing relies on hover, colour or motion alone.

## 16. Verification matrix

**Status of every row: Not run.** It requires the implemented site. The original IDs are preserved in the Legacy column:
- A-xx: INTERACTION_SPECIFICATION §16.
- B-xx: RESPONSIVE_SPECIFICATION §20.
- V-xx: INTERACTION_SPECIFICATION §17.

**Methods:** axe = axe-core automated scan (supporting evidence only); PW = Playwright scripted test; KB = manual keyboard; NVDA = NVDA + Firefox or Chrome (Windows); VO = VoiceOver + Safari (macOS); VO-iOS / TB = VoiceOver iOS / TalkBack Android; Zoom = browser zoom; TS = text-spacing bookmarklet; RM = reduced-motion emulation and OS setting; FC = Windows forced colours / Chrome emulation; XB = Chrome, Safari, Firefox, Edge plus iOS Safari and Android Chrome.

**Priority:** H = must pass before handoff sign-off; M = must pass before launch; L = best practice.

| Test | WCAG | Section / component | Preconditions | Procedure | Expected result | Method | Pri. | Legacy | Status | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| AT-01 | 1.3.1, 2.4.6 | Whole page | Built page | List headings | Matches §4 exactly; one h1 | axe, NVDA (H key), VO rotor | H | A-01, B-08 | Not run | Heading list export |
| AT-02 | 1.3.1, 2.4.1 | Landmarks | | List landmarks | banner, nav Main, main, 8 named regions, nav Footer, contentinfo | NVDA (D key), VO rotor, axe | H | — | Not run | Rotor screenshot |
| AT-03 | 3.1.1, 2.4.2 | Document | | Inspect `lang` and title | `en`; title per §3.1 | DevTools, axe | H | — | Not run | DOM snippet |
| AT-04 | 1.3.2, 2.4.3 | Focus order | All breakpoints | Tab through the page | Order per §6 = DOM order | KB, PW | H | B-09 | Not run | Recording |
| AT-05 | 2.4.1 | Skip link | | First Tab, Enter | Visible; focus to `main` | KB, NVDA | H | AX-02 | Not run | Recording |
| AT-06 | 2.4.3, 3.2.1 | Anchors | | Activate each nav, footer and CTA link | Target below the bar; focus on heading or S09 field; no unexpected focus on load with a hash | KB, PW, NVDA | H | V-05, IX-02 | Not run | Recording |
| AT-07 | 2.1.1, 2.1.2 | All controls | | Operate everything by keyboard only | All operable; no trap | KB | H | A-03 | Not run | Checklist |
| AT-08 | 2.4.7 | Focus ring | Light and dark, every breakpoint | Tab to each control | Ring visible, not clipped | KB, Zoom | H | — | Not run | Screenshots |
| AT-09 | 2.4.7, 1.4.11 | Focus in forced colours | FC on | Tab to each control | A visible system-colour outline | FC | M | AX-03 addition | Not run | Screenshots |
| AT-10 | 2.4.11 | Focus not obscured | 1366 × 768, 400 % zoom, 844 × 390 | Tab through the page | No focused element hidden by the header, the S05 stage or the menu | KB, Zoom | H | A-05, AX-13 | Not run | Screenshots |
| AT-11 | 1.3.1, 1.4.1, 1.4.11, 4.1.2 | Scroll-spy, nav Active, menu panel | ≥ 1024 and < 1024 | Scroll through sections; open the menu | 0 or 1 `aria-current="location"`; Ink bar visible; menu row mirrored | PW, NVDA, VO | H | V-05, A-02, IX-01, AX-07, AX-11 | Not run | DOM log + screenshots |
| AT-12 | 2.4.3, 2.1.2 | Mobile menu | < 1024 | Open, Tab, Esc, scrim, link, resize ≥ 1024 | Focus first link; background inert (virtual cursor too); Esc returns focus to the trigger | KB, NVDA, VO-iOS, TB | H | V-04, B-06 | Not run | Recording |
| AT-13 | 1.4.3 | Text contrast | | Scan + manual spot checks on real rendering | All text ≥ 4.5 (FlowDesk ≥ 4.75 by tokens) | axe, DevTools picker | H | — | Not run | axe report |
| AT-14 | 1.4.3 | PV text | Chosen 9.7 formats | Spot-check rendered PV text | ≥ 4.75; no anti-aliasing failures | DevTools, Zoom | M | AX-08 | Not run | Screenshots |
| AT-15 | 1.4.1 | Privacy link | 100–400 % zoom, FC | Inspect | Underline always present | Zoom, FC | H | B-11, AX-10 | Not run | Screenshots |
| AT-16 | 1.4.11 | Non-text indicators | | Measure field border, nav bar, S05 ring, FAQ icon | ≥ 3:1 as in §5.3 | DevTools picker | M | A-02 | Not run | Measurements |
| AT-17 | 1.3.1, 4.1.2 | S05 sticky | ≥ 1440 × ≥ 760, motion allowed | Scroll through the track | `aria-current="step"` matches the visible step; no announcements on change | PW, NVDA | H | A-01, AX-06 | Not run | DOM log |
| AT-18 | 1.3.2 | S05 reading order | Sticky and stacked | Read with the virtual cursor | Steps 1–5 in order, each with its alt, no duplicates | NVDA, VO | H | V-02, AX-06 | Not run | Transcript |
| AT-19 | 1.4.10 | S05 / S08 short heights | Heights 600–900; 1440 × 759/760 | Resize | Stacked below 760; no clipped stage | XB | H | B-05, V-02, RS-08 | Not run | Screenshots |
| AT-20 | 2.1.1, 4.1.2 | PVs | | Tab through; screen-reader browse | 0 focus stops inside PVs; each PV announced once by its alt | KB, NVDA, VO | H | A-08, B-08, AX-04 | Not run | Recording |
| AT-21 | 1.1.1 | PV alts | | Compare names with PRODUCT_VISUALS | Exact alt; key figures present | DevTools a11y tree | H | AX-04, AX-15 | Not run | Tree export |
| AT-22 | 4.1.2 | FAQ | | Toggle each by keyboard and screen reader | `aria-expanded` and icon agree; region named | KB, NVDA, VO | H | — | Not run | Recording |
| AT-23 | — (usability) | FAQ find-in-page | Collapsed answers | Ctrl+F for answer text | Supported browsers: answer opens; otherwise the documented fallback | XB | L | A-09, V-12 | Not run | Per-browser notes |
| AT-24 | 3.3.1, 3.3.3 | Form errors | 4 contexts | Submit empty and invalid | Message, icon, border; `aria-invalid`; focus on the field; read once | KB, NVDA, VO | H | V-06, AX-05 | Not run | Transcript |
| AT-25 | 4.1.3 | Submitting | | Submit valid | "Joining the waitlist demo…" announced once | NVDA, VO | H | A-07 | Not run | Transcript |
| AT-26 | 4.1.3, 2.4.3 | Success | | Complete | Focus on the success heading; no double announcement | NVDA, VO | H | A-07, V-06 | Not run | Transcript |
| AT-27 | 4.1.3 | Submission error and retry | `?demo=error`, `error@example.com` | Submit, retry, edit | Alert once; email kept; edit clears it | NVDA, VO, PW | H | B-07, V-06 | Not run | Transcript |
| AT-28 | D9-08 | No transmission (umbrella) | JS on and **off** | Submit valid; inspect network, URL, storage | 0 requests carrying the email; URL has no email; no storage writes. Detailed by AT-43 – AT-48 | DevTools network and application, PW | H | V-06, AX-12 | Not run | HAR file |
| AT-29 | 2.4.4 | Privacy links | 9.8 page exists | Follow the links | Resolve to the concept privacy page | KB | M | PC-01 | Not run | — |
| AT-30 | 2.5.8 | Targets | Touch and pointer | Measure hit areas | Per §13 | DevTools, PW geometry | M | AX-09, AX-14 | Not run | Measurements |
| AT-31 | 1.4.10 | Reflow | 320 wide | Scroll the whole page | No horizontal scroll; no lost content | XB, PW | H | B-01, RS-03 | Not run | Screenshots |
| AT-32 | 1.4.4 | Zoom 200 % | 1280 and 1440 windows | Zoom | No clipping or overlap | Zoom | H | B-03 | Not run | Screenshots |
| AT-33 | 1.4.10, 2.4.11 | Zoom 400 % | 1280 × 720 | Zoom; Tab | 320-wide layout; header non-sticky; focus visible | Zoom, KB | H | B-03, AX-13 | Not run | Screenshots |
| AT-34 | 1.4.4 | Text-only size | Browser font size 200 % | Reload | Text scales; no clipping | XB | M | AX-15 | Not run | Screenshots |
| AT-35 | 1.4.12 | Text spacing | Override CSS | Apply | No clipped or overlapping text | TS | H | B-04 | Not run | Screenshots |
| AT-36 | 1.3.4 | Orientation | Phones | Rotate | Works in both | VO-iOS, TB | M | B-06 | Not run | Screenshots |
| AT-37 | 2.5.x, 1.4.13 | Touch / hover | Touch device | Tap through | No hover-dependent content; no sticky hover | Devices | M | V-10 | Not run | Notes |
| AT-38 | 2.4.11 | On-screen keyboard | Phones | Focus each field | Field visible above the keyboard | Devices | M | B-07, V-10 | Not run | Screenshots |
| AT-39 | 2.3.3, 2.2.2 | Reduced motion | RM on | Walk §14 rows | Each row's reduced behaviour; static loading glyph | RM, XB | H | A-06, B-12, V-07 | Not run | Recording |
| AT-40 | — (P5) | No JS / init failure | JS off; init throws; no IntersectionObserver; anchor load; back/forward | Load and scroll | All content visible; S05 stacked; FAQ expanded (no JS) | DevTools, PW | H | A-10, V-11 | Not run | Screenshots |
| AT-41 | 2.3.1, 2.2.2 | Animations at rest | | Animations panel | None running at rest | DevTools | M | V-09 | Not run | Panel screenshot |
| AT-42 | Many | Cross-browser and devices | | Run H-priority rows | Consistent | XB | H | B-01, B-02, B-10, V-01, V-03, V-08 | Not run | Matrix sheet |
| AT-43 | D9-08, 4.1.2 | Form, JS disabled | JS off | Type an email; click the button; press Enter in the field; press Enter on the button | No navigation, no reload, URL unchanged, 0 requests; notice "The demo waitlist needs JavaScript to run…" visible; button announced as unavailable | DevTools (disable JS), PW (`javaScriptEnabled:false`), NVDA | H | AX-12 | Not run | HAR + screenshot |
| AT-44 | D9-08 | Form, init failure | Block the form module (network override) or make it throw | Load; wait 2 s; try button and Enter | Notice revealed; controls inert; no submission, 0 requests | DevTools overrides, PW route abort | H | AX-12 | Not run | HAR + screenshot |
| AT-45 | D9-08, 3.3.1 | Form, Enter key | JS on | Enter in an empty field, an invalid field and a valid field | Same outcomes as the button: errors, then submitting, then success; no native submission | PW, KB | H | AX-12 | Not run | Recording |
| AT-46 | D9-08 | Form, network and CSP | JS on; CSP header deployed | Submit valid and error paths repeatedly; inspect Network (all types) and the console for CSP reports | 0 requests of any kind after load are triggered by the form; `form-action 'none'` and `connect-src 'none'` present in the response header | DevTools network, PW request log | H | AX-12 | Not run | HAR + header capture |
| AT-47 | D9-08 | Form, storage | JS on | Submit; reload; inspect localStorage, sessionStorage, IndexedDB, cookies, Cache Storage; check the browser's autofill history | No entries containing the email; no form-history prompt | DevTools application panel | H | AX-12 | Not run | Screenshots |
| AT-48 | D9-08 | Form, repeated submission | JS on | Double-click, repeated Enter, Enter during submitting, retry loop with `?demo=error` | One simulation per attempt; no duplicate announcements; states as INT-FORM-07 – 12 | PW, NVDA | M | AX-12, V-06 | Not run | Recording |
| AT-49 | 3.3.1, 4.1.3 | Form error feedback while focused | Screen reader on | (a) Focus the field, press Enter with it empty, then press Enter again; (b) Tab to the button and activate it | (a) The error is announced each time, once; (b) focus moves to the field and the error is read once as its description, with no second live announcement | NVDA + Firefox/Chrome, JAWS (if available), VO + Safari, VO-iOS, TB | H | AX-05, AX-12 | Not run | Transcripts |
| AT-50 | 1.3.1, 4.1.2 | Nav current-state semantics | ≥ 1024 and < 1024 | Scroll through all sections; open the menu at each; inspect the accessibility tree | Only one link has `aria-current="location"` at a time (none in S01–S04, S09–S10); inactive links have no `aria-current` attribute; no live announcements; no duplicate link set in the tree | PW (a11y snapshot), NVDA | H | AX-07, AX-11, IX-01 | Not run | Tree snapshots |
| AT-51 | 2.4.11, 2.5.8 | Short viewport header and hit areas | Heights 479 / 480 / 481; desktop | Scroll and Tab; measure the logo and skip-walkthrough hit areas | Header non-sticky below 480 only; offsets correct; hit areas ≥ 44 × 44; no layout shift vs. the reference frames | PW geometry, KB | M | AX-13, AX-14 | Not run | Measurements |

Rows B-02 (scrollbar `vw` effects), B-10 (> 2560 and 50 % zoom-out), V-03 (S05 rapid scroll performance) and V-08 (CLS) are layout or performance checks. They are kept under AT-42 so their IDs are not lost.

## 17. Known limitations and Figma record

### 17.1 Limitations
- **No browser evidence.**
  - Every contrast figure is computed from token values, or from a Figma scan with an approximated background (nearest opaque ancestor fill). Anti-aliasing, font rendering and forced colours are untested.
  - Screen-reader announcements in §8 are indicative; real output varies by screen reader and browser.
- **Browser-dependent behaviour:** `hidden="until-found"`/`beforematch`, `inert` support in virtual cursors, `scroll-padding` on focus scrolling and `scrollend` timing.
- **PV format undecided** (9.7). §9 constrains it but does not choose it.
- **Privacy page (PC-01):** designed in 9.8 (Figma `156:2095` desktop, `156:2164` mobile; copy in WEBSITE_COPY §Privacy notice page, awaiting approval). The route is not built yet, so AT-29 cannot run until development.
- **Figma cannot represent** focus order, live regions, `inert`, forced colours or zoom. These exist only as specification.

### 17.2 Figma changes in 9.5 closure and 9.6 (design level)

| Change | Node | Propagation | Evidence |
|---|---|---|---|
| Nav item Active indicator `thread/line` → `text/primary` (Ink) (MC-07, AX-07) | `7:82` in `7:83` (set `7:88`) | Review-board instance `92:566` inherits it; page frames use the Default variant | `exports/P95-final-nav-item-active-ink.png` |
| Workflow step Active dot: 1 px Ink outside ring (AX-06) | `14:203` in `14:209` (set `14:210`) | 7 instances (desktop `49:612`, page 05 verification clones, review board); page 99 untouched (detached) | `exports/P96-workflow-step-active-ring.png` |
| Component descriptions updated | `7:88`, `14:210` | — | — |
| Annotation board "A11Y" (heading outline, landmarks, tab order, decisions) | `139:2082` (§17.3) | Not website content; updated at the 9.6 closure | `exports/P96-a11y-annotations.png`, `exports/P96-final-a11y-annotations.png` |
| Menu panel current row (AD-01, AX-11): row Nav items hug their label so the Active bar spans the label only; review-board instance shows "Features" as current | `56:368` (variants `56:328`, `56:350`); demo instance `92:617` | Production menu frames `65:2081`, `65:2142` unchanged visually (no row is current at the hero) | `exports/P96-final-menu-panel-current.png` |

Production frame sizes are unchanged (8936 / 10716 / 12623). There are no visual changes beyond the two indicators.

### 17.3 Annotation board
The Figma annotation board `139:2082` on page 04 sits to the left of the desktop frame (x = −1320). It is labelled "A11Y · Phase 9.6" and holds the §4 outline, the §3 landmarks, the §6 tab order and the §18 decisions. It documents the specification; it is not a prototype.

## 18. Decisions (approved 2026-12-09)

| ID | Decision | Outcome | Applied in |
|---|---|---|---|
| AD-01 | Menu-panel current-section indicator (AX-11) | **Approved** with semantic clarification: `aria-current="location"` (not `"page"`), consistent for desktop and mobile; 0 or 1 current; inactive links carry no attribute; no live announcements; no duplicate link sets | Figma `56:368`; §3.2, §8; INT-NAV-07 |
| AD-02 | Non-sticky header below 480 CSS px viewport height (AX-13) | **Approved**; 480 is an initial threshold subject to browser verification | §3.1, §7.2, §12.4; INT-NAV-01; RESPONSIVE_SPECIFICATION §21 |
| AD-03 | No-JS notice copy | **Approved**: "The demo waitlist needs JavaScript to run. Nothing you enter is submitted or stored." | §11.6 F-8, F-9 |
| AD-04 | `lang="en"` | **Approved** | §3.1 |
| AD-05 | 44 × 44 hit areas for the logo and the desktop "Skip the walkthrough" link | **Approved**: invisible padding with negative margin; no visual change, no overlap, no layout shift | §13 |
| 2.1 | Fail-safe form architecture (AX-12) | Applied: no `<form>` in served HTML; inert until ready; CSP defence; tests AT-43 – AT-48 | §11.6 |
| 2.2 | AX-15 not resolved by alt text alone | Applied: stays Partial; per-asset review in 9.7 | §2, §12.3; ASSET_SPECIFICATION |
| 2.3 | Error feedback when focus is already on the field | Applied: conditional announcement route; AT-49 | §11.2 |
| 2.4 | Tracker reconciliation | Applied in DESIGN_AUDIT §8.5 (CP-01 confirmed Closed; AX-10 status corrected) | DESIGN_AUDIT |

No accessibility decision is outstanding from 9.6. Decisions raised by Phase 9.7 are in ASSET_SPECIFICATION §18.

## 19. Change log

| Date | Change |
|---|---|
| 2026-12-09 | 9.7 closure (D9-14) and 9.8: AX-04 → closed at specification level (AS-01 approved); §9.1 closure review added, with accessible-name amendments proposed (HD-04); AX-15 stays Partial. Privacy page designed (PC-01); AT-29 waits for development. Implementation and test plan: DEVELOPER_HANDOFF.md, IMPLEMENTATION_PLAN.md. |
| 2026-12-09 | Phase 9.7 cross-reference: PV format decided (HTML/CSS + inline SVG, AS-01 pending approval). AX-04 → resolved in 9.7, pending approval; AX-15 stays Partial (ASSET_SPECIFICATION §12). Wordmark, icon and decorative asset patterns in ASSET_SPECIFICATION §12. |
| 2026-12-09 | **Closure (approved).** AD-01 – AD-05 applied (Menu panel `56:368` in Figma); fail-safe form architecture without a `<form>` element (§11.6); conditional error announcement (§11.2); AX-15 kept Partial; non-sticky header below 480 px; 44 × 44 hit areas; tests AT-43 – AT-51 added (all earlier IDs kept). |
| 2026-12-09 | Created (Phase 9.6). Consolidates AX-01 to AX-10, RS-03/06/08, IX-01/02; adds AX-11 to AX-15. Figma: MC-07 (Ink nav indicator) and AX-06 (dot ring) applied; PV text contrast scan (476 segments, min 4.90); target measurement. Verification matrix AT-01 to AT-42 maps A-, B- and V- IDs. No implementation; no conformance claim. |
