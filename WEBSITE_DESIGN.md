# FlowDesk Website Design (Phase 7)

**Phase:** 7. High-fidelity desktop website design
**Date:** 2026-12-07
**Status:** **Phases 7A, 7B and 8 approved.** Phase 9 (consolidation and handoff) is in progress: 9.1, 9.2 and 9.3 approved (9.3 with closure corrections). The 9.4 responsive specification is in RESPONSIVE_SPECIFICATION.md (approved 2026-12-09; RS-06 → Option C, RS-08 → Option A applied). The 9.5 interaction specification is in INTERACTION_SPECIFICATION.md (approved 2026-12-09) and supersedes §10 and §21 where they differ; the 7B SPEC cards in Figma carry a "superseded" note. The 9.6 accessibility specification is in ACCESSIBILITY_SPECIFICATION.md (approved 2026-12-09 with AD-01 – AD-05; menu-panel current row added) the 9.7 asset specification in ASSET_SPECIFICATION.md + ASSET_MANIFEST.json (approved 2026-12-09 with AS-01 – AS-07), and the 9.8 handoff in DEVELOPER_HANDOFF.md + IMPLEMENTATION_PLAN.md (awaiting approval). 9.8 added the privacy-notice design reference, favicon and social image in section `156:2094` (page 04, below the homepage), with an annotation board `139:2082` to the left of the desktop frame. Design-level changes at the 9.5 closure and in 9.6: nav Active indicator Ink (MC-07) and the S05 Active dot ring (AX-06); no frame size changed. Phase 9.4 changed the tablet frame `59:2082` only in constraints and max-widths (no visual change at 768).

**Phase 9.2 changes affecting this document**
- Text styles were renamed by role (map in DESIGN_SYSTEM.md §15.3; e.g. H1/Desktop → Heading/Section/Desktop).
- The desktop S06 heading is now 56 px (frame 8872 tall).
- Breakpoints are updated in §21. The §0 and §15 weaknesses remain open for the refinement phase.

**Phase 9.3 closure (2026-12-09)**
- The hero form now carries the demo microline (2 lines). Desktop S01 grew 720 → 739 to keep the approved gap above the dashboard.
- The FAQ 1 and FAQ 9 answers changed (S08 +26 at every breakpoint).
- Frame heights: desktop **8936**, tablet **10716**, mobile **12623**.

**Phase 9.3 changes affecting this document (2026-12-09)**
- **S09:** the approved O-02 microline ("This is a demo waitlist. Your email won't be submitted or stored." + Privacy notice) wraps to 2 lines in the Inline Dark form. S09 is now 737 tall (was 718) and the desktop frame is **8891** tall. Tablet and mobile heights are unchanged. The annotations were checked, and nothing overlaps.
- **Form behaviour (§10):** the form now has the nine simulated states, the O-01 success copy and the retry. The S01 and S09 spec annotations were updated to match. The full spec is in COMPONENT_SPECIFICATION.md §D and supersedes the form-state wording in §10.
- **Skip link:** now a component (`90:898`). It is the first focusable element and appears above the sticky navigation on keyboard focus (COMPONENT_SPECIFICATION.md §B.1).
- **FAQ, menu trigger, buttons and links:** hover and focus-visible variants now exist (COMPONENT_SPECIFICATION.md §5).
**Figma:** page `04 — Desktop Website` (`23:308`), section `22:782`, frame **`43:5` "FlowDesk — Homepage · Desktop 1440"** (1440 × 8848). Annotations sit to the right of the frame in the same section.
**Link:** https://www.figma.com/design/AvdezKqGvnT7unG3PWPDfO?node-id=43-5
**Screenshots (exports/):**
- Phase 7A:
  - `P7A-hero-preview-full-1440.png`
  - `P7A-viewport-1440x900.png`
- Phase 7B, whole page:
  - `P7B-homepage-full-1440.png`
  - `P7B-homepage-reduced-zoom-33.png`
  - `P7B-homepage-with-annotations.png`
- Phase 7B, one file per section: `P7B-S03-problem.png` → `P7B-S10-footer.png`

Sources:
- Planning docs: WEBSITE_IA.md, WEBSITE_COPY.md, ART_DIRECTION.md §1–5, DESIGN_SYSTEM.md, PRODUCT_VISUALS.md.
- Reference captures in `references/desktop/`.

---

## 0. Deferred design refinements (recorded at 7A approval)

These six concerns were raised when Phase 7A was approved. They are **deferred to the final design-refinement phase**. Phase 7B did not try to resolve them. Its only adjustments were the ones needed to keep the complete page consistent (§9.4).

| # | Concern | Status |
|---|---|---|
| DR-01 | Overall visual sophistication and distinctiveness | Deferred |
| DR-02 | Dashboard visual craftsmanship | Deferred |
| DR-03 | Brand identity and logo treatment (the wordmark is still the Phase 5 placeholder, V-07) | Deferred |
| DR-04 | Execution of the Thread decorative motif | Deferred |
| DR-05 | Product illustration depth and visual emphasis | Deferred |
| DR-06 | Comparison with the premium visual quality of the Hirely reference | Deferred |

§13 lists further weaknesses seen in 7B, as input to the same phase.

---

## 1. Frame structure (7A, unchanged)

| Layer (top → bottom of the stack) | Type | Notes |
|---|---|---|
| `S00 · Navigation` | Instance of Navigation bar (Desktop, Top) | Absolute at 0,0; transparent over the hero |
| `Thread · connection dot` | 8 px ellipse, `thread/marker` | Where the thread meets the product frame |
| `S02 · Product preview` | Auto Layout (vertical, gap 24, bottom 128) | Preview frame → caption + audience line (gap 40) |
| `S01 · Hero` | Auto Layout (vertical, top 168, gap 32), fixed 720 h | Badge → headline stack (H1 + sub, gap 24) → waitlist form |
| `Thread · hero → dashboard` | Vector, 2 px `thread/line`, round caps | Leaves the form's right edge, turns down, passes behind the dashboard |
| `Atmosphere · Apricot glow` | Ellipse, `bg/accent-subtle`, 60 % opacity, layer blur 240 | Behind the form; fades to white before the viewport edges |

The page frame is a vertical Auto Layout (1440 wide, `bg/page`, `Grid/Desktop 1440` applied). The nav, glow and thread are absolutely positioned inside it, so they don't affect the flow. Phase 7B appended S03–S10 to the same Auto Layout, in order.

