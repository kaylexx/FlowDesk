# FlowDesk Style Explorations

**Phase:** 4. Visual design strategy and art direction.
**Date:** 2026-12-07
**Status:** **Direction B "Thread" approved** 2026-12-07 (VISUAL_STRATEGY.md §0, VD-01 to VD-09). Directions A and C are kept for reference. Values are candidates until the Phase 5 design system is approved.

## How contrast was checked
- **Method:** WCAG 2.x relative-luminance formula, computed with a local script for every pair below (results rounded to 2 decimals).
- **Thresholds:** body text ≥ 4.5 : 1 (AA) · large text (≥ 24 px, or ≥ 18.66 px bold) and UI component boundaries ≥ 3 : 1 · AAA ≥ 7 : 1.
- **Decorative hairlines** (< 3 : 1) are allowed only where they don't identify a component. Input borders must reach 3 : 1 (WCAG 1.4.11).
- **Colour is never the only signal:**
  - status chips always pair colour with a text label and an icon
  - the accent marks action or focus, never meaning on its own
  - links are underlined or otherwise distinguishable

---

## 1. Direction A: "Paper Trail"

### 1.1 Palette
| Role | Name | HEX | Use |
|---|---|---|---|
| Main background | Paper | `#FBF8F2` | Page |
| Alt section background | Sand | `#E9E1D3` | Occasional bands (no muted text on it) |
| Card / surface | Linen | `#F3EDE3` | Cards, FAQ items |
| Product surface | White | `#FFFFFF` | Document sheets, app panels |
| Primary text | Ink | `#1E1B17` | Headings, body |
| Secondary text | Graphite | `#5A5248` | Supporting copy |
| Muted text | Stone | `#6E665B` | Captions, metadata (Paper/Linen only) |
| Decorative border | Hairline | `#DDD3C3` | Rules, card edges |
| Input border | Field | `#8C8274` | Form fields |
| **Primary accent / primary CTA** | **Ledger Green** | `#1E5B43` | Buttons (white label), links |
| Accent tint | Green Tint | `#E3EFE7` | Active step, selected rows |
| Highlight | Marigold | `#F3C24B` | Highlighter strokes behind text only; never text, never on its own |
| Secondary CTA | Text link | Ink + underline | — |
| Success | `#1F6B3A` on `#E3F1E6` | | "Paid", "Accepted" |
| Warning | `#8A5A00` on `#FBEFD3` | | "Due soon" |
| Error | `#B3261E` on `#FBE3E0` | | "Overdue", form errors |

### 1.2 Contrast results
| Pair | Ratio | Result |
|---|---|---|
| Ink on Paper | 16.18 | AAA |
| Graphite on Paper | 7.24 | AAA |
| Stone on Paper | 5.33 | AA |
| Stone on Linen | 4.85 | AA |
| Stone on Sand | 4.35 | **Fail (body)**, so no muted text on Sand |
| Ink on Linen / Sand | 14.73 / 13.21 | AAA |
| White on Ledger Green | 7.98 | AAA |
| Ledger Green on Paper (links) | 7.52 | AAA |
| Ledger Green on Green Tint | 6.75 | AA |
| Ink on Marigold | 10.32 | AAA |
| Marigold on Paper | 1.57 | Decorative only, as intended |
| Field border on Paper | 3.56 | Passes 3 : 1 |
| Hairline on Paper | 1.40 | Decorative only |
| Success / warning / error text on their tints | 5.58 / 5.19 / 5.34 | AA |
| Same three on white | 6.52 / 5.93 / 6.54 | AA |

### 1.3 Colour distribution
≈ 80 % Paper/Linen · 12 % white document sheets · 5 % Ink text mass · ≤ 3 % Ledger Green (CTAs, links) · Marigold behind ≤ 2 words per section.

