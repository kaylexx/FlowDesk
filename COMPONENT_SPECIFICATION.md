# FlowDesk Component Specification

**Phase:** 9.3. Component consolidation and state specification.
**Date:** 2026-12-09
**Status:** **Approved 2026-12-09, with closure corrections** (Decisions 01–07 of the 9.3 approval). The corrections were applied the same day (§13). Phase 9.4 responsive rules are in [RESPONSIVE_SPECIFICATION.md](RESPONSIVE_SPECIFICATION.md) (approved 2026-12-09). Phase 9.5 timing, easing and state transitions are in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md) (approved 2026-12-09). Phase 9.6 accessibility requirements (semantics, names, keyboard, focus, contrast, targets) are authoritative in [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md) (approved 2026-12-09, with closure decisions AD-01 – AD-05); the A11y rows below summarise them. Closure changes: Nav item `7:88` Active indicator → Ink (MC-07); Workflow step `14:210` Active dot ring (AX-06); email input has no `name` attribute and the served HTML has no `<form>` element (AX-12 fail-safe); Menu panel current row (AD-01); 44 × 44 hit areas for the logo and desktop "Skip the walkthrough" (AD-05). 9.4 component changes: Navigation bar constraint STRETCH; FAQ `14:230` answer maxWidth 660; Closing CTA `14:317` tablet supporting line maxWidth 720; product-UI blocks Client block `20:299` and Document header `20:383` wrap; mobile PV fixes `55:2359`, `55:2361`, `55:2364`, `55:2365`, `55:2366` (DESIGN_SYSTEM §17 C-40 to C-52).

**Figma file:** `AvdezKqGvnT7unG3PWPDfO`

| Item | Location |
|---|---|
| Components | Page 02 — Components (`23:307`) |
| Review board | `92:439` |
| Product visuals | Page 03 (`4:9`) |
| Desktop homepage | Page 04 (`23:308`), frame `43:5` |
| Responsive homepage | Page 05 (`23:309`), frames `59:2082` and `62:3123` |
| Frozen baseline | Page 99 (do not edit) |

**Consistent with:**
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) §15–16 (tokens and styles)
- [WEBSITE_DESIGN.md](WEBSITE_DESIGN.md) (layout and interaction)
- [WEBSITE_COPY.md](WEBSITE_COPY.md) (all copy)
- [PRODUCT_VISUALS.md](PRODUCT_VISUALS.md) (illustration data)
- [DESIGN_AUDIT.md](DESIGN_AUDIT.md) §7–8 (decisions and findings)

PRD.md remains authoritative.

**Tags:** [PRD] · [Decision] (approved D9-xx / O-0x) · [Interpretation] · [Recommendation] · [Gap].

**Scope guardrails.** This document specifies the components of the approved design. It adds no product functionality.
- The waitlist form is a **simulated client-side demonstration** (D9-08): nothing is transmitted or stored, and there is no backend, mailing list or integration.
- Product visuals are **illustrations**: no control inside them is interactive.
- The PRD §5 non-goals stay excluded: no payments, accounting, native apps, AI, integrations or e-signatures.
- P1 features (contracts, expanded reporting, team collaboration) appear only as planned.

---

## Contents

1. Inventory and classification
2. Shared rules (states, focus, targets, tokens, motion)
3. Per-component specifications (A–E)
4. Illustrative product components (F)
5. State matrix
6. Component → token mapping
7. Figma architecture hygiene
8. Change log (Phase 9.3)
9. Dependencies
10. Known limitations
11. Deferred decisions
12. Open confirmations (resolved)
13. Phase 9.3 closure corrections

---

## 1. Inventory and classification

**Instance counts.** Counted across pages 03–05 (product visuals, desktop and responsive), including nested instances. The archive is excluded.

**Classes**

| Class | Group | Interactive on the site? |
|---|---|---|
| **A** | Brand | Link (logo → top of page) |
| **B** | Navigation | Yes |
| **C** | Actions | Yes |
| **D** | Forms | Yes (simulated submission) |
| **E** | Marketing | Mostly static. The FAQ item is interactive |
| **F** | Illustrative product components | **No.** Inert illustration |

**Status values**
- **Active:** in use, part of the handoff build.
- **Reserved:** kept, currently 0 instances, may be used by later work.
- **Deprecated:** do not use; excluded from the handoff build.

### 1.1 Classes A–E (marketing website, section `22:778`)

| Class | Component | Figma | Type · variants | Instances | Interactive | Status |
|---|---|---|---|---|---|---|
| A | Logo | `82:8` | Set · 2 (Tone) | 8 | Link (logo → `#top`) | Active |
| B | Skip link | `90:898` | Component (focused presentation) | — (code-only element; drawn for spec) | Yes | Active (new 9.3) |
| B | Navigation bar | `8:421` | Set · 6 (Breakpoint × State) | 5 | Container | Active |
| B | Navigation item | `7:88` | Set · 4 (State) | 12 | Yes | Active |
| B | Mobile nav trigger | `7:105` | Set · 6 (State × Interaction) | 4 | Yes | Active |
| B | Menu panel | `56:368` | Set · 2 (Breakpoint) | 2 | Contains links | Active |
| B | Footer link | `14:330` | Set · 3 (State) | 18 | Yes | Active |
| C | Button | `7:46` | Set · 10 (Hierarchy × State) | 31 | Yes | Active |
| C | Text link | `7:68` | Set · 6 (Tone × State) | 24 | Yes (privacy-notice links) | Active |
| D | Email input | `8:61` | Set · 4 (State) | 9 (nested in the form) | Yes | Active |
| D | Waitlist form | `8:329` | Set · **32** (Layout × Surface × 8 visual states) | 20 | Yes (simulated) | Active |
| E | Badge (hero) | `14:156` | Component | 10 | No | Active |
| E | Section label | `7:115` | Set · 2 (Tone) | 28 | No | Active |
| E | Section heading group | `8:45` | Set · 4 (Align × Tone) | 21 | No | Active (pattern, CP-03) |
| E | Workflow step | `14:210` | Set · 3 (State) | 25 | Desktop: scroll-driven, not clickable | Active |
| E | FAQ item | `14:230` | Set · 6 (State × Interaction) | 27 | Yes | Active |
| E | Capability tile | `14:248` | Set · 3 (Surface × Layout) | 48 | No | Active |
| E | Closing CTA | `14:317` | Set · 3 (Breakpoint) | 6 | Contains the form | Active |
| E | Bento feature card (S06) | Local composition in each frame | Pattern | 4 per frame | No | Active (pattern) |
| E | Planned / not-included disclosure (S07) | Local composition | Pattern | 1 per frame | No | Active (pattern) |
| E | Feature card | `14:188` | Set · 4 | **0** | — | **Deprecated** (CP-02) |

### 1.2 Class F (product UI, section `22:779`, plus page 03)

| Component | Figma | Variants | Instances | Used in |
|---|---|---|---|---|
| Avatar | `17:201` | 3 (Size) | 31 | Sidebar, rows, headers |
| Status chip | `17:233` | 5 (Tone) | 73 | All PVs |
| Tag | `17:247` | 2 (Style) | 62 | Project rows, task cards |
| Product button | `17:281` | 6 (Variant × Size) | 51 | PV-01, 03, 05, 06, 07, 08, 09, 11 |
| Product input | `17:297` | 2 (State) | 3 | PV-01 search |
| Billable toggle | `17:309` | 2 (State) | 20 | PV-06, time entries |
| Progress bar | `17:321` | 4 (Value) | — | Budget (optional) |
| Sidebar item | `17:341` | 2 (State) | 29 | Sidebar, PV-08 |
| Sidebar | `17:415` | Component | 3 | PV-01 |
| Product header | `17:434` | Component | 3 | PV-01 |
| Metric card | `17:442` | Component | 12 | PV-01, PV-01m |
| Project card | `20:276` | Component | **0** | — (**Reserved**) |
| Task card | `20:287` | Component | 17 | PV-05 |
| Client block | `20:299` | Component | 8 | PV-03 |
| Task row | `20:331` | 3 (Status) | **0** | — (**Reserved**) |
| Document header | `20:383` | 2 (Type) | 17 | PV-04, 07, 11 |
| Line item row | `20:396` | 2 (Type) | 18 | PV-04, PV-07 |
| Summary row | `20:409` | 3 (Emphasis) | 30 | PV-01, 04, 07 |
| Payment record | `20:432` | 2 (State) | 11 | PV-07, PV-10 |
| Timeline event | `20:462` | 3 (Tone) | 38 | PV-01, PV-10 |
| Event card | `20:470` | Component | 8 | PV-04 |
| Timer pill | `20:484` | Component | 7 | PV-06 |
| Time entry row | `20:497` | Component | 20 | PV-06 |
| Invoice table row | `20:535` | 3 (State) | 25 | PV-01, PV-08 |
| Panel header | `26:304` | Component | 32 | PV-01, PV-08 |
| Deadline row | `26:307` | Component | 24 | PV-01, PV-08 |
| Project row | `26:312` | Component | 9 | PV-01 |
| Invoice row · compact | `32:321` | Component | 12 | Mobile PVs |
| Checklist row | `32:332` | Component | 24 | PV-05 |
| Project tile | `32:339` | Component | 14 | PV-09 |
| Billing entry row | `32:348` | Component | 21 | PV-09 |
| **PV compositions** | PV-01 `43:4`; PV-03…11 desktop `47:1004`–`47:1012`; mobile `55:2359`–`55:2368` | Components | 1–4 each | S02, S05, S06 |
| Icons | `6:*` (24 line icons) | Components | 126 (most used: `6:8`) | Everywhere |

