# Reference Analysis: Hirely Webflow Template

**Reference:** https://hirely-template.webflow.io/ (homepage only)
**Phase:** 2. Reference website research and design deconstruction.
**Date:** 2026-12-07
**Method:** Playwright MCP (Chromium) at 1440 × 900, 768 × 1024 and 390 × 844. I scrolled each page fully before capture, read computed CSS and DOM measurements, read `:root` variables, `@media` and `@font-face` rules, and timed interactions by sampling styles at intervals.
**Companion files:** [REFERENCE_TOKENS.md](REFERENCE_TOKENS.md) (all values) · [references/INDEX.md](references/INDEX.md) (all screenshots)

> **Scope reminder.** This report breaks down a third-party template so we can learn its visual language and level of craft. It does **not** set FlowDesk's design system, information architecture or copy. None of Hirely's assets, imagery, logos or text may be reused.

### Evidence labels used throughout
| Label | Meaning |
|---|---|
| **[Observed]** | Seen in a captured screenshot. |
| **[Measured]** | Computed CSS or DOM value read through Playwright. |
| **[Estimate]** | Judged visually. Approximate. |
| **[Interpretation]** | My design reading of why something works or fails. |
| **[Recommendation]** | Adaptation guidance for FlowDesk. Not a decision. Needs approval. |

Screenshot paths below are relative to the project root.

---

## 0. Capture notes and adjustments

1. **Template-store overlay hidden.** A fixed dark card ("Trusted by 5,000+ Users", "Customize Template", "Unlock 200+ Template") and the "Made in Webflow" badge belong to the template seller, not the page design. I hid them with local CSS for all analysis captures. The unedited view is kept at `references/interactions/00-browser-test-hero-with-overlay.png`. They are left out of every finding below.
2. **Scroll pass.** Before scrolling, 30+ elements had `opacity: 0` **[Measured]**. Every capture was taken after a full scroll pass so revealed content is visible.
3. **Navbar fixed vs absolute.** For per-section captures I switched the navbar from `fixed` to `absolute` so it wouldn't cover each section. The navbar is captured separately in its real state.
4. **Scrollbar.** The Windows scrollbar takes 15 px, so captured widths are 1425 / 753 / 375 px.
5. **Static capture of a sticky section.** In `05-key-features-1440.png` the section looks like three vertically stacked cards with a large empty area below. That empty area is the sticky scroll track, not a layout bug. The live behaviour is in `interactions/06-features-sticky-f1…f4`.

---

## 1. Executive summary

Hirely is a **light, almost monochrome page with one acid-lime accent, a single display typeface, and product imagery used as the main visual content**. Its quality comes from a small number of decisions applied very consistently, not from decoration:

1. **Three-colour discipline.** Navy text (`#1c2035`), white and a pale lavender-grey surface (`#f3f3f7`) cover about 90 % of the page. The lime (`#a4ff79`) is saved for conversion moments and brand marks. **[Measured, Interpretation]**
2. **Display headlines at the top of the scale, everything else small.** 86 px / 700 heroes and 60 px / 500 section titles sit over 16 px / 500 body text, with almost no sizes in between. The 5.4 : 1 jump creates instant hierarchy. **[Measured]**
3. **Surfaces separated by tone, never by lines or shadows.** Cards are `#f3f3f7` on white (1.11 : 1) with radius 20, no border and no shadow. Shadows appear only on floating controls (buttons, badge, dropdown). **[Measured]**
4. **The product interface is the illustration.** The hero dashboard, the feature cards and the bento cards all use UI fragments placed on calm surfaces. There are no people photos, abstract 3D renders or stock imagery. **[Observed]**
5. **Motion is used for storytelling, not decoration.** A sticky stacked-card feature section, a scroll-scrubbed quote fill and a rolling button label reward scrolling without making the page busy. **[Measured]**

Its main weaknesses: placeholder-quality copy (typos, repeated headings), unverifiable social proof, a dashboard that can't be read on mobile, and a muted grey that fails contrast.

---

## 2. Overall visual identity

### 2.1 Art direction
- **[Observed]** The visual language is "calm SaaS workspace". There's lots of white, soft pastel atmosphere at the top and bottom of the page (the hero mesh, the testimonial mesh, the lime CTA), and crisp product UI in the middle.
- **[Observed]** Background atmosphere is limited to **three moments**: hero (green → white → periwinkle mesh with film grain), testimonial (the same mesh) and CTA (hard-edged lime geometry). Everything between them is plain white. That gives the page a "bookend" rhythm: colour, quiet, colour, quiet, colour.
- **[Interpretation]** The grainy mesh behind the hero adds a slightly tactile, editorial quality, so the page doesn't feel like flat vector work. It's subtle enough that the dashboard stays the focal point.

### 2.2 Brand personality
- **[Interpretation]** Friendly-competent. The lime reads optimistic and energetic. The navy (not black) text and pale lavender surfaces read approachable and professional. Rounded radii (10 / 20 / 40) soften it without looking childish. The tone sits between a finance tool (trustworthy) and a consumer app (pleasant).

### 2.3 Visual sophistication: the specific decisions behind it
| Quality | The decisions that create it | Evidence |
|---|---|---|
| Feels "expensive" | Very few colours; one typeface in 3 weights; repeated sizes (10 / 20 radii, 44 px controls, 16 px text everywhere) | [Measured] tokens §1–4 |
| Feels "calm" | 120 px section rhythm; centred stacks with narrow text widths (314–448 px); no borders | [Measured] §3.3 |
| Feels "crafted" | Concentric nested radii (FAQ 20 → inset 4 → 16); the button label roll; line-by-line hero reveal with a slight skew; the quote fill | [Measured] §4, §9 |
| Feels "real" | Dense, believable product UI (charts, tables, avatars, statuses) instead of abstract shapes | [Observed] `03-dashboard-preview-1440.png` |

### 2.4 Colour usage
- **[Measured]** Text is always `#1c2035` (headings) or `#5f616c` (supporting copy). It is never pure black.
- **[Observed]** Lime appears in: the primary hero CTA, the features CTA, the logo tile, the active FAQ (pastel), the bento accent card (pastel), the CTA band, the "Pay Now" pill and the calendar event in a fragment. Each lime area is either **something to click** or **"the good outcome"** (paid, active, selected).
- **[Interpretation]** Because lime is rare on the page, the eye goes straight to the CTAs. The wider palette inside the product images (indigo charts, multicolour icon tiles) is kept inside the frames and never leaks into the marketing UI.