## 2. Key measurements (1440 × 900 first viewport)

| Element | Value | Rule it follows |
|---|---|---|
| Nav | 72 h; logo at the 120 margin; dark "Join the waitlist" at the right margin | ART_DIRECTION §1.4 S00 |
| Badge top | y = 168 | "Top padding ≈ 168 (including the nav)" |
| H1 | Display/Desktop (Bricolage 84 / 102 %, −2 %), 2 lines with an intentional break: "From first enquiry / to final invoice." | The only display-scale element in the hero (RF-02 a) |
| Sub-copy | Body/Large 19, `text/secondary`, 3 hand-broken lines (≈ 604 wide) | See deviation 1 |
| Form | Waitlist form, Inline · Light · Default (480), with the microline | One compact row, no card (RF-02 b) |
| Hero text block | y 168 → 670 (≈ 500 tall) | "≈ 520 tall" |
| Dashboard top | y = 760, so **140 px** shows above the fold | "Product frame's top ≈ 140 px visible" · RF-02 d |
| Dashboard | 1104 wide (x 168 → 1272), PV-01 at 1× | Product stage ≈ 1104 |
| Fade | Bottom ≈ 300 px of a 720 px crop fades to `bg/page` | "Bottom 25 % faded into white" |
| Caption | Caption 13, `text/muted`, 24 below the preview frame | D-05 |
| Audience line | Body/Default 17, `text/secondary`, 40 below the caption | S02 content 3 |

## 3. Major design decisions (7A)

1. **One connected composition.** The hero ends at a fixed 720 px. The preview frame starts there with the dashboard inset 40 px, so the product rises out of the hero's glow.
2. **Glow instead of a gradient.** One apricot ellipse (`bg/accent-subtle`) with a heavy layer blur keeps the colour on a variable and has no hard edges.
3. **The thread starts at the action.** A 2 px `thread/line` vector leaves the form pill and ends at an 8 px dot on the dashboard's top edge. Inside the product it surfaces as the Fernhill row marker.
4. **Accent discipline.** Orange appears only on the form button, the badge dot and the thread. The nav CTA is dark, so the hero form ranks first.
5. **The product is cropped and faded** at 720 px, so the section closes on the caption.
6. **One source for PV-01.** The website places an instance of component `43:4`.

## 4. Comparison with the reference (Hirely) design principles (7A)

| Principle seen in the reference | Hirely | FlowDesk 7A |
|---|---|---|
| Centred hero anatomy: badge → 2-line H1 → sub → action → product peek | Yes | Same anatomy; the action is an email form (D-01) |
| Display headline dominates (≈ 86 px, 2 lines) | 86 px grotesk | 84 px Bricolage Grotesque, −2 % tracking |
| Product rises out of the hero, top visible above the fold | ≈ 200 px visible | ≈ 140 px visible, so the form stays the focus |
| Atmospheric background | Large noise gradients | One warm apricot glow, no grain |
| Accent use | Lime CTA plus multicolour icons | A single orange action |
| Product framing | Raster image, faded bottom | Native, editable instance, faded, with an "illustrative" caption |
| Nav | 5 menus, cart, two auth buttons | 4 anchors and 1 CTA |
| Credibility strip under the product | Logo strip | Audience line; no logos (IA §4) |

## 5. Deviations from the approved art direction (7A)

1. **The sub-copy runs to 3 lines, not ≤ 2.** Fitting the approved copy on 2 lines would break the "max 6 columns" width rule, so I kept the readable width.
2. **The thread starts at the form pill's right edge**, so it doesn't cross the microline.
3. **The dashboard is cropped at 720 px** before the fade.
4. **The hero form keeps its visible "Email address" label** for accessibility.

## 6. Technical notes (7A)

- **Fade mask.** A `bg/page` rectangle masked by a linear-gradient mask. Only the mask's alpha matters; its stops are not a visible colour.
- **Gradients can't be bound to variables** through `use_figma`, which is why the glow is a blurred solid ellipse.
- **The nav is a static "Top" state.** The "Scrolled" variant exists in the component.

---

# Phase 7B: S03–S10

## 7. Page structure and rhythm

| Section | Layer | y (in frame) | Background | Composition |
|---|---|---|---|---|
| S03 Problem | `S03 · Problem` | 1717–2415 | **Mist band**, full bleed, apricot glow on the right | Centred, text only. Eyebrow + 5-line editorial statement (H1/Desktop 56) + supporting line |
| S04 Connected approach | `S04 · Connected approach` | 2415–3071 | White | Centred Heading group, then three unboxed principles (4 + 4 + 4 columns) |
| S05 How it works | `S05 · How it works  #how-it-works` | 3071–4135 | White | Left sticky column (5 cols) + right sticky stage (7 cols), stacked cards |
| S06 Built for the details | `S06 · Built for the details  #features` | 4135–5727 | White, with Mist and Apricot cards | Split title (H2 left, description right), then a 7 + 5 / 5 + 7 bento |
| S07 What's included | `S07 · What's included  #scope` | 5727–6766 | **Mist band** | Centred Heading group, 4 × 2 White tiles, then a Planned / Not included row |
| S08 FAQ | `S08 · FAQ  #faq` | 6766–7742 | White | Columns 1–5 heading and button; columns 7–12 nine accordion items |
| S09 Waitlist | `S09 · Waitlist  #waitlist` | 7742–8460 | **Forest Ink block** (radius 32) on White | Closing CTA component, the only dark surface |
| S10 Footer | `S10 · Footer` | 8460–8848 | White | Brand block, three link columns, hairline, concept disclosure |

**Background rhythm:**
- Order: White (hero, preview) → Mist → White → White → White + cards → Mist → White → Dark → White.
- Neither tonal band touches the other.
- The dark block appears once, at the conversion point.

**Horizontal alignment:**
- Every section uses the 120 px margin and the 1200 content width.
- Spans follow the 12-column grid:
  - 5 + 7 in S05 and S08 (486 + 690 / 588).
  - 7 + 5 and 5 + 7 in S06.
  - 3 × 4 in S04.
  - 4 × 3 in S07.
  - 4 + 6 in S10.

**Vertical rhythm:**
- Sections use 128 px padding.
- Two white-to-white joins would have stacked 256 px of empty space, so they are trimmed:
  - S04 bottom is 56.
  - S05 bottom is 64.
- Title to content is 56–72.

## 8. Design decisions (7B)

