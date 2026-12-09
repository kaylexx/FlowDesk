# Reference Tokens: Hirely Webflow Template

**What this is:** an inventory of the design values measured on https://hirely-template.webflow.io/ (homepage), captured on 2026-12-07.
**What this is NOT:** the FlowDesk design system. These values are evidence for later decisions. None of them is approved for FlowDesk.
**Companion documents:** [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md) · [references/INDEX.md](references/INDEX.md)

### Evidence labels
| Label | Meaning |
|---|---|
| **M** | **Measured.** Read from `getComputedStyle`, `getBoundingClientRect` or the site's stylesheet (`:root` variables, `@media`, `@font-face`) through Playwright. |
| **O** | **Observed** in a screenshot but not measured. |
| **E** | **Estimate** from a screenshot. Approximate. |

Measurements are at a 1440 px viewport (1425 px usable because of the 15 px scrollbar) unless noted.

---

## 1. Typography

### 1.1 Font family
| Token | Value | Src |
|---|---|---|
| Family | `Creatodisplay` (Creato Display), fallback `Arial, sans-serif` | M |
| Weights loaded | 400, 500, 700 (three `@font-face` rules, Webflow CDN) | M |
| Families in use | **1** (only icon fonts besides it) | M |
| Default body | 16 px / 22.4 px (1.4), weight **500**, colour `#1c2035` | M |

> Licensing of Creato Display for FlowDesk has **not** been checked. Record it as a gap before choosing any typeface.

### 1.2 Type scale (desktop ≥ 992 px)
| Role | Class (ref) | Size | Line height | Ratio | Weight | Letter spacing | Colour | Src |
|---|---|---|---|---|---|---|---|---|
| Display / H1 (hero, CTA) | `.inner-title`, `.title.center` | **86 px** | 94.6 px | 1.10 | **700** | −0.03 px (≈0) | `#1c2035` | M |
| Section title / H2 | `.section-title` | **60 px** | 66 px | 1.10 | **500** | normal | `#1c2035` | M |
| Quote (H3) | `.text-opacity` | 36 px | 43.2 px | 1.20 | 500 | normal | `#91939f` → `#1c2035` (fill) | M |
| Card title / H4 | `.benefits-inner-title`, `.app-inner-title` | 22 px | 30.8 px | 1.40 | 700 | normal | `#1c2035` | M |
| List or accordion title | `.faq-question.feature`, `.faq-question` | 18 px | 25.2 px | 1.40 | 700 | normal | `#1c2035` | M |
| Footer "Newsletter" heading | — | ≈22 px | — | — | 500–700 | — | `#1c2035` | E |
| Body / description | `.small-description`, `.section-description` | 16 px | 22.4 px | 1.40 | 500 | normal | `#5f616c` | M |
| Eyebrow label | `.section-sub-title` | 16 px | 22.4 px | 1.40 | 500 | normal | `#5f616c` | M |
| Badge text | `.description-small` | 14 px | 22.4 px | 1.60 | 500 | normal | `#1c2035` | M |
| Nav link | `.nave-menu` links | 16 px | 22.4 px | 1.40 | 500 | normal | `#222222` | M |
| Dropdown link | `.nav-menu` | 16 px | 20.8 px | 1.30 | 400 | normal | `#a5a5a5`, current item `#ffffff` | M |
| Button label | `.primary-button` | 16 px | 22.4 px | 1.40 | 500 | normal | `#1c2035` (or white on dark) | M |
| Footer column title | `.footer-wized-title` | 16 px | 20.8 px | 1.30 | 500 | normal | `#5f616c` | M |
| FAQ answer | `.faq-answer` | 16 px | 22.4 px | 1.40 | 500 | normal | `#222222` | M |