### 2.5 Typography
- **[Measured]** One family (Creato Display), weights 400, 500 and 700. Body text is **500**, which is unusual and gives small text a confident, slightly heavy look on white.
- **[Measured]** The inversion is deliberate: **H1 is 700 but H2 is 500**. Section titles feel lighter and more elegant, while the hero and the final CTA are the only two "shouts".
- **[Measured]** Tight 1.1 leading on display sizes; 1.4 on everything ≤ 22 px.

### 2.6 White space, density and rhythm
- **[Measured]** Section rhythm is 120 px (60 + 60). The hero gets 214 px above and 278 px below to make room for the overlapping dashboard.
- **[Observed]** Density alternates: **dense** (dashboard) → **sparse** (benefits) → **medium** (features) → **sparse** (quote) → **medium** (bento) → **sparse** (logos) → **medium** (FAQ) → **loud** (CTA). The alternation stops the page feeling like a wall of cards.

### 2.7 Information hierarchy
Every content section follows the same four-level pattern: **eyebrow (16 / 500 slate) → title (60 / 500 navy) → one- or two-line description (16 / 500 slate, ≤ 314 px) → button (44 px)**. After that comes a visual block. **[Measured]** This repetition makes the page easy to skim.

### 2.8 Decorative vs functional balance
- **[Observed]** The only purely decorative elements are the three background images and the oversized quote mark. Everything else (fragments, icons, cards) carries information.
- **[Interpretation]** About 10 % decoration and 90 % content. That ratio is a large part of why it doesn't feel templated, even though it is a template.

### 2.9 Consistency
- **[Measured]** Every button is 44 px, radius 10, padding 11 / 16. Every card is radius 20. Every body paragraph is 16 / 22.4. All centred sections share the same title stack.
- **[Observed] Inconsistencies:**
  - three different "Try Hirely" button colourways
  - two section-title class variants (`section-sub-title` / `-2`)
  - the testimonial section's outer padding differs from the others

---

## 3. Layout and composition

### 3.1 Container and margins [Measured]
- Main container: `max-width: 1310px` with `0 15px` padding, giving **1280 px of content**, centred. At 1440 the content starts at x = 73.
- Secondary width: **1064 px**, shared by the dashboard image and the app bento grid. This creates a subtle "inset" for product showcases.
- Centred text blocks are kept narrow: title wrapper 448 px, description 314 px, CTA content 802 px.

### 3.2 Grid systems [Measured]
There is no single 12-column grid. Each section uses its own CSS grid, all within the 1280 / 1064 widths:

| Section | Columns | Gap |
|---|---|---|
| Features | 604 / 604 (1 : 1) | 72 |
| App bento | 414 / 630 (≈ 2 : 3) | 20 |
| Benefits | 3 × 324 | 30 |
| FAQ | heading col (≈ 604) / accordion 630 | ≈ 46 |
| Footer | 445 / 835 (left brand, right widgets) | — |

**[Interpretation]** The two-column splits (features, FAQ) both put the **heading on the left and interactive content on the right**. That gives a predictable reading pattern.

### 3.3 Alignment patterns [Observed]
| Alignment | Sections |
|---|---|
| Centred | Hero, benefits, testimonial, app header, logo strip, CTA |
| Left-aligned, split | Key features, FAQ, footer |

The alternation centred → split → centred → centred → split → centred gives a gentle left-right "breathing" through the page.

### 3.4 Full-width vs contained [Measured / Observed]
- **Full-bleed:** hero background, testimonial background band, logo marquee (clipped at the container).
- **Contained cards:** dashboard (1064), feature cards (604), bento (1064), FAQ items (630), CTA band (1280, radius 40).
- **[Interpretation]** The CTA as a *contained*, rounded block (instead of a full-bleed band) feels like an object you can act on, and it echoes the card language.

### 3.5 Overlap and layering [Measured]
The dashboard section starts at y = 699 and the hero ends at y = 901, an **overlap of 202 px**. The hero's 278 px bottom padding exists to make room for this. The dashboard "rises out of" the hero gradient, which turns the first viewport into a reveal: the top of the product is visible above the fold, which encourages scrolling.

### 3.6 Responsive behaviour [Measured]
- Breakpoints: ≤ 991, ≤ 767 and ≤ 479 (Webflow defaults), plus one ≥ 1280 rule.
- **≤ 991:** the nav collapses to a hamburger. H1 86 → 50, H2 60 → 46. Section padding 60 → 50. Two-column grids are kept but narrower.
- **≤ 767 (768 tablet):** the features grid stays 2-column (349.5 each). The bento becomes equal columns (351.5 / 351.5). Benefits stay 3-column (228). The FAQ stacks.
- **≤ 479:** everything becomes one column. H1 36, H2 36 (hero and section titles are now the **same size**). The CTA radius drops 40 → 16. Hero padding is 160 / 120. Section padding 40.
- **[Observed]** On mobile the dashboard simply scales down to ≈ 345 px, so its text is unreadable (`mobile/03-dashboard-preview-390.png`). The bento fragments, by contrast, *scale up* inside their cards and stay legible (`mobile/07-app-bento-390.png`).

---

## 4. Section-by-section breakdown

> Positions and heights are measured at 1440. Section numbers match the screenshot filenames.