1. **S03 is set like an editorial pull-quote, not a feature block.**
   - The statement is hand-broken into its natural units: three short "tool" lines, then the two-line payoff.
   - The fragments are Moss, and the payoff "And the only thing connecting them is you." is Forest Ink. The visitor reads the scatter first, then the point.
   - There is no product image. The only decoration is a soft apricot glow on the right edge, which echoes the hero.
2. **S04 is the quietest section on the page.**
   - Three principles sit on a thin top rule, each with a 32 px line icon (user · link · dashboard), an index number (01–03), an H3 and a description.
   - There are no boxes, fills or shadows, so it reads as an argument, not as a feature grid.
3. **S05 shows the scroll interaction in one static frame.**
   - The frame is the state where **step 3 is active**: steps 1–2 are done, step 3 is expanded on Apricot Tint with an orange dot, and steps 4–5 are still to come.
   - On the right, the PV-05 card sits in front. The PV-03 and PV-04 cards peek above it as narrower stacked cards (90 % and 95 % width, offset 0 / 22 / 48 px), which is how the sticky stack looks mid-scroll.
   - A caption row under the stage shows the progress dots, "Step 3 of 5" and the approved fragment caption.
   - The planned-contracts note sits under step 2 on the step connector, in Caption/Lichen.
   - All five states are shown in the annotation strip beside the page (§10).
4. **S06 alternates focal points so no two cards share a composition.**
   - The bento is a checkerboard:
     - A: visual on top, then copy.
     - B: copy on top, then visual.
     - C: visual on top.
     - D: copy on top, on the single Apricot card.
   - Copy blocks zig-zag across the grid. Each card's focal point is its own fragment: the invoice table, the billing-model tiles, the version history and the shared client view.
   - Visuals bleed to the card edges (radius 24 clips them).
5. **The S06 title is split** (H2 on the left over 7 columns, description on the right over 4 columns, aligned to the bottom). S04 and S07 use centred titles and S05 and S08 use left-column titles, so the split varies the title pattern.
6. **S07 leads with value (RF-04).**
   - The eight White capability tiles take most of the band.
   - "Planned" and "Not included" are two short hairline-topped text blocks in 15 px Moss, aligned to columns 1–7 and 8–12.
   - There are no prices, columns of ticks or crosses, highlighted tiers or buttons, so the section can't be read as a pricing table.
   - The footnote "Planned features aren't scheduled yet." sits under Planned.
7. **The S08 FAQ uses the FAQ component.** Item 1 is Open and items 2–9 are Closed. The left column holds the H2, description and dark button, and is marked sticky.
8. **S09 reuses the Closing CTA component (Desktop) unchanged:**
   - Forest Ink block, radius 32.
   - Haze eyebrow and white display headline.
   - Waitlist form (Dark).
   - The microline "We'll only use your email for FlowDesk early-access updates." with the Privacy notice link.
   - The thread enters at top centre and ends as the orange dot beside the form, which completes the motif's path.
   - No extra decoration and no claims.
9. **S10 is minimal.**
   - Logo + brand line, then three link columns (Product · Early access · Legal) using Footer link instances.
   - A hairline, then the concept disclosure in Caption/Lichen.
   - No contact, social, legal entity or © line (D-07).
10. **The Thread motif appears only where the art direction allows it:** hero form → dashboard (S01–S02), the S05 step connectors and the S09 entry thread and dot. It is absent from S03, S04, S06, S07 and S08.
11. **CTAs.** There are 6 entry points, all labelled "Join the waitlist":
    - Nav button (dark).
    - S01 form (orange).
    - S05 button (dark).
    - S08 button (dark).
    - S09 form (orange).
    - S10 footer link.

    Orange buttons appear only on the two forms, so the forms rank above the buttons.

## 9. Construction

### 9.1 What the page is built from
- Native Auto Layout frames throughout, with nothing flattened. Section and layer names are meaningful and carry their anchors (`#how-it-works`, `#features`, `#scope`, `#faq`, `#waitlist`).
- Colours are bound to variables. Spacing and radius are bound to tokens wherever the value is on the scale. The 120 px side margin and 19 / 23 px connector offsets are raw values (§11).
- Every text uses a named text style (§12). Fonts are Inter and Bricolage only.
- **Instances used:**
  - Section label
  - Heading group (Center/Left)
  - Button (Secondary)
  - Text link
  - Workflow step (Active/Inactive)
  - Capability tile (White)
  - FAQ item (Open/Closed)
  - Closing CTA (Desktop)
  - Logo
  - Footer link
  - Icons
  - Waitlist form variants (in the annotations)

### 9.2 Linked product visuals
The nine desktop stage frames on page 03 were converted **in place** into components:

| Stage | Component |
|---|---|
| PV-03 | `47:1004` |
| PV-04 | `47:1005` |
| PV-05 | `47:1006` |
| PV-06 | `47:1007` |
| PV-07 | `47:1008` |
| PV-08 | `47:1009` |
| PV-09 | `47:1010` |
| PV-10 | `47:1011` |
| PV-11 | `47:1012` |

S05 and S06 place instances of them. Editing a stage on page 03 updates the homepage.

### 9.3 New local structures (not components)
The S06 bento cards are local Auto Layout frames, not Feature card instances. The Feature card's "Visual slot" is a plain frame inside the component, so an instance can't hold a nested product-visual instance. The cards use the same tokens: Mist or Apricot fill, radius 24, padding 32, H3 + Body/Default.

### 9.4 Changes to existing components (made for consistency)
- **FAQ item `14:230`.** The question row and answer panel had no inner padding: the text touched the 6 px outer inset, a Phase 5 defect. I added `space/12`/`space/16` padding to the question row and `space/16` to the answer panel. The item now follows the concentric 20 → 14 radius intent.
  - Closed: 60 h.
  - Open (item 1): 144 h.
- **PV-01 `43:4`.** The "1 overdue" emphasis in the Outstanding metric (a 6B refinement) had a Medium font override with no style. I applied `Product/Label`. The look is unchanged.

## 10. Motion and interaction specification

> **Superseded (Phase 9.5).** [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md) is now the implementation reference. This section is kept as the approved 7B record; the proposed differences are listed in INTERACTION_SPECIFICATION §15 (MC-01 to MC-08).

The spec is in the file as **annotation cards to the right of the page frame**, aligned with each section and marked "SPEC". They are not website content. **None of these interactions are functional or prototyped.** This file is a static design. Every movement uses easing `cubic-bezier(0.2, 0.7, 0.2, 1)`, with transform and opacity only.