### 1.3 Responsive type changes (M)
| Role | ≥ 992 | 768–991 | 480–767 | ≤ 479 |
|---|---|---|---|---|
| H1 hero | 86 / 94.6 | 50 / 55 | 50 / 55 | **36 / 39.6** |
| H1 CTA | 86 / 94.6 | 50 / 55 | 50 / 55 | 40 / 44 |
| H2 section | 60 / 66 | 46 / 50.6 | 46 / 50.6 | 36 / 39.6 |
| Quote | 36 / 43.2 | 30 / 36 | 30 / 36 | 26 / 31.2 |
| H4 / card title | 22 / 30.8 | 22 / 30.8 | 22 / 30.8 | 22 / 30.8 |
| Accordion title | 18 / 25.2 | 18 / 25.2 | 18 / 25.2 | 18 / 25.2 |
| Body | 16 / 22.4 | 16 / 22.4 | 16 / 22.4 | 16 / 22.4 |

Line heights are a fixed **1.1** for display sizes and **1.4** for text sizes, at every breakpoint.

---

## 2. Colour

### 2.1 Named variables (`:root`, M)
| Variable | HEX | Measured usage |
|---|---|---|
| `--space-blue` | `#1c2035` | Main text, headings, dark buttons (`Sign In`, `Try Hirely →`), newsletter submit |
| `--slate-gray` | `#5f616c` | Body copy, eyebrow labels, footer column titles |
| `--cadet-gray` | `#91939f` | "Unfilled" quote text before the scroll fill |
| `--divider` | `#b0b0bd` | Divider token (footer rule; exact usage not traced) |
| `--lavender-mist` | `#f3f3f7` | Secondary buttons, card surfaces, FAQ items, input fields, badge border |
| `--lavender-gray` | `#e7e8ef` | Mobile menu panel background |
| `--mint-green` | `#a4ff79` | **Primary accent.** Primary CTA, accent buttons, CTA band, logo tile, `Pay Now` pill |
| `--pastel-green` | `#ddffcd` | Active FAQ item, light half of the CTA band, accent card surface |
| `--secondary-color-black` | `#090618` | Declared but no use observed |
| `--white` | `#ffffff` | Page background, secondary hero button, scrolled navbar |
| (non-variable) | `#222222` | Nav links, FAQ answers (M) |
| (non-variable) | `#000000` | Mega-dropdown panel (M) |
| (non-variable) | `#a5a5a5` | Dropdown links (M) |

### 2.2 Colours inside product imagery (raster, E)
| Colour | Approx. | Where |
|---|---|---|
| Indigo / violet data colour | ≈ `#5b4fe0` | Bar chart, donut, "Earn $90" button (dashboard JPG) |
| Pale lavender | ≈ `#e6e3fb` | Secondary bars |
| Sky blue, teal, pink, violet | various | KPI icon tiles in the dashboard |
| Orange | ≈ `#f26b3a` | "See plans" upgrade button inside the dashboard |
| Green / red sparklines | ≈ `#22c55e` / `#ef4444` | KPI cards |

> The product imagery brings in a **second, wider palette** that the marketing UI never uses. The marketing shell stays at about three colours.

### 2.3 Gradients and image backgrounds
| Where | Treatment | Src |
|---|---|---|
| Hero | Background image `hero-bg.jpg`: soft mesh, lime green bottom-left → white centre → lavender/periwinkle bottom-right, with visible film grain | M (asset) / O (look) |
| Testimonial band | Background image `shape-2.jpg`: same green → white → periwinkle mesh | M / O |
| CTA band | Background image `cta-bg.jpg`: two-tone hard-edged geometric split, `#a4ff79` and `#ddffcd` | M / O |
| Dashboard section | Hero gradient continues behind the top ≈200 px of the dashboard, then the page turns white | O |

### 2.4 Contrast (calculated with WCAG relative luminance)
| Pair | Ratio | AA normal text |
|---|---|---|
| `#1c2035` on `#ffffff` | 16.06 : 1 | Pass |
| `#5f616c` on `#ffffff` | 6.15 : 1 | Pass |
| `#5f616c` on `#f3f3f7` | 5.56 : 1 | Pass |
| `#1c2035` on `#a4ff79` | 13.12 : 1 | Pass |
| `#1c2035` on `#ddffcd` | 14.73 : 1 | Pass |
| `#91939f` on `#ffffff` | **3.05 : 1** | **Fail** (passes large text only) |
| `#ffffff` on `#a4ff79` | **1.22 : 1** | **Fail.** Never put white on the accent. |
| `#f3f3f7` surface vs `#ffffff` | 1.11 : 1 | Not text. Surfaces are told apart by tone only, with no borders. |