---

## 2. Shared rules

### 2.1 State vocabulary

The same names are used in Figma and in code.

| State | Code trigger | Visual rule |
|---|---|---|
| Default | — | — |
| Hover | `:hover`, pointer devices only (`@media (hover: hover)`) | Fill or text one step stronger. Never the only cue for anything |
| Focus | `:focus-visible` | `Focus/Ring` on light surfaces, `Focus/Ring on dark` on Ink. Never removed; never replaced by hover |
| Pressed | `:active` | Pressed token + `transform: translateY(1px)` (buttons only) |
| Loading | `aria-disabled="true"` + `aria-busy` on the form | Spinner, label "Joining…". Under reduced motion the spinner is static (INT-FORM-07) |
| Active / current | `aria-current` | Non-colour cue required. Nav: Ink 2 px bar (shape + 16.64:1) + `aria-current="location"` (AX-07, MC-07). S05: Ink-ringed dot, expanded description + `aria-current="step"` (AX-06) |
| Error | `aria-invalid="true"` + message | Icon + text + 1.5 px error border. Never colour alone |
| Disabled | — | **Not used on the site.** Tokens are Reserved (DESIGN_SYSTEM §15.1) |

**No meaningless states.**
- No Disabled variants, because nothing on the site is disabled.
- No Hover on non-interactive components or on touch.
- No Valid variant distinct from Populated (§3.D.2).

### 2.2 Focus ring

| Style | Shadows | CSS | Used on |
|---|---|---|---|
| `Focus/Ring` | Two drop shadows: 2 px White, then 4 px Ink | `box-shadow: 0 0 0 2px var(--fd-color-neutral-0), 0 0 0 4px var(--fd-color-border-focus)` | Light surfaces |
| `Focus/Ring on dark` | Inverse: 2 px Ink, then 4 px White | (inverse of the above) | Ink surfaces: S09 links, footer on dark |

Contrast:
- The Ink ring is 16.64:1 against white and 15.08:1 against Mist.
- The White ring on Ink is 16.64:1.
- Both meet WCAG 2.4.11 / 2.4.13 (focus appearance) as a ≥ 2 px solid perimeter.

**Ring radius.** It follows the component radius:
- `radius/full` for pills
- `radius/lg-inset` (14) on the FAQ question row
- 4 on text links and nav items

**Figma limitation.** A drop-shadow ring needs `clipsContent` **and** a fill on the node, or it doesn't render. The FAQ Focus variants therefore carry a `bg/surface` fill on the question row (C-33). In code, use `box-shadow` or `outline`; no extra fill is needed.

### 2.3 Target size

| Element | Size | Rule |
|---|---|---|
| Marketing controls (buttons, input, menu trigger, skip link) | 48 high | `size/control/lg` |
| Nav items | 37 high | Pass 2.5.8 (24 × 24 minimum) |
| Footer links | 27 high | Pass 2.5.8 |
| Inline privacy links | 19 high | Inline exemption (2.5.8) |
| Logo link | 29 visual · **44 hit** | AD-05: `padding-block: 7.5px; margin-block: -7.5px` |
| "Skip the walkthrough" (desktop text link) | 19 visual · **44 hit** | AD-05: `padding-block: 12.5px; margin-block: -12.5px` (tablet/mobile already 44) |

`size/target/min` (44) is the design-system floor for stand-alone touch targets on mobile. Mobile menu rows are 55 high. Footer links are 47 high on touch layouts. The full measured target table (including the desktop "Skip the walkthrough" hit-area fix, AX-14) is in ACCESSIBILITY_SPECIFICATION §13.

### 2.4 Typography and colour

- Every text node uses a role style from DESIGN_SYSTEM §15.3.
- Every colour is a semantic token from §15.2.
- Text pairs must meet the **≥ 4.75:1 safety-margin rule** (§15.2):
  - `text/muted` only on White, Raised and Mist
  - `text/secondary` on surface-alt and Peach

### 2.5 Motion

Timing, easing and reduced-motion behaviour are specified in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md) (Phase 9.5, pending approval), which **supersedes** any placeholder number in this document. Where this document says "appears" or "replaces", it describes the end state; the transition is in INTERACTION_SPECIFICATION §11 (form), §10 (FAQ), §4 (nav and menu) and §12 (microinteractions). No new component states were added in 9.5: every transition runs between existing variants. Tokens: DESIGN_SYSTEM §18.

### 2.6 Interactive vs illustrative

- **Interactive:** classes A–E where marked. They have real semantics, focus stops, and the states above.
- **Illustrative:** class F and every PV composition. They render as inert images or `aria-hidden` HTML:
  - no focus stops
  - no pointer cursor
  - no hover
  - no `role="button"`
  - text alternatives from PRODUCT_VISUALS.md (D9-02, AX-04)

Product buttons, inputs, tabs, toggles and sidebar items **look** like controls but are pictures of controls.

---

## 3. Per-component specifications (A–E)

Each interactive component is specified on 21 points:

1. Purpose
2. Figma
3. Class
4. Anatomy
5. Variants
6. Properties
7. States
8. Colour tokens
9. Typography
10. Spacing
11. Sizing
12. Border / radius
13. Elevation / effects
14. Icons
15. Auto Layout
16. Responsive
17. Content constraints
18. Accessibility
19. Interactive / illustrative
20. Developer notes
21. Dependencies

Static marketing components use the same points, condensed.

### A.1 Logo

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Brand mark in the nav bar, the footer and the cover |
| 2 | Figma | Set `82:8`: `7:96` On light, `82:5` On dark |
| 3 | Class | A · Brand |
| 4 | Anatomy | Wordmark "FlowDesk" + Thread dot (8 × 8) |
| 5 | Variants | Tone: On light / On dark |
| 6 | Properties | Tone only. The text is fixed (not a property) |
| 7 | States | None on the component. As a link: focus ring 4 px radius (DESIGN_SYSTEM §15.7) |
| 8 | Colour | Wordmark `text/primary` (light) / `text/inverse` (dark); dot `thread/marker` (always Orange) |
| 9 | Type | `Logo/Wordmark`: Bricolage Grotesque 600, 24 px, −2 % |
| 10 | Spacing | Gap 6 (`space/6`); clear space 16 on all sides |
| 11 | Sizing | 122 × 29 (hug). Minimum wordmark 16 px |
| 12 | Border / radius | — |
| 13 | Effects | — |
| 14 | Icons | — (the dot is a shape, decorative) |
| 15 | Auto Layout | Horizontal, hug, centre-aligned |
| 16 | Responsive | Same size at every breakpoint |
| 17 | Content | Never re-typed, recoloured or stretched |
| 18 | A11y | `<a href="#top" aria-label="FlowDesk, back to top">`. The dot is `aria-hidden`. SVG exported in 9.7: `assets/brand/flowdesk-wordmark-on-light.svg` / `-on-dark.svg` (outlined text, `alt=""` inside the link) |
| 19 | Interactive | Interactive when used as the home link |
| 20 | Dev notes | Ship as an inline SVG or text + pseudo-element dot (9.7 decides) |
| 21 | Dependencies | `Logo/Wordmark` style; `thread/marker` |

