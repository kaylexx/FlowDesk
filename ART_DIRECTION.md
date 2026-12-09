# FlowDesk Art Direction

**Phase:** 4. Visual design strategy and art direction.
**Date:** 2026-12-07
**Status:** **Direction B "Thread" approved** 2026-12-07 (VISUAL_STRATEGY.md §0, VD-01 to VD-09). Directions A and C are kept for reference. Values are candidates until the Phase 5 design system is approved.
**Applies to:** the approved IA ([WEBSITE_IA.md](WEBSITE_IA.md), S00–S10), the copy ([WEBSITE_COPY.md](WEBSITE_COPY.md)), and the visuals PV-01 to PV-11 with the shared fictional dataset ([PRODUCT_VISUALS.md](PRODUCT_VISUALS.md)).

---

## 1. Layout and composition strategy

### 1.1 Grid and widths (candidate)
| Breakpoint | Viewport tested | Columns | Gutter | Side margin | Content width |
|---|---|---|---|---|---|
| Desktop | 1440 | 12 | 24 | 120 (auto) | **1200 max** |
| Small desktop | 1280 | 12 | 24 | 40 min | fluid to 1200 |

> **Superseded (Phase 9.2, approved Q-01):** the breakpoints are mobile < 768 (from 320), tablet 768–1023, fluid desktop 1024–1439 (margin 40 → 120), and full desktop ≥ 1440. 1280 falls inside the fluid desktop range. See DESIGN_SYSTEM.md §15.5.
| Tablet | 768 | 8 | 20 | 32 | fluid |
| Mobile | 390 | 4 | 16 | 20 | 350 |

**Departure from the reference:**
- **Width.** Hirely uses 1280 content with ad-hoc per-section grids ([Ref] §3.1–3.2). FlowDesk uses **a narrower 1200 and one shared 12-column grid**. The narrower width keeps the lines in split sections readable; the shared grid makes sections align vertically, which the thread motif depends on.
- **Product stage.** The secondary "product" width of ≈ 1104 (12 columns inset by 48 each side) replaces Hirely's 1064.

### 1.2 Vertical rhythm (candidate)
| | Desktop | Tablet | Mobile |
|---|---|---|---|
| Space between sections | 128 (64 + 64) | 96 | 72 |

> **Superseded (Phase 9.2):** as built and approved, sections are padded 128 / 72 / 56 **per side** (`layout/section-padding`), with reduced joins between same-background sections. See DESIGN_SYSTEM.md §15.4.
| Title stack → visual | 56 | 48 | 32 |
| Eyebrow → H2 | 16 | 12 | 12 |
| H2 → description | 20 | 16 | 16 |
| Description → action | 32 | 28 | 24 |

These follow an 8-point base, and the spacing is slightly more generous than the reference's 120. Rhythm follows the IA density plan:

loud (S01) → dense (S02) → sparse (S03, S04) → medium (S05–S08) → loud (S09) → sparse (S10)

### 1.3 Alignment
- **Centred:** S01, S02, S03, S04, S06 header, S07 header, S09.
- **Split:** S05 (5 / 7 columns), S08 (5 / 7).
- This keeps the reference's centred ↔ split breathing ([Ref] §3.3). The thread line always travels along the page's **centre axis** in centred sections and along the **step-list axis** in S05.

