# FlowDesk Design System

**Phase:** 5. Design system and component library
**Date:** 2026-12-07
**Status:** Phase 5 approved; extended in Phases 6–8. **Phase 9.2 consolidation (§15): approved 2026-12-08. The verification clarifications are applied in §15.1, §15.2, §15.3 and §15.4. Phase 9.3 component consolidation (§16, with the full spec in [COMPONENT_SPECIFICATION.md](COMPONENT_SPECIFICATION.md)): approved 2026-12-09, with closure corrections C-35 to C-39. Phase 9.4 responsive specification (§17, full spec in [RESPONSIVE_SPECIFICATION.md](RESPONSIVE_SPECIFICATION.md)): approved 2026-12-09, with RS-06 → Option C and RS-08 → Option A applied (C-53, C-54). Phase 9.5 motion foundations (§18, full spec in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md)): approved 2026-12-09 (MC-01 to MC-08). Phase 9.6 accessibility (§19, full spec in [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md)): approved 2026-12-09 with AD-01 – AD-05. Phase 9.7 assets (§20, full spec in [ASSET_SPECIFICATION.md](ASSET_SPECIFICATION.md)): approved 2026-12-09 with AS-01 – AS-07 (closure C-60 – C-63). Phase 9.8 implementation readiness: [DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md) (§15.8 token mapping is the CSS source; aliases in DEVELOPER_HANDOFF §9).** §15 is the current token source of truth: where it differs from §2–§6, §15 wins. Original Phase 5 status: foundations, 30 component sets (116 variants), 35 standalone components (including 24 icons), cover and foundation documentation are built and checked in Figma (§11).
**Figma file:** https://www.figma.com/design/AvdezKqGvnT7unG3PWPDfO. The file is still titled "FlowDesk — MCP Sandbox" because the API can't rename files (§9).
**Figma team:** Website, now on the **Professional** plan; your seat is Full and your role is admin (checked with `whoami`).
**Sources:** VISUAL_STRATEGY.md §0 (VD-01 to VD-09), STYLE_EXPLORATIONS.md §2, ART_DIRECTION.md, PRODUCT_VISUALS.md, WEBSITE_COPY.md, PRD.md
**Tags:** [Approved] taken from approved docs · [Decision] made in this phase within the approved direction · [Deviation] differs from an approved candidate value · [Gap] still open

---

## 1. Figma page organisation

| Page | ID | Contents |
|---|---|---|
| 00 — Cover | `4:8` | Section `22:776` → cover frame `21:298` |
| 01 — Foundations | `23:306` | Section `22:777` → container `21:324`. Ten boards: colour primitives, semantic tokens, contrast, typography, spacing, radius, elevation/borders/focus, layout grids, icons, sizing/motion/accessibility. |
| 02 — Components | `23:307` | Section `22:778` *Marketing website* (container `7:2`) and section `22:779` *Product UI* (container `17:188`). Each component has a board with a title, usage notes and the component or variant set. |
| 03 — Product Visuals | `4:9` | Empty section `22:780` (Phase 6) |
| 04 — Desktop Website | `23:308` | Empty section `22:782` (Phase 6) |
| 05 — Responsive Website | `23:309` | Empty section `22:784` (Phase 6) |
| 06 — Playground | `0:1` | The approved capability test (`2:25`, `2:21`), unchanged |
| 99 — Phase 8 baseline (archive, do not edit) | added 9.2 | Frozen, detached copies of the approved desktop / tablet / mobile frames (`79:5`, `79:3703`, `79:6648`); see §15 |

Phase 9.2 also added the **Consolidated foundations** board `83:12` on page 01 (right of the Phase 5 section).

The 7-page structure became possible once the Website team moved to Professional. The earlier 3-page consolidation was a Starter-plan limit and has been reverted.

---

## 2. Colour tokens

### 2.1 Primitives: collection `Primitives` (`VariableCollectionId:1:2`, mode "Value")
This is the capability-test collection, renamed and extended, so the bindings in the Playground still resolve. Primitives are hidden from pickers (scopes `[]`). WEB code syntax is `var(--color-…)`.

| Variable | Hex | Name / role |
|---|---|---|
| `color/orange/500` | `#FF7A33` | **Thread Orange**: accent fill, primary CTA, thread |
| `color/orange/600` | `#F26A21` | Thread Orange hover |
| `color/orange/700` | `#84430A` | **Deep Orange (Ember)**: accent as text |
| `color/orange/100` | `#FFE8DA` | Apricot Tint |
| `color/neutral/900` | `#18201C` | **Forest Ink** |
| `color/neutral/800` | `#2E3A34` | Forest Ink hover / divider on dark [Decision] |
| `color/neutral/700` | `#535B56` | Moss: secondary text |
| `color/neutral/600` | `#646C67` | Lichen: muted text |
| `color/neutral/500` | `#868D88` | Field: input border |
| `color/neutral/300` | `#C5CBC6` | Haze: muted text on dark |
| `color/neutral/200` | `#DEE0D8` | Hairline |
| `color/neutral/150` | `#EAEBE3` | Sage |
| `color/neutral/100` | `#F4F4EF` | **Mist** |
| `color/neutral/0` | `#FFFFFF` | **White** |
| `color/green/700` / `100` | `#1D6B45` / `#E2F2E8` | Success |
| `color/amber/700` / `100` | `#8A5300` / `#FCF0D9` | Warning |
| `color/red/700` / `100` | `#B42318` / `#FDE7E4` | Error |
| `color/red/300` | `#FF9C8F` | Error on dark [Decision] |
| `color/blue/700` / `100` | `#1F5A8C` / `#E4EEF7` | Info [Decision] |

**Deep Orange: `#84430A` — approved (decision VD-10, 2026-12-07).**
- At the start of Phase 6 the user confirmed `#84430A` as the approved Deep Orange and asked that the earlier `#B4430A` be treated as a typo.
- The primitive `color/orange/700` was changed to `#84430A`; every semantic alias (`color/text/accent` etc.), component and foundation swatch follows it.
- Contrast: 7.53 : 1 on White (AAA), 6.83 on Mist, 6.39 on Apricot Tint, 6.27 on Sage — AA everywhere it is used.
- Earlier documents (VD-02, STYLE_EXPLORATIONS, VISUAL_STRATEGY §4) quoting `#B4430A` are superseded by this decision.

**Why Moss appeared in the capability test:** that brief asked for "the five approved brand colours" without listing them. I chose Orange, Forest Ink, White, Mist and Moss, and treated Ember as an accent-text tone rather than a brand colour. Both colours are now in the system.

### 2.2 Semantic colours: collection `Color` (`VariableCollectionId:5:19`, mode "Light", 36 tokens)
Every semantic token aliases a primitive. Scopes:
- Backgrounds: `FRAME_FILL, SHAPE_FILL`.
- Text: `TEXT_FILL, SHAPE_FILL, STROKE_COLOR`, which also covers icons.
- Borders: `STROKE_COLOR`.

| Group | Tokens → primitive |
|---|---|
| Background | `bg/page` → White · `bg/surface` → Mist · `bg/surface-alt` → Sage · `bg/raised` → White · `bg/inverse` → Forest Ink · `bg/accent-subtle` → Apricot |
| Text | `text/primary` → Forest Ink · `text/secondary` → Moss · `text/muted` → Lichen · `text/accent` → Ember · `text/on-accent` → Forest Ink · `text/inverse` → White · `text/inverse-muted` → Haze |
| Border | `border/subtle` → Hairline · `border/field` → Field · `border/inverse` → neutral/800 · `border/focus` → Forest Ink · `border/focus-inverse` → White |
| Interactive | `interactive/primary` → Orange · `primary-hover` → orange/600 · `secondary` → Forest Ink · `secondary-hover` → neutral/800 · `toggle-off` → Sage |
| Thread | `thread/line`, `thread/marker` → Orange |
| Status (fg / bg) | `success` green · `warning` amber · `error` red (+ `error/fg-inverse` → red/300) · `info` blue · `neutral` Moss on Sage |

There is one "Light" mode. The single dark moment (S09) uses the inverse tokens rather than a dark mode [Decision].

**Orange vs status:**
- Orange is never a status colour.
- Warning is brown-amber `#8A5300` and error is red `#B42318`, both clearly distinct from Thread Orange.
- Every status shows an icon and a word as well as colour.