### B.1 Skip link

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Lets keyboard users bypass the navigation (PRD §11, WCAG 2.4.1; AX-02) |
| 2 | Figma | `90:898` (new in 9.3). Drawn in its **focused** presentation; at rest it is invisible |
| 3 | Class | B · Navigation |
| 4 | Anatomy | One pill containing the text "Skip to content" |
| 5 | Variants | None. Resting = visually hidden; Focused = the drawn component |
| 6 | Properties | — |
| 7 | States | **Resting:** visually hidden with the clip pattern, *not* `display:none`, so it stays focusable. **Focused** (`:focus-visible` and `:focus`): visible, with `Focus/Ring`. No hover state, because it is only reachable by keyboard |
| 8 | Colour | Fill `bg/inverse`; text `text/inverse` (16.64:1) |
| 9 | Type | `Label/Button` (Inter 600, 16 / 150 %) |
| 10 | Spacing | Padding 12 × 20 (`space/12`, `space/20`) |
| 11 | Sizing | 158 × 48 (hug width, min height 48) |
| 12 | Border / radius | `radius/full` |
| 13 | Effects | `Focus/Ring` (2 px White + 2 px Ink). It reads on both the white page and the Ink pill |
| 14 | Icons | None |
| 15 | Auto Layout | Horizontal, hug |
| 16 | Responsive | Same at every breakpoint. Position: left = `layout/page-margin` |
| 17 | Content | Exactly "Skip to content" |
| 18 | A11y | **First focusable element in the DOM**, before the nav bar. `<a class="skip-link" href="#main">Skip to content</a>`. **Target:** `<main id="main" tabindex="-1">`. Activating it moves focus to `main`; `main` gets no visible ring (`main:focus{outline:none}` is allowed because it is not interactive) |
| 19 | Interactive | Yes |
| 20 | Dev notes | `position: fixed; top: 12px; left: var(--fd-layout-page-margin); z-index` above the sticky 72 px nav bar. It overlaps the bar while focused, by design. `scroll-margin-top: var(--fd-layout-anchor-offset)` (88) on `main` and on every anchored section, so the sticky bar never covers the target |
| 21 | Dependencies | Navigation bar (z-order), `layout/anchor-offset`, `layout/page-margin` |

**Relationship to the sticky nav.**
- The skip link sits above the bar (higher `z-index`) and is visible only while it has focus.
- On Tab out, it hides again and focus continues to the logo and the nav links.
- After activation, focus lands on `main`, so the next Tab goes to the first interactive element in the hero: the email field.

### B.2 Navigation bar

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Persistent site navigation and the secondary waitlist CTA |
| 2 | Figma | `8:421` |
| 4 | Anatomy | Desktop: Logo · Links (4 Navigation items) · Button (Secondary, "Join the waitlist"). Tablet: Logo · Button · Mobile nav trigger. Mobile: Logo · Mobile nav trigger |
| 5 | Variants | Breakpoint (Desktop / Tablet / Mobile) × State (Top / Scrolled) |
| 7 | States | **Below 480 CSS px viewport height the bar is not sticky** (AD-02; ACCESSIBILITY_SPECIFICATION §12.4). **Top:** transparent over the hero. **Scrolled:** `bg/page` + 1 px `border/subtle` bottom hairline. The bar itself has no hover or focus; its children do |
| 8 | Colour | `bg/page`, `border/subtle` |
| 10 | Spacing | Side padding = `layout/page-margin` (120 / 32 / 20); gap 24; links gap 32 |
| 11 | Sizing | Height `layout/header-height` 72 at every breakpoint |
| 16 | Responsive | ≥ 1024 links inline; < 1024 the trigger opens the Menu panel |
| 18 | A11y | `<header>` › `<nav aria-label="Main">` with a `<ul>` of links. Sticky (`position: sticky; top: 0`) |
| 20 | Dev notes | Top has no fill (transparent over the hero). Switch Top → Scrolled after **24 px** of scroll (MC-05, approved 2026-12-09; the earlier 8 px recommendation is superseded). Timing: INTERACTION_SPECIFICATION INT-NAV-02 |
| 21 | Dependencies | Logo, Navigation item, Button, Mobile nav trigger, Menu panel, Skip link |

### B.3 Navigation item

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Anchor link to a page section |
| 2 | Figma | `7:88` |
| 4 | Anatomy | Label + Indicator (2 px bar under the label) |
| 5 / 6 | Variants / properties | State: Default / Hover / Active / Focus; Label (text) |
| 7 | States | Default (indicator hidden) · Hover (indicator `border/subtle`) · Active (indicator `text/primary` Ink, the current section via scroll-spy; was `thread/line` Orange until MC-07) · Focus (`Focus/Ring`, radius 4) |
| 8 | Colour | Label `text/primary`; indicator as above |
| 9 | Type | `Label/Nav` (Inter 500, 15) |
| 10 / 11 | Spacing / size | Padding 4, gap 4; 37 high |
| 17 | Content | Labels: "How it works", "Features", "What's included", "FAQ" (WEBSITE_COPY S00) |
| 18 | A11y | `<a href="#how-it-works">` etc. Active = `aria-current="location"` plus the 2 px Ink indicator (shape cue, 16.64:1 on White). MC-07 applied 2026-12-09 (AX-07) |
| 19 | Interactive | Yes |
| 21 | Dependencies | Scroll-spy (9.5, IX-01) |

### B.4 Mobile nav trigger (menu trigger and close)

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Opens and closes the Menu panel below 1024 |
| 2 | Figma | `7:105` |
| 4 | Anatomy | 48 × 48 pill + 24 px icon (menu / close) |
| 5 | Variants | State (Closed / Open) × Interaction (Default / Hover / Focus): 6 |
| 7 | States | Default fill `bg/surface` · Hover `bg/surface-alt` · Focus `bg/surface` + `Focus/Ring`. Closed = menu icon; Open = close icon |
| 8 | Colour | Icon stroke `text/primary` (1.75 px) |
| 10 / 11 | Spacing / size | Padding 12; 48 × 48 (`size/control/lg`) |
| 12 | Radius | `radius/full` |
| 14 | Icons | Menu (16 × 10 glyph), Close (12 × 12 glyph) in a 24 box. `aria-hidden` |
| 18 | A11y | One `<button>`. Closed: `aria-label="Open menu"`, `aria-expanded="false"`. Open: `aria-label="Close menu"`, `aria-expanded="true"`, `aria-controls="site-menu"` |
| 20 | Dev notes | The same element toggles. Esc closes; focus returns here |
| 21 | Dependencies | Menu panel |

### B.5 Menu panel

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Expanded navigation on tablet and mobile |
| 2 | Figma | `56:368` |
| 4 | Anatomy | Links (4 rows, 1 px `border/subtle` separators) · mobile only: Secondary Button "Join the waitlist" |
| 5 | Variants | Breakpoint: Mobile (390 × 324) / Tablet (768 × 252) |
| 8 | Colour | `bg/raised`; scrim `bg/inverse` at `opacity/scrim` 40 % behind it |
| 10 | Spacing | Padding 8 / 20 / 24 / 20 (mobile), 8 / 32 / 24 / 32 (tablet); gap 24; rows 55 high |
| 12 / 13 | Radius / effects | Bottom corners `radius/2xl`; `Elevation/Raised` |
| 9 | Type | Rows use `Heading/Item/Large` (17) |
| 18 | A11y | `<div id="site-menu">` containing the **same** `<ul>` of links as the desktop nav (one DOM). **Current row (AD-01, 2026-12-09):** the row's Nav item shows State=Active (2 px Ink bar, label width; row nav items hug their label) and the link carries `aria-current="location"`; others carry no attribute. Closes on Esc, scrim tap, link choice or the close button; focus returns to the trigger. While open, background content is `inert`. Focus does not need trapping, because the trigger stays in the bar as the close control. With `inert` on `main`, Tab cycles bar → panel |
| 16 | Responsive | Only below 1024 |
| 21 | Dependencies | Mobile nav trigger, Button, `opacity/scrim` |

### B.6 Footer link

| # | Point | Specification |
|---|---|---|
| 2 | Figma | `14:330` |
| 7 | States | Default `text/secondary` · Hover `text/primary` · Focus `text/primary` + `Focus/Ring`, radius 4. Footer links are a list of links, not links in running text, so 1.4.1 doesn't require an underline |
| 9 | Type | `Body/Supporting` (15) |
| 10 / 11 | Spacing / size | Padding 2; 27 high |
| 18 | A11y | `<a>` in a `<nav aria-label="Footer">`. The privacy-notice footer link goes to the concept privacy page (D9-07, scoped in 9.8) |

### C.1 Button (marketing CTA)

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | The waitlist CTA. Primary submits the form; Secondary links to `#waitlist` |
| 2 | Figma | `7:46` |
| 4 | Anatomy | Label + optional arrow icon (16) |
| 5 | Variants | Hierarchy (Primary / Secondary) × State (Default / Hover / Pressed / Focus / Loading): 10 |
| 6 | Properties | Label (text), Show arrow (boolean) |
| 7 | States | See the table below |
| 9 | Type | `Label/Button` (Inter 600, 16) |
| 10 | Spacing | Padding 12 × 24; gap 8 |
| 11 | Sizing | Height 48; width hugs (195 with the default label and arrow). Full width in the Stacked form and the mobile menu |
| 12 | Radius | `radius/full` |
| 14 | Icons | Arrow (`aria-hidden`); spinner in Loading |
| 16 | Responsive | Same at every breakpoint; full width below 768 where stacked |
| 17 | Content | Labels: "Join the waitlist", "Joining…", "Try again". No other CTA labels on the site |
| 18 | A11y | Primary in a form is `<button type="submit">`. Secondary is `<a href="#waitlist">`. Loading: `aria-disabled="true"` (stays focusable, ignores repeat activation) |
| 19 | Interactive | Yes |
| 20 | Dev notes | Only one Primary (Orange) CTA per view: the hero and S09 forms. There is no Disabled, outline or icon-only variant |
| 21 | Dependencies | `interactive/*` tokens, `Focus/Ring` |