### 1.4 Typography pairing
| Level | Face / weight | Desktop (candidate) | Mobile (candidate) | Line height |
|---|---|---|---|---|
| Display (H1, S09) | Fraunces 560, opsz high, SOFT 50 | 80 | 44 | 1.05 |
| H2 | Fraunces 500 | 52 | 34 | 1.1 |
| Statement (S03) | Fraunces 400 italic accents | 40 | 28 | 1.2 |
| Card title | Inter 600 | 20 | 18 | 1.35 |
| Body | Inter 400 | 17 | 16 | 1.55 |
| Eyebrow | Inter 500, small caps feel, +2 % tracking | 13 | 13 | 1.4 |
| UI | Inter 400/500, tabular numerals | 13–14 | ≥ 12 effective | 1.4 |

### 1.5 Components
| Component | Spec |
|---|---|
| Primary button | Ledger Green fill, white Inter 500 16 px, height 48, radius 6, padding 0 20. Hover: darken ≈ 8 %. Focus: 2 px Ink ring, 2 px offset. |
| Secondary action | Ink text link with a 1 px underline; hover thickens the underline. |
| Waitlist form | White field (Field border 1 px, radius 6, 48 h) + Ledger Green button side by side; label above the field; microline in Stone 13 px. |
| Card | Linen, 1 px Hairline, radius 12, padding 32, no shadow. |
| Document sheet | White, radius 4, shadow `0 1px 0 rgba(30,27,23,.08), 0 12px 24px rgba(30,27,23,.06)`. |
| Status label ("stamp") | Outlined, 1.5 px, uppercase Inter 600 11 px, +6 % tracking, radius 4; semantic colours + icon. |
| FAQ item | Hairline-separated rows (no fills); question Inter 600 18; plus/minus icon; open answer indented. |
| Nav | Paper background; hairline bottom border once scrolled. |

---

## 2. Direction B: "Thread" ⭐ recommended

### 2.1 Palette
| Role | Name | HEX | Use |
|---|---|---|---|
| Main background | White | `#FFFFFF` | Page |
| Card / surface / product stage | Mist | `#F4F4EF` | Cards, S05 stages, FAQ items, form container |
| Alt section background | Sage | `#EAEBE3` | Occasional bands; inactive chips (no muted text on Sage) |
| Product surface | White | `#FFFFFF` | App panels, document sheets |
| Primary text / dark surface | Forest Ink | `#18201C` | Headings, body, secondary buttons, S09 block |
| Secondary text | Moss | `#535B56` | Supporting copy |
| Muted text | Lichen | `#646C67` | Captions, metadata (White/Mist only) |
| Decorative border | Hairline | `#DEE0D8` | Table rows in product UI, the nav separator |
| Input border | Field | `#868D88` | Form field outline |
| **Primary accent / primary CTA** | **Thread Orange** | `#FF7A33` | Waitlist buttons (Forest Ink label), the thread line, followed-record markers, active step dot |
| Accent as text | Ember | `#B4430A` → **`#84430A`** (VD-10) | Eyebrows, inline links, "following" labels |
| Accent tint | Apricot Tint | `#FFE8DA` | Followed-record row, active step background, hero atmosphere |
| Secondary CTA | Forest Ink fill + white label | — | Nav, S05 and S08 buttons |
| On-dark text | White / Haze `#C5CBC6` | — | S09 block body / microline |
| Success | `#1D6B45` on `#E2F2E8` | | Paid, accepted, active |
| Warning | `#8A5300` on `#FCF0D9` | | Due soon, partially paid |
| Error | `#B42318` on `#FDE7E4` | | Overdue, form errors |

### 2.2 Contrast results
| Pair | Ratio | Result |
|---|---|---|
| Forest Ink on White | 16.64 | AAA |
| Forest Ink on Mist / Sage | 15.08 / 13.86 | AAA |
| Moss on White / Mist | 7.00 / 6.35 | AAA / AA |
| Lichen on White / Mist | 5.41 / 4.90 | AA |
| Lichen on Sage | 4.50 | At the threshold, so **avoid** (no muted text on Sage) |
| **Forest Ink on Thread Orange** (button label) | **6.40** | AA |
| Forest Ink on hover orange `#F26A21` | 5.43 | AA |
| White on Thread Orange | 2.60 | **Fail**, so never used |
| Thread Orange on White (as text) | 2.60 | **Fail**, so decorative and fill only |
| Ember on White / Mist | 5.60 / 5.08 | AA |
| Ember on Apricot Tint | 4.75 | AA |
| Forest Ink / Moss on Apricot Tint | 14.11 / 5.94 | AAA / AA |
| Thread Orange on Forest Ink (button on S09) | 6.40 | AA |
| White on Forest Ink | 16.64 | AAA |
| Haze `#C5CBC6` on Forest Ink | 10.09 | AAA |
| Field border on White / Mist | 3.40 / 3.08 | Passes 3 : 1 |
| Hairline on White | 1.33 | Decorative only |
| Success / warning / error on their tints | 5.58 / 5.61 / 5.55 | AA |
| Success / warning / error on Mist | 5.87 / 5.74 / 5.96 | AA |
| Error on Apricot Tint | 5.57 | AA |