### §0 Navigation bar
- **Screenshots:** `desktop/01-navbar-viewport-1440.png`, `interactions/02-navbar-scrolled-600.png`, `interactions/05-pages-dropdown-open.png`, `interactions/09-mobile-menu-open-390.png`
- **Position:** fixed, top. 84 px tall. **[Measured]**
- **Purpose:** wayfinding and persistent conversion (Sign Up / Sign In).
- **Layout:** logo at the left (x = 73) · link group starting at x ≈ 305 (Pages ▾, Features, Company, Resources, Pricing) · right cluster: cart icon, "Sign Up" (neutral), "Sign In" (dark). **[Measured]**
- **Typography:** 16 / 500, `#222`. **[Measured]**
- **Background:** transparent at the top, solid white once scrolled. No shadow or border. **[Measured]**
- **Interaction:** "Pages" opens a black 511 × 325 mega-dropdown **on click** (hover alone didn't open it) **[Measured]**. Link hover: no visible change detected **[Measured]**. Mobile: hamburger → full-width `#e7e8ef` panel below the bar with the links and both buttons; "Pages" expands inline as a black card **[Observed]**.
- **Why it works:** the left-weighted link group leaves a deliberate gap before the CTAs, so the dark "Sign In" button is the strongest element in the bar. **[Interpretation]**
- **Weaknesses:**
  - The cart icon is e-commerce template residue with no meaning for a SaaS product.
  - The hover feedback is invisible.
  - The black dropdown contrasts harshly with the light page.
  - On mobile, the dropdown's "Inner Pages" column is misaligned and runs to the panel edge (`interactions/10-…`).
  - The white scrolled state has no separation from white sections.
- **Relevance to FlowDesk:** a simple, light navbar with a single dark or accent CTA is a strong fit. The cart, Sign Up/Sign In pair, Pricing link and mega-menu don't fit (see §11).

### §1 Hero
- **Screenshots:** `desktop/02-hero-1440.png`, `tablet/02-hero-768.png`, `mobile/02-hero-390.png`, `interactions/01-hero-entrance-300ms.png`
- **Position:** y 0–901. Padding 214 / 278. **[Measured]**
- **Purpose:** state the category and value, then send the visitor to a trial or demo.
- **Content hierarchy:**
  1. Badge "Simple and integrated HR tools"
  2. H1 in two lines: "Hirely, Simple / and hassle-free"
  3. Sub-copy (2 lines, 328 px)
  4. CTA pair: "Try Hirely for free" (lime) + "Book a demo" (white)
  5. Top of the dashboard
- **Layout:** single centred column inside the 1280 container.
- **Typography:** H1 86 / 94.6 / 700. Sub 16 / 500 slate. Badge 14 / 500. **[Measured]**
- **Background:** `hero-bg.jpg`, a mesh gradient (lime bottom-left → white → periwinkle bottom-right) with grain. A faint white translucent rectangle sits behind the text column (≈ x 280–1150) **[Observed / Estimate]**. It acts as a soft "stage" for the headline.
- **Components:** the badge is white with a 1 px `#f3f3f7` border, radius 10 and a navy-tinted soft shadow (`0 14px 20px rgba(28,32,53,.06)`). Both buttons carry the same soft lift shadow. **[Measured]**
- **Spacing:** badge → H1 ≈ 24 px, H1 → sub ≈ 40 px, sub → CTAs ≈ 40 px **[Estimate]**.
- **CTAs:** centred pair. Accent first, neutral white second.
- **Motion:** on load, each line, the badge and the CTAs rise ≈ 48 px with ≈ 2.4° skew and fade from 0.5 → 1. They are 95 % done by 300 ms and settled by 1 s. The dashboard zooms 1.3 → 1. **[Measured]**
- **Responsive:** tablet H1 50 px. Mobile H1 36 px, CTAs stacked vertically and centred, badge kept. **[Observed / Measured]**
- **Why it works:**
  - The **2-line, 3-word-per-line headline** at 86 px fills the eye in one glance.
  - The badge does the category work, so the headline can be emotional.
  - The lime CTA is the only saturated object above the fold.
  - The dashboard peeking at the bottom creates curiosity.
- **Weaknesses:**
  - The headline is generic: "Simple and hassle-free" could describe any product.
  - The product name is repeated in the H1.
  - The sub-copy is reused word for word in three later sections.
  - "Try for free" + "Book a demo" assume a live product.
- **Relevance to FlowDesk:** **high**. Composition, scale, badge and peek-reveal all transfer. The CTA meaning must change to the waitlist.

### §2 Dashboard preview
- **Screenshots:** `desktop/03-dashboard-preview-1440.png`, `tablet/03-…`, `mobile/03-…`
- **Position:** y 699–1546 (overlaps the hero by 202 px). Padding-bottom 60. **[Measured]**
- **Purpose:** prove that a real product exists and show its breadth in one image.
- **Layout:** one raster image (`dashboard.jpg`, 1596 × 1181 shown at 1064 px, 1.5× density), centred. **[Measured]**
- **Visual content [Observed]:**
  - sidebar nav (Dashboard, Calendar, Time Off, Projects, Teams, Integrations, Employee, Documents; Favs)
  - search with a ⌘K hint
  - 4 KPI cards with sparklines
  - "Enrollment Statistics" bar chart
  - "Daily Time Limits" table with avatars
  - "Attendance Overview" table with progress bars and status pills
  - "Employee Roles" donut
  - an orange "Upgrade your plan" card
- **Framing:** white app frame with a large radius (≈ 20–24 px), a soft ambient shadow, and the bottom faded to white so the image ends without a hard crop. **[Estimate / Observed]**
- **Why it works:** density signals capability. The hero gradient behind the top edge connects marketing and product. The fade removes the need for a "bottom" to the UI. **[Interpretation]**
- **Weaknesses:**
  - It's a single flat JPG, so there's no layering or highlighting of any one feature.
  - On mobile it becomes an unreadable thumbnail.
  - It includes trial and upsell UI ("Upgrade your plan", "Earn $90"), which is noise.
  - Typos ("Attendace").
- **Relevance:** **high in composition, needs adaptation in execution.** FlowDesk needs a conceptual dashboard showing its own modules, labelled as illustrative, with a mobile-specific crop (see §8, §11).

### §3 Benefits
- **Screenshots:** `desktop/04-benefits-1440.png`, `tablet/04-…`, `mobile/04-…`
- **Position:** y 1546–2173. Padding 60 / 60. **[Measured]**
- **Purpose:** three quick reasons to believe.
- **Hierarchy:** eyebrow "Benefits" → H2 "Save time / Stay compliant" (60 / 500) → description → dark "Try Hirely →" → 3-column row of icon + title (22 / 700) + 2-line description.
- **Layout:** centred title block (448 px) over a 3 × 324 grid with gap 30. **[Measured]**
- **Assets:** 30 px outline SVG icons (overlapping circles, sparkle, clock). Single colour navy, no containers. **[Measured / Observed]**
- **Background:** white. No card surfaces.
- **Why it works:** it's the quietest section on the page and acts as a palate cleanser after the dense dashboard. Unboxed icons keep it light. **[Interpretation]**
- **Weaknesses:**
  - The H2 renders as "Save timeStay compliant", a missing line break or space that's visible on all viewports.
  - The description repeats the hero sub-copy.
  - "Connects with all major accounting software" is an integration claim.
  - On mobile the three items stack into an 806 px-tall column with a lot of air.
- **Relevance:** the pattern (3 principles, unboxed icons) is useful. The content must be FlowDesk-specific and must not claim integrations.

### §4 Key features (sticky stacked cards)
- **Screenshots:** `desktop/05-key-features-1440.png`, `interactions/06-features-sticky-f1…f4.png`, `tablet/05-…`, `mobile/05-…`
- **Position:** y 2173–4993, **2,820 px tall** (most of that is the scroll track). **[Measured]**
- **Purpose:** walk through capabilities one at a time while keeping the section headline in view.
- **Layout:** 604 / 604 grid, gap 72.
  - **Left:** a sticky block (`top: 126px`) with eyebrow, H2 "Hirely to match your HR and payroll needs.", description, accent button, and a 3-item accordion.
  - **Right:** three `#f3f3f7` cards, radius 20, each `position: sticky; top: 120px`. Each holds one WebP UI fragment: a calendar with events, a project card with a mini map, and an employee profile with a project-management header. **[Measured]**
- **Behaviour:** as you scroll, each new card slides up and **covers the previous one** (a stack). At the same time the matching left accordion item grows (65 → 130 px) and fills with `#f3f3f7` while the others collapse. Both are scroll-scrubbed, so they interpolate continuously. **[Measured]**
- **Floating elements:** a lime 64 px brand tile overlaps the fragment's edge, and fragments sit off-centre inside their cards. **[Observed]**
- **Responsive:** tablet keeps the 2 columns. Mobile shows all three accordion items expanded, then the three cards stacked below. **[Observed]**
- **Why it works:** it's the page's most sophisticated idea. The narrative ("here is capability 1, 2, 3") is tied to the scroll gesture, the headline stays visible, and the stacking cards suggest depth and progression. **[Interpretation]**
- **Weaknesses:**
  - All three accordion titles are identical ("Seamless workflows with Hirely"), with identical body text. Placeholder content.
  - The fragments don't clearly match their accordion items.
  - The static (no-JS / screenshot) state looks broken because of the empty track.
  - On mobile the scroll-tie is lost entirely.
- **Relevance:** **very high.** This pattern is a natural fit for FlowDesk's sequential **enquiry → proposal → project → time → invoice → payment** story (see §11 Adapt).

### §5 Testimonial
- **Screenshots:** `desktop/06-testimonial-1440.png`, `interactions/07-testimonial-fill-q_a…q_c.png`
- **Position:** y 4993–5621. **[Measured]**
- **Purpose:** social proof.
- **Hierarchy:** oversized navy quote mark (80 px box) → 3-line quote at 36 / 500 → company wordmark "attracts" | divider | "Leo Geidt, Founder".
- **Background:** full-bleed `shape-2.jpg` mesh band (green → white → periwinkle), 468 px tall. **[Measured]**
- **Motion:** each line is drawn twice. A grey (`#91939f`) base sits under a navy copy whose width grows from 0 to 100 %, line by line, as you scroll. The quote "reads itself" into place. **[Measured]**
- **Why it works:** large type plus the scroll-linked fill turns one sentence into a moment. The mesh repeats the hero atmosphere, giving the page a midpoint "breath". **[Interpretation]**
- **Weaknesses:**
  - Fabricated or placeholder attribution.
  - Only one quote, which makes it feel thin.
  - Unfilled grey text fails contrast (3.05 : 1) until it's scrolled through.
  - On mobile the quote wraps awkwardly ("Hirely has redefined the way I / manage…").
- **Relevance:** **the testimonial content must be excluded** (AC-12). The *pattern* (big statement, scroll fill, atmospheric band) could carry a FlowDesk problem or vision statement instead.

### §6 "App" bento
- **Screenshots:** `desktop/07-app-bento-1440.png`, `tablet/07-…`, `mobile/07-app-bento-390.png`
- **Position:** y 5621–6366+. **[Measured]**
- **Purpose:** two focused benefits, each paired with a UI vignette.
- **Hierarchy:** eyebrow "App" → H2 "Make payroll a breeze." → description → dark button → 2 cards.
- **Layout:** 414 / 630 grid, gap 20, inside the 1064 width. **[Measured]**
- **Cards [Measured / Observed]:**
  - **Left** (`#f3f3f7`, radius 20, padding 50 / 30 / 30): a centred white payslip mini-card ("Tim David", salary, pastel-green detail panel, lime "Pay Now" pill), then the title "Accurate & timely payments" (22 / 700) and a description.
  - **Right** (pastel-lime card, radius 20): a cropped dashboard that **bleeds off the right and bottom edges** and fades into the lime, then the title "Compliance made easy", a description and a white "Try Hirely →" button aligned bottom-right.
- **Why it works:**
  - Asymmetric widths (2 : 3) avoid a boring symmetrical pair.
  - Edge-bleed cropping implies the product continues beyond the frame.
  - Text sits at the bottom of each card, so visuals lead and copy confirms.
  - The fragments stay readable on mobile because they're shown at a larger relative scale.
- **Weaknesses:**
  - The right card's button is the fourth "Try Hirely" on the page.
  - "Compliance made easy" is a legal/regulatory claim.
  - The left card's description is grammatically incomplete ("to ensure employees.").
- **Relevance:** **high.** A bento of 2–4 cards, each with a FlowDesk UI vignette, is ideal for proposals, time and payment tracking. Edge-bleed crops solve the mobile legibility problem.

### §7 Logo strip
- **Screenshots:** `desktop/08-logo-strip-1440.png`
- **Position:** y 6366–6561, 195 px. **[Measured]**
- **Purpose:** borrowed credibility.
- **Content:** "Connect **4,200+** High performing team" + 6 grey wordmarks (exon, elio, attracts, relax., olab, verse) in a continuous leftward marquee at ≈ 60 px/s. **[Measured]**
- **Why it works:** low height, low contrast and constant motion make it feel ambient. **[Interpretation]**
- **Weaknesses:** unverifiable numbers and logos; awkward grammar ("Connect 4,200+ … team").
- **Relevance:** **exclude** (fabricated social proof is prohibited). A marquee *mechanism* could be reused only for honest content, such as the types of freelancer FlowDesk is designed for, but that's optional.

### §8 FAQ
- **Screenshots:** `desktop/09-faq-1440.png`, `interactions/08-faq-second-item-open.png`, `mobile/09-faq-390.png`
- **Position:** y 6560–7226. **[Measured]**
- **Purpose:** answer objections before the final CTA.
- **Layout:** two columns. Left: H2 "Frequently asked questions" (misspelt "Frequenlty") + neutral "Try Hirely →". Right: 630 px accordion of 5 items, gap ≈ 16. Stacks at ≤ 767. **[Measured / Observed]**
- **Components [Measured]:**
  - Closed item: `#f3f3f7`, radius 20, h 74, question 18 / 700, chevron 24 px.
  - Open item: pastel green `#ddffcd`, with the answer in a **white inset panel** (radius 16, 4 px inset). Concentric corners.
- **Behaviour:** a Webflow Tabs component, so only one item is open at a time. Clicking another collapses the current one. The height animates in under 1 s. No hover change. **[Measured]**
- **Why it works:** the nested white answer panel inside a tinted container is an elegant touch that separates question from answer without lines. The left column's sticky-feeling heading gives the section an anchor. **[Interpretation]**
- **Weaknesses:**
  - Answers make unsupported claims (integrations, security).
  - Built as tabs rather than a true accordion, so you can't close all items or open several.
  - The left column is mostly empty space on desktop.
- **Relevance:** **high.** FlowDesk needs an FAQ for availability, pricing not announced, payment tracking vs processing, platform, and audience. The visual treatment transfers well.

### §9 CTA band
- **Screenshots:** `desktop/10-cta-band-1440.png`, `mobile/10-cta-band-390.png`
- **Position:** y 7226–7983. Card 1280 × 637, radius 40, padding 130 / 15. **[Measured]**
- **Purpose:** final conversion.
- **Hierarchy:** eyebrow "Sign up" → H1 "Start building a better workflow" (86 / 700) → description → white "Try Hirely for free" with shadow.
- **Background:** `cta-bg.jpg`, a hard-edged geometric split of `#a4ff79` and `#ddffcd` with angular "lightning" shards. **[Measured / Observed]**
- **Why it works:** the loudest block on the page, placed last. Navy on lime has 13 : 1 contrast. The white button is the only white object on the lime, so it's unmistakable. **[Interpretation]**
- **Weaknesses:**
  - The geometric shards feel a little unrelated to the soft meshes elsewhere.
  - The description is the same sentence used for the fourth time.
  - The CTA promises a free trial.
- **Relevance:** **high.** A contained, rounded, accent-coloured closing block is a strong home for the FlowDesk waitlist form (email + button + privacy note).

### §10 Footer
- **Screenshots:** `desktop/11-footer-1440.png`, `tablet/11-…`, `mobile/11-…`
- **Position:** y 7983–8384. **[Measured]**
- **Layout:** left: logo, "Email" label, support address. Right: Pages / Utility / Policy link columns and a "Newsletter" input (`#f3f3f7`, radius 10) with a dark Subscribe button. Centred copyright below a hairline. **[Measured]**
- **Why it works:** light and airy. It repeats the input and button language from the rest of the page. **[Interpretation]**
- **Weaknesses:**
  - Template utility links (Style Guide, License, Password, 404).
  - Vendor credit line.
  - Newsletter capture competes with the main conversion.
  - No social links or legal entity.
- **Relevance:** the structure transfers. FlowDesk would swap the newsletter for the waitlist (or a link to it), keep the privacy link, and drop the template pages.

---

## 5. Typography system (summary; full values in REFERENCE_TOKENS.md §1)

| Level | Desktop | Mobile | Weight | Line height |
|---|---|---|---|---|
| Display (hero, final CTA) | 86 | 36 / 40 | 700 | 1.1 |
| Section title | 60 | 36 | 500 | 1.1 |
| Statement / quote | 36 | 26 | 500 | 1.2 |
| Card title | 22 | 22 | 700 | 1.4 |
| Item title | 18 | 18 | 700 | 1.4 |
| Body / eyebrow / button | 16 | 16 | 500 | 1.4 |
| Badge | 14 | 14 | 500 | 1.6 |

**[Interpretation] How the hierarchy creates the identity:**
- **Two "voices".** A very large display voice (60–86 px) and a compact UI voice (14–22 px), with nothing between 36 and 60. The gap makes headings feel like posters and everything else like interface.
- **Weight carries emphasis, not colour.** Card titles get 700. Section titles get 500 to stay elegant at large size.
- **Same family for UI and marketing.** Marketing text and in-product text look related, so the marketing site feels like an extension of the product.
- **Eyebrows are not uppercase or tracked.** They are sentence-case 16 px slate. That's quieter and friendlier than the typical SaaS all-caps kicker.
- **Responsive collapse is aggressive.** At ≤ 479, the H1 (36) equals the H2 (36). The hero is then distinguished only by weight (700 vs 500). This is a hierarchy weakness on mobile.

---

## 6. Colour and surface system (summary; full values in tokens §2, §5, §6)

| Role | Value | Share of page [Estimate] |
|---|---|---|
| Page background | `#ffffff` | ~70 % |
| Neutral surface (cards, FAQ, inputs, secondary buttons) | `#f3f3f7` | ~12 % |
| Text (headings / supporting) | `#1c2035` / `#5f616c` | — |
| Accent | `#a4ff79` | ~5 % (concentrated in the CTA band) |
| Accent tint (active / selected surfaces) | `#ddffcd` | ~4 % |
| Atmosphere (mesh images) | green / periwinkle gradients | ~9 % (hero, testimonial) |
| Dark (buttons, dropdown) | `#1c2035`, `#000` | <1 % |

**[Interpretation] How colour directs attention:**
1. **Saturation means action.** Lime marks the first CTA, the final CTA block, and the "positive" UI states inside fragments (paid, active).
2. **Tint means selection.** Pastel green marks the open FAQ item and the accent bento card, a quieter form of "this one".
3. **Dark means commitment.** The navy button is used for secondary repeated CTAs ("Try Hirely →") and "Sign In". It's strong but not loud.
4. **The neutral surface does the structural work.** It separates without adding visual noise.
5. **The product imagery owns the rest of the palette.** The indigo, multicolour data viz stays inside screenshots.

**Surface treatments [Measured]:** no borders on cards. Shadows only on floating, interactive elements (`0 14px 20px rgba(0,0,0,.06)`). Atmosphere comes from raster gradients with grain rather than CSS gradients.

---

## 7. Component breakdown (measurements in tokens §8)

| Component | Structure | Key specs | States observed |
|---|---|---|---|
| **Navbar** | logo · links · cart · 2 buttons | 84 h, fixed | transparent ↔ white on scroll; dropdown opens on click |
| **Primary button** | label wrapper (overflow hidden) with 2 stacked labels + 18 px arrow icon (×2) | 44 h, r10, pad 11/16, 16/500 | hover: label rolls up 22.4 px in ≈ 230 ms. No colour change. |
| **Button variants** | accent, white, dark, neutral | see tokens | same roll-up hover (tested on accent and white) |
| **Badge** | single text chip | 36 h, r10, 1 px border, soft shadow | static |
| **Eyebrow label** | plain text | 16 / 500 slate | scroll reveal |
| **Benefit item** | icon → title → text, centred, unboxed | 30 px icon | scroll reveal |
| **Feature accordion item** | title + body | r12, pad 12/24 | scroll-scrubbed active state |
| **Feature image card** | tinted card + floating UI fragment + brand tile | 604 w, r20, sticky | stacking |
| **Bento card** | visual zone (top) + title/text/button (bottom) | r20, pad 50/30/30 | scroll reveal |
| **Product preview** | raster UI in a white frame, faded bottom | 1064 w | load zoom 1.3 → 1 |
| **Quote block** | icon tile → statement → logo / divider / name | 36 px text | scroll fill |
| **Logo marquee** | label + infinite row of SVG wordmarks | gap 105 | continuous ≈ 60 px/s |
| **FAQ item** | question row + inset white answer panel | r20 → r16 | one open at a time |
| **CTA band** | eyebrow, H1, text, white button on an image bg | r40, pad 130 | button hover roll |
| **Footer** | brand · link columns · newsletter form | input 44 h, r10 | not tested (no form submission) |
| **Mobile menu** | full-width `#e7e8ef` panel | 375 × 279 | opens on hamburger; X close |

**Components not present on the homepage** (so not analysed): pricing tables, multi-testimonial carousels, comparison tables, stat counters, video, forms other than the newsletter.

---

## 8. Product interface demonstrations: detailed analysis

This is the most important section for FlowDesk.

### 8.1 Three demonstration modes [Observed]
| Mode | Where | What it does |
|---|---|---|
| **A. Full dashboard** | §2 | Proves breadth. "This is a real, complete app." |
| **B. Single fragment on a tinted stage** | §4 feature cards | Explains one capability. "Here is the calendar / project / profile." |
| **C. Vignette in a bento card** | §6 | Tells a micro-story with a result. "Pay Now" on a payslip; a dashboard bleeding off a lime card. |

The page moves from **breadth → depth → outcome**, which is a classic and effective progression. **[Interpretation]**

### 8.2 Framing and cropping [Observed / Measured]
- **Full dashboard:** white frame, radius ≈ 20–24, ambient shadow, **bottom faded** rather than cropped, centred at 1064 / 1280 width (about 83 %).
- **Fragments:** sized at only 297–404 px inside 604 px cards (roughly 50–65 % of the card), set off-centre, with generous tinted padding. The card padding is tuned per image (64/100, 122/96, 60/178…), so the visual weight is balanced by hand rather than by a rule.
- **Bento right card:** the dashboard is **cropped by the card edges** (bleeding right and bottom) and fades into the card colour, which implies continuity.

### 8.3 Floating elements and depth [Observed]
- A lime **brand tile** (≈ 64 px, radius ≈ 12) overlaps the edge of feature fragments 2 and 3, linking each fragment back to the brand.
- Fragments are layered: a header strip ("Project Management, 60 % Employee") sits above a profile card, offset, creating a 2-layer stack.
- In the feature section, the sticky card stack adds real z-depth during scroll.
- Shadows inside fragments are very light. Separation comes from white cards on `#f3f3f7`.

### 8.4 Scale [Measured]
- Dashboard UI text inside the image is ≈ 11–13 px at 1440. It's readable on desktop but **≈ 4–5 px on mobile** (unreadable).
- Fragment UI text is ≈ 12–16 px at 1440 and is shown at a **larger relative scale on mobile**, so it stays readable.

### 8.5 How the visuals support the copy [Interpretation]
- **Strong:** the bento cards. "Accurate & timely payments" sits directly beneath a payslip with a "Pay Now" button, so the copy and visual say the same thing.
- **Weak:** the feature section. All three accordion items say "Seamless workflows with Hirely", so the fragments (calendar, project, profile) aren't explained by the text at all. The visual does all the work.
- **Lesson for FlowDesk:** every fragment should have a one-to-one caption that names the FlowDesk function it shows (e.g. "Proposal accepted, version 2, timestamped").

### 8.6 Technical note [Measured]
All product visuals are **raster images** (JPG/WebP), not live HTML. That limits responsiveness and accessibility (no alt detail, no reflow). In Figma, FlowDesk can build these as real vector UI components, which gives sharper results and allows a different crop per breakpoint.

---

## 9. Interaction and motion (only what was actually tested)

| Interaction | Tested how | Result | Evidence |
|---|---|---|---|
| Hero entrance | Sampled computed transform/opacity at 0, 300, 1000, 2500 ms after DOMContentLoaded | Lines rise ≈ 48 px with ≈ 2.4° skewY and fade 0.51 → 1. ≈ 95 % complete at 300 ms, settled by 1 s. Dashboard scales 1.3 → 1 over ≈ 1 s. Exact easing not exposed (Webflow IX2 runs in JS). Curve looks like a strong ease-out **[Estimate]**. | `interactions/01-…` |
| Scroll reveals | Read inline styles before scrolling | 30+ elements start at `opacity: 0`, revealed on viewport entry. Exact transforms not individually timed. | tokens §7 |
| Navbar on scroll | Scrolled to 600, to 1600, back up to 1200, then to 0 | Transparent at top → white when scrolled. Stays visible when scrolling up (no hide/show). No shadow. | `interactions/02-…` |
| Primary button hover | Sampled the label transform at 80 / 230 / 730 ms | Visible label moves up, duplicate label moves in from below (22.4 px = one line). 66 % at 80 ms, ≈ 99 % at 230 ms. Background and shadow unchanged. Arrow icon is duplicated the same way. | `interactions/03-…` |
| Secondary (white) button hover | Same | Same label roll. No colour or shadow change. | — |
| Nav link hover | Hovered "Features" | No change in colour or opacity detected, although `transition: 0.5s` is declared. | `interactions/04-…` |
| "Pages" dropdown | Hover, then click | Hover alone: did not open. Click: opens a 511 × 325 black panel, radius 16, ambient shadow. | `interactions/05-…` |
| Sticky features | Captured at 4 scroll positions | Cards stack (sticky top 120). Left accordion items scrub between inactive (#fff, 65 px) and active (#f3f3f7, 130 px). | `interactions/06-f1…f4` |
| Quote fill | Captured at 3 scroll positions | Line 1 fills first, then line 2, then line 3. Overlay width grows from 0 to the full line width. | `interactions/07-…` |
| Logo marquee | Sampled the transform at 0 / 1 / 3 s | Continuous leftward movement ≈ 60 px/s. Also had a vertical entrance offset (65 px → 0). | tokens §9 |
| FAQ | Hovered, then clicked item 2; sampled at 120 ms and 920 ms | Hover: no change. Click: item 1 collapses (193 → 74), item 2 expands (74 → 193) and turns pastel green. Mid-transition at 120 ms. Single-open (Tabs). Chevron transform unchanged. | `interactions/08-…` |
| Mobile menu | Tapped the hamburger at 390 | Full-width `#e7e8ef` panel under the bar. Icon switches to X. Links + Sign Up / Sign In. "Pages" expands inline as a black card with a misaligned column. | `interactions/09-…`, `10-…` |

**Not tested** (stated so nothing is assumed):
- keyboard focus styles
- `prefers-reduced-motion` handling
- the cart drawer
- newsletter submission (deliberately not submitted to a third party)
- dropdown keyboard behaviour
- touch gestures

---

## 10. Marketing and visual storytelling

### 10.1 Narrative sequence [Observed → Interpretation]
| # | Section | Narrative job | Visitor question answered |
|---|---|---|---|
| 1 | Hero | Promise + category | "What is this and is it for me?" |
| 2 | Dashboard | Proof of a real product | "Is it real and complete?" |
| 3 | Benefits | Three reasons | "Why would I switch?" |
| 4 | Key features | Capability walkthrough | "What exactly can it do?" |
| 5 | Testimonial | Social validation | "Does it work for others?" |
| 6 | App bento | Outcomes | "What will it do for me?" |
| 7 | Logos | Scale validation | "Do others trust it?" |
| 8 | FAQ | Objection handling | "What about X?" |
| 9 | CTA | Final ask | "OK, how do I start?" |
| 10 | Footer | Navigation and capture | "Where else can I go?" |

### 10.2 How the page builds value
- **Hero:** the H1 is benefit-led ("simple, hassle-free"). The badge supplies the category. The sub-copy names the three pillars (payroll, HR tools, expert support).
- **Proof before pitch:** the product image appears *before* any feature claims, so the visitor believes the claims more.
- **Progressive disclosure:**
  - the dashboard shows everything at once, without explanation
  - benefits then give three abstractions
  - features then go one capability at a time, with scroll pacing
  - the bento then shows concrete outcomes
- **Credibility:**
  - quality of the product imagery (strongest, and honest)
  - one testimonial (fabricated)
  - one logo strip with a number (fabricated)
- **Objections:** the FAQ handles scope, onboarding, company size, integrations and security.
- **CTA distribution [Measured]:** 8 conversion buttons in 7 places:
  - hero pair (2 buttons)
  - benefits
  - features
  - bento header
  - bento card
  - FAQ
  - final CTA

  Not counting the navbar's persistent Sign Up / Sign In, that's roughly one per viewport, so a CTA is always within reach. The hero and final CTA are visually strongest. The rest are smaller, dark or neutral "Try Hirely →" buttons.

### 10.3 Strategic reading [Interpretation]
The sequence follows a classic **promise → proof → reasons → detail → validation → outcomes → objections → ask** model. Its weakness is content, not structure: copy is repeated and some sections are placeholders, so the story says less than the design suggests. FlowDesk can keep the structure and give it real, specific content.

---

## 11. Relevance and adaptation to FlowDesk

Checked against [PRODUCT_CONTEXT.md](PRODUCT_CONTEXT.md) §A, the approved clarifications:
- freelancer-first
- pre-launch, waitlist-only, email-only form
- no pricing or launch date announced
- payment tracking, not processing
- no fabricated proof

All items below are **[Recommendation]** and need approval in a later phase.

### 11.1 Adopt (directly relevant)
| # | Principle or pattern | Why it fits FlowDesk | Ref |
|---|---|---|---|
| A1 | **Restrained palette: neutrals + one high-chroma accent saved for action and positive states** | Keeps a data-heavy product calm. Gives the waitlist CTA clear prominence. (The accent *hue* is still to be decided.) | §2.4, §6 |
| A2 | **Two-voice type scale** (very large display, compact UI text, nothing in between) | Makes headlines memorable and lets the product UI feel native to the page | §5 |
| A3 | **Tone-separated surfaces** (tinted cards on white, no borders, shadows only on floating controls) | Ideal backdrop for many UI fragments without visual noise | §6 |
| A4 | **Centred hero with category badge, short two-line headline, sub-copy and CTA, with the product rising out of the hero** | Explains product and audience in the first view (PRD §12) | §4 §1–2 |
| A5 | **Consistent title stack** (eyebrow → title → short description → action → visual) | Easy to skim. Matches the "explain clearly" goal. | §2.7 |
| A6 | **120 px section rhythm with alternating density** | Gives breathing room between dense UI demos | §2.6 |
| A7 | **Concentric nested radii and a strict radius scale** (10 controls / 20 cards / 40 large blocks) | Cheap to adopt, adds a lot of polish | tokens §4 |
| A8 | **Contained, rounded, accent-coloured final CTA block** | A natural home for the waitlist form | §4 §9 |
| A9 | **Two-column FAQ with a tinted open state and an inset answer panel** | FlowDesk *needs* an FAQ (availability, pricing, payments, platform) | §4 §8 |
| A10 | **Subtle, purposeful motion** (label roll on buttons, staggered hero entrance, reveal on scroll) | Adds craft without distraction. FlowDesk should also honour reduced motion. | §9 |

### 11.2 Adapt (useful, but needs changes)
| # | Hirely pattern | Change needed for FlowDesk | Reason |
|---|---|---|---|
| B1 | Single flat dashboard JPG | Build an **original conceptual FlowDesk dashboard** in Figma from FR-02 contents (active projects, upcoming deadlines, outstanding invoices, recorded payments, recent activity) with **fictional data**, clearly illustrative. Use a **separate mobile crop** (e.g. one or two cards) instead of shrinking it. | Accuracy (PRD §12). Mobile legibility weakness. |
| B2 | Sticky stacked feature cards with a scroll-linked list | Use it for the **lifecycle spine**: Client/lead → Proposal (accepted, versioned) → Project (converted from proposal, AC-06) → Time → Invoice → Payment recorded. One-to-one captions per card. Provide a non-sticky mobile version. Label planned P1 items (contracts) if shown. | The strongest storytelling fit. Fixes Hirely's identical-caption weakness. |
| B3 | Bento vignettes | Vignettes for FlowDesk outcomes, e.g. "Billable time → invoice lines", "Partial payment → balance updated", "Shared proposal → client accepts". Use edge-bleed crops. | Shows concrete workflows (PRD §12) |
| B4 | Benefits row (3 unboxed icons) | Three FlowDesk principles, e.g. *one connected record*, *enter once*, *know what's owed*. **No integration claims.** | §5 non-goals |
| B5 | Testimonial statement band with scroll fill | Reuse as a **problem or vision statement** ("Your business shouldn't live in five tools…"), not a testimonial. Fix contrast so the unfilled state meets AA. | AC-12. Accessibility. |
| B6 | Hero CTA pair (Try free / Book demo) | Primary: **Join the waitlist** (or an inline email field). Secondary: **See how it works** (anchor). | Pre-launch (PRD §12, AC-09) |
| B7 | Final CTA "Start building…" + trial button | **Inline email-only waitlist form** + privacy note + "launch date not yet announced" context | AC-10, AC-11, PRD §12 privacy |
| B8 | Navbar with Sign Up / Sign In / cart / Pricing | Logo + a few anchor links (e.g. How it works, Features, FAQ) + a **single waitlist button**. No Pricing link. | No live product, no pricing (AC-08) |
| B9 | Footer newsletter | Replace with a waitlist link or form. Keep the Privacy link. Remove template pages. | Single conversion goal |
| B10 | FAQ content | Must cover: who it's for, web-only (no native apps), availability and launch (not announced), pricing (not announced), **tracks payments but doesn't process them**, what's MVP vs planned, waitlist data use. | PRD §12 + §A |
| B11 | Atmospheric mesh with grain | The technique (soft gradient + grain behind hero/statement) can transfer. FlowDesk's own colours are decided later. | Visual identity not yet set |
| B12 | Muted grey `#91939f` | Any FlowDesk muted text must meet 4.5 : 1. | WCAG 2.2 AA (PRD §11) |
| B13 | Mobile H1 = H2 size collapse | Keep a visible step between display and section sizes on mobile. | Hierarchy |

### 11.3 Exclude (inappropriate for FlowDesk)
| # | Hirely element | Why excluded |
|---|---|---|
| X1 | Testimonial with a named person and company logo | Fabricated social proof (AC-12, PRD §12) |
| X2 | Logo marquee + "4,200+ High performing team" | Fabricated logos and statistics (AC-12) |
| X3 | Template-store overlay ("Trusted by 5,000+ Users") | Not part of the design. Fabricated stat. |
| X4 | "Try for free", "Book a demo", "Sign Up", "Sign In" | Imply a live product (PRD §12) |
| X5 | Pricing nav link, "Upgrade your plan" / "See plans" / "Earn $90" in the UI mockup | Pricing not announced (AC-08) |
| X6 | "Connects with all major accounting software", "integrate with other tools" FAQ | Integrations are a non-goal (PRD §5) |
| X7 | "Compliance made easy", tax/labour-law claims, "How secure…" claims | Unsupported regulatory and security claims (PRD §12, §15) |
| X8 | "Expert support" benefit | Not specified in the PRD |
| X9 | "Pay Now" button framing for payments | Implies payment processing. FlowDesk **records** external payments (AC-07). |
| X10 | Cart icon, commerce drawer, mega-dropdown of template pages | Template residue, irrelevant |
| X11 | Recruitment and HR content (employees, payroll, attendance, hiring) | Different product domain |
| X12 | Any Hirely assets: logo, imagery, illustrations, background JPGs, icons, copy | Proprietary. Principles only. |
| X13 | Creato Display typeface (pending check) | Licence not verified. The typeface decision belongs to the FlowDesk identity phase. |

---

## 12. Key design insights (for later phases)

1. **Restraint is the craft.** The template looks polished mainly because it uses few values, very consistently. FlowDesk should define a small token set and apply it strictly.
2. **The product is the hero image.** FlowDesk's credibility (with no testimonials allowed) has to come almost entirely from **accurate, well-crafted conceptual UI**. That makes the quality of the UI fragments the top design priority.
3. **Scroll should tell a sequence.** Hirely wastes its best mechanism on placeholder copy. FlowDesk has a real sequence (enquiry → invoice → payment) that suits it.
4. **Honesty can be a design feature.** Where Hirely uses logos and quotes, FlowDesk can use a clear "what it is / what it isn't" message and a candid FAQ. Both are required anyway.
5. **Design separate mobile crops.** Shrinking a desktop dashboard fails. Fragment-based demos scale well.

---

## 13. Limitations of this research

- **Homepage only.** Other template pages were not reviewed.
- **Motion easing curves** are run by Webflow IX2 in JavaScript and aren't exposed as CSS. Durations and progress were sampled; curves are estimates.
- **Interactions not tested:** keyboard focus, reduced motion, cart, newsletter submission, touch gestures (see §9).
- **Colours inside raster product images** are visual estimates, not measured values.
- **Section heights** for the app and FAQ sections varied slightly between runs as reveal animations settled (noted in tokens §3.4).
- **Typeface licensing** was not checked.
- **One browser engine** (Chromium on Windows). Rendering in Safari or Firefox was not checked.