Button states:

| State | Primary | Secondary |
|---|---|---|
| Default | `interactive/primary` fill, `text/on-accent` label (6.40:1) | `interactive/secondary` fill, `text/inverse` label |
| Hover | `interactive/primary-hover` (5.43:1) | `interactive/secondary-hover` |
| Pressed | `interactive/primary-pressed` + `translateY(1px)` (CP-04) | `interactive/secondary-pressed` + `translateY(1px)` |
| Focus | Default + `Focus/Ring` | Default + `Focus/Ring` (`Focus/Ring on dark` when on Ink) |
| Loading | "Joining…" + spinner, primary fill kept | Not used |

### C.2 Text link (privacy-notice and inline links)

| # | Point | Specification |
|---|---|---|
| 2 | Figma | `7:68` |
| 5 | Variants | Tone (On light / On dark) × State (Default / Hover / Focus) |
| 7 | States | See the table below |
| 9 | Type | `Body/Caption` (13). **Inline use (Privacy notice in the microlines): underlined at rest** (AX-10, approved Decision 01). Stand-alone use ("Skip the walkthrough" in S05) keeps the approved no-underline treatment |
| 18 | A11y | `<a class="text-link text-link--inline" href="/privacy">Privacy notice</a>`. The concept privacy page (D9-07) is scoped in 9.8. Inline target-size exemption (AX-09). **AX-10 resolved at design level:** a persistent underline (`text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 2px`) on both tones, in every form context and state. **Hover:** colour shift (`text/accent` → `text/primary` on light; `text/inverse-muted` → `text/inverse` on dark); the underline stays. **Focus-visible:** `Focus/Ring` (light) / `Focus/Ring on dark` (dark), radius 4; the underline stays. **Contrast on the actual backgrounds:** `text/accent` 7.53:1 on the white hero (6.39:1 on Peach, the worst case if the hero glow is behind it) · hover `text/primary` 16.64:1 · dark `text/inverse-muted` 10.09:1 on Ink · hover `text/inverse` 16.64:1. The link no longer relies on colour (1.4.1). Browser-level confirmation (rendered underline, zoom) is in 9.6 and 9.9 |
| 19 | Interactive | Yes |

| Tone | Default | Hover | Focus |
|---|---|---|---|
| On light | `text/accent` | `text/primary` | `Focus/Ring` (radius 4) |
| On dark | `text/inverse-muted` | `text/inverse` | `Focus/Ring on dark` + `bg/inverse` fill |

### D.1 Email input

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | Email field. Used stand-alone in the Stacked form and as the field area of the Inline pill |
| 2 | Figma | `8:61` (nested in `8:329`) |
| 5 | Variants | State: Default / Focus / Filled / Error |
| 7 | States | Default (border `border/field` 1 px, placeholder `text/muted`) · Focus (`Focus/Ring`) · Filled (value `text/primary`) · Error (border 1.5 px `status/error/fg`) |
| 9 | Type | `Body/Default/Desktop` (17) |
| 10 / 11 | Spacing / size | Padding 12 × 20; 48 high |
| 12 | Radius | `radius/full` |
| 18 | A11y | `<input type="email" id="…" autocomplete="email" aria-required="true" aria-describedby="…">` with **no `name` attribute and no `<form>` owner** (AX-12 fail-safe architecture, ACCESSIBILITY_SPECIFICATION §11.6). `type="email"` already gives the email keyboard, so `inputmode` is unnecessary. The label is visible (in the form). The placeholder is never the label |

### D.2 Waitlist form

Full specification below (§3.D.2).

### E.1 Badge (hero)

| Point | Specification |
|---|---|
| Figma | `14:156` |
| Anatomy | Dot (6, `thread/marker`, decorative) + Label |
| Tokens | Fill `bg/page`; border 1 px `border/subtle`; label `text/primary` (`Label/Badge` 13) |
| Size | Padding 6 × 12; gap 8; `radius/full`; 32 high; **hugs its label** (RS-04) |
| Responsive | In code: `display: inline-flex; max-width: 100%`. The label wraps (`white-space: normal`) when the container is narrower than the badge, which happens below a 360 viewport |
| A11y | `<p>` with the dot `aria-hidden`. Not interactive |
| Copy | "Early access · Built for independent freelancers" |

### E.2 Section label and Section heading group (pattern, CP-03)

| Point | Specification |
|---|---|
| Figma | Section label `7:115` (Tone: Accent / On dark). Heading group `8:45` (Align Center / Left × Tone Light / Dark; booleans Show label, Show description) |
| Anatomy | Eyebrow (`Label/Eyebrow` 14, `text/accent`) · Heading · Description (`Body/Default`, `text/secondary`) |
| Spacing | Eyebrow → text gap 16; heading → description gap 20 |
| Responsive | **Documented pattern, not variants.** Swap the heading style by role: `Heading/Section/Desktop` 56/600 → `Tablet` 34/500 → `Mobile` 26/500 (weights intentional, O-03). The hero uses `Heading/Display/*` |
| A11y | The eyebrow is a `<p>`; the heading level is set in code (h1 hero, h2 sections), never by the style. The full outline is in 9.6 (AX-01) |
| Why no breakpoint variants | Adding them would triple the set and duplicate text overrides on 21 instances, with no visual gain. CSS applies the role tokens by media query (DESIGN_SYSTEM §15.8) |

### E.3 Workflow step (S05)

| Point | Specification |
|---|---|
| Figma | `14:210`: State Inactive / Active / Sequential; Step, Title (text); Show connector |
| Anatomy | Thread (Dot 8 + Connector 2) · Copy (Step number `Product/Label`, Title `Heading/Feature/Mobile`, Description `Body/Supporting`) |
| States | **Inactive** (≥ 1024 scroll track): dot outline `border/field`, number `text/muted`, description hidden. **Active:** `bg/accent-subtle` card, dot and connector `thread/*`, **dot with a 1 px `text/primary` outside ring** (14.11:1 on Peach; AX-06, applied 2026-12-09), number `text/accent`, description shown. **Sequential** (< 1024): every step shows its description, no card |
| Size | Padding 16 × 20; gap 16; `radius/lg` |
| A11y | `<ol>` of steps. In sticky mode the active step gets `aria-current="step"` plus non-colour cues: the expanded description, the card and the Ink-ringed dot (AX-06, ACCESSIBILITY_SPECIFICATION §10). The thread is `aria-hidden` |
| Interactive | Driven by scroll on desktop. **Not clickable.** No focus stop |

### E.4 FAQ item

Full specification below (§3.E.4).

### E.5 Capability tile

| Point | Specification |
|---|---|
| Figma | `14:248`: Surface (White / Mist) × Layout (Stacked / Row): 3 variants |
| Anatomy | Check badge (20, `bg/inverse` with a 16 icon) · Name (`Heading/Item/Default`) · Benefit (`Body/Supporting`, `text/secondary`) |
| Size | Padding 20; gap 12; `radius/lg`; desktop width 282 (3 columns) |
| Responsive | Stacked ≥ 768; Row on mobile |
| A11y | `<li>` in a `<ul>`. The check icon is `aria-hidden`. Not interactive |
| Content | 8 primary capabilities. Only first-release PRD features; P1 items appear in the "planned" disclosure, not as tiles |

### E.6 Closing CTA, bento card pattern, deprecated Feature card

| Component | Specification |
|---|---|
| **Closing CTA** `14:317` | `bg/inverse` block. Desktop 1200 wide, padding 112 × 64, `radius/3xl`. Contains the thread and the Content stack (gap 24): Section label On dark, `Heading/Display/*` as an `<h2>`, supporting text `text/inverse-muted`, and Waitlist form (Surface Dark; Inline ≥ 768, Stacked < 768). Show thread (boolean). The desktop height is **737** since the O-02 microline wraps to 2 lines |
| **Bento feature card (S06)** | A local composition per frame, because a component Visual slot can't host PV instances in this file. Card: `bg/surface` or `bg/accent-subtle`, `radius/2xl`, padding 32–40, visual area `layout/pv/bento-visual-height` (380). Text: `Heading/Feature/*` as an `<h3>` + `Body/Default`. In code it is one component with a slot |
| **Feature card** `14:188` | **Deprecated** (CP-02). 0 instances; excluded from the handoff. Its placeholder captions are the only `text/muted` on Peach in the file |

---