### 2.3 Colour distribution
| Area | Share [estimate] | Notes |
|---|---|---|
| White page | ≈ 65 % | Calm base |
| Mist / Sage surfaces | ≈ 18 % | Cards, stages, FAQ |
| Forest Ink | ≈ 9 % | Text mass + the S09 block (the one dark moment) |
| Apricot atmosphere and tints | ≈ 5 % | Hero glow, S03 band, followed record |
| **Thread Orange** | **≈ 2–3 %** | Only: waitlist buttons, the thread line, step dots, followed-record markers |
| Semantic colours | < 1 % | Inside product UI only |

**Rules:**
1. Orange appears **at most once per viewport as a filled button**.
2. The thread line and markers are thin (2 px line, 8 px dots).
3. Semantic colours never appear in marketing UI, only inside product visuals.
4. Orange is **never a status colour**. "Partially paid" uses warning amber plus an icon and a label, which keeps it distinct from the accent.

### 2.4 Typography pairing
| Level | Face / weight | Desktop (candidate) | Tablet | Mobile | Line height | Tracking |
|---|---|---|---|---|---|---|
| Display (H1, S09) | Bricolage Grotesque 600, opsz 96 | 84 | 60 | 44 | 1.02 | −2 % |
| H2 | Bricolage Grotesque 600 | 56 | 44 | 32 | 1.08 | −1.5 % |
| Statement (S03) | Bricolage Grotesque 500 | 40 | 34 | 26 | 1.2 | −1 % |
| Card / step title | Inter 600 | 20 | 20 | 18 | 1.35 | −0.5 % |
| Body | Inter 400 | 17 | 17 | 16 | 1.55 | 0 |
| Eyebrow | Inter 600, sentence case, Ember | 14 | 14 | 14 | 1.4 | +1 % |
| Small / microline | Inter 400 | 13 | 13 | 13 | 1.45 | 0 |
| Product UI | Inter 400/500/600, `tnum` on | 12–14 at 1× | — | ≥ 12 px effective | 1.4 | 0 |

- Mobile H1 (44) stays clearly above H2 (32), fixing [Ref] B13.
- Desktop ratio H1 : body ≈ 5 : 1, keeping the reference's "two voices".
- Bricolage is never used below 24 px.