### 1.4 Section compositions (desktop)
| Section | Composition |
|---|---|
| **S00 Nav** | 72 h. Logo at column 1. Links start at column 4. Dark "Join the waitlist" button ends at column 12. Transparent, then white + hairline once scrolled. |
| **S01 Hero** | Top padding ≈ 168 (including the nav). Badge → H1 (max 10 columns, 2 lines) → sub-copy (max 6 columns, 2 lines) → label + pill form (max 5 columns ≈ 480) → microline. **Proportions at 1440 × 900:** text block ≈ 520 px tall; the product frame's top ≈ 140 px is visible above the fold. Atmosphere: a soft Apricot Tint radial glow centred behind the form, fading to white by the viewport edges. |
| **S02 Preview** | PV-01 frame ≈ 1104 wide, overlapping the hero by ≈ 200 px, bottom 25 % faded into white. Caption centred 24 px below. Audience line 40 px below that. |
| **S03 Problem** | Full-bleed band, ≈ 560 tall. Mist with an apricot glow on one side. Eyebrow + a 3–4 line statement, max 9 columns, centred. |
| **S04 Approach** | Centred title stack. Three unboxed items across columns 1–4 / 5–8 / 9–12, each with a 32 px line icon and a 2-line description. |
| **S05 How it works** | Left: columns 1–5, sticky at top 112: eyebrow, H2, description, dark button, then the 5-step list with the vertical thread. Right: columns 6–12, a sticky **stage** (Mist, radius 24, ≈ 680 × 560) where five cards stack. Each step gets ≈ 75 vh of scroll. |
| **S06 Details** | Title stack, then a 2 × 2 asymmetric bento: row 1 is 7 + 5 columns (A wide, B narrow), row 2 is 5 + 7 (C narrow, D wide). Cards are ≈ 480 tall with the visual on top and copy at the bottom. |
| **S07 Included** | Title stack, then 8 capability tiles in a 4 × 2 grid (3 columns each). Below, a smaller row: "Planned" (columns 1–7) and "Not included" (columns 8–12), each a single compact block. Value tiles take ≈ 75 % of the section area. |
| **S08 FAQ** | Columns 1–5: H2 + line + dark button (sticky). Columns 7–12: 9 accordion items, 12 px gap. |
| **S09 Waitlist** | Forest Ink block, full 1200 width, radius 32, padding ≈ 112 / 64. Centred content (max 8 columns): eyebrow (Haze), white display headline, one line, label + pill form (white field, orange button), microline. The thread enters at the top centre and ends as an orange dot just left of the form. |
| **S10 Footer** | Brand block (columns 1–4) and three link columns (columns 7–12). A hairline, then the concept disclosure (left-aligned, 13 px, Lichen). |

### 1.5 Tablet and mobile adaptation
| Section | Tablet (8 columns) | Mobile (4 columns) |
|---|---|---|
| S00 | Logo + dark button + menu icon | Logo + compact dark "Join" button (label stays "Join the waitlist" where it fits; otherwise "Join the waitlist" in the menu panel and the CTA remains in the hero) + menu |
| S01 | H1 60, centred, form max 6 columns | H1 44, form stacks (field, then full-width orange button), microline 2 lines max |
| S02 | PV-01 cropped (sidebar trimmed) | **PV-01m** card stack, full width |
| S03 | Statement 34 | Statement 26, one sentence per line group |
| S04 | 3 columns | Stacked, icon left of text (row layout) to save height |
| S05 | Sticky split only if fragments stay ≥ 12 px UI text; otherwise mobile pattern | **Non-sticky.** 5 blocks: step number dot + title + description, then the mobile fragment. A short thread segment joins the dots. |
| S06 | 2 × 2 equal | 1 column, A → D |
| S07 | Tiles 2 columns × 4 | Tiles 2 columns × 4 (1 column below 360); Planned, then Not included |
| S08 | Stacked | Stacked |
| S09 | Block radius 28 | Radius 24, padding 48 / 20, form stacked |
| S10 | Brand on top, columns below | Stacked |

**Mobile H1 (44) vs H2 (32):** the ratio stays visible (fixes [Ref] B13).

### 1.6 Deliberate departures from Hirely
| Hirely | FlowDesk (B) | Why |
|---|---|---|
| 1280 content, ad-hoc grids | 1200, one 12-column grid | Alignment for the thread; reading comfort |
| CTA pair (try/demo) in hero | Single pill form | Waitlist conversion (D-01) |
| Grain mesh atmosphere | Smooth apricot glow, no grain | Own identity ([Ref] X12) |
| Lime accent block CTA | Forest Ink block | Distinct; strongest contrast; one dark moment |
| Label-roll button hover | Fill shift + arrow nudge | Avoid copying a signature |
| Raster product images | Vector UI components with per-breakpoint compositions | Legibility, editability ([Ref] §8.6) |
| Fragments at 50–65 % of the card | Fragments at 65–80 % of the stage | Product UI must be readable; it carries all the credibility |
| Muted text 3.05 : 1 | Muted ≥ 4.9 : 1 | WCAG AA |
| Single-open tabs FAQ | Independent accordion | Usability |
| Mobile H1 = H2 | Mobile H1 44 vs H2 32 | Hierarchy |

---

## 2. Visual treatments

### 2.1 The thread (signature motif)
- **What:** a 2 px Thread Orange line with rounded caps, plus 8 px dots at the points where it connects. It's decorative (`aria-hidden`) and never carries information on its own.
- **Path:**
  1. It begins at the hero form's button.
  2. It descends behind the dashboard frame and surfaces as the **followed-record marker** on the Fernhill Bakery row.
  3. It reappears in S05 as the vertical step connector.
  4. It ends as a dot beside the S09 form.
- **Elsewhere it's absent:** S03, S04, S06, S07 and S08 don't show it between sections, which keeps it from becoming wallpaper. In product visuals it shows up only as the marker.
- **Never:** across body text, through product UI content, or as a divider.