### 3.D.2 Waitlist form: full specification

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | The single conversion action (AC-09, AC-10): an email-only waitlist **demonstration** |
| 2 | Figma | `8:329`: **32 variants** = Layout (Inline / Stacked) × Surface (Light / Dark) × State (8 visual states, which carry 10 logical states). Boolean: Show microline. The 4 Retry variants were merged into Submission error at closure, because Decision 04 made them identical |
| 3 | Class | D · Forms |
| 4 | Anatomy | Field label · Container (Inline: Mist pill holding the Value and the Primary Button; Stacked: Email input + full-width Button) · Error message (Icon 16 + Error text) · Microline (text + Privacy link). Success replaces all of these with: Check (36, `status/success/bg`) + Message (heading + body) |
| 5 / 6 | Variants / properties | See 2. Light = hero (S01); Dark = closing CTA (S09). Inline ≥ 768; Stacked < 768 |
| 7 | States | 10 required states, 9 variants: see the state table |
| 8 | Colour | Label `text/primary` (dark: `text/inverse`). Pill `bg/surface` + `border/field`. Error `status/error/fg` (light, 6.57:1) / `status/error/fg-inverse` (dark, 8.24:1). Microline `text/muted` (light) / `text/inverse-muted` (dark). Success heading `text/primary` / `text/inverse`; body `text/secondary` / `text/inverse-muted` |
| 9 | Type | Label `Label/Form` 14 · Value `Body/Default/Desktop` 17 · Button `Label/Button` 16 · Error and microline `Body/Caption` 13 · Success heading `Heading/Item/Large` · Success body `Body/Supporting` |
| 10 | Spacing | Stack gap 8. Inline pill padding 6 / 6 / 6 / 22 with gap 8. Error message gap 6; microline gap 4 |
| 11 | Sizing | Inline 480 wide (pill 62 high, button 48). Stacked = container width (350 at 390); field and button 48 each |
| 12 | Radius | Pill, field and button `radius/full` |
| 13 | Effects | Focus: `Focus/Ring` on the **pill** (`:focus-within`) in Inline, or on the field in Stacked. Dark uses `Focus/Ring on dark` for the links |
| 14 | Icons | Arrow in the button; spinner (Submitting); error icon (alert circle, `aria-hidden`); success check (`aria-hidden`) |
| 15 | Auto Layout | Vertical stack; the pill is horizontal (value fills, button hugs) |
| 16 | Responsive | ≥ 768 Inline (480); < 768 Stacked, full width. The demo microline wraps to 2 lines in every context (Inline text column 389; Stacked 259 at 350). Full responsive rules: RESPONSIVE_SPECIFICATION.md §12 |
| 17 | Content | All copy in WEBSITE_COPY "Form states". The microline is the same in **every context**, visible before submission (Decision 07): "This is a demo waitlist. Your email won't be submitted or stored." + the underlined Privacy notice link |
| 18 | A11y | See "Semantics and relationships" below |
| 19 | Interactive | Yes. Simulated only |
| 20 | Dev notes | See "Simulated behaviour" below |
| 21 | Dependencies | Email input, Button, Text link, `status/*` tokens, privacy page (9.8), motion (9.5) |

**State table (10 logical states → 8 visual variants)**

| # | Required state | Figma variant | Field value | Button | Message | Field visuals |
|---|---|---|---|---|---|---|
| 1 | Empty default | `Default` | Placeholder "you@example.com" | "Join the waitlist" | Microline | `border/field` 1 px |
| 2 | Focused | `Focus` | Placeholder or value | Same | Microline | `Focus/Ring` |
| 3 | Populated | `Populated` | "jules@arden.example" | Same | Microline | `text/primary` value |
| 4 | **Valid** | **= `Populated`** [Decision, documented] | Valid address | Same | Microline | No separate visual. Any earlier error clears as soon as the address becomes valid. A "valid" tick would be a meaningless state for a one-field form |
| 5 | Empty error | `Error empty` | Empty | Same | Icon + "Enter your email address." | 1.5 px `status/error/fg` |
| 6 | Invalid error | `Error invalid` | "jules@arden" | Same | Icon + "Enter an email address like name@example.com." | 1.5 px error border |
| 7 | Submitting | `Submitting` | Kept, read-only | "Joining…" + spinner, `aria-disabled` | Microline | — |
| 8 | Simulated success | `Success` | — (form replaced) | — | "You're all set." / "You've completed the FlowDesk waitlist demo. No email address has been submitted or stored." | — |
| 9 | Testable submission error | `Submission error` | Kept | **"Try again"** | Icon + "Something went wrong. Please try again." | Border unchanged (the address is not at fault) |
| 10 | Retry | **= `Submission error`** [Decision 04] | Kept | "Try again" (activating it re-runs the simulation) | Same | Same. Logically distinct (retry available), visually shared, like Valid/Populated |

**Simulated behaviour [Decision D9-08; parameters are Recommendations]**

1. **No transmission or storage.**
   - The submit handler calls `preventDefault()` and never makes a network request: no `fetch` or XHR, no `action` URL, no form service.
   - Nothing is written to `localStorage`, `sessionStorage`, cookies or analytics.
   - The address lives only in the input's value and is discarded when the page unloads.
   - Implementation (9.9) is verified by the network panel showing no request.
2. **Validation on submit.**
   - Empty → Error empty.
   - Fails `type=email` / a simple `name@domain.tld` pattern → Error invalid.
   - There is no validation while typing before the first submit.
   - After an error, the field re-validates on input, and the error clears as soon as the value is valid (→ Populated).
3. **Submitting.**
   - Duration 800 ms (`--fd-demo-submit-delay`; final in 9.5, INT-FORM-07).
   - The button is `aria-disabled="true"` and ignores repeat activation; the form gets `aria-busy="true"`.
   - The field is `readonly` during the simulation.
4. **Outcome.**
   - Success, unless the failure trigger is present.
   - **Testable failure trigger:** the address `error@example.com` (case-insensitive) or the URL parameter `?demo=error`.
5. **Submission error and Retry** [Decision 04, approved 2026-12-09]. After a simulated failure:
   - The entered email is preserved.
   - The message "Something went wrong. Please try again." appears in a `role="alert"` element. It is **separate from the field-validation error element**: the input keeps `aria-invalid="false"`, and the message is not referenced as a field error.
   - The submit button (same element; no new component) is relabelled **"Try again"**. Focus stays on it.
   - Activating "Try again" re-runs steps 3–4 (Submitting, then outcome). While loading, repeat activation is ignored (`aria-disabled`, guard flag).
   - **If the user edits the email** (any `input` event changing the value): the submission error is **removed immediately**, the button returns to **"Join the waitlist"**, and the form is back in its editing state. Validation then follows rule 2: errors only on the next submit, or live re-validation if a field error was showing. No stale submission error remains after the value changes.
   - **Deterministic testing:** `?demo=error` makes every attempt fail, so the retry loop can be exercised. The address `error@example.com` fails, and editing it to any valid address lets the next attempt succeed. Both triggers are client-side only and documented for QA. They are not shown to visitors.
6. **Success.**
   - The form (label, field, button, microline) is replaced in place by the success message.
   - Focus moves to the success heading (`tabindex="-1"`).
   - There is no "Back to FlowDesk" action: nothing overlays the page, so there is nothing to dismiss (O-01 condition not met; confirmed at the 9.3 approval).
   - The message persists until reload.
   - The two forms are independent: success in the hero does not change S09, and vice versa.

**Semantics and relationships**

```html
<!-- Phase 9.6 closure (AX-12, ACCESSIBILITY_SPECIFICATION §11.6): NO <form> element; inert until the JS handler is ready -->
<div class="fd-form" data-state="static">  <!-- one per context; hero and S09 use distinct ids -->
  <label for="hero-email">Email address</label>
  <input id="hero-email" type="email" autocomplete="email" aria-required="true"
         aria-describedby="hero-email-error hero-email-note" aria-invalid="false">   <!-- no name -->
  <button type="button" class="btn btn--primary" aria-disabled="true">Join the waitlist</button>
  <p id="hero-email-error" class="field-error"></p>  <!-- empty until an error; icon aria-hidden -->
  <p id="hero-email-note">This is a demo waitlist. Your email won’t be submitted or stored. <a class="text-link--inline" href="/privacy">Privacy notice</a></p>
  <noscript><p class="fd-form__notice">The demo waitlist needs JavaScript to run. Nothing you enter is submitted or stored.</p></noscript>
  <p class="fd-form__notice" data-fd-init-notice hidden>The demo waitlist needs JavaScript to run. Nothing you enter is submitted or stored.</p>
  <div class="visually-hidden" aria-live="assertive" aria-atomic="true"></div>  <!-- validation region: used only when focus is already on the input -->
  <div class="submit-error" role="alert"></div>  <!-- present and empty at load -->
  <div role="status" class="visually-hidden"></div>  <!-- "Joining the waitlist demo…" -->
</div>
```