---

## 3. Layout and spacing

### 3.1 Containers and grid (M)
| Token | Value |
|---|---|
| Main container `max-width` | **1310 px**, padding `0 15px` → **1280 px content width** |
| Container x offset at 1440 | 58 px (container) / 73 px (content) |
| Narrow "inner" width | **1064 px** (dashboard image and app bento grid) |
| Centred heading wrapper | 448 px max (benefits title block) |
| Description max width | 314 px (`.section-description`) |
| Features grid | 2 × 604 px, **gap 72 px** |
| App bento grid | 414 px + 630 px, **gap 20 px** (≈ 2 : 3) |
| Benefits grid | 3 × ≈324 px, **gap 30 px** (total 1033 px) |
| FAQ | Heading column at x = 73. Accordion column 630 px at x = 723. |
| Footer | Left 445 px + right 835 px. Widget gap 40 px row, 100 px column. |
| Logo marquee | Row gap 105 px between logos. Wrapper gap 30 px. |

### 3.2 Breakpoints (M, from `@media`)
`≥1280` (one rule) · **≤ 991** · **≤ 767** · **≤ 479**. These are Webflow's default breakpoints.

| Viewport | Container content width | Features | App | Benefits |
|---|---|---|---|---|
| 1440 | 1280 | 604 / 604 | 414 / 630 | 3 × 324 |
| 1280 | 1235 | 581.5 / 581.5 | 414 / 630 | 3 × 324 |
| 991 | 946 | 461 / 461 | 414 / 512 | 3 × 302 |
| 768 | 723 | 349.5 / 349.5 | 351.5 / 351.5 | 3 × 228 |
| 479 | 434 | 1 col | 1 col | 1 col |
| 390 | 345 | 1 col | 1 col | 1 col |

### 3.3 Section padding (M)
| Section | ≥ 992 | 768–991 | ≤ 479 |
|---|---|---|---|
| Hero | 214 / 0 / 278 | 200 / 0 / 278 | 160 / 0 / 120 |
| Dashboard | 0 / 0 / 60 | 0 / 0 / 50 | 0 / 0 / 40 |
| Standard section | **60 / 0** | 50 / 0 | 40 / 0 |
| Testimonial (outer) | 60 / 0 / 100 | 0 / 0 / 40 | 0 |
| Testimonial band (inner) | 60 / 0 | — | — |
| CTA card (inner) | 130 / 15 | 100 / 15 | 40 / 15 |
| Footer | 20 / 0 / 12 | 20 / 0 / 12 | 20 / 0 / 12 |

Adjacent sections each add 60 px, so the **vertical rhythm between sections is 120 px on desktop**, 100 px on tablet and 80 px on mobile.

### 3.4 Section heights (M)
| Section | 1440 | 768 | 390 |
|---|---|---|---|
| Hero | 901 | 788 | 601 |
| Dashboard | 847 (overlaps hero by 202) | 585 | 295 |
| Benefits | 627 | 569 | 806 |
| Key features | **2,820** (sticky scroll) | 1,282 | 2,126 |
| Testimonial | 628 | 459 | 372 |
| App bento | 745–1,021* | 935 | 1,292 |
| Logo strip | 195 | 175 | 147 |
| FAQ | 665–673 | 804 | 873 |
| CTA | 757 | 584 | 412 |
| Footer | 402 | 460 | 759 |
| **Document** | **8,384** | 6,439 | 7,625 |

*Two readings, taken before and after the scroll-reveal settled.