| Interaction | Behaviour | Timing | Reduced motion |
|---|---|---|---|
| **Sticky navigation** | `position: sticky`, top 0, 72 h. Starts in the "Top" state, transparent over the hero. After 24 px of scroll it switches to the "Scrolled" variant (white + `border/subtle` hairline). | 200 ms fade | Instant swap |
| **Anchor links** | How it works → `#how-it-works` · Features → `#features` · What's included → `#scope` · FAQ → `#faq`. Smooth scroll, offset 88 px (72 nav + 16). Focus moves to the section heading (tabindex −1). Nav, S05, S08 and footer "Join the waitlist" go to `#waitlist` and focus the S09 email field. | Native smooth | Instant jump |
| **Hero entrance** | Badge, H1 line 1, H1 line 2, sub-copy and form rise 16 px and fade in, staggered 70 ms | 600 ms each | Fade ≤ 150 ms, no rise |
| **Hero form states** | Waitlist form `8:329` variants, shown in the annotation as instances:<br>**Default → Focus:** ring appears instantly.<br>**Submitting:** arrow becomes a spinner, label "Joining…", button disabled.<br>**Errors:** text appears under the field with a 4 px rise and error border, no shake; linked with `aria-describedby` and announced.<br>• Empty: "Enter your email address."<br>• Invalid: "Enter an email address like name@example.com."<br>• Server: "Something went wrong on our side and you haven't been added yet. Please try again." (keeps the email)<br>**Success:** the form crossfades to "You're on the list.", and focus moves to the message. | Error 200 ms · success 300 ms | Swaps with a ≤ 150 ms fade; spinner kept |
| **Product preview reveal** | Frame rises 56 px and scales 0.97 → 1. Then the thread draws from the form to the dashboard and the Fernhill marker. | 900 ms (+250 delay); thread 800 ms | Static frame and thread |
| **S03 statement fill** | Scroll-linked. The three fragment lines change from Moss to Forest Ink one line at a time, between 70 % and 35 % of viewport height. The payoff is always Forest Ink. The frame shows the at-rest state. | Scroll-scrubbed | All lines shown filled |
| **Scroll reveals** | S04 principles, S07 tiles and section headings fade in and rise 24 px once, when 20 % visible. Siblings are staggered 60 ms (max 4). They don't reverse. | 500 ms | Instant or ≤ 150 ms fade |
| **Sticky workflow cards (S05)** | **Desktop (≥ 1024):**<br>• The section is a scroll track of about 5 × 100 vh.<br>• The left column and the stage are both sticky at top 112.<br>**Step n becomes active:**<br>• Card n slides up into the stage.<br>• The previous card scales to 0.96, moves up 20 px and dims slightly.<br>• The step dot fills orange and the thread segment grows to that step.<br>• Its description expands.<br>• The caption updates.<br>**Accessibility:** "Skip the walkthrough" moves focus to `#features`. Steps are real headings, and the visuals have alt text.<br>**In the file:** an annotation strip shows all five states. | Scroll-scrubbed; description 240 ms | Static stacked list (the mobile pattern): each step followed by its visual, all descriptions open |
| **S06 card entrance + hover** | Cards fade in and rise 24 px at 20 % visible; row 2 starts 80 ms after row 1. On desktop hover, the fragment lifts 4 px. Cards are not links. | 500 ms / 200 ms | No rise or lift |
| **FAQ accordion** | Independent: several items can be open at once. Item 1 may start open. Each question is a `button` with `aria-expanded` and `aria-controls`; Enter and Space toggle it. The plus rotates to ×, and the panel height animates. | 240 ms / icon 200 ms | Opens instantly; icon swaps |
| **Final form (S09)** | The same states and copy as the hero, using the Dark variants. On success, the form is replaced in place by "You're on the list." and the thanks line. An already-registered email gets the same message (OQ-11). The thread and dot are decorative and `aria-hidden`. | As the hero | As the hero |
| **Reduced motion (all)** | `prefers-reduced-motion: reduce`:<br>• No translate or scale. Reveals are instant or a ≤ 150 ms fade.<br>• The thread is drawn statically.<br>• S03 is shown filled.<br>• S05 is the static list.<br>• Anchor scrolling is instant.<br>• Spinners stay. | — | — |

## 11. Deviations (7B)

1. **S03 payoff colour.** ART_DIRECTION describes the whole statement filling from Moss to Forest Ink. In 7B the payoff is **always** Forest Ink, and only the three fragment lines fill. The frame is therefore readable statically, and the point of the section shows even before scrolling. In reduced motion everything is filled, as specified.
2. **S03 statement line breaks.** The statement is hand-set into 5 lines using line separators, rather than wrapped at 9 columns. This avoids a widow ("them is you.") and makes the list structure visible. The band is 698 tall rather than ≈ 560.
3. **S04 index numbers (01–03)** were added next to the icons. They are a small editorial device, not copy.
4. **S06 cards are local frames**, not Feature card instances (§9.3). The cards are 549 (row 1) and 575 (row 2) tall, not ≈ 480, because the stage visuals are 380 tall and C's copy runs to 4 lines.
5. **S06 title is split** rather than stacked.
6. **S07 "Not included".** It is set as a heading ("Not included") with the items on the next line, sentence-case, in parallel with "Planned". The approved copy is a single bold-prefixed line. The words are unchanged.
7. **S09 headline wraps to 3 lines** ("…together."). That is the approved Closing CTA component at its max 8 columns, and I didn't change it.
8. **S05 back cards are cropped narrower (612 / 646), not scaled.** Scaling an instance turns its text styles into raw sizes, so the cards are resized and cropped instead, which keeps them fully on-system.
9. **Raw values.** Two values aren't on the spacing scale (no `space/120` token):
   - The 120 px side margin.
   - The 19 / 23 px connector offsets of the planned note, which align it with the step dot.

   They are raw values, the same as the 7A hero.

## 12. QA results (frame `43:5`, after fixes)