**Field ↔ label ↔ error**
- The label is programmatically tied to the input (`for` / `id`).
- The error element is referenced by the input's `aria-describedby`, placed **first**, so it is read before the microline.
- `aria-invalid="true"` is set only while an error shows.

**Focus and announcement (revised at the 9.6 closure; ACCESSIBILITY_SPECIFICATION §11.2 is authoritative)**
- Submitted from the button: focus moves to the input; the error is read as its description. No live message.
- Enter in the already-focused input: focus stays; the error is written to the validation live region (`aria-live="assertive"`), cleared and refilled for repeats. Re-focusing is not relied on.
- The submission error uses `role="alert"`, because focus is on the button.

**Never colour alone.** Every error has:
- an icon
- explicit text
- a 1.5 px border change (a thickness cue as well as a colour cue)

**Contrast**
- Error text: 6.57 on white, 5.96 on Mist, 8.24 on Ink.
- Field border: 3.40 on white (1.4.11).

### 3.E.4 FAQ item: full specification

| # | Point | Specification |
|---|---|---|
| 1 | Purpose | One question and answer in S08. Items open independently |
| 2 | Figma | `14:230`: State (Closed / Open) × Interaction (Default / Hover / Focus) = 6 variants. Text properties Question and Answer |
| 3 | Class | E · Marketing (interactive) |
| 4 | Anatomy | Item container (padding 6) › **Question row** (the trigger: Question text + 24 px icon) › **Answer panel** (Open only: inner white card with the Answer text) |
| 5 | Variants | See 2 |
| 7 | States | See the state table |
| 8 | Colour | Item `bg/surface`; hover `bg/surface-alt`; answer panel `bg/page`; question `text/primary`; answer `text/secondary` (6.35 on Mist, 7.00 on white) |
| 9 | Type | Question `Heading/Item/Large` (Inter 600, 17 / 140 %); Answer `Body/Default/Desktop` (17; 16 on mobile) |
| 10 | Spacing | Item padding 6. Question row padding 12 × 16, gap 16. Answer panel padding 16. Items stacked with gap 12 in S08 |
| 11 | Sizing | Desktop 588 wide (half of the S08 grid); closed height 60 |
| 12 | Radius | Item `radius/xl` (20); question row and answer panel `radius/lg-inset` (14) |
| 13 | Effects | Focus: `Focus/Ring` on the question row (radius 14) |
| 14 | Icons | Plus (closed) / Close × (open), 24 box, `text/primary`, `aria-hidden`. The icon is a state cue in addition to `aria-expanded` |
| 15 | Auto Layout | Vertical item; horizontal question row (text fills, icon fixed, **top-aligned**) |
| 16 | Responsive | Desktop: 2-column S08 layout (heading left, sticky at `layout/sticky-top`; items right). Tablet and mobile: single column, full width. The anatomy is the same at every width |
| 17 | Content | Questions wrap onto multiple lines; the icon stays top-aligned with the first line. Answers have no length limit but are written at 1–3 sentences. 9 items (WEBSITE_COPY S08). Item 1 may start open |
| 18 | A11y | See "Semantics" below |
| 19 | Interactive | Yes |
| 20 | Dev notes | Height animation, icon rotation and timing are **9.5**. Answer content must be in the DOM when closed (`hidden` attribute), not fetched |
| 21 | Dependencies | 9.5 motion; FAQ copy (WEBSITE_COPY) |

**State table**

| | Default | Hover (pointer) | Focus (`:focus-visible`) |
|---|---|---|---|
| **Collapsed** | Mist item, plus icon | Item fill `bg/surface-alt` | `Focus/Ring` around the question row |
| **Expanded** | Mist item, × icon, white answer panel | Item fill `bg/surface-alt` | `Focus/Ring` around the question row; the answer stays visible |

**Semantics**

```html
<h3><button id="faq-1-q" aria-expanded="false" aria-controls="faq-1-a">
  Is FlowDesk available now? <svg aria-hidden="true">…</svg></button></h3>
<div id="faq-1-a" role="region" aria-labelledby="faq-1-q" hidden>…</div>
```

- Enter and Space toggle (native button).
- No arrow-key roving is needed: each item is a separate disclosure.
- Use `role="region"` only while there are ≤ 6 open regions; otherwise omit it. This is a 9.6 checklist note.

### 3.B Navigation: behaviour summary

| Situation | Behaviour |
|---|---|
| Page load, first Tab | Skip link appears (B.1) |
| Second Tab | Logo link, then nav links (desktop) or the menu trigger (< 1024), then the nav CTA (desktop and tablet) |
| Activate a nav link | Smooth scroll is 9.5. Focus moves to the target section (`tabindex="-1"`); `scroll-margin-top: 88` |
| Menu open | Panel below the bar; scrim; `main` is `inert`; Esc, scrim, link or close button closes it; focus returns to the trigger |
| Scroll | Bar switches Top → Scrolled; the scroll-spy sets the Active nav item (9.5, IX-01, AX-07) |

---

## 4. Illustrative product components (F)

**Rule:** every class-F component and PV composition is an **illustration of the product**. None is interactive on the website (D9-02, AX-04).

| Concern | Rule |
|---|---|
| Rendering | Per asset in 9.7: non-interactive HTML/CSS for text-heavy visuals, SVG for fixed ones. No blanket SVG export |
| Semantics | The wrapper is `role="img"` with an accessible name, or an `<img alt>`. Inner HTML (if used) is `aria-hidden="true"` and `inert` |
| Focus | No focus stops. No `<button>`, `<a>` or `<input>` elements inside. If controls are drawn in HTML, use `<span>`/`<div>` |
| Pointer | `pointer-events: none` on the inner tree; no hover styles |
| Text alternative | From PRODUCT_VISUALS.md (per PV) |
| Type | `Product/*` and `Financial/*`, at fixed px at every breakpoint. Financial figures use `tabular-nums` |
| Tokens | The same semantic tokens. Internal raw paddings (3 / 5 / 10 / 14 / 22) are accepted illustration geometry (DESIGN_SYSTEM §15.1) |
| Data | Must reconcile with PRODUCT_VISUALS §2. Corrections applied in 9.3: "Added **Feb 24**" (PV-03, DC-01) and "**Next up**" (PV-01m, DC-03) |

### 4.1 Illustrative controls (non-interactive), by visual

| PV | Look-alike controls (all inert) |
|---|---|
| PV-01 `43:4` / PV-01m `55:2359` | Sidebar items (Clients, Projects, Proposals, Invoices…), search input "Search clients", "+ New" product button, panel links |
| PV-03 `47:1004` / `55:2360` | "Create proposal" button; **local** tabs Projects · Proposals · Invoices |
| PV-04 `47:1005` / `55:2361` | None (document, event card) |
| PV-05 `47:1006` / `55:2362` | "Create project" button; **local** List / Board view toggle |
| PV-06 `47:1007` / `55:2363` | Timer pill stop control; billable toggles; "Add entry" button |
| PV-07 `47:1008` / `55:2364` | "Record payment" button |
| PV-08 `47:1009` / `55:2365` | "New" button; Client / Project / Proposal / Invoice sidebar items |
| PV-09 `47:1010` / `55:2366` | "Add 3 h to new invoice" button |
| PV-10 `47:1011` / `55:2367` | None (timeline) |
| PV-11 `47:1012` / `55:2368` | "Accept proposal" / "Decline" (**local** button group) |

**Local one-off elements.** Three remain, intentionally:
- PV-03 tabs
- PV-05 view toggle
- PV-11 button group

Each is used once, inside one illustration. Componentising them would add components with a single instance, which the brief asks to avoid. They use the system tokens and styles.

### 4.2 Product status indicators

| Component | Variants | Rule |
|---|---|---|
| Status chip `17:233` | Success / Warning / Error / Neutral / Info | Always **word + colour + tint**; the words come from PRODUCT_VISUALS (lead, sent, accepted, overdue, paid…). Contrast 5.58–6.16 on the tints |
| Tag `17:247` | Subtle / Outline | Billing model and metadata |
| Billable toggle `17:309` | On / Off | Illustration; the row text also states billable or non-billable |
| Progress bar `17:321` | 25 / 50 / 75 / 100 | Optional budget; always paired with a caption |
| Timeline event `20:462` | Muted / Default / Success | Dot + text; connector decorative |
| Payment record `20:432` | Recorded / Corrected | "Corrected" is labelled in text |
| Billing entry row `32:348` | — | "Billed · INV-xxxx" text + lock icon |

### 4.3 Consolidation result (no visual change)

| Check | Result |
|---|---|
| Componentisation | All 20 PVs were already built from components |
| Broken instances | 0 |
| Data corrections | DC-01 and DC-03 applied |
| Reserved components | Project card `20:276` and Task row `20:331` have 0 instances; they are kept as Reserved for later product views |