### 3.5 Recurring gaps (M unless noted)
`8` (footer link stack, email block) · `20` (app grid, FAQ question to icon) · `24` (badge to H1, E) · `30` (benefit grid) · `≈40` (heading block to buttons, E) · `63` (app card image to text) · `72` (features columns) · `100` (footer columns) · `120` (section to section).

---

## 4. Radius (M)
| Radius | Used on |
|---|---|
| **10 px** | All buttons, badge, input field |
| **12 px** | Feature accordion items (left column) |
| **16 px** | FAQ answer inner panel, dropdown panel, cart panel, CTA card on mobile |
| **20 px** | Feature image cards, app bento cards, FAQ items |
| **40 px** | CTA band (desktop and tablet) |
| ≈ 20–24 px | Dashboard image frame (E, baked into the raster) |

**Nested-radius detail (M):** each FAQ item has radius 20, a 4 px inner inset, and a white answer panel with radius 16. That gives concentric corners (20 − 4 = 16).

---

## 5. Shadows and elevation (M)
| Token | Value | Used on |
|---|---|---|
| Soft lift | `0 14px 20px rgba(0,0,0,.06)` | Hero CTA buttons, CTA-band button |
| Soft lift (tinted) | `0 14px 20px rgba(28,32,53,.06)` | Hero badge |
| Ambient | `0 0 80px rgba(10,7,25,.07)` | Mega-dropdown panel |
| Cart panel | `0 5px 25px rgba(0,0,0,.25)` | Commerce cart (not seen in normal use) |
| Dashboard | Very soft, wide ambient shadow plus fade-out at the bottom | E (part of the raster) |
| Everything else | `none` | Cards, FAQ, nav. **Depth comes from tone, not shadow.** |

---

## 6. Borders (M)
| Value | Used on |
|---|---|
| `1px solid #f3f3f7` | Hero badge |
| `1px solid transparent` | Input field |
| `0` | Cards, buttons, FAQ items. **No visible borders on surfaces.** |
| Hairline rule ≈ `#e7e8ef`–`#b0b0bd` | Footer bottom divider, testimonial logo/name divider (O) |

---

## 7. Opacity (M)
| Value | Context |
|---|---|
| `0` | Initial state of scroll-revealed elements (titles, descriptions, buttons, cards, logo strip, FAQ column) |
| `0.51` → `1` | Hero lines at DOMContentLoaded → about 1 s |
| `rgba(255,255,255,.22)` | Template-store overlay buttons (excluded) |
| `rgba(0,0,0,.8)` | Cart modal backdrop (not part of normal use) |

---

## 8. Component measurements (M)

### Navbar
- Height 84 px (padding 20 / 0). `position: fixed`. Logo SVG 92 × 27.
- Background `transparent` at the top, `#ffffff` once scrolled. No shadow or border in either state.
- Right cluster: cart icon 24 px + Sign Up (lavender-mist) + Sign In (space-blue). Cluster width 233 px.

### Buttons (all 44 px high, padding 11 / 16, radius 10, 16 / 500)
| Variant | Background | Text | Shadow | Example |
|---|---|---|---|---|
| Accent primary | `#a4ff79` | `#1c2035` | soft lift | "Try Hirely for free" (157 px) |
| White primary | `#ffffff` | `#1c2035` | soft lift | "Book a demo" (126 px), CTA-band button |
| Dark | `#1c2035` | `#ffffff` | none | "Sign In", "Try Hirely →" (122 px) |
| Neutral | `#f3f3f7` | `#1c2035` | none | "Sign Up", FAQ "Try Hirely →" |
| Accent (no shadow) | `#a4ff79` | `#1c2035` | none | Features "Try Hirely →" |
| White (in card) | `#ffffff` | `#1c2035` | none | Bento "Try Hirely →" |
| Icon | 18 × 18 arrow, rolls with the label | | | |

### Badge (hero)
218 × 36 · padding 6 / 12 · radius 10 · white · 1 px `#f3f3f7` border · tinted soft-lift shadow · 14 / 500 text.