### 2.5 Components
| Component | Spec (candidate) |
|---|---|
| **Primary button** | Thread Orange fill · Forest Ink label, Inter 600 16 · height 48 · **pill radius** · padding 0 22 · trailing 16 px arrow. Hover: fill darkens to ≈ `#F26A21` and the arrow nudges 3 px right (160 ms). Pressed: 1 px down. Focus: 2 px Forest Ink ring + 2 px white gap. |
| **Secondary button** | Forest Ink fill · white label · same geometry. Used for the nav, S05 and S08 "Join the waitlist" buttons on light backgrounds, so the orange stays rarer. **The label is the same everywhere** (RF-05). |
| **Waitlist form (shared component)** | One pill container: Mist fill (on White) or White fill (on S09 Forest Ink), radius pill, padding 6. Inside: a borderless email field (Forest Ink text, Lichen placeholder) + the primary button. **Visible label** "Email address" above the container (Inter 500 14). Microline below (13 px, Lichen; Haze on dark). Container outline uses Field `#868D88` 1 px for 3 : 1 identification. States: focus → 2 px Forest Ink ring on the container; error → 1.5 px Error border + an error message with an icon below; submitting → spinner replaces the arrow and the label reads "Joining…"; success → the container is replaced by a check icon + "You're on the list." |
| **Badge (hero)** | White fill, 1 px Hairline, pill, height 32, Inter 500 13, leading 6 px orange dot (decorative) + text. |
| **Content card (S06)** | Mist, radius 24, padding 32 (desktop) / 24 (mobile), no border, no shadow. Visual zone on top, copy at the bottom. Fragments may bleed off the right and bottom edges. |
| **S07 capability tile** | White on a Mist band, or Mist on White. Radius 16, padding 20. A 20 px check icon in a Forest Ink circle; name Inter 600 16; one line in Moss 15. |
| **Step list item (S05)** | Thread dot (8 px; outline Field when inactive, filled orange when active) on a 2 px vertical line (Hairline; the active segment orange). Title Inter 600 18; description appears when active. Active background: Apricot Tint, radius 16. |
| **FAQ item** | Mist, radius 20; question Inter 600 17; a 24 px plus icon rotating to ×. Open: the answer sits in a white inset panel (radius 14, inset 6, concentric). Independent toggles. |
| **Nav** | Transparent over the hero; White + 1 px Hairline bottom border once scrolled. Links Inter 500 15 Forest Ink; active anchor gets a 2 px orange underline. Right: secondary (dark) button "Join the waitlist". |
| **Status chip (product UI)** | Pill, height 22, Inter 500 12, 12 px icon + label; semantic text on semantic tint. Mapping: Paid / Accepted / Active → success ✓; Partially paid / Due soon → warning ◐; Overdue → error !; Draft / Shared / Issued / Lead → neutral (Moss on Sage). |
| **Followed-record marker** | 2 px orange line on the row's left edge + an Apricot Tint row fill + an optional "Following" label in Ember 11 px. Always paired with the visible client name (not colour alone). |
| **Product frame** | White, radius 16, shadow `0 24px 48px -12px rgba(24,32,28,.14), 0 2px 6px rgba(24,32,28,.05)`. No browser chrome. |
| **Elevation (only one)** | The product-frame shadow above, used for floating product layers only. |

---

## 3. Direction C: "Ledger Grid"

### 3.1 Palette
| Role | Name | HEX | Use |
|---|---|---|---|
| Main background | Chalk | `#F6F6F3` | Page |
| Card / cell | White | `#FFFFFF` | Content cells, product UI |
| Alt / inactive | Fog | `#ECECE7` | Inactive timeline cells |
| Primary text | Carbon | `#111113` | Headings, body, strong rules |
| Secondary text | Graphite | `#4B4B52` | Supporting copy |
| Muted text | Slate | `#5F5F66` | Captions |
| Rule (decorative) | Rule | `#D4D4CE` | Cell borders, grid lines |
| Input border | Field | `#86868C` | Form fields |
| **Primary accent / CTA** | **Cobalt** | `#2D3FE0` | Buttons, links, active column, closing band |
| Accent tint | Cobalt Tint | `#E6E8FD` | Selected rows |
| Secondary CTA | Carbon outline | — | — |
| Success | `#13703F` on `#E1F2E7` | | |
| Warning | `#8F5200` on `#FCEFD6` | | |
| Error | `#C0281C` on `#FCE4E1` | | |

### 3.2 Contrast results
| Pair | Ratio | Result |
|---|---|---|
| Carbon on Chalk / White | 17.42 / 18.86 | AAA |
| Graphite on Chalk / White | 7.99 / 8.65 | AAA |
| Slate on Chalk / White / Fog | 5.85 / 6.33 / 5.34 | AA |
| White on Cobalt | 7.24 | AAA |
| Cobalt on Chalk / White / Fog | 6.69 / 7.24 / 6.11 | AA / AAA / AA |
| Cobalt on Cobalt Tint | 5.98 | AA |
| Cobalt Tint `#DDE1FB` text on Cobalt band | 5.60 | AA |
| White on Carbon (active column) | 18.86 | AAA |
| Field on Chalk / White | 3.34 / 3.62 | Passes 3 : 1 |
| Rule on Chalk | 1.37 | Decorative only |
| Success / warning / error on their tints | 5.28 / 5.47 / 4.86 | AA |