| Check | Result |
|---|---|
| Section order | S00 → S10 in IA order; anchors in layer names |
| Instances | 248, **0 broken** |
| Hard-coded colours | **0** unbound visible solid paints. The one gradient is the 7A fade mask (alpha only, intentional). |
| Text styles | 386 visible texts, all styled except the placeholder "Wordmark" ×2 (intentional since Phase 5, V-07). Fixed in this pass: 27 texts in the scaled back cards (rebuilt unscaled) and the PV-01 "1 overdue" range. |
| Fonts | Inter and Bricolage Grotesque only |
| Text < 12 px | 0 |
| Clipping | 15 texts are clipped, all by design: the cropped edges of the S02 dashboard, the S05 stage and the S06 visuals. No UI copy, heading or form is clipped. Before the FAQ fix, the FAQ items had no inner padding; this is now fixed. |
| Copy | Every string matches WEBSITE_COPY.md. Exceptions: deviation 6 (Not included), and the curly apostrophes I typed in new text, while the Phase 5 Closing CTA microline keeps a straight one (§13). |
| Data | S05/S06 reuse the approved PV-03 to PV-11 stages unchanged; the Fernhill figures reconcile as in Phase 6. |
| CTA labels | 5 button or form CTAs + 1 footer link, **all "Join the waitlist"**. No other CTA wording. |
| Unsupported claims | None found by text scan or review: no pricing, statistics, logos, testimonials, integrations, AI, security or certification claims, payment processing or ©. Non-goals appear only as "Not included" or "No". |
| Contrast | Body text pairs follow ART_DIRECTION §6 and the approved pairs:<br>• Moss on White/Mist for secondary text.<br>• Lichen only for captions on White/Mist.<br>• White and Haze on Forest Ink in S09.<br>No orange text: the eyebrow uses `text/accent` (Deep Orange #84430A). |
| Grid | All content starts at x = 120 and ends at x = 1320; column spans per §7 |
| Visual review | Full size (each section at 1440) and reduced zoom (whole page at ≈ 33 % and the section with annotations). Issues found and fixed:<br>• zero side padding (a non-existent token)<br>• S05 note gap<br>• unequal S06 and S07 heights<br>• FAQ padding<br>• 256 px white-on-white gaps<br>• footer heading misalignment by 2 px<br>• planned-note connector colour |

## 13. Technical limitations (7B)

- **Interactions are not prototyped.** Sticky behaviour, scroll scrubbing, reveals, accordion and form states are documented as annotations and variants, not Figma prototype links.
- **No sticky preview in Figma.** Sticky positioning is specified, not simulated, because the frame is a single long Auto Layout.
- **The Feature card can't host nested instances** (§9.3). A future component revision could use a slot or instance-swap property.
- **Instance `rescale()` turns text styles into raw sizes** (seen in this phase). The thumbnails in the annotation strip are scaled to 0.3, so their texts are unstyled. They are annotations, not page content.
- **No `space/120` token**, so the page margins are raw values.
- The file still needs renaming by hand ("FlowDesk — MCP Sandbox" → "FlowDesk — Website Design").

## 14. Visual narrative

The page reads as one story told in the order a freelancer lives it:
1. **Hero, S01–S02:** a promise and the proof. The thread leaves the form and lands on a real-looking dashboard.
2. **Problem, S03:** the page slows down for a single quiet statement on Mist about the scattered tools.
3. **Connected way, S04:** the answer as three principles, left deliberately unboxed and calm.
4. **How it works, S05:** the thread returns as the step connector. Fernhill Bakery is followed from lead to partial payment, one card at a time.
5. **Built for the details, S06:** a denser bento of four specific fragments that rewards a closer look.
6. **What's included, S07:** a calm inventory on Mist, with honest limits stated plainly.
7. **FAQ, S08:** answers the remaining doubts (availability, payments, pricing).
8. **Waitlist, S09:** the dark block concentrates the page's only heavy contrast on the decision. The thread ends as a dot beside the form.
9. **Footer, S10:** closes quietly and states that the product is fictional.

## 15. Aesthetic weaknesses (input for the refinement phase)

1. **S04 is very sparse.** Three small icons and short paragraphs on white, between S03 and S05, can feel under-designed rather than intentionally quiet. (DR-01)
2. **The S05 stacked-card effect is subtle.** The peeking back cards are thin Mist strips, and the stack doesn't read strongly at reduced zoom. (DR-04, DR-05)
3. **The S06 visuals are dense and cropped at hard edges.** Crops land mid-row (e.g. the PV-08 deadlines and the PV-10 history), which looks accidental rather than art-directed. (DR-05)
4. **The S03 statement is long** at 5 display-size lines, and the right-side glow is barely visible. (DR-01)
5. **The S09 headline wraps to 3 lines** with a short last line ("together."). (DR-01)
6. **The S08 left column is empty below the button** in the static frame. It relies on stickiness that a static view can't show.
7. **The placeholder wordmark** in the nav and footer is still Phase 5. (DR-03)
8. **Similar Mist-on-white card language** in S05, S06 and S07 makes the middle of the page tonally uniform. The single Apricot card is the only accent surface. (DR-01, DR-06)
9. **Apostrophes are inconsistent.** The Closing CTA component microline uses a straight apostrophe; new copy uses curly ones.
10. **Compared with Hirely:** no atmospheric texture, illustration or motion carries visual delight below the hero. The page relies on typography and product fragments alone. (DR-06)

## 16. Progress

| Part | Sections | Status |
|---|---|---|
| 7A | S00 Navigation · S01 Hero · S02 Product preview | **Approved** (2026-12-07) |
| 7B | S03–S10 + motion and interaction annotations | **Approved** (2026-12-07) |
| 8 | Tablet 768 + mobile 390 homepages, menu states, responsive spec (page 05) | **Complete, awaiting approval** |
| — | Final design refinement (§0, §15, §27) | Not started (needs approval) |

---

# Part 3: Phase 8, responsive website (page 05 — Responsive Website)

## 17. Where things are

Everything is in section `22:784` on page `05 — Responsive Website` (`23:309`).

| Item | Node | Link |
|---|---|---|
| **Tablet homepage** "FlowDesk — Homepage · Tablet 768" (768 × 10671) | `59:2082` | https://www.figma.com/design/AvdezKqGvnT7unG3PWPDfO?node-id=59-2082 |
| **Mobile homepage** "FlowDesk — Homepage · Mobile 390" (390 × 12579) | `62:3123` | https://www.figma.com/design/AvdezKqGvnT7unG3PWPDfO?node-id=62-3123 |
| Mobile menu, expanded (390 × 844) | `65:2060` | https://www.figma.com/design/AvdezKqGvnT7unG3PWPDfO?node-id=65-2060 |
| Tablet menu, expanded (768 × 640) | `65:2114` | https://www.figma.com/design/AvdezKqGvnT7unG3PWPDfO?node-id=65-2114 |
| Width checks: copies of representative sections at 320 / 375 / 430 / 820 / 1024 | `65:2173`, `65:2201`, `65:2229`, `65:2257`, `65:2328` | Not design deliverables |
| Responsive interaction spec ("SPEC" cards, right-hand column) | Section `22:784` | — |

**Screenshots (exports/):**
- Full pages: `P8-tablet-768-full.png` and `P8-mobile-390-full.png`.
- Mobile sections, one file each: `P8-mobile-S00-S01-hero.png` → `P8-mobile-S10-footer.png`.
- Menu states: `P8-mobile-menu-expanded.png` and `P8-tablet-menu-expanded.png`.
- Reduced zoom: `P8-tablet-reduced-zoom-33.png` and `P8-mobile-reduced-zoom-50.png`.
- Overview of page 05 (with annotations): `P8-responsive-page-overview.png`.
- Width check: `P8-qa-320.png`.

## 18. System values used

| | Tablet 768 | Mobile 390 |
|---|---|---|
| Grid style | `Grid/Tablet 768`: 8 columns, gutter 20, margin 32 | `Grid/Mobile 390`: 4 columns, gutter 16, margin 20 |
| Content width | 704 | 350 |
| Section padding (top/bottom) | 72 (`space/72`); 40 at white-to-white joins | 56 (`space/56`); 32 at white-to-white joins |
| Hero top padding (includes the 72 nav) | 128 | 112 |
| Display H1 | Display/Tablet 60 (same 2-line break as desktop) | Display/Mobile 44, hand-set to 3 lines: "From first / enquiry to / final invoice." |
| S03 statement | H1/Tablet 44 | H2/Mobile 26 |
| Section H2 | H2/Tablet 34 | H2/Mobile 26 |
| Description | Body/Large 19 | Body/Large Mobile 17 |
| Body text | Body/Default 17 | Body/Default Mobile 16 |
| Eyebrow → H2 / H2 → description | 12 / 16 | 12 / 16 |

**How the type is set.** Heading group instances keep their component and get text-style and spacing overrides. No duplicate heading components were made.

**H1 vs H2.** The H1 stays clearly larger than the H2 at every width: 60 vs 34 on tablet and 44 vs 26 on mobile ([Ref] B13).

## 19. Section-by-section decisions

| Section | Tablet 768 | Mobile 390 |
|---|---|---|
| **S00 Nav** | The four links don't fit beside the logo and CTA, so the bar shows the logo, the dark "Join the waitlist" button and the menu trigger (existing Tablet variant). The menu panel lists the four anchors. | Logo and menu trigger (existing Mobile variant). A 350 px bar has no room for the 195 px CTA, so it moves into the menu panel (ART_DIRECTION §1.5 fallback). The hero form is the primary action on the first screen. |
| **S01 Hero** | Centred. Badge → H1 (2 lines) → sub-copy (540 wide, 3 lines) → Inline form (480) with label and microline. A smaller apricot glow (600 × 380) is centred behind the form. | Badge → H1 (3 lines) → sub-copy (full width) → **Stacked form** (label, 48 px field, full-width orange button, microline). No glow, because large blurs are avoided on mobile (ART_DIRECTION §5.2). Everything through the button fits in an 844 px screen. |
| **S02 Preview** | PV-01 at 1× (13–14 px UI text). The crop window starts at the sidebar's edge (220 px trimmed) and bleeds off the right edge of the viewport. The metric row, the invoice table with the Fernhill row, and the start of the deadlines panel are visible. A 240 px fade, then the caption and audience line. | **PV-01m** (Outstanding → Deadlines → Recent activity) full bleed, with a 120 px fade over the peeking third card. The caption is kept. |
| **S03 Problem** | Mist band. The same 5-line editorial setting at 44 px, plus the right-hand glow. | Mist band, one sentence per line at 26 px, no glow. The payoff stays Forest Ink. |
| **S04 Approach** | Three **editorial rows**: icon + index, then the title in 210 px, then the description fills the rest. At 704, three columns would give 221 px lines of 6+ lines each. | Three stacked rows: icon + index on the left, then title + description (ART_DIRECTION: "icon left of text"). |
| **S05 How it works** | **Not sticky.** Mobile fragments are 350 wide; a sticky split would scale the desktop stage to about 50 %, giving 6–7 px UI text and failing the "≥ 12 px" rule. Instead there are five rows: step text on the left (new *Sequential* step, description always visible), its mobile visual on the right (350) with the fragment caption. One continuous orange thread joins the dots. The planned-contracts note sits under step 2. | Five sequential blocks: "Step n of 5" + title + description → mobile visual (350) → caption → a short orange thread segment to the next step. The button and the "Skip the walkthrough" link sit above the sequence. |
| **S06 Details** | **Single column of four full-width cards** (copy beside a 350 mobile visual), alternating sides A → right, B → left, C → right, D → left. D is the only Apricot card. The visuals have different heights (292–513), so the cards don't repeat. | Single column A → D. Visual-top and copy-top alternate (A visual, B copy, C visual, D copy on Apricot), so the focal point keeps changing. Visuals at 1× mobile scale. |
| **S07 Included** | 2 × 4 White tiles (342 wide, row-equalised), then Planned / Not included as two equal hairline-topped blocks. | Eight **Row tiles** (new variant: check left, name + benefit right, full width). Then Planned, then Not included, stacked. Nothing is collapsed or pricing-like. |
| **S08 FAQ** | Stacked: heading + description + dark button, then the 9-item accordion at full width (item 1 open). | The same. Answers use Body/Default Mobile 16; question rows are 60 tall or more. |
| **S09 Waitlist** | Closing CTA · Tablet (radius 32, padding 96/48, Inline form). The content is now fluid (608), so the headline sets in 2 lines. | Closing CTA · Mobile (radius 24, padding 48/20, Stacked form, thread kept). |
| **S10 Footer** | Brand block on top, three link columns below, hairline, disclosure. | Brand block, then two columns: Product, and Early access + Legal. Hairline, then the disclosure. |

**Footer touch targets.** Footer links get `space/12` vertical padding on tablet and mobile, giving 47 px targets. The "Skip the walkthrough" link gets the same padding, with a 44 px minimum height.

## 20. Desktop, tablet and mobile differences

| Topic | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| Nav | 4 links + CTA | CTA + menu | Menu only; CTA inside the menu |
| Hero form | Inline 480 | Inline 480 | Stacked, full width |
| Product preview | PV-01 full, faded | PV-01 cropped (sidebar trimmed, bleeds right) | PV-01m card stack |
| Hero thread line | Form → dashboard | Omitted | Omitted |
| S03 | 56 px, scroll fill | 44 px, scroll fill allowed | 26 px, static final colours |
| S04 | 3 columns | 3 editorial rows | 3 icon-left rows |
| S05 | Sticky stacked cards | Sequential rows, text + visual side by side | Sequential blocks, text then visual |
| S06 | 7 + 5 / 5 + 7 bento | Single column, alternating sides | Single column, alternating top/bottom |
| S07 | 4 × 2 tiles | 2 × 4 tiles | 8 row tiles |
| S08 | Two columns, sticky heading | Stacked | Stacked |
| S09 | Inline form, max 8 cols | Inline form, fluid content | Stacked form |
| S10 | Brand left, columns right | Brand top, 3 columns | Brand top, 2 columns |
| Motion | Full spec (§10) | Desktop reveals; no sticky S05 | Lighter reveals (16 px); no scrubbing; no large blur |

## 21. Responsive interaction specification

> **Superseded (Phase 9.5).** See [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md) §13 (responsive interaction rules) and §4 (navigation and menu). Kept as the approved Phase 8 record.

The spec is in the file as "SPEC" cards in the right-hand column of section `22:784`. **None of it is functional or prototyped.**

### Navigation and mobile menu
- **Trigger:** a 48 × 48 button with `aria-expanded` and `aria-controls`. The label is "Open menu" / "Close menu".
- **Opening:**
  - The bar switches to the Scrolled variant.
  - The Menu panel drops in (8 px rise + fade, 200 ms).
  - A Forest Ink 40 % scrim covers the page, and page scroll is locked.
  - Focus moves to the first link and stays inside the bar and panel while the menu is open.
- **Closing:** Esc, the close button, a scrim tap, or choosing a link.
  - Focus returns to the trigger.
  - After choosing a link, focus moves to the target heading instead.
- **Mobile panel:** holds the "Join the waitlist" button.

### Anchor navigation
- **Offset:** 88 px on every breakpoint (the bar is 72 tall everywhere).
- **From the menu:** the panel closes first, then the page scrolls.
- **CTAs:** every "Join the waitlist" goes to `#waitlist` and focuses the S09 field.

### Waitlist form
- **Layouts:** Inline on tablet, Stacked on mobile.
- **Field:** `type="email"`, `autocomplete="email"`, `inputmode="email"`. The field and button stay above the on-screen keyboard.
- **States:**
  - Focus, Submitting ("Joining…", button disabled), the three errors (no shake, announced, email kept) and Success (in place, focus moves) all work as on desktop.
  - All of them exist as variants.
- **Privacy link:** stays inline in the microline (inline-link exemption).

### Workflow section
- **Desktop:** sticky stacked cards.
- **Tablet and mobile:** a plain sequence with no sticky track or scrubbing. Each block reveals once (fade + 16 px).
- **Skip link:** kept, and goes to `#features`.

### FAQ accordion
- Independent accordion on every breakpoint.
- The whole question row is the button, at least 60 px tall.
- Timings: 240 ms panel, 200 ms icon.

### Scroll reveals
- **Tablet:** the desktop rules apply (24 px rise).
- **Mobile:** a 16 px rise, at most 2 siblings staggered, and no scrubbing. S03 is shown in its final colours.

### Reduced motion
The same rules apply on every breakpoint:
- No translate or scale; reveals are instant or a fade of ≤ 150 ms.
- The thread is drawn statically.
- Anchor scrolling is instant.
- Spinners are kept.

### Breakpoint ranges
| Range | Composition |
|---|---|
| 0–767 | Mobile |
| 768–1023 | Tablet |
| ≥ 1024 | Desktop |

> **9.4 checklist item (added by the 9.2 approval, clarification 2.4):** verify the **1023 px → 1024 px transition** for every section. Check the tablet → fluid-desktop layout switch, the section-heading weight change (500 → 600, O-03), the S05 sticky behaviour switching on, the navigation bar switching from trigger to links, and that no content jumps or overflows on either side of the boundary. **Done in 9.4 (design level):** see RESPONSIVE_SPECIFICATION §5 and the board pair `116:18303`. Two tablet defects were found at this boundary and fixed (S02 preview window and caption fixed at the 768 widths; RS-07).

> **Updated (Phase 9.2, approved Q-01):** desktop is split into **fluid desktop 1024–1439** and **full desktop ≥ 1440**, and the minimum supported width is 320. This now matches DESIGN_SYSTEM.md §15.5, which replaces the old "≥ 1280" rule.

## 22. Component library changes (detail in DESIGN_SYSTEM.md §14)

- **New:**
  - **Menu panel** `56:368`, variants Tablet / Mobile.
  - **Workflow step** `State=Sequential`.
  - **Capability tile** `Layout=Row`. The existing tile variants were renamed `Layout=Stacked`; instances are unaffected.
- **Fixed:**
  - **Mobile nav trigger** `7:105` is now 48 × 48 (`space/12` padding). It was 24 × 24, which was below the touch-target minimum.
  - **Closing CTA** Tablet/Mobile content is now fluid (FILL). It clipped below 350 px.
- **Linked visuals:** PV-01m and the mobile stages PV-03 → PV-11 are now components (`55:2359`–`55:2368`). Both responsive pages use instances of them.

## 23. QA results (Phase 8)

| Check | Tablet 768 | Mobile 390 |
|---|---|---|
| Sections S00–S10 present, in order, anchors in layer names | ✓ | ✓ |
| Instances / broken | 223 / **0** | 174 / **0** |
| Unbound visible paints (excluding the two alpha-only fade masks) | 0 | 0 |
| Text without a style (excluding the placeholder Wordmark) | 0 | 0 |
| Fonts | Inter + Bricolage | Inter + Bricolage |
| Smallest text | 12 (product UI meta inside visuals) | 12 (same) |
| Horizontal overflow outside a clipping frame | 0 | 0 |
| Text clipped outside product visuals | 0 | 0 |
| Interactive controls under 44 px | Only the inline privacy link (19, exempt). The skip link was fixed to 44+. | Same |
| CTA labels | Only "Join the waitlist" | Only "Join the waitlist" |
| Copy and data | All copy from WEBSITE_COPY.md; visuals are the approved Phase 6 compositions; Fernhill figures unchanged | Same |

### Reading widths
- **Tablet body text:** at most about 72 characters.
  - S05 at 820 and 1024 reaches about 90 characters. See weakness 3.
- **Mobile body text:** about 40–45 characters.

### Visual review
I looked at each breakpoint at full size and at reduced zoom (33 % tablet, 50 % mobile).

**Issues found and fixed:**
- Sequential step and Row tile texts lost their property bindings (every instance showed the same text).
- The planned-note line colour was wrong.
- PV-01m's third card was cut off hard (now faded).
- The menu scrim was opaque.
- The skip link's touch target was too small.
- The tablet glow drifted off-centre at wider widths.
- The 320 overflow described below.

### Intermediate widths
These were actually inspected, on copies of the sections resized in Figma:

| Width | Sections | Result |
|---|---|---|
| 320 | S01, S07, S09 | **Two failures found and fixed.** The badge (333) overflowed, so the rule now is: below 360 its label wraps to 2 lines. The Closing CTA content was fixed at 310 and clipped; it is now fluid. |
| 375 | S01, S07, S09 | Clean |
| 430 | S01, S07, S09 | Clean |
| 820 | S01, S05, S06 (tablet composition) | Clean |
| 1024 | S01, S05, S06 (tablet composition) | Readable, but S05 text lines grow long and leave empty space |

**Not inspected:**
- The other sections at intermediate widths.
- The **desktop composition at 1024**: its columns are fixed-width frames, so it can't be reflowed in Figma.

## 24. Deviations from the art direction

1. **S03 tablet statement at 44 px (H1/Tablet), not 34.** At 34 the statement would be the same size as the tablet H2s and lose its editorial weight.
2. **S04 tablet uses rows, not 3 columns.** Columns would be 221 px wide, with 6-line descriptions.
3. **S06 tablet is a single column, not "2 × 2 equal".** Equal columns (342) are narrower than the 350 mobile fragments and far narrower than the desktop fragments (486+). Readability wins over the grid.
4. **S05 tablet is sequential, not sticky.** This is the art direction's own condition: fragments would fall below 12 px.
5. **The mobile nav has no CTA in the bar.** It is in the menu panel instead (the art direction's stated fallback).
6. **The S09 tablet block keeps radius 32**, not 28. There is no 28 radius token, and the component variant is the approved one.
7. **The hero thread (form → dashboard) is omitted** on tablet and mobile. On narrow screens its route would cross text, and the art direction asks for fewer decorative elements there. The thread survives in S05 and S09.
8. **The S09 tablet content now fills the block** (608 rather than 560). The headline fits in 2 lines instead of 3.

## 25. Technical limitations (Phase 8)

- **Only static frames.** The menu, accordion, form states, sticky and reveal behaviour are specified, not prototyped.
- **Widths can't be tested properly in Figma.** The "intermediate widths" are resized copies of sections, not real browser widths. Fixed-width children don't reflow (the desktop frame and the 350 mobile visuals).
- **Cloned variant texts lose their property bindings** when cloned and re-parented. I rebound them by hand (Sequential step, Row tile).
- **The menu-state frames hold copies** of the S01 hero as background context. They are not linked to the pages.
- **No `space/120` token, and no 28 radius token.**
- The mobile-stage visuals are fixed at 350 wide. At 320 they would need a 280 crop, which isn't designed yet.

## 26. Visual narrative on small screens

- **Mobile shortens the story but keeps its order.**
  1. The promise and form fill the first screen.
  2. Three product cards prove it.
  3. The problem is set as five short lines.
  4. The principles follow as a compact list.
  5. The Fernhill thread runs through five self-contained steps, each with its own screen.
  6. Four detail cards alternate their emphasis.
  7. The scope list follows, then the FAQ.
  8. The dark block closes the page.
- **Tablet keeps more of the desktop's side-by-side rhythm:** S05 and S06 pair text with product in alternating rows.

## 27. Additional aesthetic weaknesses (for the refinement phase)

1. **The mobile page is long** (12,579 px). S05 alone is about 3,700 px, because five full visuals is a lot of scrolling.
2. **Tablet S05 and S06 repeat the same move:** text beside a 350 visual, in nine consecutive rows. They feel similar and leave empty space under short step texts.
3. **At 820–1023 the tablet layout looks stretched.** Step texts run to about 90 characters and the 350 visuals don't grow.
4. **The PV-01 tablet crop has a hard left edge** that cuts the main area with no frame. It reads as a crop rather than a composed view.
5. **The mobile hero H1 breaks across 3 lines** ("enquiry to"), which feels less confident than the desktop's 2 lines.
6. **The S09 tablet supporting line widows "email."**
7. **The badge is long** for small screens. It wraps below 360.
8. **The footer link lists are tall** on mobile because of the 44 px targets. Product has four links, which makes the left column long.
9. **The mobile page is a long run of Mist cards** in S05, S06 and S07, so the tone is uniform (same as desktop weakness 8).
10. **The hero has no atmosphere on mobile** without the glow. The first screen is flatter than on desktop.

## Part 4 — Phase 9.4 responsive verification (2026-12-09, pending approval)

The full specification is in [RESPONSIVE_SPECIFICATION.md](RESPONSIVE_SPECIFICATION.md). This part records only what changed relative to Part 3.

- **Board:** `107:3184` on page 05 (below `22:784`). It holds 18 verification frames from 320 to 2560 (clones; not production), the 767/768, 1023/1024 and 1439/1440 pairs, navigation, form and narrow-PV rows, and the RS-06 and short-viewport panels.
- **§23 "Intermediate widths" is superseded.** Every section is now checked at 20 widths (RESPONSIVE_SPECIFICATION §18), including the desktop composition at 1024–1439, which Phase 8 could not reflow.
- **Tablet frame `59:2082` (no visual change at 768):**
  - S02 preview window FILL (bleeds right);
  - PV-01 left-anchored;
  - caption FILL with padding;
  - heading groups S04–S08 max 720;
  - FAQ answers max 660;
  - CTA line max 720.
- **All three frames:** the navigation bar stretches.
- **Weakness 3 (§27, long S05 lines at 820–1024)** is addressed by the measure caps (RS-05).
- **Decisions (approved 2026-12-09):**
  - RS-06 → **Option C (approved 2026-12-09):** S05 and S06 use the tablet compositions at 1024–1439; the desktop compositions start at 1440.
  - RS-08 → **Option A:** the sticky S05 runs only at width ≥ 1440 and available viewport height ≥ 760. Otherwise the sequential presentation is used; stacked takes precedence.