### Feature accordion item (left column)
522 px wide · padding 12 / 24 · radius 12 · inactive bg `#ffffff`, h 65 · active bg `#f3f3f7`, h 130 · title 18 / 700 · body 16 / 500 `#5f616c`.

### Feature image card (right column)
604 px wide · ≈ 548–567 px tall · bg `#f3f3f7` · radius 20 · `position: sticky; top: 120px` · inner padding tuned per image (64/100, 122/96/122/123, 60/178/60/129) · contains a single WebP UI fragment (≈ 297–404 px displayed).

### App bento cards
Left: 414 × 531 · bg `#f3f3f7` · radius 20 · padding 50 / 30 / 30 · flex column, gap 63.
Right: 630 × 531 · radius 20 · pastel/lime treatment (from the image) · cropped dashboard bleeding off the right and bottom edges.

### Benefit item
≈ 324 × 138 · no surface · 30 px line icon (SVG) → 22 / 700 title → 16 / 500 slate description · centred.

### FAQ item
630 px wide · radius 20 · padding 28 / 4 / 4 · closed h 74, bg `#f3f3f7` · open h 193, bg `#ddffcd` · question 18 / 700 · 24 px chevron · answer in a white panel (radius 16, padding 26 / 22 / 26 / 26).

### CTA band
1280 × 637 · radius 40 (16 on mobile) · padding 130 / 15 · content 802 px wide, centred · eyebrow "Sign up" → 86 px H1 → 16 px description (328 px) → white button with shadow.

### Testimonial
Full-bleed band, 468 px tall at 1425 wide · 80 px quote-mark tile (55 × 42 glyph) · 3 lines of 36 px · company wordmark (114 × 20) + vertical divider + name / role.

### Logo strip
Label "Connect **4,200+** High performing team" (16 / 500, number in `#1c2035`) · 6 SVG wordmarks about 20 px high · marquee.

### Footer
Logo · "Email" label + address · 3 link groups (Pages / Utility / Policy), 8 px link spacing · "Newsletter" + input (190 × 44, `#f3f3f7`, radius 10) + dark Subscribe button (104 × 44) · copyright line centred under a hairline.

### Inputs
44 px high · padding 8 / 12 · radius 10 · bg `#f3f3f7` · 1 px transparent border · placeholder ≈ `#91939f` (E).

### Mega-dropdown (Pages)
511 × 325 · bg `#000000` · radius 16 · ambient shadow · lime top accent strip (O) · 3 columns · utility column on a `#222`-ish inner panel (O).

---

## 9. Motion (M where timed, E for easing)
| Pattern | Measured behaviour |
|---|---|
| Hero line entrance | Each H1 line, the badge, the subcopy and the CTAs start at translateY ≈ 48 px, skewY ≈ 2.4°, opacity ≈ 0.5. At 300 ms they are at ≈ 2.4 px / opacity 0.97. Settled by 1,000 ms. Strong ease-out (E). |
| Dashboard intro | Scale **1.3 → 1.0** over about 1 s on load (1.216 at 300 ms). |
| Scroll reveals | Elements start at `opacity: 0` and are revealed as they enter the viewport (Webflow IX2). |
| Navbar | Transparent → white once scrolled. No hide-on-scroll. |
| Button hover | Label rolls up one line (22.4 px): 66 % at 80 ms, 99 % at 230 ms. Background and shadow unchanged. |
| Feature stack | Sticky cards (`top: 120px`) stack over each other. The left accordion's background and height are scroll-scrubbed between `#fff` / 65 px and `#f3f3f7` / 130 px. |
| Quote fill | A dark text copy grows in width line by line over the grey text, scroll-scrubbed. |
| Logo marquee | Continuous leftward movement of ≈ 60 px/s (−87 → −206 px in 2 s). |
| FAQ | Webflow Tabs: one item open at a time. Height and background change in under 1 s (mid-transition at 120 ms). Chevron transform unchanged. |
| Declared transition | Nav link `transition: 0.5s` (no visible property change detected on hover). |