### 3.3 Colour distribution
≈ 60 % Chalk · 25 % white cells · 10 % Carbon type and rules · ≈ 4 % Cobalt (concentrated in the closing band) · < 1 % semantic.

### 3.4 Typography pairing
| Level | Face / weight | Desktop | Mobile | Line height |
|---|---|---|---|---|
| Display | Geist 600, −3 % tracking | 92 | 46 | 0.98 |
| H2 | Geist 600 | 56 | 32 | 1.05 |
| Body | Geist 400 | 17 | 16 | 1.55 |
| Index / eyebrow | Geist Mono 500, uppercase, +4 % | 12 | 12 | 1.4 |
| Figures and IDs | Geist Mono 400/500 | 13–14 | ≥ 13 | 1.4 |

### 3.5 Components
| Component | Spec |
|---|---|
| Primary button | Cobalt, white Geist 500 16, height 48, radius 4, padding 0 20. Hover: Carbon fill. Focus: 2 px Cobalt ring, 2 px offset. |
| Secondary | 1 px Carbon outline, Carbon label, radius 4. |
| Waitlist form | White cell with a 1 px Field border, radius 4, plus an attached Cobalt button (shared edge). Mono microline. |
| Card / cell | White, 1 px Rule, radius 0, padding 32; cells share borders (collapsed grid). |
| Status | Mono uppercase label in brackets + an icon, semantic colour text, no fill. |
| FAQ | A table-like list: 1 px Rule rows, mono index numbers "01–09", +/− icons. |
| Nav | Chalk, 1 px Carbon bottom rule, mono link labels. |
| Product frame | White, 1 px Rule, radius 4, no shadow. |

---

## 4. Typography: shared evaluation notes

| Consideration | A (Fraunces + Inter) | B (Bricolage + Inter) | C (Geist + Geist Mono) |
|---|---|---|---|
| Display personality | Literary, warm | Warm, crafted, contemporary | Engineered, exact |
| Large-headline performance | Excellent (optical axis) | Excellent (opsz 12–96) | Excellent |
| Body readability | Inter: excellent | Inter: excellent | Geist: very good |
| Product UI | Inter (tabular) | Inter (tabular) | Geist + Mono numerals |
| Mobile legibility | Good; serif at 44 px is fine | Good; display ≥ 24 px only | Very good |
| Weights needed | Fraunces 400–600, Inter 400–600 | Bricolage 500–600, Inter 400–600 | Geist 400–600, Mono 400–500 |
| Licence | SIL OFL 1.1 [Verify] | SIL OFL 1.1 [Verify] | SIL OFL 1.1 [Verify] |
| Figma availability | Google Fonts, native [Verify] | Google Fonts, native [Verify] | Google Fonts, native [Verify] |
| Web implementation | Self-host or Google Fonts; variable files | Same | Same |
| Risk | Serif reads "legal/accounting" | Quirky at small sizes, so keep it ≥ 24 px | Feels like a developer tool |

**Interface typography for all directions:** the product UI uses the direction's body face, never the display face, so the "app" looks like an app.

---

## 5. Side-by-side summary

| | A Paper Trail | B Thread ⭐ | C Ledger Grid |
|---|---|---|---|
| Accent | Ledger Green `#1E5B43` | Thread Orange `#FF7A33` (+ Ember `#B4430A` text) | Cobalt `#2D3FE0` |
| Neutrals | Warm paper | Sage-tinted white and mist | Cool chalk |
| Text | Ink `#1E1B17` | Forest Ink `#18201C` | Carbon `#111113` |
| Display | Fraunces | Bricolage Grotesque | Geist |
| Body/UI | Inter | Inter | Geist / Geist Mono |
| Geometry | 4–12 radius, hairlines | Pills, 16–32 radius, tone surfaces | 0–4 radius, ruled cells |
| Elevation | Paper shadow on sheets | One soft tinted shadow on product layers | None |
| Signature | Documents + highlighter + stamps | The thread line + followed-record marker | Visible grid + mono figures |
| Closing block | Linen letter | Forest Ink, rounded | Cobalt full-bleed band |