### 2.2 Atmosphere
Three bookends only:
- **S01 hero:** Apricot Tint radial glow, ≈ 40 % opacity at its centre, behind the form
- **S03 band:** Mist base with a softer apricot glow at one side
- **S09:** the Forest Ink block, optionally with a very faint (≈ 6 %) orange glow behind the form

These are CSS-style gradients (no raster textures, no grain).

### 2.3 Iconography
- **Style:** 1.75 px stroke, rounded joins, 24 px grid, Forest Ink.
- **Where:** S04 principles, S07 tiles, status chips and product UI.
- **Source:** to be decided in Phase 5. Recommend an open-licence set (e.g. Lucide, ISC licence [Verify]) or custom-drawn icons for consistency.
- **Not allowed:** emoji, multicolour icon tiles (unlike Hirely's dashboard).

### 2.4 Imagery
- **No photographs** of people, offices or devices.
- **No avatars with faces.** People in the product UI appear as **initials avatars** (JA, PN), which is consistent with fictional data and avoids implying real users.

---

## 3. Product interface art direction

### 3.1 One coherent app
Every product visual is a view of **the same application**:
- the same shell, type, chips and spacing
- the same fictional workspace: Arden Design, owner JA, USD, "today" = Mar 18

The marketing page and the app share the same neutrals and Inter, so the product feels native to the page ([Ref] §5 "same family for UI and marketing"). The app does **not** use Bricolage. That keeps "app" and "marketing" distinguishable.

### 3.2 App shell (used in PV-01 and the cropped views)
| Part | Spec (candidate) |
|---|---|
| Frame | White, radius 16, the single product shadow, no browser chrome, no URL bar (PRODUCT_VISUALS R2) |
| Sidebar | 220 wide, White, 1 px Hairline right edge. Workspace name "Arden Design" + a JA initials avatar at the top. Items: Dashboard · Clients · Projects · Proposals · Time · Invoices · Settings (R14). Active item: Mist pill + Forest Ink 600. No Reports, Contracts or Team items. |
| Top bar | 56 h. Page title (Inter 600 18). Right: "Search clients" field (client search only; FR-03, G-20) and a dark "+ New" button (menu: Client · Project · Proposal · Invoice; FR-02 shortcuts). |
| Content grid | 24 padding, 16 gap, 12-column internal grid |
| Density | Comfortable: 40 px table rows, 13–14 px text at 1× |

### 3.3 Components inside the product
| Element | Art direction |
|---|---|
| **Financial summary cards** | 4 across: label (Moss 12) → value (Inter 600 28, tabular) → one context line (Lichen 12): *Active projects 3* · *Outstanding $6,450 (4 invoices · 1 overdue)* · *Recorded in March $4,300* · *Next deadline Mar 20*. **No sparklines, trend arrows or % change**, which would imply analytics (AC-05). |
| **Tables** (outstanding invoices, entries) | Hairline row separators; tabular numbers right-aligned; ID column in Inter 500; status chip column. The Fernhill row carries the followed-record marker. |
| **Client record** | Header: initials avatar, client name (Inter 600 20), status chip, contact line. Below: tabs Projects · Proposals · Invoices with counts. Notes in a Mist inset. |
| **Project cards** | Title + client, billing-model chip ("Hourly · $80/h" or "Fixed · $3,500"), status chip, due date, and **one simple bar: "Invoiced $2,400 of $4,800 budget"** (FR-04 optional budget). This is the only chart-like element allowed. |
| **Board view** | Three columns (To do / In progress / Done), Mist column backgrounds, white task cards with a due date and JA avatar. |
| **Proposal preview** | Treated as a **white document sheet** (the idea borrowed from Direction A): business name header, title, client, scope paragraph, line-item table, total row, "Valid until Mar 14". Top-right: status chip + version chip "v2". The floating event card shows "Accepted by Priya Nair · Mar 3, 10:42 AM · Version 2". |
| **Time tracking** | Running-timer pill in **Forest Ink** with white tabular digits "1:24:10", a green "Running" dot + label, and a stop button. Entries list: date · task · duration · billable toggle (on = Forest Ink switch with a ✓ glyph, off = Sage). |
| **Invoice preview** | White document sheet like the proposal: number, dates, line items, total. Beside or over it, a **payments panel**: "Payment recorded · Mar 18 · $1,200 · Ref: bank transfer", then **Balance due $1,200** (Inter 600 24), and a dark "Record payment" button. No payment links, card marks or "Pay" wording (R5). |
| **Version history** | A vertical timeline with Hairline connectors, version chips, timestamps, and the accepted event in success colour. A lock icon on the issued invoice. A muted strike-through for the corrected payment amount. |
| **Client shared view** | Freelancer-branded ("Arden Design") document view, with no app sidebar. "Private link · Only this proposal is shared" chip. "Accept proposal" (dark) and "Decline" (outline) buttons. |
| **Status chips** | Per STYLE_EXPLORATIONS §2.5. Always icon + word. Orange is never a status. |

### 3.4 Framing modes
| Mode | Used for | Treatment |
|---|---|---|
| **Full** | PV-01 | Whole shell, faded bottom, overlapping the hero |
| **Layered** | PV-04, PV-05, PV-07, PV-11 | Back layer (document or board) + **one** front layer (event card or panel), offset 24–40 px, front layer carries the product shadow. Max 2 layers + 1 chip. |
| **Cropped / edge-bleed** | PV-06, PV-08 | Cropped by the card edges on two sides to imply continuation |
| **Single card** | PV-03, PV-10 | One component centred on a Mist stage |
| **Pair** | PV-09 | Two compact tiles + a short list |

### 3.5 Scale rules
- **Desktop:** fragments render at 1× with 13–14 px UI text, filling **65–80 %** of their stage or card.
- **Mobile:** fragments are **recomposed** (not scaled) so UI text is ≥ 12 px effective. Use at most 2 layers, and drop secondary rows (per PRODUCT_VISUALS mobile notes).
- **Never** shrink the desktop dashboard for mobile; PV-01m replaces it.
- **Tablet:** crop instead of scale (trim the sidebar, keep the main cards).

### 3.6 Mobile-specific product previews
| Visual | Mobile composition |
|---|---|
| PV-01m | 3 stacked cards (Outstanding → Deadlines → Recent activity), slightly overlapped, offset 12 px |
| PV-03 | Full-width client card, with notes dropped |
| PV-04 | Event card over the document header + total |
| PV-05 | Conversion panel (3 ticks) + one board column strip |
| PV-06 | Timer pill + 2 entries |
| PV-07 | Payments panel + the total row |
| PV-08 | Outstanding card + one deadline row |
| PV-09 | 2 tiles side by side (≥ 360 px) + a 3-row list |
| PV-10 | P-0014 events + the lock line |
| PV-11 | Narrow shared view, presented as a browser view, not a phone app |

---

## 4. Section-by-section visual notes

| Section | Visual note |
|---|---|
| S01 | One orange object in view (the form button). Badge dot and thread start are tiny accents, not competing fills. |
| S02 | The dashboard's Fernhill row is the only orange-marked detail; the eye lands on "Outstanding $6,450" first. |
| S03 | The statement fills line by line. The unfilled colour is **Moss** (5.94 : 1 on Apricot Tint, 6.35 on Mist), so it passes AA *before* filling, unlike Hirely. |
| S04 | The quietest section: icons and text only, on White. |
| S05 | Step dot + active step background (Apricot Tint) + card stage. The Fernhill marker is visible on every card, so the "same client" story reads at a glance. |
| S06 | Mist cards; card A or D may use an Apricot Tint background as the "good outcome" card, with no more than one tinted card. |
| S07 | White tiles on a Mist band; check icons; Planned and Not included at 15 px in Moss, smaller than the tiles. |
| S08 | Mist items, white inset answers (concentric radii 20 → 14). |
| S09 | The only dark surface. The orange button and thread dot are the only colour. |
| S10 | White, quiet; the concept disclosure is clearly legible (Lichen 13 px, 5.41 : 1). |

---

## 5. Motion and interaction strategy (candidate)

**Principle:** motion explains **sequence and connection**. It never decorates.

**Default easing:** `cubic-bezier(0.2, 0.7, 0.2, 1)` (a gentle ease-out). All movement uses transform and opacity only.

| Interaction | Behaviour | Duration / easing | Purpose |
|---|---|---|---|
| **Hero entrance** | Badge, H1 line 1, H1 line 2, sub-copy and form rise 16 px and fade in, staggered 70 ms | 600 ms each, ease-out | Reading order. Smaller and calmer than Hirely's 48 px + skew. |
| **Product preview reveal** | Frame rises 56 px and scales 0.97 → 1. Then the thread draws from the form button down to the Fernhill row. | 900 ms (delay 250 ms); thread 800 ms after | Introduces the "followed client" before the visitor scrolls |
| **Button hover** | Fill shifts one step darker; the arrow nudges 3 px right | 160 ms | Affordance without copying the label roll |
| **Button press / focus** | 1 px press; 2 px focus ring appears instantly | — | Accessibility |
| **Nav on scroll** | Background fades to white + hairline | 200 ms | Separation from white sections |
| **S03 statement fill** | Line-by-line colour change Moss → Forest Ink, scroll-linked | Scroll-scrubbed | Pacing the problem statement |
| **S05 sticky cards** | The incoming card slides up from below; the previous card scales to 0.96 and dims slightly. The step dot fills orange and the thread segment grows to the active step; its description expands. | Scroll-scrubbed; description height 240 ms | One step at a time, showing progression |
| **S06 card entrance** | Card fades in and rises 24 px when 20 % visible. On pointer hover, the fragment lifts 4 px. | 500 ms / 200 ms | Gentle reveal; tactile on desktop only |
| **FAQ expand** | Height animates; the plus rotates to × | 240 ms / 200 ms | State clarity |
| **Form: focus** | Container ring appears | Instant | Visibility |
| **Form: submitting** | The arrow becomes a spinner; label "Joining…" | Until response | Feedback |
| **Form: success** | The form crossfades to a check icon (drawn 400 ms) + "You're on the list." Focus moves to the message. | 300 ms | Confirmation (D-02) |
| **Form: error** | The message fades in below the field (4 px rise) + error border. **No shake.** | 200 ms | Clear, vestibular-safe |
| **Anchor navigation** | Smooth scroll, offset by the nav height | Native smooth | Orientation |

### 5.1 Reduced motion (`prefers-reduced-motion: reduce`)
- No translate or scale anywhere. Reveals become instant (or a fade of ≤ 150 ms).
- The thread is drawn statically.
- The S03 statement shows fully filled.
- S05 becomes the **static stacked list** (the mobile pattern) even on desktop.
- Anchor scrolling is instant. Spinners still show (they carry meaning).

### 5.2 Mobile performance
- No scroll-scrubbed effects below 768 px (S03 shown filled; S05 is the static list).
- One-shot `IntersectionObserver`-style reveals; no parallax.
- No `backdrop-filter` or large blurs; gradients drawn rather than shipped as large images.
- Product visuals are vector or SVG-based and lazy beyond the first viewport.

---

## 6. Accessibility checklist for the visual phase
- [ ] All text pairs from STYLE_EXPLORATIONS §2.2 are used only in their passing combinations (no Lichen on Sage, no orange text).
- [ ] Focus ring visible on every interactive element (2 px Forest Ink + 2 px gap; on Forest Ink surfaces, a white ring).
- [ ] Touch targets ≥ 44 × 44 (buttons 48 h).
- [ ] Status = icon + word + colour.
- [ ] The thread and atmosphere are `aria-hidden`; product visuals have alt text (PRODUCT_VISUALS).
- [ ] Form label visible; error text linked and announced; success announced.
- [ ] Reduced-motion variants designed for S01, S02, S03 and S05.
- [ ] Text is never placed over the atmosphere gradient where contrast drops below the tabled values (check the hero glow centre: Forest Ink on Apricot Tint is 14.11 : 1).

---

## 7. Figma build implications (for Phase 5, after approval)
- Build the product UI as **real components** (shell, chips, tables, cards, document sheet, timer pill), using Auto Layout, so the PV compositions are assembled, not drawn.
- Variables: colour roles from STYLE_EXPLORATIONS §2.1, spacing (8-point), radii (pill / 12 / 16 / 20 / 24 / 32) and type styles from §2.4. Their creation is supported via `use_figma` (VISUAL_STRATEGY §7) but hasn't been executed yet.
- Frames: Desktop 1440, Tablet 768, Mobile 390 (the reference widths), plus the reduced-motion and static variants of S05.

---

## 8. If Direction A or C is chosen instead
| Topic | A "Paper Trail" | C "Ledger Grid" |
|---|---|---|
| Hero | Left-aligned serif H1 + form; a layered proposal sheet on the right. **Needs an IA amendment** (S01 is approved as centred). | Left-aligned 8-column H1; dashboard in a bordered cell below. **Needs an IA amendment.** |
| Signature | Document sheets + marigold highlighter + outlined stamps | Visible grid lines, crosshairs, mono index numbers |
| Product UI | Documents lead; the app shell is secondary | Flat bordered tables, mono figures, no shadows |
| S05 | Stacked papers settling flat | Horizontal 5-column timeline; active column inverts to Carbon |
| S09 | Linen letter block, serif headline | Full-bleed Cobalt band |
| Motion | Paper settle (rotate ±1° → 0), highlighter draw | Column inversion, numeric count-in avoided (no stats) |
| Grid | Same 1200 / 12 columns | Same 1200 / 12 columns, with column rules made visible |