---

## 5. State matrix

✓ = variant exists. "code" = specified for code only. — = not applicable (deliberately absent).

| Component | Default | Hover | Focus | Pressed | Active / current | Open / expanded | Loading | Error | Success | Disabled |
|---|---|---|---|---|---|---|---|---|---|---|
| Skip link | hidden | — | ✓ | — | — | — | — | — | — | — |
| Logo (as link) | ✓ | — | code (ring r4) | — | — | — | — | — | — | — |
| Navigation item | ✓ | ✓ | ✓ | — | ✓ | — | — | — | — | — |
| Mobile nav trigger | ✓ ×2 | ✓ ×2 | ✓ ×2 | — | — | ✓ (State) | — | — | — | — |
| Menu panel | ✓ | — | (children) | — | — | ✓ | — | — | — | — |
| Footer link | ✓ | ✓ | ✓ | — | — | — | — | — | — | — |
| Button | ✓ ×2 | ✓ ×2 | ✓ ×2 | ✓ ×2 | — | — | ✓ (Primary) | — | — | **—** (Reserved tokens) |
| Text link | ✓ ×2 | ✓ ×2 | ✓ ×2 | — | — | — | — | — | — | — |
| Email input | ✓ | — | ✓ | — | — | — | — | ✓ | — | — |
| Waitlist form | ✓ ×4 | (button) | ✓ ×4 | (button) | — | — | ✓ ×4 | ✓ ×12 (empty, invalid, submission) | ✓ ×4 | — |
| FAQ item | ✓ ×2 | ✓ ×2 | ✓ ×2 | — | — | ✓ | — | — | — | — |
| Workflow step | ✓ (Inactive / Sequential) | — | — | — | ✓ | — | — | — | — | — |
| Class F | illustration | — | — | — | — | — | — | — | — | — |

**Waitlist form detail:** 8 visual states × 4 contexts (Inline Light, Inline Dark, Stacked Light, Stacked Dark) = 32 variants. Every state exists in every context. Valid → Populated and Retry → Submission error share visuals.

---

## 6. Component → token mapping

| Component | Colour | Space / radius / size | Type | Effect |
|---|---|---|---|---|
| Logo | `text/primary`, `text/inverse`, `thread/marker` | `space/6` | `Logo/Wordmark` | — |
| Skip link | `bg/inverse`, `text/inverse` | `space/12`, `space/20`, `radius/full`, `size/control/lg`, `layout/page-margin`, `layout/anchor-offset` | `Label/Button` | `Focus/Ring` |
| Navigation bar | `bg/page`, `border/subtle` | `layout/header-height`, `layout/page-margin`, `space/24`, `space/32` | — | — |
| Navigation item | `text/primary`, `border/subtle`, `thread/line` | `space/4`, `radius/xs` | `Label/Nav` | `Focus/Ring` |
| Mobile nav trigger | `bg/surface`, `bg/surface-alt`, `text/primary` | `space/12`, `radius/full`, `size/control/lg`, `size/icon/lg` | — | `Focus/Ring` |
| Menu panel | `bg/raised`, `border/subtle`, `bg/inverse` + `opacity/scrim` | `space/8`, `space/20`, `space/24`, `space/32`, `radius/2xl` | `Heading/Item/Large` | `Elevation/Raised` |
| Footer link | `text/secondary`, `text/primary` | `space/2`, `radius/xs` | `Body/Supporting` | `Focus/Ring` |
| Button | `interactive/primary`, `-hover`, `-pressed`; `interactive/secondary`, `-hover`, `-pressed`; `text/on-accent`, `text/inverse` | `space/12`, `space/24`, `space/8`, `radius/full`, `size/control/lg`, `size/icon/sm` | `Label/Button` | `Focus/Ring`, `Focus/Ring on dark` |
| Text link | `text/accent`, `text/primary`, `text/inverse-muted`, `text/inverse` | `radius/xs` | `Body/Caption` | both rings |
| Email input | `bg/page`, `border/field`, `text/muted`, `text/primary`, `status/error/fg` | `space/12`, `space/20`, `radius/full`, `size/control/lg`, `border/width/default`, `border/width/strong`* | `Body/Default/*` | `Focus/Ring` |
| Waitlist form | The above + `bg/surface`, `status/error/fg-inverse`, `status/success/bg`, `status/success/fg`, `text/inverse-muted` | `space/4`, `space/6`, `space/8`, `space/12`, `space/22`†, `radius/full` | `Label/Form`, `Body/Caption`, `Heading/Item/Large`, `Body/Supporting` | `Focus/Ring` (`:focus-within`) |
| Badge | `bg/page`, `border/subtle`, `text/primary`, `thread/marker` | `space/6`, `space/12`, `space/8`, `radius/full` | `Label/Badge` | — |
| Section label / heading group | `text/accent`, `text/primary`, `text/secondary` (inverse on dark) | `space/16`, `space/20` | `Label/Eyebrow`, `Heading/Section/*`, `Heading/Display/*`, `Body/Default/*` | — |
| Workflow step | `bg/accent-subtle`, `thread/*`, `border/field`, `border/subtle`, `text/accent`, `text/muted` | `space/16`, `space/20`, `space/6`, `radius/lg` | `Product/Label`, `Heading/Feature/Mobile`, `Body/Supporting` | — |
| FAQ item | `bg/surface`, `bg/surface-alt`, `bg/page`, `text/primary`, `text/secondary` | `space/6`, `space/12`, `space/16`, `radius/xl`, `radius/lg-inset`, `size/icon/lg` | `Heading/Item/Large`, `Body/Default/*` | `Focus/Ring` |
| Capability tile | `bg/page`, `bg/surface`, `bg/inverse`, `text/primary`, `text/secondary` | `space/20`, `space/12`, `radius/lg` | `Heading/Item/Default`, `Body/Supporting` | — |
| Closing CTA | `bg/inverse`, `thread/line`, `text/inverse`, `text/inverse-muted` | `space/112`, `space/64`, `space/24`, `radius/3xl` | `Heading/Display/*` | — |
| Class F | `status/*`, `text/*`, `bg/*`, `border/*`, `interactive/toggle-off` | `space/*`, `radius/xs`–`radius/lg`, `size/control/sm`–`md` | `Product/*`, `Financial/*` | `Elevation/Raised` (frames) |

\* In code, the error border is `border/width/strong` (2) or 1.5. Figma uses 1.5; implement 1.5 px or round to 2. Either passes 1.4.11. Decided in 9.6.

† The 22 px inline field inset is a documented optical exception (DESIGN_SYSTEM §15.1). In code it is `calc(var(--fd-space-20) + 2px)`.

---

## 7. Figma architecture hygiene (verified 2026-12-09)

Scope: pages 02–05, excluding archive 99.

| Check | Result |
|---|---|
| Naming | Sets use `Property=Value` variant names. Components are named by role. The deprecated component is suffixed "(deprecated)". Review-board groups are named per brief |
| Auto Layout | Every marketing component and every class-F component uses Auto Layout except Progress bar (fixed geometry, by design) |
| Tokens | Pass 9.3: 306 paddings and gaps and 34 radii bound to `space/*` and `radius/*`, values unchanged. All component fills and strokes use semantic colour variables. Accepted raw values are listed in DESIGN_SYSTEM §15.1 |
| Broken instances | **0** (no missing or remote main components) |
| Missing text styles | **0** references to missing styles. No unstyled text in components or frames. The 151 unstyled texts on page 04 are inside scaled annotation thumbnails (accepted, not part of the design) |
| Descriptions | Updated where stale: Navigation bar, Section heading group, Waitlist form (C-32). Every interactive component carries its a11y notes in its description |
| Variables | 121, each with a status label and WEB code syntax |
| Straight apostrophes | 0 |
| Archive | Page 99 untouched (frozen baseline) |

---

## 8. Change log (Phase 9.3)

The authoritative list is DESIGN_SYSTEM.md §16, C-18 to C-34. In summary:

- **New:** Skip link `90:898`; Phase 9.3 review board `92:439`.
- **Variants added:**
  - Button Pressed ×2 (`7:46` → 10)
  - FAQ Interaction ×3 (`14:230` → 6)
  - Mobile nav trigger Interaction ×3 (`7:105` → 6)
  - Waitlist form states (`8:329` → 36, then 32 at closure: Retry merged)
- **Copy:**
  - O-01 success and O-02 microline in the form
  - FAQ 9 aligned
  - curly apostrophes
  - "Added Feb 24"
  - "Next up"
  - 3 spec annotations updated
- **Consolidated:**
  - badge hug
  - Feature card deprecated
  - heading group documented as a pattern
  - token-binding pass
  - variable status labels
  - primitive descriptions normalised