### 2.3 Contrast (WCAG 2.x, computed; shown on the Contrast board)
| Pair | Ratio | Use |
|---|---|---|
| Forest Ink on Thread Orange / on hover | 6.40 / 5.43 | Primary button label ✅ |
| **White on Thread Orange** | **2.60** | **Never used** |
| Thread Orange as text on White | 2.60 | Never used; fill and decoration only |
| Ember `#84430A` on White / Mist / Apricot / Sage | 7.53 / 6.83 / 6.39 / 6.27 | Accent text ✅ |
| White on Forest Ink / on `#2E3A34` | 16.64 / 11.86 | Secondary button ✅ |
| Haze on Forest Ink | 10.09 | ✅ |
| Error-on-dark `#FF9C8F` on Forest Ink | 8.24 | ✅ (`#B42318` on ink is 2.53, so it isn't used on dark) |
| Success / Warning / Error / Info on their tints | 5.58 / 5.61 / 5.55 / 6.16 | ✅ |
| Field border on White / Mist | 3.40 / 3.08 | Non-text 3 : 1 ✅ |
| Lichen on Sage | 4.50 | Avoid (at the threshold) |

---

## 3. Dimension tokens: collection `Dimension` (`VariableCollectionId:5:55`, 36 tokens)

| Group | Values (px) | Scope |
|---|---|---|
| `space/*` | 0, 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 96, 112, 128 | `GAP` (gap and padding) |
| `radius/*` | none 0 · xs 4 · sm 8 · md 12 · lg 16 · lg-inset 14 · xl 20 · 2xl 24 · 3xl 32 · full 999 | `CORNER_RADIUS` |
| `size/*` | icon sm 16 · md 20 · lg 24 · control sm 32 · md 36 · lg 48 · target/min 44 | `WIDTH_HEIGHT` |

Component fills, strokes, gaps and radii are bound to variables; the audit found 0 unbound fills or strokes (§11). Padding is bound wherever it matches the scale. Values that are fixed by design stay raw:
- icon geometry, 2 px rails and thread dots
- the 22 px optical inset in the inline form field
- row paddings set per component (for example 10 / 14 in summary rows)

---

## 4. Typography (34 text styles)

Bricolage Grotesque is used for headings at 24 px and above; Inter for body, UI and product text. Both are SIL OFL 1.1. In Figma the Bricolage weight is named "SemiBold" and the Inter weight "Semi Bold".

| Style | Font / weight | Size · line height · tracking | Use |
|---|---|---|---|
| `Display/Desktop · Tablet · Mobile` | Bricolage SemiBold | 84 / 60 / 44 · 102 % (mobile 104 %) · −2 % (mobile −1.5 %) | Hero H1, S09 headline |
| `H1/Desktop · Tablet · Mobile` | Bricolage SemiBold | 56 / 44 / 32 · 108 % (mobile 112 %) · −1.5 % (mobile −1 %) | Section headline |
| `H2/Desktop · Tablet · Mobile` | Bricolage Medium | 40 / 34 / 26 · 120 % (mobile 125 %) · −1 % (mobile −0.5 %) | S03 statement |
| `H3/Desktop · Mobile` | Inter Semi Bold | 20 / 18 · 135 % · −0.5 % | Card and step titles, client name |
| `H4` · `H4/Large` | Inter Semi Bold | 16 · 17 · 140 % | Tile name · FAQ question |
| `Label/Section` | Inter Semi Bold | 14 · 140 % · +1 % | Section label (eyebrow) |
| `Label/Form` · `Label/Nav` · `Label/Badge` | Inter Medium | 14 · 15 · 13 | Field label · nav link · hero badge |
| `Body/Large` · `Body/Large Mobile` | Inter Regular | 19 · 17 · 155 % | Hero sub-copy, S09 line |
| `Body/Default` · `Body/Default Mobile` | Inter Regular | 17 · 16 · 155 % | Body |
| `Body/Small` | Inter Regular | 15 · 150 % | Tile lines, footer links |
| `Caption` | Inter Regular | 13 · 145 % | Microlines, disclosure |
| `Button/Label` | Inter Semi Bold | 16 · 150 % | Marketing buttons |
| `Product/Heading · Title · Body · Label · Meta · Button` | Inter 600 / 600 / 400 / 500 / 400 / 600 | 18 · 14 · 13 · 12 · 12 · 13 | Product UI |
| `Financial/Value Large · Medium · Strong · Value` | Inter 600 / 600 / 600 / 500 | 28 · 24 · 14 · 13 | Summary values · balance due · totals and timer · table amounts |

**Notes:**
- **Level names are visual** [Deviation]. `Display` is the page's only `<h1>`, and `H1` styles the section headlines, which are `<h2>` in markup.
- `Body/Large` (19) is new [Decision].
- ~~**Responsive rule:** desktop styles apply at ≥ 1280, tablet at 768–1279, mobile below 768.~~ **Superseded (Phase 9.2, approved Q-01):** mobile < 768, tablet 768–1023, fluid desktop 1024–1439, full desktop ≥ 1440 (§15.5). Style names in this table were renamed by role in 9.2 (§15.3).
- (Still valid:) Product and Financial styles stay the same at every breakpoint, and product text is never smaller than 12 px effective. *(Confirmed by RS-06 → Option C, 2026-12-09: the rule holds at every width; S05/S06 use the tablet compositions at 1024–1439 instead of scaling. RESPONSIVE_SPECIFICATION §17.)*

---

## 5. Layout
Grid styles: `Grid/Desktop 1440`, `Grid/Tablet 768`, `Grid/Mobile 390`. They are applied to sample frames on the Layout grids board, and are visible in the editor but not in exported screenshots.

| Breakpoint | Columns | Gutter | Margin | Content | Between sections | Title → visual |
|---|---|---|---|---|---|---|
| Desktop 1440 | 12 (78) | 24 | 120 | 1200 | 128 | 56 |
| Tablet 768 | 8 | 20 | 32 | 704 | 96 | 48 |
| Mobile 390 | 4 | 16 | 20 | 350 | 72 | 32 |

- **Superseded in part (Phase 9.2):** the "Between sections" column is a Phase 5 candidate. As built, sections are padded 128 / 72 / 56 **per side**, and the layout is tokenised in the `Layout` collection (§15.4, §15.5).
- Common spans: 7 columns = 690, 6 = 588, 5 = 486, 3 = 282.
- The product stage is about 1104 wide.
- Hirely's measurements were used as evidence only.

## 6. Other foundations
| Foundation | Definition |
|---|---|
| Radius | Pill: buttons, inputs, badge, chips · 8: product controls · 12: product cards · 16: tiles, steps, product frame · 20: FAQ · 14: concentric inset · 24: cards and stages · 32: S09 block |
| Borders | Hairline 1 px decorative · Field 1 px on inputs (3 : 1) · Error 1.5 px · none on cards or surfaces |
| Elevation | `Elevation/Product frame` is the only elevation, used for floating product layers. Depth otherwise comes from tone. |
| Focus | `Focus/Ring` is a 2 px Forest Ink ring outside a 2 px White gap; `Focus/Ring on dark` reverses it. Every focus variant has clip content on (required for the ring to render). |
| Icons | 24 custom components on a 24 px grid, 1.75 px stroke (1.5 px at 16 px and below), coloured by `text/primary`. No third-party licence is involved. |
| Sizing | Marketing controls 48 h · targets ≥ 44 · product controls 32 / 36 · chips 22 · avatars 24 / 32 / 40 |
| Motion | Ease `cubic-bezier(0.2, 0.7, 0.2, 1)`, transform and opacity only. Button 160 ms · FAQ 240 ms · reveals 500–600 ms · no shake · reduced motion uses static alternatives (ART_DIRECTION §5) |

## 7. Accessibility rules
- Use colour pairs only in the passing combinations in §2.3.
- Every interactive marketing component has a **Focus** variant: Button, Text link, Nav item, Email input, Waitlist form (light and dark) and Footer link.
- Targets are at least 44 × 44.
- Status always combines an icon, a word and a colour. Billable toggles add a ✓ and the word "Billable". The followed record adds the word "Following".
- The form label is always visible. Errors show an icon and text below the field. Success replaces the form (D-02).
- The thread, dots and atmosphere are decorative.

---

## 8. Component inventory

### 8.1 Marketing website (section `22:778`)
| Component | ID | Variants · properties |
|---|---|---|
| Button | `7:46` | Hierarchy = Primary · Secondary × State = Default · Hover · Focus · Loading (8). Props: Label, Show arrow |
| Text link | `7:68` | Tone = On light · On dark × State = Default · Hover · Focus (6). Prop: Label |
| Navigation item | `7:88` | State = Default · Hover · Active · Focus. Prop: Label |
| Logo (placeholder) | `7:96` | Typographic placeholder; wordmark V-07 is open |
| Mobile nav trigger | `7:105` | State = Closed · Open |
| Section label | `7:115` | Tone = Accent · On dark. Prop: Label |
| Section heading group | `8:45` | Align = Center · Left × Tone = Light · Dark. Props: Heading, Description, Show label, Show description |
| Email input | `8:61` | State = Default · Focus · Filled · Error |
| Waitlist form | `8:329` | Layout = Inline (480) · Stacked (350) × Surface = Light · Dark × State = Default · Focus · Error · Submitting · Success (20). Prop: Show microline |
| Navigation bar | `8:421` | Breakpoint = Desktop · Tablet · Mobile × State = Top · Scrolled |
| Badge (hero) | `14:156` | Prop: Label |
| Feature card | `14:188` | Width = Wide (690) · Narrow (486) × Tone = Mist · Apricot. Props: Title, Description. Contains a "Visual slot" placeholder for Phase 6. |
| Workflow step | `14:210` | State = Inactive · Active. Props: Step, Title, Show connector |
| FAQ item | `14:230` | State = Closed · Open. Props: Question, Answer |
| Capability tile | `14:248` | Surface = White · Mist. Props: Name, Benefit |
| Closing CTA | `14:317` | Breakpoint = Desktop (1200) · Tablet (704) · Mobile (350). Prop: Show thread |
| Footer link | `14:330` | State = Default · Hover · Focus. Prop: Label |

### 8.2 Product UI (section `22:779`)
All product components use the shared dataset from PRODUCT_VISUALS §2: Arden Design, owner JA, USD, "today" is Mar 18, and the records P-0014, INV-0027 and INV-0024.

| Component | ID | Variants · properties |
|---|---|---|
| Avatar | `17:201` | Size = Sm 24 · Md 32 · Lg 40. Prop: Initials |
| Status chip | `17:233` | Tone = Success · Warning · Error · Neutral · Info. Each tone has its own default word; override the text per use. |
| Tag | `17:247` | Style = Subtle · Outline. Props: Label, Show icon |
| Product button | `17:281` | Variant = Primary · Secondary · Ghost × Size = Sm · Md. Props: Label, Show icon |
| Product input | `17:297` | State = Default · Focus. Prop: Placeholder |
| Billable toggle | `17:309` | State = On · Off |
| Progress bar | `17:321` | Value = 25 · 50 · 75 · 100. The fill scales with width. |
| Sidebar item | `17:341` | State = Default · Active. Props: Label, Icon (instance swap) |
| Sidebar | `17:415` | The seven R14 items, Dashboard active |
| Product header | `17:434` | Prop: Title |
| Metric card | `17:442` | Props: Label, Value, Context |
| Project card | `20:276` | Props: Title, Client, Due date, Budget caption |
| Task card | `20:287` | Props: Title, Due date |
| Client block | `20:299` | Props: Name, Contact |
| Task row | `20:331` | Status = To do · In progress · Done |
| Document header | `20:383` | Type = Proposal · Invoice |
| Line item row | `20:396` | Type = Header · Item. Props: Description, Qty, Rate, Amount (fixed right-aligned columns) |
| Summary row | `20:409` | Emphasis = Default · Total · Balance |
| Payment record | `20:432` | State = Recorded · Corrected (the original amount is struck through) |
| Timeline event | `20:462` | Tone = Muted · Default · Success. Prop: Show connector |
| Event card | `20:470` | Props: Title, Meta. Uses the product shadow. |
| Timer pill | `20:484` | Props: Task, Elapsed |
| Time entry row | `20:497` | Props: Date, Description, Task, Duration. Nests a toggle. |
| Invoice table row | `20:535` | State = Header · Default · Followed (600 wide). Followed adds an orange edge, Apricot fill and "Following". |
| Panel header *(Phase 6A)* | `26:304` | Title + right-aligned Meta (TEXT props). 16 px side padding so it aligns with table rows. Board `26:300`. |
| Deadline row *(Phase 6A)* | `26:307` | Task + Due on the top line, Context (client · project) below; Hairline top rule. |
| Project row *(Phase 6A)* | `26:312` | Project, Client, nested Tag (billing model, exposed), Due. No progress or team data. |
| Invoice row · compact *(Phase 6B)* | `32:321` | Number, Context (client · due), Amount + exposed Status chip. Two-line invoice record for narrow mobile cards (PV-01m, PV-08m). Board `32:302`. |
| Checklist row *(Phase 6B)* | `32:332` | Label + Value with a success tick; carried-over items (PV-05). |
| Project tile *(Phase 6B)* | `32:339` | Client, Project, exposed Tag (billing model), Amount (Financial/Value Medium). PV-09. |
| Billing entry row *(Phase 6B)* | `32:348` | Duration, Description, Date + exposed Tag: "Billed · INV-xxxx" (lock icon) or "Not yet billed" (Outline). PV-09. |

**Deliberately not built:** app shell layout, board columns, the "+ New" menu panel, mobile product compositions and full product visuals. These are Phase 6 assemblies made from the components above. Nothing for P1 or non-goal features was built: no contracts, reports, team, payments UI or plan UI.

---

## 9. Known technical limitations
| Limitation | Handling |
|---|---|
| **The file can't be renamed by script** ("Setting the document name is currently not supported") | Rename it by hand in Figma to **"FlowDesk — Website Design"**. |
| `setRangeOpenTypeFeatures` is unavailable | Fixed-width, right-aligned number columns. Tabular numerals can be switched on by hand in Type settings. |
| Bricolage optical size (opsz) can't be set | Figma uses the default instance. Check visually in Phase 6. |
| A focus-ring spread renders only with clip content on | Clip content is set on all focus variants. |
| A text property shared across variants holds one default | Status chip has no Label property, so each tone keeps its word. Other sets share one default label. |
| Layout grids don't appear in exported screenshots | They are visible in the editor. |
| Starter-plan MCP limit (earlier stop) | Resolved: the team is now on Professional. No purchase was made by me. |
| No codebase | Code Connect doesn't apply. Variables carry WEB `var(--…)` code syntax. |

## 10. Deviations from the approved visual strategy
1. **Deep Orange** is `#84430A` (VD-10, user decision 2026-12-07), superseding the `#B4430A` recorded in Phase 4 documents.
2. **Style naming:** `H1` is the section headline (HTML h2) and `Display` is the page h1. `Body/Large` (19) was added.
3. **Primary button padding** is 12 × 24 on the spacing scale, instead of the 0 × 22 candidate. The height stays 48.
4. **S09 tablet radius** is 32, on the scale, instead of the 28 candidate.
5. **New colours:** an info status colour (`#1F5A8C`) and an on-dark error colour (`#FF9C8F`).
6. **Mobile nav** hides the button. The CTA stays in the hero and the menu (ART_DIRECTION §1.5).
7. **Invoice table row** is 600 wide, not 560, so the followed client name and "Following" fit.

## 11. Verification (final audit, 2026-12-07)
- **Structure:** 30 component sets / 116 variants and 35 standalone components (24 icons + 11). There are 203 instances, all linked to their main components, with 0 broken.
- **Bindings:**
  - 0 solid fills or strokes without a colour variable on the system pages.
  - Every text layer (899 at the time of the audit) uses a text style, except the placeholder wordmark, which is intentional.
- **Auto Layout:** every component uses Auto Layout. The exceptions are the 24 icon vectors and the 4 progress-bar variants, which are fixed geometry by design.
- **Clipping:** one flag, which is a false positive (the inactive workflow step's description is hidden by design). The visual review found no other clipping or overflow.
- **Visual review:**
  - Screenshots were checked for the cover, the foundations section, the product UI section and every new marketing set.
  - Seven defects found and fixed:
    - focus rings not rendering
    - clipped dark microline
    - fixed-height clipping on CTA, step and FAQ
    - dark form widths
    - chip labels collapsing to one word
    - zero gaps from a missing `space/10` token
    - clipped "Following" label
  - Eight component sets kept Figma's default names ("Component 1"…) and have been renamed.

## 12. Product visuals (Phase 6, page 03 — Product Visuals `4:9`)
Every visual is built from Product UI instances, colour/space/radius variables and named text styles (Inter only, per ART_DIRECTION §3.1). No images or flattened screenshots. Layout on the page is a storyboard: row 1 = S02, row 2 = S05 steps 1–5, row 3 = S06 cards A–D. Each section holds a placement note, the desktop composition and a 390-wide mobile composition.

| PV | Section | Desktop composition | Mobile |
|---|---|---|---|
| PV-01 | `22:780` (component `43:4`, formerly frame `27:6`; instanced on 04 in S02) | Full dashboard 1104 × 823 | — (PV-01m) |
| PV-01m | `33:324` | — | 3 overlapped cards |
| PV-02 | `40:1012` | Omitted (optional; spec default "omit") | — |
| PV-03 | `33:416` | S05 stage 680 × 560, single card | Full-width card, notes dropped |
| PV-04 | `34:458` | Proposal sheet + acceptance event card | Event card over header + total |
| PV-05 | `34:622` | Conversion panel over board (bleeds right/bottom) | Panel + one column strip |
| PV-06 | `35:643` | Entries panel (bleeds) + floating timer pill | Timer pill + 2 entries |
| PV-07 | `35:760` | Invoice sheet + payments panel | Payments panel + total row |
| PV-08 | `38:863` | S06 card A visual 690 × 380, edge-bleed + open "+ New" menu | Outstanding card + 1 deadline |
| PV-09 | `38:1004` | S06 card B visual 486 × 380, tiles + billing list | Tiles side by side + 3 rows |
| PV-10 | `39:978` | S06 card C visual 486 × 380, single timeline card | P-0014 events + lock line |
| PV-11 | `39:1092` | S06 card D visual 690 × 380, shared view + private-link chip | Narrow browser-style view |

**Conventions.** Stages: S05 = Mist 680 × 560, radius 24; S06 visual areas = Mist 690/486 × 380, radius 24; mobile = Mist 350-wide stage (radius 20) inside a 390 white viewport strip. Documents and panels: White, radius 16, Hairline border, `Elevation/Product frame`. Orange appears only as the Fernhill **Thread marker** (`color/thread/marker`, 2 px left edge) on the PV-01 row and every S05 record (PV-03 → PV-07); it is not used in S06 visuals.
**Reconciliation (verified by script across all sections):** outstanding $1,200 + $2,540 + $1,750 + $960 = $6,450; payments recorded in March $3,100 + $1,200 = $4,300; P-0014 $800 + $2,400 + $1,600 = $4,800 (60 h × $80); INV-0027 $800 + $1,600 = $2,400 (30 h × $80) − $1,200 recorded = $1,200 balance; P-0016 $2,880 (36 h × $80); correction $1,000 → $1,200 matches the recorded $1,200.

## 13. Phase 7B changes (2026-12-07)

### 13.1 New components
The nine desktop stage frames on page 03 were converted **in place** into components, so the homepage can link to them. Their content, size and position are unchanged.

| Stage | Component | Used on 04 — Desktop Website |
|---|---|---|
| PV-03 · Stage (desktop) | `47:1004` | S05 back card 1 (cropped to 612 wide) and annotation thumbnail |
| PV-04 · Stage (desktop) | `47:1005` | S05 back card 2 (cropped to 646 wide) and annotation thumbnail |
| PV-05 · Stage (desktop) | `47:1006` | S05 active card and annotation thumbnail |
| PV-06 · Stage (desktop) | `47:1007` | Annotation thumbnail |
| PV-07 · Stage (desktop) | `47:1008` | Annotation thumbnail |
| PV-08 · Stage (desktop) | `47:1009` | S06 card A |
| PV-09 · Stage (desktop) | `47:1010` | S06 card B |
| PV-10 · Stage (desktop) | `47:1011` | S06 card C |
| PV-11 · Stage (desktop) | `47:1012` | S06 card D |

On the homepage, the S06 instances override the stage fill to none and the radius to 0, so the card's own fill and radius show through.

### 13.2 Fixes to existing components
- **FAQ item `14:230`.** Inner padding was added. The question row gets `space/12` top and bottom and `space/16` left and right, and is centred. The answer panel gets `space/16` on all sides. Before this fix, the text sat on the 6 px outer inset. The item now follows the 20 → 14 concentric radius.
  - Closed: 588 × 60.
  - Open: 588 × 144.
- **PV-01 `43:4`.** The "1 overdue" emphasis in the Outstanding metric now uses `Product/Label`. It had been a style-less Medium override.

### 13.3 Known limitation
Feature card `14:188` can't host a product-visual instance in its "Visual slot". The S06 bento therefore uses local frames with the same tokens. A later revision could add an instance-swap or slot property.

## 14. Phase 8 changes (2026-12-07, responsive)

### 14.1 New components and variants
| Component | Node | Purpose |
|---|---|---|
| **Menu panel** (set) · `Breakpoint=Tablet` 768 / `Breakpoint=Mobile` 390 | `56:368` (variants `56:350`, `56:328`) | The expanded navigation under the Navigation bar when the menu trigger is open. It holds four Nav item rows (H4/Large, `space/12` vertical padding, hairline dividers). The Mobile variant adds a full-width dark "Join the waitlist" button. White, bottom radius 24, `Elevation/Product frame`. |
| **Workflow step** `State=Sequential` | in set `14:210` | A step with its description always visible and no highlight or padding. Used for the non-sticky S05 on tablet and mobile (and the reduced-motion list). Props: Step, Title, Show connector. |
| **Capability tile** `Layout=Row` (Surface=White) | in set `14:248` | A horizontal tile: check on the left, Name + Benefit on the right. Used for the mobile S07 list. The existing variants were renamed `…, Layout=Stacked`; instances stay linked. |
| **PV-01m · Dashboard card stack (mobile)** | `55:2359` | Converted in place on page 03; instanced in mobile S02. |
| **PV-03 → PV-11 · Stage (mobile)** | `55:2360` – `55:2368` | Converted in place on page 03; instanced in tablet and mobile S05 and S06. |

### 14.2 Fixes to existing components
- **Mobile nav trigger `7:105`:** padding `space/12`, so both variants are now **48 × 48**. They were 24 × 24, below the 44 px touch target. The Navigation bar Tablet and Mobile variants pick this up automatically.
- **Closing CTA `14:317` (Tablet, Mobile):** the Content frame and its texts and form are now FILL. They used to be fixed at 560 / 310, which clipped at 320 px. As a result, the tablet content grows to 608 and the headline sets in 2 lines.

### 14.3 Notes
- When a variant is cloned and its text layers are re-parented, the texts lose their component-property references. I rebound the Sequential step and Row tile texts by hand (`componentPropertyReferences`).
- Instance overrides used on the responsive pages are text styles (H2/Tablet, H2/Mobile, Body/Large Mobile, Body/Default Mobile), spacing tokens and FILL sizing. No components were detached.

---

## 15. Phase 9.2 — Design system consolidation (2026-12-08)

**Status:** approved 2026-12-08. The verification clarifications required by the approval (§2.1–2.3) were added in Phase 9.3: token status (§15.1), unrounded contrast and the safety margin (§15.2), the intentional heading weights (§15.3, O-03) and the unambiguous spacing table (§15.4).

**Scope:** consolidate the approved system into implementation-ready tokens. This is not a redesign.

**Inputs**
- Phase 9.1 audit (DESIGN_AUDIT.md).
- Approved decisions Q-01 to Q-08 (DESIGN_AUDIT.md §7).
- Values read from the Figma variables and styles with read-only scripts. They were not taken from screenshots.

**Figma reference board:** page 01 — Foundations → frame **`83:12`** "Phase 9.2 — Consolidated foundations". Export: `exports/P92-foundations-board.png`.

**Baseline protection:** the API can't save named versions. Instead, page **`99 — Phase 8 baseline (archive, do not edit)`** holds frozen copies of the approved frames, with every instance detached so later component edits can't change them:

| Frozen copy | Of | Instances detached |
|---|---|---|
| `79:5` | Desktop `43:5` | 261 |
| `79:3703` | Tablet `59:2082` | 237 |
| `79:6648` | Mobile `62:3123` | 185 |

The `exports/P7B-*` and `exports/P8-*` PNGs remain the pixel baseline.

### 15.1 Consolidated token inventory (deliverable 1)

| Collection | Modes | Variables | Change in 9.2 |
|---|---|---|---|
| `Primitives` | Value | 23 colours | Brand-name descriptions added (Ink, Orange, Mist, Peach, White, Deep Orange). Values unchanged. |
| `Color` (semantic) | Light | 41 (was 36) | +5 aliases: `interactive/primary-pressed`, `interactive/secondary-pressed`, `interactive/disabled`, `text/disabled`, `border/disabled`. No new colour values. |
| `Dimension` | Value | 44 (was 36) | +4 `breakpoint/*`, +3 `border/width/*`, +1 `opacity/scrim` |
| **`Layout`** (new) | **Desktop / Tablet / Mobile** | 13 | New. Bound on the page frames (see §15.4). |
| **Total** | | **121** (was 95) | Every variable has a WEB code syntax of `var(--fd-<name with / → ->)`. |

**Token status (added in Phase 9.3, approval clarification 2.3)**

Every variable carries a status label at the start of its description in Figma.

| Status | Meaning | Count |
|---|---|---|
| **Active** | Bound to at least one node in the design, or the primitive behind an active alias | 93 |
| **Active · code** | Not bound in Figma, because Figma has no equivalent property (breakpoints, icon boxes, border widths) or the value is fixed geometry. Consumed by the CSS mapping (§15.8) | 25 |
| **Reserved** | Defined for completeness; nothing uses it yet. It must not be applied without a design decision | 3 |
| **Deprecated** | Kept for traceability; must not be used | 0 |
| **Total** | | **121** |

No token exists only to serve a single one-off instance:
- `radius/lg-inset` (14) encodes the concentric-radius rule: `radius/xl` (20) minus the 6 px inset. It is used on 16 nodes: the FAQ answer panels and the focused question rows. It is a rule-based token, not a one-off value.
- The pressed aliases are semantic roles shared by both button hierarchies.

**Full inventory with purpose**

| Token(s) | Status | Purpose |
|---|---|---|
| `color/orange/500` (Orange) | Active | Primary button, thread, logo dot. Never text on light |
| `color/orange/600` | Active | Orange hover and pressed |
| `color/orange/700` (Deep Orange #84430A) | Active | Accent text only (7.53:1 on white) |
| `color/orange/100` (Peach) | Active | Accent-subtle surface, glows |
| `color/neutral/0` (White) | Active | Page and raised surfaces |
| `color/neutral/100` (Mist) | Active | Section and card surface |
| `color/neutral/150` | Active | Alt surface, neutral chip, toggle off |
| `color/neutral/200` | Active | Hairlines, decorative dividers |
| `color/neutral/300` | Active | Muted text on Ink |
| `color/neutral/500` | Active | Field border (3.40:1 non-text), disabled text (reserved) |
| `color/neutral/600` | Active | Muted text (White, Mist and Peach only) |
| `color/neutral/700` | Active | Secondary text |
| `color/neutral/800` | Active | Ink hover and pressed; hairline on Ink |
| `color/neutral/900` (Ink) | Active | Primary text, dark surfaces, dark button, focus ring |
| `color/{green,amber,red,blue}/700` · `/100` | Active | Status foreground and tint (8 tokens) |
| `color/red/300` | Active | Error text on Ink (8.24:1) |
| `color/bg/page` · `surface` · `surface-alt` · `raised` · `inverse` · `accent-subtle` | Active | Surfaces (see §15.2 table) |
| `color/text/primary` · `secondary` · `muted` · `accent` · `on-accent` · `inverse` · `inverse-muted` | Active | Text roles (see §15.2) |
| `color/border/subtle` · `field` · `inverse` · `focus` · `focus-inverse` | Active | Borders and focus-ring colour |
| `color/interactive/primary` · `primary-hover` · `primary-pressed` · `secondary` · `secondary-hover` · `secondary-pressed` · `toggle-off` | Active | Control fills by state |
| `color/thread/line` · `marker` | Active | Decorative thread and dots |
| `color/status/{success,warning,error,info,neutral}/{fg,bg}` · `status/error/fg-inverse` | Active | Status chips, form errors (11 tokens) |
| `color/interactive/disabled` · `color/text/disabled` · `color/border/disabled` | **Reserved** | No disabled control exists on the site; the submitting button uses `aria-disabled` with its normal fill |
| `space/0` … `space/128` (19 steps) | Active | Gaps and padding in components and sections |
| `radius/none` · `xs` · `sm` · `md` · `lg` · `xl` · `2xl` · `3xl` · `full` · `lg-inset` | Active | Corner radii by component tier (see the descriptions) |
| `size/icon/sm` · `md` · `lg` | Active · code | 16 / 20 / 24 icon boxes |
| `size/control/sm` · `md` · `lg` | Active · code | 32 / 36 product control heights; 48 marketing control height |
| `size/target/min` | Active · code | 44 minimum touch target |
| `breakpoint/min` · `tablet` · `desktop` · `desktop-full` | Active · code | 320 / 768 / 1024 / 1440 media queries |
| `border/width/default` · `icon` · `strong` | Active · code | 1 / 1.5 / 2 stroke widths |
| `opacity/scrim` | Active · code | 40 % menu scrim |
| `layout/page-margin` · `section-padding` · `hero-padding-top` | Active | Bound on the page frames (§15.4) |
| `layout/page-margin-min` · `container-max` · `grid-columns` · `grid-gutter` · `header-height` · `anchor-offset` · `sticky-top` · `pv/hero-width` · `pv/stage-width` · `pv/bento-visual-height` | Active · code | Layout values consumed by CSS (§15.4, §15.8) |

The primitive descriptions previously used the Phase 4 nicknames (Moss, Lichen, Forest Ink, Sage, Haze). They were normalised to brand and role names in Phase 9.3; values are unchanged.

**Styles**
- **Text styles:** 34. `H2/Desktop` was retired and `Logo/Wordmark` was added. The other 20 renames are in §15.3.
- **Effect styles:** 3. `Elevation/Product frame` was renamed `Elevation/Raised`.
- **Grid styles:** 3, unchanged.

**Audit evidence**

| Check | Result | Action |
|---|---|---|
| Duplicate variables | None by name. Some semantic aliases share a primitive on purpose: `bg/page` = `bg/raised` = white; `text/primary` = `text/on-accent` = `border/focus` = Ink; `thread/line` = `thread/marker` = Orange. | Kept. They are semantic roles, not duplicates. |
| Duplicate styles | None with identical values. `Heading/Section/Desktop` also serves the S03 statement on desktop, so no duplicate statement style was created. | — |
| Inconsistent naming | Style names implied HTML levels (H1/H2) that didn't match their use. The tablet and mobile build swapped the H1/H2 tiers. | Renamed by role (§15.3). |
| Unused tokens | `size/icon/*`, `size/control/*` and `size/target/min` are not bound to any node: icons and controls use fixed geometry. `H2/Desktop` became unused after the S06 fix. | `size/*` kept as code tokens. `H2/Desktop` deleted. |
| Hard-coded values on page frames | 120 side margins (9 sections), hero top 168 | Bound to `layout/page-margin` and `layout/hero-padding-top`. |
| Remaining raw values (accepted) | Optical offsets: footer headings 2; thread segments and planned note 3 / 5 / 23 / 19; inline field inset 22. Product-UI row paddings 3 / 5 / 10 / 14 / 22 inside the illustrations. Section frame radius 2. Doc-board swatches. Hero and S09 glows (layer blur 140–240). | Documented as exceptions. Product-UI internals are illustration geometry and are handled with assets in 9.7. |
| Doc vs Figma conflicts | (a) Breakpoints: 1280 in §4 vs 1024 in WEBSITE_DESIGN. (b) Section spacing: ART_DIRECTION and §5 "between sections" 128 / 96 / 72 vs as-built 128 / 72 / 56 **per side**. (c) Text-style roles in §4 vs the build. | Resolved in §15.3–15.5. Earlier text is marked superseded. |
| Missing semantic tokens | Pressed, disabled, layout, breakpoints, border widths, scrim opacity | Added. |

### 15.2 Colour specification (deliverable 2)

**Brand primitives (unchanged)**

| Brand name | Primitive | Hex |
|---|---|---|
| Ink | `color/neutral/900` | #18201C |
| Orange | `color/orange/500` | #FF7A33 |
| Mist | `color/neutral/100` | #F4F4EF |
| Peach (called Apricot in ART_DIRECTION) | `color/orange/100` | #FFE8DA |
| White | `color/neutral/0` | #FFFFFF |
| Deep Orange | `color/orange/700` | #84430A |

The supporting primitives are neutrals 150–800, green / amber / red / blue 700 and 100, and red/300.

**Semantic tokens (alias → value; contrast computed from the token values)**

| Purpose | Token → primitive | Value | Contrast / note |
|---|---|---|---|
| Page background | `bg/page` → neutral/0 | #FFFFFF | — |
| Surface | `bg/surface` → neutral/100 (Mist) | #F4F4EF | — |
| Surface alt | `bg/surface-alt` → neutral/150 | #EAEBE3 | — |
| Raised surface | `bg/raised` → neutral/0 | #FFFFFF | Use with `Elevation/Raised` |
| Inverse surface | `bg/inverse` → neutral/900 (Ink) | #18201C | S09 block, dark button |
| Accent surface | `bg/accent-subtle` → orange/100 (Peach) | #FFE8DA | Card D, glows |
| Primary text | `text/primary` → Ink | #18201C | 16.64 on white · 15.08 on Mist |
| Secondary text | `text/secondary` → neutral/700 | #535B56 | 7.00 · 6.35 Mist · 5.83 surface-alt |
| Muted text | `text/muted` → neutral/600 | #646C67 | 5.41 · 4.90 Mist · 4.59 Peach · **4.504810** surface-alt. **Not permitted on surface-alt or Peach** (see the safety margin below) |
| Accent text | `text/accent` → orange/700 | #84430A | 7.53 · 6.39 on Peach |
| Text on Orange | `text/on-accent` → Ink | #18201C | 6.40 on Orange · 5.43 on hover |
| Inverse text | `text/inverse` / `text/inverse-muted` | #FFFFFF / #C5CBC6 | 16.64 / 10.09 on Ink |
| Disabled text **(new)** | `text/disabled` → neutral/500 | #868D88 | 3.40; exempt (1.4.3). Never for enabled text. |
| Divider / hairline | `border/subtle` → neutral/200 | #DEE0D8 | 1.33, decorative only |
| Field border | `border/field` → neutral/500 | #868D88 | 3.40 on white (non-text ✅) |
| Border on dark | `border/inverse` → neutral/800 | #2E3A34 | Decorative |
| Disabled border **(new)** | `border/disabled` → neutral/200 | #DEE0D8 | — |
| Focus | `border/focus` / `border/focus-inverse` | Ink / White | Ring 6.40 vs Orange, 16.64 vs white |
| Primary action | `interactive/primary` → Orange | #FF7A33 | Label 6.40 |
| Primary hover | `interactive/primary-hover` → orange/600 | #F26A21 | Label 5.43 |
| Primary pressed **(new)** | `interactive/primary-pressed` → orange/600 | #F26A21 | Same as hover + `translateY(1px)`. No darker orange exists that keeps Ink text ≥ 4.5 (orange/700 would fail), so no colour was invented. |
| Secondary action | `interactive/secondary` → Ink | #18201C | White label 16.64 |
| Secondary hover | `interactive/secondary-hover` → neutral/800 | #2E3A34 | White label 11.9 |
| Secondary pressed **(new)** | `interactive/secondary-pressed` → neutral/800 | #2E3A34 | Same as hover + `translateY(1px)` |
| Disabled fill **(new)** | `interactive/disabled` → neutral/150 | #EAEBE3 | Only if a disabled control is ever needed. The submit button while submitting keeps its primary fill and spinner (`aria-disabled="true"`). |
| Toggle off (product UI) | `interactive/toggle-off` → neutral/150 | #EAEBE3 | — |
| Thread | `thread/line`, `thread/marker` → Orange | #FF7A33 | 2.60 on white: decorative; never the only state cue (AX-06). Since 9.5/9.6 no state indicator uses it: the nav Active bar is Ink (C-55) and the S05 Active dot has an Ink ring (C-56) |
| Success | `status/success/fg` / `bg` | #1D6B45 / #E2F2E8 | 5.58 |
| Warning | `status/warning/fg` / `bg` | #8A5300 / #FCF0D9 | 5.61 |
| Error | `status/error/fg` / `bg` · `fg-inverse` | #B42318 / #FDE7E4 · #FF9C8F | 5.55 · 6.57 on white · 8.24 on Ink |
| Info | `status/info/fg` / `bg` | #1F5A8C / #E4EEF7 | 6.16 |
| Neutral status | `status/neutral/fg` / `bg` | #535B56 / #EAEBE3 | 5.83 |
| Scrim | `bg/inverse` at `opacity/scrim` 40 % | — | Node opacity (paint opacity on a bound paint is lost) |

**Contrast safety margin (Phase 9.3, approval clarification 2.1)**

Unrounded ratios (WCAG 2.x relative luminance, computed from the token hex values):

| Pair | Ratio |
|---|---|
| `text/muted` on surface-alt #EAEBE3 | **4.504810:1** |
| `text/muted` on Peach | 4.586198:1 |
| `text/muted` on Mist | 4.902020:1 |
| `text/muted` on White | 5.408546:1 |
| `text/secondary` on surface-alt | 5.833043:1 |
| `status/error/fg` on Mist | 5.958588:1 |
| `status/error/fg` on White | 6.574289:1 |
| `status/error/fg-inverse` on Ink | 8.242696:1 |
| `text/inverse-muted` on Ink | 10.086969:1 |
| `border/field` on White (non-text) | 3.398536:1 |
| `border/field` on Mist (non-text) | 3.080253:1 |

`text/muted` on surface-alt passes AA (4.5:1) by 0.0048. That is effectively no margin: any rendering, anti-aliasing or rounding variance can push it below the threshold. The project therefore sets a stricter rule.

**Design-system rule: text pairs must compute ≥ 4.75:1 unrounded.** That is about 5 % headroom over the WCAG AA 4.5:1 minimum.
- `text/muted` is allowed only on White, Raised and Mist (≥ 4.90).
- On surface-alt and Peach, use `text/secondary` (5.833043 and 5.938428).
- The palette is unchanged; the rule only restricts which existing token is used where.
- **Verified in Figma (Phase 9.3):** no live `text/muted` text sits on surface-alt or Peach. The only occurrences on Peach are two placeholder captions inside the deprecated Feature card `14:188` (excluded from the handoff).

**The "≥ 14 px" note is a legibility rule, not a WCAG exemption.** Phase 9.2 recorded "`text/muted` on surface-alt only at ≥ 14 px". The 14 px floor is a FlowDesk legibility rule for muted text. WCAG has no exemption for normal text at 14 px; the large-text relaxation (3:1) applies only at ≥ 24 px regular or ≥ 18.66 px bold. The 9.2 wording is superseded by the safety-margin rule above, and the `text/muted` description in Figma says "not used on surface-alt".

**Non-text margin.** `border/field` on Mist is 3.08:1, which passes 1.4.11 (3:1) with a small margin. The field never sits on Mist without the Mist pill. The input itself is on `bg/page` (3.40:1), and its focus and error states add the focus ring or the 1.5 px error border plus an icon. Recorded for the 9.6 checklist; no change.

### 15.3 Responsive typography (deliverable 3)

**Rules**
- **Semantic level is set in HTML, not by the style name.**
- There is exactly one `<h1>`: the hero.
- Section headings (S03 statement, S04–S08) and the S09 Display heading are `<h2>`.
- Feature headings are `<h3>`.
- Eyebrows are `<p>`.

The full outline is delivered in 9.6 (AX-01).

**Fonts:** Bricolage Grotesque (headings ≥ 24 px and the logo); Inter (everything else). Both are SIL OFL.

**Breakpoint ranges:** "Desktop" values apply at ≥ 1440, fluid between 1024 and 1439. Tablet values apply at 768–1023. Mobile values apply below 768, down to 320.

| Role | Style (Figma) | Font · weight | Desktop ≥ 1440 | Fluid 1024–1439 | Tablet | Mobile | Line height · tracking |
|---|---|---|---|---|---|---|---|
| Hero heading `<h1>` / closing `<h2>` | `Heading/Display/{Desktop,Tablet,Mobile}` | Bricolage 600 | 84 | `clamp(60px, 5.769vw + 0.92px, 84px)` | 60 | 44 | 102 % (mobile 104 %) · −2 % (mobile −1.5 %) |
| Primary section heading `<h2>` | `Heading/Section/{Desktop,Tablet,Mobile}` | Bricolage 600 (desktop) · 500 (tablet, mobile) | 56 | `clamp(44px, 2.885vw + 14.46px, 56px)`, weight 600 | 34 | 26 | D 108 % −1.5 % · T 120 % −1 % · M 125 % −0.5 % |
| Secondary heading: S03 statement `<h2>` | Desktop `Heading/Section/Desktop` · Tablet `Heading/Statement/Tablet` · Mobile `Heading/Section/Mobile` | Bricolage 600 / 600 / 500 | 56 | Same as section | 44 | 26 | 108 % · −1.5 % (mobile as section) |
| Feature heading `<h3>` | `Heading/Feature/{Desktop,Mobile}` | Inter 600 | 20 | 20 | 20 | 18 | 135 % · −0.5 % |
| Item heading | `Heading/Item/{Large,Default}` | Inter 600 | 17 (FAQ) / 16 | same | 17 / 16 | 16 | 140 % · 0 |
| Lead text | `Body/Lead/{Desktop,Mobile}` | Inter 400 | 19 | 19 | 19 | 17 | 155 % |
| Body text | `Body/Default/{Desktop,Mobile}` | Inter 400 | 17 | 17 | 17 | 16 | 155 % |
| Supporting text | `Body/Supporting` | Inter 400 | 15 | 15 | 15 | 15 | 150 % |
| Section eyebrow | `Label/Eyebrow` | Inter 600 | 14 | 14 | 14 | 14 | 140 % · +1 % |
| Button label | `Label/Button` | Inter 600 | 16 | 16 | 16 | 16 | 150 % |
| Form label | `Label/Form` | Inter 500 | 14 | 14 | 14 | 14 | 140 % |
| Nav link · badge | `Label/Nav` · `Label/Badge` | Inter 500 | 15 · 13 | same | same | (menu uses `Heading/Item/Large`) · 13 | 150 % · 140 % |
| Caption | `Body/Caption` | Inter 400 | 13 | 13 | 13 | 13 | 145 % |
| Product illustration | `Product/Heading · Title · Body · Label · Meta · Button` | Inter 600/600/400/500/400/600 | 18 · 14 · 13 · 12 · 12 · 13 | fixed | fixed | fixed | 135–145 % |
| Financial figures | `Financial/Value Large · Medium · Strong · Value` | Inter 600/600/600/500 | 28 · 24 · 14 · 13 | fixed | fixed | fixed | + `font-variant-numeric: tabular-nums` (TK-04) |
| Logo | `Logo/Wordmark` (new) | Bricolage 600 | 24 | 24 | 24 | 24 | auto · −2 % |
| Docs only | `Docs/Title` (was H1/Mobile) | Bricolage 600 | 32 | — | — | — | Foundation-page titles; not part of the website. |

**Rename map (style IDs unchanged, so every instance stays linked)**

| Old name | New name |
|---|---|
| Display/Desktop · Tablet · Mobile | Heading/Display/Desktop · Tablet · Mobile |
| H1/Desktop | Heading/Section/Desktop |
| H2/Tablet · H2/Mobile | Heading/Section/Tablet · Heading/Section/Mobile |
| H1/Tablet | Heading/Statement/Tablet |
| H1/Mobile | Docs/Title |
| H2/Desktop | **retired** (only user was S06, now Section) |
| H3/Desktop · H3/Mobile | Heading/Feature/Desktop · Heading/Feature/Mobile |
| H4 · H4/Large | Heading/Item/Default · Heading/Item/Large |
| Label/Section | Label/Eyebrow |
| Button/Label | Label/Button |
| Body/Large · Body/Large Mobile | Body/Lead/Desktop · Body/Lead/Mobile |
| Body/Default · Body/Default Mobile | Body/Default/Desktop · Body/Default/Mobile |
| Body/Small | Body/Supporting |
| Caption | Body/Caption |

Earlier sections of this document and WEBSITE_DESIGN.md use the old names. Read them through this map.

**S06 desktop heading (TK-02, Q-03).** "The details that keep the business side honest." moved from 40 px Medium to `Heading/Section/Desktop` (56 px SemiBold).
- It still sets in **2 lines** in the 690 px (7-column) heading column: the text node went from 96 to 120 px tall.
- The S06 section and the desktop frame grew by **24 px** (frame 8848 → **8872**).
- Spec annotations below S06 moved down 24 px, and section `22:782` now measures 9112.
- No other layout changed. Export: `exports/P92-desktop-S06-heading-56.png`.

**Intentional responsive typography decision (O-03, approved 2026-12-08).** Section headings are SemiBold (600) on desktop and Medium (500) on tablet and mobile.
- At 34 px and 26 px, Bricolage Grotesque Medium keeps the counters open and avoids the heavier colour that SemiBold produces at small sizes on narrow measures.
- The fluid range (1024–1439) keeps the desktop weight, so the weight changes at the 1023 / 1024 boundary together with the layout.
- This is not an inconsistency to fix. Implement it as `--fd-type-section-weight: 500` below 1024 and `600` from 1024 (§15.8).

### 15.4 Spacing and layout (deliverable 4)

**Base scale (unchanged):** `space/*` 0, 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 96, 112, 128. There is no 10, 120 or 168 on the scale. Those values are now layout tokens.

**`Layout` collection.** Values are by mode. The page frames set explicit modes: `43:5` Desktop, `59:2082` Tablet, `62:3123` Mobile.

| Token | Desktop | Tablet | Mobile | Purpose · fluid rule |
|---|---|---|---|---|
| `layout/page-margin` | 120 | 32 | 20 | Side margin at the reference widths. Fluid 1024–1439: **exact** `40px + (W − 1024px) × 5 / 26` (W = layout width; CSS in RESPONSIVE_SPECIFICATION §21). ≥ 1440: `(W − 1200px) / 2`. *(9.4: replaces the rounded `19.23vw − 156.92px`.)* |
| `layout/page-margin-min` | 40 | 32 | 20 | Floor of each range (20 also at 320) |
| `layout/container-max` | 1200 | 704 | 350 | Desktop max-width; tablet and mobile are fluid (100 % − 2 × margin) |
| `layout/grid-columns` | 12 | 8 | 4 | — |
| `layout/grid-gutter` (column gap) | 24 | 20 | 16 | Fluid desktop keeps 24 |
| `layout/section-padding` | 128 | **72** | **56** | Top and bottom padding per section, **as built**. Joins between same-background sections are reduced: desktop S04 bottom 56, S05 bottom 64; tablet S04/S05 bottom 40; mobile S04/S05 bottom 32. Footer: 96/48 · 72/40 · 56/32. Hero bottom: 0 · 56 · 48. |
| `layout/hero-padding-top` | 168 | 128 | 112 | Includes the 72 header |
| `layout/header-height` | 72 | 72 | 72 | Fixed bar at every breakpoint |
| `layout/anchor-offset` | 88 | 88 | 88 | `scroll-margin-top` = header + 16 |
| `layout/sticky-top` | 112 | (n/a) | (n/a) | S05 columns and S08 left column, ≥ 1024 only |
| `layout/pv/hero-width` | 1104 | 1104 (cropped to 704) | 390 (PV-01m, full-bleed) | S02 product visual |
| `layout/pv/stage-width` | 680 (stage 690 × 608, front card 680 × 560) | 350 | 350 | S05 visuals |
| `layout/pv/bento-visual-height` | 380 | 380 | auto | S06 visual area (card widths 690 / 486) |

**Component padding.** This is unchanged and bound to `space/*` inside components. Typical values:

| Component | Padding |
|---|---|
| Button | 12 × 24 |
| Field | 22 optical inset |
| Cards and stages | 32–40 |
| FAQ item | 24 |
| Tiles | 24 |
| Menu rows | 12 vertical |

**Section spacing: how to read the values (Phase 9.3, approval clarification 2.2)**

`layout/section-padding` is the padding **inside** each section, applied to **each** of its top and bottom edges. Sections sit edge to edge with **no margin between them**. The visual distance between two sections' content is therefore the bottom padding of one plus the top padding of the next. Do not add a separate gap or margin, or the spacing doubles.

| Measure | Desktop | Tablet | Mobile | Implementation |
|---|---|---|---|---|
| **Top padding** (each standard section) | 128 | 72 | 56 | `padding-top: var(--fd-layout-section-padding)` |
| **Bottom padding** (each standard section) | 128 | 72 | 56 | `padding-bottom: var(--fd-layout-section-padding)` |
| **Combined spacing between two standard sections** (content to content) | 256 | 144 | 112 | Result of the two paddings. **Not a token, never added on top** |
| **Margin between sections** | 0 | 0 | 0 | Sections abut; backgrounds change at the boundary |
| **Internal spacing** (heading group to content) | 56–72 (S06 / S07 56, S04 72; S05 and S08 are side-by-side columns) | 40–48 | 32–40 | `gap` of the section's Auto Layout (bound to `space/*`), never the section padding |

**Exceptions (as built, per side)**

| Section | Desktop top / bottom | Tablet top / bottom | Mobile top / bottom | Why |
|---|---|---|---|---|
| S01 Hero | 168 / 0 (`layout/hero-padding-top`) | 128 / 56 | 112 / 48 | The top includes the 72 px fixed header. On desktop the hero runs straight into the S02 visual |
| S04 (bottom) | 128 / **56** | 72 / **40** | 56 / **32** | S04 → S05 share a background; the reduced join keeps them reading as one story |
| S05 (bottom) | 128 / **64** | 72 / **40** | 56 / **32** | S05 → S06 join, same reason |
| S10 Footer | 96 / 48 | 72 / 40 | 56 / 32 | Footer rhythm |

Combined spacing at a reduced join = the reduced bottom + the next section's normal top. For example, desktop S04 → S05 = 56 + 128 = 184.

**Superseded wording.** ART_DIRECTION §1.2 ("128 (64 + 64)") and §5 of this document ("Between sections") described the combined spacing as if it were the per-side value. The table above is authoritative.

**Common desktop spans:** 7 columns = 690, 6 = 588, 5 = 486, 3 = 282. Fluid desktop: spans scale with the container, because column width = (container − 11 × 24) / 12.

**Bound in Figma in 9.2**
- 29 section paddings were bound to `layout/page-margin`, `layout/hero-padding-top` and `layout/section-padding` on the three frames.
- A further 22 tablet and mobile section paddings were bound to `layout/section-padding`.
- Values are unchanged. Tablet stays 10671 tall and mobile 12579. Desktop was 8872 after the S06 change. In Phase 9.3 it grew to **8891** (+19 px) because the approved O-02 S09 microline wraps to two lines in the Inline Dark form (§16).

**Supersedes**
- ART_DIRECTION §1.2 "Space between sections 128 (64 + 64) / 96 / 72".
- §5 of this document, the "Between sections" column.

### 15.5 Breakpoints (deliverable 5, approved Q-01)

| Range | Name | Grid | Margin | Container | Type set | Behaviour |
|---|---|---|---|---|---|---|
| 320–767 | Mobile | 4 col · 16 | 20 | fluid (350 at 390; 280 at 320) | Mobile styles | Stacked; menu panel; no sticky |
| 768–1023 | Tablet | 8 col · 20 | 32 | fluid (704 at 768) | Tablet styles | Sequential S05; menu panel; no sticky |
| 1024–1439 | Fluid desktop | 12 col · 24 | 40 → 120 (fluid) | fluid (944 at 1024 → 1200) | Desktop styles; Display and Section headings fluid | Desktop composition; sticky S05 / S08; full nav |
| ≥ 1440 | Full desktop | 12 col · 24 | auto (≥ 120) | 1200 max, centred | Desktop styles | As the 1440 frame |

- Tokens: `breakpoint/min` 320, `breakpoint/tablet` 768, `breakpoint/desktop` 1024, `breakpoint/desktop-full` 1440.
- Media queries are mobile-first: `(min-width: 768px)`, `(min-width: 1024px)`, `(min-width: 1440px)`.
- Documented section-specific exceptions stay as approved: tablet S03 at 44, tablet S04 rows, tablet S06 single column, tablet and mobile S05 sequential.
- The per-section fluid adaptation of 1024–1439 compositions and product-visual sizing are specified in RESPONSIVE_SPECIFICATION.md (9.4). S05 and S06 use the tablet compositions at 1024–1439 (RS-06 C); the sticky S05 needs width ≥ 1440 and viewport height ≥ 760 (RS-08 A). These are component thresholds; the global breakpoints are unchanged.

**Supersedes**
- §4 "desktop ≥ 1280, tablet 768–1279".
- WEBSITE_DESIGN §21 "≥ 1024 desktop" (which is consistent with the new table).
- ART_DIRECTION §1.1's 1280 "small desktop" (1280 now falls inside the fluid desktop range).

### 15.6 Shape and elevation (deliverable 6)

| Group | Tokens | Use |
|---|---|---|
| Radius | `radius/none` 0 · `xs` 4 · `sm` 8 · `md` 12 · `lg-inset` 14 · `lg` 16 · `xl` 20 · `2xl` 24 · `3xl` 32 · `full` 999 | full: buttons, inputs, badge, chips · 8: product controls · 12: product cards · 16: tiles, steps, product frame · 20: FAQ, mobile stages · 24: cards, stages, menu panel bottom · 32: S09 block · 14: concentric inset |
| Border width (new) | `border/width/default` 1 · `border/width/icon` 1.5 · `border/width/strong` 2 | Hairlines and fields · line icons ≤ 16 px · thread, focused field, emphasis rules. As built: 1 px on 274 nodes, 1.5 on 9, 2 on 3. |
| Elevation | `Elevation/Raised` (renamed) | `0 24px 48px −12px rgb(24 32 28 / .14), 0 2px 6px 0 rgb(24 32 28 / .05)`. Product frames (PV-01, stage cards) **and** the menu panel overlay. Cards and surfaces otherwise have **no shadow**; depth comes from tone (Mist and Peach on white). |
| Focus | `Focus/Ring` · `Focus/Ring on dark` | `box-shadow: 0 0 0 2px #FFF, 0 0 0 4px #18201C` (reversed on dark). In Figma the node needs clip content on for the spread to render. |
| Overlay | Scrim: `bg/inverse` × `opacity/scrim` 40 % | Menu open state |
| Surface treatments | Mist card, Peach card (one accent card), Ink block (S09), white raised product frame | No gradients except the documented crop fades and glows (spec in 9.7, TK-05) |
| Icons | `size/icon/sm` 16 · `md` 20 · `lg` 24 | 24 px grid, 1.75 stroke (1.5 at ≤ 16). Code tokens only; not bound in Figma. **Rule (AS-07, approved):** 1.5 at ≤ 16 px and 1.75 at 24 px, with exactly five documented exceptions at 14–16 px (E1–E5 in ASSET_SPECIFICATION §7.3). No other weights. |
| Targets and controls | `size/target/min` 44 · `size/control/sm/md/lg` 32 / 36 / 48 | Marketing controls 48 h; product controls 32 / 36 |

**Atmosphere, fade and thread recipes (TK-05).** Values were read from the Figma nodes. Figma's layer-blur radius is roughly twice the CSS `blur()` standard deviation, so the CSS values are starting points to confirm visually in 9.9.

| Element | Figma (as built) | CSS recipe |
|---|---|---|
| Hero glow, desktop | Ellipse 980 × 500, `bg/accent-subtle` (Peach), opacity 0.60, layer blur 240. Centred horizontally on the page; centre ≈ 550 px from the top of the page. | Absolutely positioned `div`, `width: 980px; height: 500px; border-radius: 50%; background: var(--fd-color-bg-accent-subtle); opacity: .6; filter: blur(120px); pointer-events: none;` `aria-hidden`. Fluid desktop: width `min(980px, 68vw)`. |
| Hero glow, tablet | Ellipse 600 × 380, opacity 0.60, blur 160 | Same, at 600 × 380 and `blur(80px)` |
| Hero glow, mobile | None | None |
| S03 right glow | Desktop 720 × 520, opacity 0.85, blur 200, right edge of the Mist band. Tablet 440 × 360, blur 140. | Same recipe, `opacity: .85`, `blur(100px)` / `blur(70px)`. The band has `overflow: hidden`. |
| Product crop fades | Bottom fade mask: desktop S02 band 300 px (opaque until 45 px into the band, then linear to transparent); tablet 240 px linear; mobile PV-01m 120 px linear | `mask-image: linear-gradient(to top, transparent 0, #000 255px)` (desktop), `… #000 240px)` (tablet), `… #000 120px)` (mobile) on the preview crop. The content underneath is real. |
| Thread line | 2 px `thread/line` (Orange); hero vector 56 × 266 from the form pill to the dashboard top; S05 rails | Inline SVG path, `stroke: var(--fd-color-thread-line); stroke-width: var(--fd-border-width-strong); fill: none`, `aria-hidden="true"`. The hero path is recomputed on resize, anchored to the form button and the dashboard top edge (9.7). |
| Thread dots | 8 × 8 Orange ellipses (markers, step dots, ends) | `width/height: 8px; border-radius: 50%; background: var(--fd-color-thread-marker)`. Decorative unless paired with a non-colour state (AX-06). |

### 15.7 Logo component (deliverable 7, approved Q-06)

**Component set `Logo`** (`82:8`) on page 02:
- `Tone=On light` (`7:96`, the original component, so all 12 existing instances stay linked)
- `Tone=On dark` (`82:5`, wordmark `text/inverse`)
- The cover instance `21:300` now uses On dark. Export: `exports/P92-logo-component-set.png`.

| Spec | Value |
|---|---|
| Construction | "FlowDesk" in `Logo/Wordmark` (Bricolage Grotesque SemiBold 24, auto line height, −2 %) + 8 × 8 Orange dot (`thread/marker`), gap 6, dot centred on the wordmark's x-height band. Auto Layout horizontal, 122 × 29. |
| Colours | On light: wordmark `text/primary` (Ink) on White, Mist or Peach. On dark: wordmark `text/inverse` (White) on Ink. The dot is always Orange (`#FF7A33`; on Ink 6.40:1). There are no other colourways. |
| Size | 24 px wordmark at every breakpoint (nav, menu, footer, cover). **Minimum** 16 px wordmark (≈ 81 × 19). Below that, use the name as text. |
| Clear space | 16 px on all sides (2 × dot diameter). Nothing intrudes, including the nav links. |
| Alignment and placement | Left-aligned to the first grid column. Vertically centred in the 72 header. Footer brand block top-left. Links to `#top`, accessible name "FlowDesk home". |
| Don'ts | No recolouring, outlining, stretching, rotating, effects or separated dot. Don't set the wordmark in another font. |
| Exports (detailed in 9.7) | Outlined SVG per tone (`flowdesk-logo-light.svg`, `flowdesk-logo-dark.svg`) for the inline header and footer. Favicon and social image are derived in 9.7 (PC-03). |

### 15.8 Figma-to-CSS token mapping (deliverable 8)

**Naming rule:** `--fd-` + the Figma variable name with `/` replaced by `-`. For example, `color/bg/page` → `--fd-color-bg-page` and `layout/page-margin` → `--fd-layout-page-margin`. The mapping is stored in Figma as each variable's **WEB code syntax**, so Dev Mode shows it.

Every variable's name, value and purpose is listed in §15.1–15.6. The block below is the framework-independent reference: plain CSS custom properties. It is a token specification, not site code.

```css
:root {
  /* Primitives */
  --fd-color-neutral-0:#FFFFFF; --fd-color-neutral-100:#F4F4EF; --fd-color-neutral-150:#EAEBE3;
  --fd-color-neutral-200:#DEE0D8; --fd-color-neutral-300:#C5CBC6; --fd-color-neutral-500:#868D88;
  --fd-color-neutral-600:#646C67; --fd-color-neutral-700:#535B56; --fd-color-neutral-800:#2E3A34;
  --fd-color-neutral-900:#18201C; --fd-color-orange-100:#FFE8DA; --fd-color-orange-500:#FF7A33;
  --fd-color-orange-600:#F26A21; --fd-color-orange-700:#84430A; --fd-color-green-100:#E2F2E8;
  --fd-color-green-700:#1D6B45; --fd-color-amber-100:#FCF0D9; --fd-color-amber-700:#8A5300;
  --fd-color-red-100:#FDE7E4; --fd-color-red-300:#FF9C8F; --fd-color-red-700:#B42318;
  --fd-color-blue-100:#E4EEF7; --fd-color-blue-700:#1F5A8C;
  /* Semantic (aliases) */
  --fd-color-bg-page:var(--fd-color-neutral-0); --fd-color-bg-surface:var(--fd-color-neutral-100);
  --fd-color-bg-surface-alt:var(--fd-color-neutral-150); --fd-color-bg-raised:var(--fd-color-neutral-0);
  --fd-color-bg-inverse:var(--fd-color-neutral-900); --fd-color-bg-accent-subtle:var(--fd-color-orange-100);
  --fd-color-text-primary:var(--fd-color-neutral-900); --fd-color-text-secondary:var(--fd-color-neutral-700);
  --fd-color-text-muted:var(--fd-color-neutral-600); --fd-color-text-accent:var(--fd-color-orange-700);
  --fd-color-text-on-accent:var(--fd-color-neutral-900); --fd-color-text-inverse:var(--fd-color-neutral-0);
  --fd-color-text-inverse-muted:var(--fd-color-neutral-300); --fd-color-text-disabled:var(--fd-color-neutral-500);
  --fd-color-border-subtle:var(--fd-color-neutral-200); --fd-color-border-field:var(--fd-color-neutral-500);
  --fd-color-border-inverse:var(--fd-color-neutral-800); --fd-color-border-focus:var(--fd-color-neutral-900);
  --fd-color-border-focus-inverse:var(--fd-color-neutral-0); --fd-color-border-disabled:var(--fd-color-neutral-200);
  --fd-color-interactive-primary:var(--fd-color-orange-500); --fd-color-interactive-primary-hover:var(--fd-color-orange-600);
  --fd-color-interactive-primary-pressed:var(--fd-color-orange-600); --fd-color-interactive-secondary:var(--fd-color-neutral-900);
  --fd-color-interactive-secondary-hover:var(--fd-color-neutral-800); --fd-color-interactive-secondary-pressed:var(--fd-color-neutral-800);
  --fd-color-interactive-disabled:var(--fd-color-neutral-150); --fd-color-interactive-toggle-off:var(--fd-color-neutral-150);
  --fd-color-thread-line:var(--fd-color-orange-500); --fd-color-thread-marker:var(--fd-color-orange-500);
  --fd-color-status-success-fg:var(--fd-color-green-700); --fd-color-status-success-bg:var(--fd-color-green-100);
  --fd-color-status-warning-fg:var(--fd-color-amber-700); --fd-color-status-warning-bg:var(--fd-color-amber-100);
  --fd-color-status-error-fg:var(--fd-color-red-700); --fd-color-status-error-bg:var(--fd-color-red-100);
  --fd-color-status-error-fg-inverse:var(--fd-color-red-300);
  --fd-color-status-info-fg:var(--fd-color-blue-700); --fd-color-status-info-bg:var(--fd-color-blue-100);
  --fd-color-status-neutral-fg:var(--fd-color-neutral-700); --fd-color-status-neutral-bg:var(--fd-color-neutral-150);
  /* Dimension */
  --fd-space-0:0; --fd-space-2:2px; --fd-space-4:4px; --fd-space-6:6px; --fd-space-8:8px; --fd-space-12:12px;
  --fd-space-16:16px; --fd-space-20:20px; --fd-space-24:24px; --fd-space-28:28px; --fd-space-32:32px; --fd-space-40:40px;
  --fd-space-48:48px; --fd-space-56:56px; --fd-space-64:64px; --fd-space-72:72px; --fd-space-96:96px; --fd-space-112:112px; --fd-space-128:128px;
  --fd-radius-none:0; --fd-radius-xs:4px; --fd-radius-sm:8px; --fd-radius-md:12px; --fd-radius-lg-inset:14px; --fd-radius-lg:16px;
  --fd-radius-xl:20px; --fd-radius-2xl:24px; --fd-radius-3xl:32px; --fd-radius-full:999px;
  --fd-size-icon-sm:16px; --fd-size-icon-md:20px; --fd-size-icon-lg:24px; --fd-size-control-sm:32px; --fd-size-control-md:36px;
  --fd-size-control-lg:48px; --fd-size-target-min:44px;
  --fd-border-width-default:1px; --fd-border-width-icon:1.5px; --fd-border-width-strong:2px; --fd-opacity-scrim:.4;
  /* Breakpoints: reference only (custom properties can't be used inside media queries) */
  --fd-breakpoint-min:320px; --fd-breakpoint-tablet:768px; --fd-breakpoint-desktop:1024px; --fd-breakpoint-desktop-full:1440px;
  /* Effects */
  --fd-elevation-raised:0 24px 48px -12px rgb(24 32 28 / .14), 0 2px 6px 0 rgb(24 32 28 / .05);
  --fd-focus-ring:0 0 0 2px #FFFFFF, 0 0 0 4px #18201C;
  --fd-focus-ring-on-dark:0 0 0 2px #18201C, 0 0 0 4px #FFFFFF;
  /* Fonts */
  --fd-font-display:"Bricolage Grotesque", system-ui, sans-serif; --fd-font-body:"Inter", system-ui, sans-serif;
  /* Layout + type: Mobile (default, 320–767) */
  --fd-layout-page-margin:20px; --fd-layout-container-max:100%; --fd-layout-grid-columns:4; --fd-layout-grid-gutter:16px;
  --fd-layout-section-padding:56px; --fd-layout-hero-padding-top:112px; --fd-layout-header-height:72px; --fd-layout-anchor-offset:88px;
  --fd-type-display-size:44px; --fd-type-display-lh:1.04; --fd-type-display-ls:-0.015em;
  --fd-type-section-size:26px; --fd-type-section-weight:500; --fd-type-section-lh:1.25; --fd-type-section-ls:-0.005em;
  --fd-type-statement-size:26px; --fd-type-statement-weight:500;
  --fd-type-feature-size:18px; --fd-type-lead-size:17px; --fd-type-body-size:16px;
}
@media (min-width:768px) { :root {
  --fd-layout-page-margin:32px; --fd-layout-grid-columns:8; --fd-layout-grid-gutter:20px;
  --fd-layout-section-padding:72px; --fd-layout-hero-padding-top:128px;
  --fd-type-display-size:60px; --fd-type-display-lh:1.02; --fd-type-display-ls:-0.02em;
  --fd-type-section-size:34px; --fd-type-section-lh:1.2; --fd-type-section-ls:-0.01em;
  --fd-type-statement-size:44px; --fd-type-statement-weight:600;
  --fd-type-feature-size:20px; --fd-type-lead-size:19px; --fd-type-body-size:17px;
} }
@media (min-width:1024px) { :root {
  /* 9.4: exact margin line; apply on a full-width wrapper with % (vw includes the scrollbar) */
  --fd-layout-page-margin:clamp(40px, calc(40px + (100% - 1024px) * 5 / 26), 120px); --fd-layout-container-max:1200px;
  --fd-layout-grid-columns:12; --fd-layout-grid-gutter:24px; --fd-layout-section-padding:128px;
  --fd-layout-hero-padding-top:168px; --fd-layout-sticky-top:112px;
  --fd-type-display-size:clamp(60px, 5.769vw + 0.92px, 84px);
  --fd-type-section-size:clamp(44px, 2.885vw + 14.46px, 56px); --fd-type-section-weight:600;
  --fd-type-section-lh:1.08; --fd-type-section-ls:-0.015em;
  --fd-type-statement-size:var(--fd-type-section-size);
} }
@media (min-width:1440px) { :root { --fd-layout-page-margin:max(120px, calc((100% - 1200px) / 2)); } }
/* 9.4 note: % resolves against the element using the variable, so compute the margin on the full-width page
   wrapper (see RESPONSIVE_SPECIFICATION §21 for the container pattern and cqi-based fluid type). */
```

**Composite styles**

| Figma style | CSS properties |
|---|---|
| Text styles | `font-family` (display or body) · `font-weight` · `font-size` (the role variables above) · `line-height` (unitless, from the % values in §15.3) · `letter-spacing` (em). Product and Financial styles are fixed px at every breakpoint; Financial adds `font-variant-numeric: tabular-nums`. |
| `Elevation/Raised` | `--fd-elevation-raised` |
| `Focus/Ring` · `Focus/Ring on dark` | `--fd-focus-ring` · `--fd-focus-ring-on-dark`, applied on `:focus-visible` |
| Grid styles | `grid-template-columns: repeat(var(--fd-layout-grid-columns), 1fr); column-gap: var(--fd-layout-grid-gutter)` inside a container of `min(100% − 2 × margin, 1200px)` |

### 15.9 Change log (deliverable 9)

| # | Change | Where | Justification | Visual effect |
|---|---|---|---|---|
| C-01 | Frozen archive page with detached copies of the three approved frames | Page `99 — Phase 8 baseline` (`79:5`, `79:3703`, `79:6648`) | Change control: preserve the baseline (named versions can't be saved via the API) | None |
| C-02 | +5 semantic colour aliases (pressed, disabled) | `Color` collection | 9.2 brief §4.2; tokens were missing | None (unbound until 9.3 states) |
| C-03 | Brand-name descriptions on primitives | `Primitives` | Traceability to Ink / Orange / Mist / Peach / White | None |
| C-04 | New `Layout` collection (13 variables × 3 modes) | Variables | TK-01; Q-01 | None |
| C-05 | +8 Dimension tokens (breakpoints, border widths, scrim opacity) | `Dimension` | TK-01, 9.2 brief §4.4–4.5 | None |
| C-06 | WEB code syntax on all 121 variables | Variables | Deliverable 8 (Dev Mode mapping) | None |
| C-07 | 20 text styles renamed by role, with descriptions; tabular-nums note on Financial and Product/Meta | Text styles | TK-02, AX-01 groundwork | None (IDs unchanged) |
| C-08 | S06 desktop heading → `Heading/Section/Desktop` (40 Medium → 56 SemiBold) | `49:999` in `43:5` | TK-02, Q-03 | Heading larger; still 2 lines; frame +24 px |
| C-09 | `H2/Desktop` style deleted; its specimen row removed | Styles; Foundations board | Unused after C-08 | None on the site |
| C-10 | `Elevation/Product frame` → `Elevation/Raised` | Effect style | Name matched only one of its two uses | None |
| C-11 | Foundation specimen labels updated to the new names | Page 01 (20 texts and 2 elevation texts) | Docs consistent with styles | Labels only |
| C-12 | Logo → component set `Logo` (On light / On dark) + `Logo/Wordmark` text style; cover instance → On dark | `82:8`, `7:96`, `82:5`, `21:300` | CP-01, Q-06 | None (wordmark already 24 SemiBold −2 %) |
| C-13 | Page margins, hero top and section paddings bound to `Layout` variables; explicit modes on the frames | 51 paddings on `43:5`, `59:2082`, `62:3123` | TK-01 (raw 120 / 168 removed) | None (values identical; verified heights) |
| C-14 | Desktop spec annotations below S06 moved down 24 px; section `22:782` height 9112 | Page 04 | Keep annotations aligned after C-08 | Annotations only |
| C-15 | "Phase 9.2 — Consolidated foundations" board | Page 01, `83:12` | Review artefact | New documentation frame |
| C-16 | `text/muted` description records the ≥ 14 px rule on surface-alt | Variable | AX-08 | None |
| C-17 | Atmosphere, fade and thread CSS recipes documented (no Figma change) | §15.6 | TK-05 | None |

### 15.10 Open items after 9.2

- ~~Option: harmonise the section-heading weight~~ **Closed (O-03): the weights are kept as an intentional decision** (§15.3).
- ~~The pressed and disabled tokens are applied in 9.3.~~ **Done in 9.3:** the pressed tokens are bound to the Button Pressed variants. The disabled tokens are Reserved (§15.1).
- Glow, fade and thread CSS recipes are specified (§15.6). Their export assets and the hero-thread anchoring script spec are 9.7 work.
- Product-UI internal raw paddings: documented as illustration geometry; reviewed with the per-asset rendering decision in 9.7.
- Fluid desktop compositions (S05 stage scaling, S06 bento at 944–1200), product-visual sizing below 350: 9.4 (RS-02, RS-03). Badge wrap: **done in 9.3** (RS-04).
- The file still needs a manual rename to "FlowDesk — Website Design". **Recommended:** also save a named version in Figma ("Phase 9.2 complete") from the version-history menu.

---

## 16. Phase 9.3 — Component consolidation (2026-12-09)

**Status:** approved 2026-12-09. The closure corrections (C-35 to C-39) are applied.

**Full specification:** [COMPONENT_SPECIFICATION.md](COMPONENT_SPECIFICATION.md), which covers the inventory, classes A–F, anatomy, state matrices, token mappings, accessibility and developer notes. This section is the system-level change log only.

**Review board:** page 02 — Components → **`92:439`** "Phase 9.3 — Component review board". Its groups are:

| Group | Node |
|---|---|
| Brand | `92:442` |
| Navigation | `92:465` |
| Buttons & links | `92:676` |
| Forms & validation | `92:796` |
| FAQ | `92:1431` |
| Marketing | `92:1492` |
| Product visuals | `92:1612` |
| Product status indicators | `92:2365` |

| # | Change | Where | Finding | Visual effect on the site |
|---|---|---|---|---|
| C-18 | New **Skip link** component (focus-visible presentation) | `90:898` | AX-02 | None at rest (visually hidden) |
| C-19 | Button **Pressed** variants for both hierarchies, bound to the pressed tokens; the 10 variants are documented | `7:46` | CP-04 | None (state only) |
| C-20 | FAQ item: `Interaction` property (Default / Hover / Focus) × State. Hover uses `bg/surface-alt`; Focus puts Focus/Ring on the question row (radius 14) | `14:230` (6 variants) | AX-03 | None (state only) |
| C-21 | Mobile nav trigger: `Interaction` property (Default / Hover / Focus) × State | `7:105` (6 variants) | AX-03 | None |
| C-22 | Waitlist form: 9 states × Layout × Surface (36 variants), including the simulated success, submission error and retry states. Errors pair an icon with the message | `8:329` | AX-05, D9-08 | None at rest |
| C-23 | O-01 success copy and O-02 microline applied in the component; FAQ 9 aligned | `8:329`; FAQ 9 instances `50:1556`, `60:1398`, `64:2027` | O-01, O-02, DC-02 | S09 microline wraps to 2 lines on desktop: S09 718 → 737, frame 8872 → **8891**. Tablet and mobile unchanged |
| C-24 | Curly apostrophes in all shipped copy | Waitlist form | DC-02 | Typographic only |
| C-25 | "Added Feb 28" → "Added Feb 24" | PV-03 `47:1004`, `55:2360` | DC-01, D9-05 | One date |
| C-26 | "Next 7 days" → "Next up" | PV-01m `55:2359` | DC-03 | One label |
| C-27 | Badge hugs its label; wraps below 360 px in code | `14:156` | RS-04 | None at reference widths |
| C-28 | Feature card renamed "Feature card (deprecated)"; excluded from the handoff | `14:188` | CP-02 | None (0 instances) |
| C-29 | Section heading group documented as a pattern (role-style swap by breakpoint) rather than given breakpoint variants | `8:45` description | CP-03 | None |
| C-30 | Token-binding pass: 306 paddings and gaps and 34 radii bound to existing `space/*` and `radius/*` tokens | Components and frames | TK-01 follow-through | None (values identical) |
| C-31 | Variable status labels (Active / Active · code / Reserved) and normalised primitive descriptions | 121 variables | Approval clarification 2.3 | None |
| C-32 | Stale component and annotation descriptions updated: Navigation bar, Section heading group, Waitlist form, and 3 form spec annotations | `8:421`, `8:45`, `8:329`, `51:1578`, `51:2168`, `67:3203` | Hygiene | Annotations only |
| C-33 | FAQ Focus variants: the question row gets a `bg/surface` fill, so the Focus/Ring drop shadow renders | `14:230` Focus variants | AX-03 | None |
| C-34 | Phase 9.3 component review board | `92:439` | Review artefact | New documentation frame |

**Closure corrections (Decisions 01–07 of the 9.3 approval)**

| # | Change | Where | Finding / decision | Visual effect on the site |
|---|---|---|---|---|
| C-35 | Inline Privacy notice link underlined (light and dark, all states) | `8:329` variants; `7:68` description | AX-10, Decision 01 | Underline under "Privacy notice" |
| C-36 | Demo microline in the hero form too; submission error "Something went wrong. Please try again."; Submission error button "Try again" | `8:329` | Decisions 02, 03, 07 | Hero microline 2 lines |
| C-37 | 4 Retry variants merged into Submission error (36 → 32) | `8:329` | Decision 04 | None |
| C-38 | FAQ 1 and FAQ 9 answers | FAQ instances, `14:230` default | Decisions 05, 06 | S08 +26 |
| C-39 | Desktop S01 720 → 739 to keep the 48 px form-to-dashboard gap; annotations realigned | `43:8`; page 04 | Preserve the approved spacing | Desktop frame **8936**; tablet 10716; mobile 12623 |

**Unchanged on purpose:**
- The archive page 99, which still has the old copy, Feb 28 and straight apostrophes as the frozen baseline.
- Identity, palette, type scale, section order and compositions.

## 17. Phase 9.4 — Responsive specification changes (2026-12-09, approved)

Full specification: [RESPONSIVE_SPECIFICATION.md](RESPONSIVE_SPECIFICATION.md). None of these changes alters the approved reference frames at 1440, 768 or 390: their heights are 8936, 10716 and 12623, and every value is unchanged at those widths.

| # | Change | Where | Finding | Visual effect at reference widths |
|---|---|---|---|---|
| C-40 | Navigation bar horizontal constraint MIN → STRETCH | S00 in `43:5`, `59:2082`, `62:3123` | RS-02 (D-01) | None |
| C-41 | Client block name row: WRAP, row gap 4 (Lead chip moves under the name when narrow) | `20:299` | RS-03 | None |
| C-42 | PV-04 mobile: proposal sheet STRETCH, event card MAX (right) | `55:2361` | RS-03 | None |
| C-43 | PV-07 mobile: title text FILL + auto-height | `55:2364` | RS-03 | None |
| C-44 | PV-01m: cards STRETCH (insets 36 / 28 / 20); width = min(100 %, 390) | `55:2359` | RS-03 | None |
| C-45 | Document header top row: WRAP, row gap 6 | `20:383` | RS-03 | None |
| C-46 | FAQ answer maxWidth 660 | `14:230` | RS-05 | None |
| C-47 | Closing CTA Tablet supporting line maxWidth 720 | `14:317` | RS-05 | None |
| C-48 | PV-09 mobile tiles: WRAP, min width 136 (one per row below ≈ 284 content) | `55:2366` | RS-03 (D-07) | None (390: two tiles) |
| C-49 | PV-08 mobile panel header: WRAP, row gap 2 | `55:2365` | RS-03 (D-07) | None |
| C-50 | Tablet S02: preview window FILL (bleeds to the right edge), PV-01 left-anchored, caption block FILL + right padding 32; heading groups S04–S08 maxWidth 720 | `59:2082` | RS-07, RS-05 | None at 768 |
| C-51 | Exact fluid margin formula; measure caps documented as CSS-only tokens (`--fd-measure-heading` 720, `--fd-measure-answer` 660, `--fd-measure-cta-line` 720) | §15.4, §15.8; RESPONSIVE_SPECIFICATION §3 | RS-02, RS-05 | Docs only |
| C-52 | Phase 9.4 verification board (18 re-flowed frames, boundary pairs, navigation, form and narrow-PV rows, decision panels) | `107:3184` on page 05 | Verification artefact | New documentation section; not production |

**Closure (2026-12-09).** RS-06 → Option C and RS-08 → Option A were approved and applied.

| # | Change | Where | Finding | Visual effect at reference widths |
|---|---|---|---|---|
| C-53 | At 1024–1439, S05 and S06 use the tablet compositions: 350 mobile visuals at 1:1, centred block max 960, desktop tokens for margin, padding and heading. The scaling emulation was removed | Fluid verification frames `115:3163`, `115:13364`, `115:14445`, `115:4244`, `115:15526`, `115:16607`; boundary copies `129:25926`, `129:26104` | RS-06 (C), D-06 | None (production frames unchanged) |
| C-54 | Sticky S05 only at width ≥ 1440 and viewport height ≥ 760; stacked takes precedence | Spec; board panel `116:17942` | RS-08 (A) | None |

The 12 px product-text rule (§4) is confirmed.

## 18. Phase 9.5 — Motion foundations (2026-12-09, approved)

Full specification: [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md) (§2 tokens, §3 global rules). Motion tokens are **CSS custom properties only**. Figma has no motion variable type, so no Figma variables were added, and no prototype interactions exist.

**Principles.** Motion explains sequence and connection; it never decorates. Content first (nothing meaningful waits for animation). Transform and opacity only. No scroll-jacking, parallax or looping decoration. The page is complete with JS off or reduced motion.

| Group | Token | Value |
|---|---|---|
| Duration | `--fd-motion-duration-instant` / `-fast` / `-base` / `-moderate` / `-slow` / `-draw` | 0 / 160 / 200 / 240 / 500 / 800 ms |
| Duration | `--fd-motion-duration-reduced` | 150 ms (maximum fade under reduced motion) |
| Behaviour | `--fd-demo-submit-delay` | 800 ms (form simulation, D9-08; not a motion token) |
| Easing | `--fd-motion-ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` (approved Phase 4 curve; default) |
| Easing | `--fd-motion-ease-in-out` / `-ease-in` | `cubic-bezier(0.4, 0, 0.2, 1)` / `cubic-bezier(0.4, 0, 1, 1)` |
| Distance | `--fd-motion-distance-press` / `-nudge` / `-xs` / `-sm` / `-md` / `-lg` | 1 / 3 / 4 / 8 / 16 / 24 px |
| Scale, opacity | `--fd-motion-scale-recede` / `--fd-motion-opacity-recede` | 0.96 / 0.8 (S05 previous visual) |
| Stagger | `--fd-motion-stagger` / `-stagger-row` | 60 ms (max 4; 2 on mobile) / 80 ms |
| Thresholds | Reveal / nav scrolled / scroll-spy / S05 activation | 20 % visible / 24 px / 88 px + 40 % / 50 % of viewport |

**Reduced motion** (`prefers-reduced-motion: reduce`): distances → 0, scale → 1, entrances ≤ 150 ms fade, height changes instant, thread static, S05 stacked, anchors instant; the form spinner is replaced by a static loading glyph (INT-FORM-07).

**Component effects (no new variants).** Existing variants map to transitions: Button hover / pressed 160 ms + 3 px arrow nudge / 1 px press; nav Top → Scrolled 200 ms; FAQ 240 ms height, 200 ms icon; form messages 200 ms with 4 px rise. Changes MC-01 to MC-08 were approved on 2026-12-09 (INTERACTION_SPECIFICATION §15). MC-07 is applied in Figma (§19, C-55). Under reduced motion the form spinner is replaced by a static loading glyph.

## 19. Phase 9.6 — Accessibility foundations (2026-12-09, approved)

Full specification: [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md). It is the authority for contrast rules (§5), focus (§7) and target sizes (§13). The tables in §15.2 remain the authority for token values.

| # | Change | Where | Finding | Visual effect |
|---|---|---|---|---|
| C-55 | Nav item Active indicator fill `thread/line` → `text/primary` (Ink) | `7:82` in `7:88` (instance `92:566`) | AX-07 (MC-07, 9.5 closure) | Active bar black instead of orange; page frames unaffected (they use Default) |
| C-56 | Workflow step Active dot: 1 px `text/primary` stroke, OUTSIDE | `14:203` in `14:210` (7 instances incl. desktop `49:612`) | AX-06 | 1 px dark ring around the 8 px orange dot |
| C-57 | Menu panel rows: Nav item instances hug their label (row stays 55 high, FILL row); current row = Nav item State=Active | `56:328`, `56:350` in `56:368`; demo instance `92:617` | AX-11 (AD-01) | None until a row is current; then a label-width Ink bar |

**Rules added (code only, no new tokens):**
- **Focus in forced colours:** every `:focus-visible` adds `outline: 2px solid transparent; outline-offset: 2px` alongside the `Focus/Ring` box-shadow (AX-03 addition).
- **State indicators are drawn as borders or outlines,** not backgrounds, so they survive forced colours. Buttons get a transparent 2 px border.
- **Type tokens map to `rem`** (base 16) in CSS so they scale with the browser text-size setting (AX-15). The px values in §15.3 are unchanged.
- **Product-visual text:** the ≥ 4.75:1 rule applies inside illustrations too. Figma scan: 476 segments, minimum 4.90:1.

## 20. Phase 9.7 — Assets (2026-12-09, approved with closure D9-14)

Full specification: [ASSET_SPECIFICATION.md](ASSET_SPECIFICATION.md). Machine-readable: [ASSET_MANIFEST.json](ASSET_MANIFEST.json).

| ID | Change | Node(s) | Reason | Visual change |
|---|---|---|---|---|
| C-58 | Export settings added: SVG on 23 icon components, Logo `7:96` / `82:5`, hero thread `43:7`; PNG 1× on `43:5`, `59:2082`, `62:3123`; PNG @2x on the 20 PV components | 49 nodes | Re-export from Figma's Export panel (PC-04) | None |
| C-59 | A11Y board `139:2082`: the "Decisions awaiting approval" card now reads "Decisions approved at the 9.6 closure"; Menu-panel correction line added | `139:2082` | 9.6 closure | Annotation only |

**Assets exported:** 26 files, 22,935 bytes.
- `assets/brand/` (2 wordmarks)
- `assets/icons/` (23 icons, `currentColor`)
- `assets/decorative/hero-thread-desktop.svg`

All 26 match their Figma exports (length + hash).

**Token use:**
- Icons take colour from `currentColor` and stroke from `--fd-icon-stroke` (new code-only custom property; values per ASSET_SPECIFICATION §7.3).
- Decorative recipes stay in §15.6.
- No Figma variable was added or changed.

**Not changed:** the production frames (8936 / 10716 / 12623), components, variants, and the archived page 99. Nothing was detached or flattened.

### 20.1 Phase 9.7 closure and Phase 9.8 changes (2026-12-09)

| ID | Change | Node(s) | Reason | Visual change |
|---|---|---|---|---|
| C-60 | Planned-contracts connector → `color/border/subtle` (tablet production + 14 verification / boundary clones). Page 99 untouched | `60:636` and 14 clones on page 05 (ASSET_SPECIFICATION §19.1) | DC-05 / AS-06 | Yes: rendered black → `border/subtle` grey |
| C-61 | Stale bound paints refreshed (stored colour set to the variable value, binding kept) | `65:2067`, `65:2122`, `116:24439` (scrims, `bg/inverse`); `90:360`, `90:414` (Waitlist form value text, `text/primary`) | TK-07 | Minimal: black → Ink |
| C-62 | New section `156:2094` on page 04: privacy-notice design reference (desktop `156:2095`, mobile `156:2164`; existing nav and footer cloned, approved text styles and variables only) | `156:2094` | PC-01, D9-07 | New frames; no homepage change |
| C-63 | Metadata sources: component `157:2482` "Favicon / Thread dot" (the wordmark dot), raster frames `157:2484` / `157:2487` / `157:2490`, social image frame `157:2233`; export settings added | `156:2094` | AS-02, AS-03 | New frames |

**Font stacks (implementation alias, 9.8):**
- `--fd-font-display: "Bricolage Grotesque", "Bricolage Fallback", system-ui, sans-serif`
- `--fd-font-body: "Inter", "Inter Fallback", system-ui, sans-serif`

The fallback faces carry the metric overrides in ASSET_SPECIFICATION §19.2. The families are unchanged.