- **Fix:** the FAQ focus ring now renders (C-33).

**Before → after**

| Item | Before (Phase 8 / 9.2) | After (9.3) |
|---|---|---|
| Desktop frame height | 8872 | 8891 (S09 718 → 737); **8936 after closure** (S01 720 → 739 for the 2-line hero microline; S08 976 → 1002 for the longer FAQ 1 answer) |
| Tablet and mobile heights | 10671 / 12579 | Unchanged |
| Button variants | 8 | 10 |
| FAQ variants | 2 | 6 |
| Menu trigger variants | 2 | 6 |
| Waitlist form variants | 4 states | 32 (8 visual states × 4 contexts) |
| Skip link | "not drawn" | Component |

---

## 9. Dependencies

| This spec depends on | For |
|---|---|
| **9.4 Responsive** | Fluid 1024–1439 compositions; the 1023 ↔ 1024 transition check (heading weight 500 → 600, nav switch, S05 sticky on); badge wrap at 320 |
| **9.5 Interaction** | All timing and easing: FAQ height, menu, form state transitions, the simulated delay, scroll-spy, smooth scroll, reduced motion |
| **9.6 Accessibility** | Heading outline (AX-01); non-colour active cues (AX-06, AX-07); `role="region"` count; error-border width; full keyboard pass |
| **9.7 Assets** | PV rendering per asset (D9-02); logo SVG; icons |
| **9.8 Handoff** | Privacy-notice page content and route (D9-07, PC-01); simulated-form handoff (PC-02) |
| **9.9 QA** | Network-panel proof that nothing is sent; tabular figures; implementation check |

---

## 10. Known limitations

- **Figma prototyping is not wired.** States are shown as variants, not as interactive prototypes; behaviour lives in this document.
- **Drop-shadow focus rings need a fill and `clipsContent` in Figma** (C-33). In code, `box-shadow` has no such constraint.
- **Tabular figures** can't be set via the plugin API. They are specified in style descriptions and CSS (TK-04).
- **The fluid range can't be shown in Figma.** Its frames are fixed-width; 1024–1439 behaviour is a formula (DESIGN_SYSTEM §15.8). *9.4: emulated and verified on the board `107:3184` (RESPONSIVE_SPECIFICATION §4, §18).*
- **Hidden instance children** (closed FAQ answers) can only be edited through component properties. Copy changes to FAQ answers must use the Answer property.
- **Named versions** can't be saved via the API. Page 99 is the frozen baseline. **Recommended:** save a named version "Phase 9.3 complete" from Figma's version history.
- **The file title** is still "FlowDesk — MCP Sandbox" (manual rename pending).

---

## 11. Deferred decisions (not made in 9.3)

| Item | Owner |
|---|---|
| Motion timing (FAQ, menu, form, nav state) | 9.5 |
| Scroll-spy behaviour and active-nav non-colour cue | 9.5 / 9.6 |
| SVG vs HTML per product visual | 9.7 |
| Privacy-notice page content and layout | 9.8 |
| Error-border width in code (1.5 vs 2) | 9.6 |
| Fluid compositions 1024–1439, narrow-mobile PV reflow | 9.4 |

---

## 12. Open confirmations (resolved at the 9.3 approval, 2026-12-09)

| # | Item | Decision |
|---|---|---|
| 1 | Submission-error copy | **"Something went wrong. Please try again."** (Decision 02) |
| 2 | Retry label | **"Try again"** on the existing submit button (Decision 03) |
| 3 | Submission error / Retry logic | Modified (Decision 04): editing the email clears the error and restores "Join the waitlist" (§3.D.2 step 5) |
| 4 | FAQ 9 answer | "This waitlist is part of the FlowDesk product concept. You can try the sign-up experience, but your email address won't be submitted or stored, and no confirmation email will be sent." (Decision 05) |
| 5 | FAQ 1 answer | "Not yet. FlowDesk is a product concept in development, and no launch date has been announced. You can explore the proposed features and try the demo waitlist." (Decision 06) |
| 6 | Hero microline | The demo disclosure is used in every context, visible before submission (Decision 07) |
| 7 | Valid = Populated | Accepted ("may share the same visual presentation") |
| 8 | AX-10 underline | Approved and applied (Decision 01) |

## 13. Phase 9.3 closure corrections (2026-12-09)

| # | Change | Figma | Result |
|---|---|---|---|
| CL-1 | Privacy notice link underlined inside all form variants; board link cells too | `8:329` (32 variants), board cells `92:750`–`92:776`; `7:68` description | Propagates to all 20 form instances (hero and S09, every frame and width check) |
| CL-2 | Light (hero) microline → "This is a demo waitlist. Your email won't be submitted or stored." | `8:329` Light variants | Hero form 117 → 136 high (2-line microline) |
| CL-3 | Submission error copy → "Something went wrong. Please try again."; the Submission error button reads "Try again" | `8:329` | — |
| CL-4 | The 4 Retry variants merged into Submission error (identical under Decision 04); their 4 board cells removed | `8:329` 36 → 32; board `92:796` | No page instance used Retry |
| CL-5 | FAQ 1 and FAQ 9 answers (Decisions 05, 06); FAQ component default answer | `50:1498`, `60:1340`, `64:1971`, `50:1556`, `60:1398`, `64:2027`; `14:230` | S08 +26 on desktop, tablet and mobile (FAQ 1 is open and gains a line) |
| CL-6 | Desktop S01 fixed height 720 → 739, to keep the approved 48 px gap between the hero form and the dashboard (otherwise compressed to 29) | `43:8` | Desktop 8891 → **8936**; tablet 10671 → **10716**, mobile 12579 → **12623** (their S01 hug the form, S08 as CL-5) |
| CL-7 | Desktop spec annotations realigned to their sections; the S02 annotation no longer overlaps S01's | Page 04 | Annotations only |
| CL-8 | Stale copy in the annotations and board labels updated | `51:1578`, `92:798`, board notes | — |

**Form architecture verification (brief §3)**

| Check | Result |
|---|---|
| Shared internals | Every variant nests the same **Button** instance (`7:46`), **Icon** instances and **Privacy link** (`7:68`) instance. Stacked variants nest **Email input** (`8:61`). Text uses shared styles and tokens |
| Context duplication | The Inline pill (Mist container with value + button) is a local frame, because it is a different shape from the stand-alone Email input. The field label, error message (icon + text) and microline are local frames repeated per variant. **Consequence:** copy changes to these text nodes don't propagate automatically. They were applied by script to every variant, and the text read-back confirms all are identical. This is accepted: rebuilding them as nested components would change no output, and the brief says not to rebuild solely for architecture. In code it is one component with props (`layout`, `surface`, `state`) |
| Propagation | Button label and state, the Privacy link underline, icons and the Email input states propagate from their components |
| Logical vs visual states | Valid → Populated; Retry → Submission error (documented) |
| Detached instances | **0** on pages 02–05 (checked with `detachedInfo`) |
| Unnecessary overrides | Page instances override only name or size (width checks). No text overrides of the copy |

## Phase 9.7 asset notes (approved 2026-12-09, D9-14)

- **Icons:**
  - All `Icon/*` instances are implemented as inline SVG from `assets/icons/icon-<name>.svg` (23 files, `currentColor`), with one method site-wide.
  - Stroke rule (AS-07): 1.5 at ≤ 16 px, 1.75 at 24 px, plus exactly five exceptions at 1.75: sidebar `dashboard`, Product button `plus`, carry-over `link`, Tick `check`, and the lock marks (ASSET_SPECIFICATION §7.3).
  - `Icon/chevron-down` `6:79` is unused and not exported.
- **Logo** `82:8`: exported as SVG (both variants). The hit area comes from link padding (AD-05), never from the SVG.
- **Product-UI components** inside PVs (Product button, Status chip, Tabs, Toggle, Menu · New, Browser bar and similar) are rendered as **inert, non-semantic** markup inside the PV composition (ASSET_SPECIFICATION §5.1). They are never `<button>`, `<a>` or `<input>`.
- **Waitlist form** `8:329` Loading variant: `spinner` icon, replaced by a static glyph under reduced motion (INT-FORM-07).

## Phase 9.8 notes

- **Privacy-notice page** (Figma `156:2095` / `156:2164`) reuses Navigation bar, Footer and Text link with no new variants. On that page:
  - nav links point to `/#how-it-works` etc. and no nav item is Active (`aria-current` absent);
  - the logo link goes to `/`;
  - the footer "Privacy notice" link carries `aria-current="page"`;
  - the header CTA goes to `/#waitlist`.
- **Waitlist form** `8:329`: the typed-value text in the two Inline variants (`90:360`, `90:414`) was refreshed to render `text/primary` (TK-07; it rendered black).
- The engineering component tree, inputs, states and acceptance criteria are in DEVELOPER_HANDOFF §7.
