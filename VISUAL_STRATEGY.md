# FlowDesk Visual Strategy

**Phase:** 4. Visual design strategy and art direction.
**Date:** 2026-12-07
**Status:** **Direction B "Thread" APPROVED** (2026-12-07) with the decisions in §0. Directions A and C stay on record as explored alternatives. Exact values remain candidates until the Phase 5 design system is approved.

## 0. Approved Phase 4 decisions (2026-12-07)
| ID | Decision | Resolves |
|---|---|---|
| VD-01 | **Direction B "Thread"** is the approved creative direction. | V-01 |
| VD-02 | Primary accent: **Thread Orange `#FF7A33`** (Forest Ink labels on it; Ember `#B4430A` for accent-coloured text). | V-02 |
| VD-03 | Heading typeface: **Bricolage Grotesque**. | V-03 |
| VD-04 | Body and product-interface typeface: **Inter**. | — |
| VD-05 | Closing CTA: **dark Forest Ink background**. | V-04 |
| VD-06 | Decorative thread: **restricted to the hero → workflow (S05) → final CTA (S09) journey, kept subtle.** The followed-record marker inside product visuals is part of this journey. | V-05 |
| VD-07 | Borrow **crisp document presentation** from Direction A (proposal, invoice and shared-view sheets). | — |
| VD-08 | Borrow **numerical alignment and data precision** from Direction C (tabular figures, right-aligned amounts, consistent IDs, strict column alignment in product UI). | — |
| VD-09 | Font licences verified: Inter and Bricolage Grotesque are both **SIL Open Font License 1.1** (see §4 note). | V-09 |
| VD-10 | **Deep Orange (Ember) is `#84430A`** (user decision at Phase 6 start, 2026-12-07). Supersedes the `#B4430A` quoted in VD-02 and below, which is treated as a typo. Contrast 7.53 : 1 on White. | — |

Still open: V-06 (atmosphere texture; smooth recommended), V-07 (wordmark), V-08 (Figma team, being tested on "Website").
**Companion files:**
- [STYLE_EXPLORATIONS.md](STYLE_EXPLORATIONS.md): palettes with contrast checks, type pairings and component specs per direction
- [ART_DIRECTION.md](ART_DIRECTION.md): composition, product UI art direction, responsive behaviour and motion for the recommended direction
**Inputs:**
- [PRD.md](PRD.md) and [PRODUCT_CONTEXT.md](PRODUCT_CONTEXT.md)
- [WEBSITE_IA.md](WEBSITE_IA.md), [WEBSITE_COPY.md](WEBSITE_COPY.md) and [PRODUCT_VISUALS.md](PRODUCT_VISUALS.md)
- [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md) and [REFERENCE_TOKENS.md](REFERENCE_TOKENS.md)
- the Hirely screenshots I re-checked for this phase: desktop hero, sticky features f2, app bento, CTA band

Tags: **[Ref]** Hirely evidence · **[PRD]** / **[Approved]** / **[Decision]** project sources · **[Proposal]** my candidate decision · **[Verify]** must be checked before it's relied on.

---

## 1. What we keep from the reference, and why

I re-checked these against the screenshots (`desktop/02-hero-1440.png`, `interactions/06-features-sticky-f2.png`, `desktop/07-app-bento-1440.png`, `desktop/10-cta-band-1440.png`).

| Principle | What it looks like in Hirely | Why it transfers |
|---|---|---|
| Generous whitespace | ≈ 214 px above the hero H1; 120 px section rhythm | Lets dense product UI breathe |
| Confident typography | 86 px H1 against 16 px body: two voices, nothing between | Instant hierarchy and memorability |
| Restrained colour | Navy, white, pale grey, plus one lime accent | Colour then means something |
| Product-led storytelling | The dashboard peeks out of the hero; fragments float on tinted stages | Credibility without testimonials, the only kind FlowDesk is allowed |
| Clear hierarchy | Eyebrow → title → line → action → visual, repeated | Easy to skim |
| Consistent rhythm | Same title stack and spacing in every section | Feels designed, not assembled |
| Composed demos | Fragments off-centre at 50–65 % of the card; edge-bleed crops | Feels like the product continues |
| Subtle decoration | ≈ 10 % decoration: grain mesh, one CTA graphic | Atmosphere without noise |

**What FlowDesk must not reproduce:**
- Hirely's lime-on-navy identity, Creato Display, the grain-mesh images, the lightning-shard CTA artwork and the button label-roll signature
- any asset or copy

[Ref] X12, X13

---

## 2. Brand strategy

### 2.1 Personality
FlowDesk is **the organised friend who has freelanced for years**: calm, practical, a little warm, never preachy, and never corporate. It knows the awkward parts of the job (chasing a part-payment, re-sending "the final version") and makes them feel handled. [Proposal]

| Trait | Means | Doesn't mean |
|---|---|---|
| **Clear** | Every screen and sentence has one job | Minimal to the point of vague |
| **Composed** | Calm surfaces, measured motion, honest numbers | Sterile or cold |
| **Warm** | Human copy, a warm accent, soft geometry | Cute, playful, illustrated mascots |
| **Capable** | Specific, plausible product detail | Enterprise density or jargon |
| **Candid** | Says what's in, what's planned and what isn't | Apologetic or legalistic |

### 2.2 Emotional qualities (what a visitor should feel)
- **Relief:** "this is the tidy version of my week."
- **Recognition:** "they understand how freelancers actually work."
- **Confidence:** "the numbers would add up."
- **Low risk:** "joining costs me an email."

### 2.3 Visual positioning
Between **consumer-friendly productivity tools** (approachable, soft) and **finance software** (precise, trustworthy). FlowDesk borrows softness from the first and numerical rigour from the second, and avoids the bank/accounting look (navy, serif, ledger green) that would suggest the accounting features the PRD rules out ([PRD] §5, §15 risk). [Proposal]

### 2.4 Tone (visual and verbal)
Confident and plain. Large, short headlines. Labels that use real object names (proposal, invoice, balance). No exclamation marks, no hype. Matches [WEBSITE_COPY.md](WEBSITE_COPY.md) voice rules.

### 2.5 Perceived product maturity
**"Carefully made and nearly ready," not "a mature enterprise platform."** The product UI should look finished and consistent, while the page states plainly that it's in development. The polish signals competence; the "early access" framing signals honesty. Avoid visual cues of scale (big logos, "trusted by", stat counters). [Approved] AC-12

### 2.6 Relationship with the audience
**A peer, not a vendor.** It speaks to one person running their own business: "your clients", "your invoices". Visuals show a single person's workspace (one avatar, one business name) and never a team org chart ([Approved] AC-03).

### 2.7 Design principles
| # | Principle | Test |
|---|---|---|
| P1 | **One thread.** Every visual should make the connection between steps visible. | Can you trace one client across the page? |
| P2 | **The product is the illustration.** No stock photos, no 3D blobs, no mascots. | Does every image carry product information? |
| P3 | **Colour is a signal.** The accent marks action or "the thing being followed"; status colour always comes with a label. | Remove colour: is meaning intact? |
| P4 | **Quiet surfaces, sharp content.** Tone separates surfaces; borders and shadows are rare and purposeful. | Count shadows per viewport: ≤ 1 kind |
| P5 | **Honest numbers.** Figures reconcile, use tabular numerals and never imply analytics we don't have. | Do the sums add up across visuals? |
| P6 | **Readable everywhere.** AA contrast minimum; product text legible on mobile; reduced motion respected. | Does it pass on a 390 px screen with motion off? |

### 2.8 Visual characteristics to avoid
- **Generic SaaS:**
  - purple-to-blue gradients
  - glassmorphism
  - floating 3D shapes
  - dark-mode neon
  - isometric illustrations
- **Accounting or bank cues** (they imply a non-goal): bank navy + gold, ledger serif mastheads, coins or wallet icons, credit-card imagery
- **Fake proof:** logo walls, star ratings, "10k+" counters, avatar stacks of "users"
- **Payment-processing cues:** "Pay now" buttons, card brand marks, checkout UI
- **Over-decoration:**
  - confetti
  - emoji
  - more than one accent hue
  - decorative charts with no data meaning
- **Hirely's identity markers:**
  - acid lime
  - the lightning-shard CTA
  - the grainy green/periwinkle mesh
  - Creato Display
  - the label-roll hover

---

## 3. Three creative directions

All three keep the approved IA (S00–S10), the copy, and the PV inventory. They differ in **art direction**: mood, type, surface logic, geometry, decoration and how the product is staged. Full palettes, contrast results and component specs are in [STYLE_EXPLORATIONS.md](STYLE_EXPLORATIONS.md).

### Direction A: "Paper Trail" (editorial warmth)

| Aspect | Proposal |
|---|---|
| **Creative rationale** | Freelance admin is made of *documents*: proposals, invoices, notes. Paper Trail treats FlowDesk as a beautifully kept studio file. It uses warm paper tones, ink-dark type and a serif display face, with proposals and invoices shown as crisp sheets of paper. |
| **Personality** | Thoughtful, crafted, literate, calm. Like a well-designed notebook. |
| **Palette** | Paper `#FBF8F2` · Linen `#F3EDE3` · Sand `#E9E1D3` · Ink `#1E1B17` · Graphite `#5A5248` · Stone `#6E665B` (muted) · Hairline `#DDD3C3` · **Ledger Green `#1E5B43`** (accent) · Green Tint `#E3EFE7` · Marigold `#F3C24B` (highlight fill only) |
| **Primary accent** | Ledger Green `#1E5B43`. White text on it = 7.98 : 1 (AAA). |
| **Backgrounds and surfaces** | Paper page; Linen cards; Sand for alternate bands. Document visuals are pure white "sheets" sitting on Linen. |
| **Typography** | **Display: Fraunces** (variable serif; soft, low-contrast setting, weight ≈ 500–600). **Body and UI: Inter.** Numerals: Inter tabular. |
| **Typographic character** | Bookish headlines with optical warmth; a sans for everything functional. Italic Fraunces for one emphasised word per headline at most. |
| **Layout philosophy** | Editorial. Left-aligned headlines, generous margins, a narrow reading measure, numbered sections ("01  The problem"), and hairline rules between some sections. |
| **Buttons** | Solid Ledger Green, radius 6, white label. Secondary is an underlined text link. |
| **Cards** | Linen fill + 1 px hairline border, radius 12, no shadow. Document sheets: white, radius 4, a "paper" shadow (1 px contact line + very soft 24 px blur). |
| **Borders and shadows** | Hairlines are part of the language (rules, table lines). One shadow style, only for paper sheets. |
| **Corner radius** | Small and crisp: 4 (sheets), 6 (controls), 12 (cards). Documents look cut, not moulded. |
| **Product UI art direction** | Documents lead: proposal and invoice sheets are hero objects, with the app shell secondary. Status shown as **stamp-like labels** ("Accepted", "Partially paid") in outlined small caps. |
| **Decoration** | Marigold "highlighter" strokes behind 1–2 key words; ruled-paper hairlines; margin notes in small italic. No gradients. |
| **Hero** | Left-aligned two-line serif H1 and form on the left; on the right, a layered stack: the P-0014 proposal sheet with an "Accepted" stamp over the dashboard. *Departs from the approved centred hero composition, so this would need an IA tweak.* |
| **Feature section (S05)** | Sticky list on the left; on the right, **sheets stack like papers on a desk** (slight ±1° rotation, settling flat as each becomes active). |
| **Closing CTA** | A Linen "letter" block with a hairline border and a serif headline. The form sits on a ruled line like a signature field. *Risk: the signature metaphor brushes against e-signature (a non-goal), so it needs care.* |
| **Responsive** | Serif display scales well. Sheets crop naturally to their header + total on mobile. Rules collapse to spacing. |
| **Accessibility** | Very high contrast on paper (16 : 1 body). Marigold is never used for text. Stamps keep their text labels. |
| **Strengths** | Most distinctive and "crafted". Proposals and invoices, FlowDesk's most credible artefacts, become beautiful hero objects. Warm and human. |
| **Weaknesses** | **Can read as accounting or legal software** (serif + green + ledger cues), the exact PRD §15 risk. Less "app-like", so dashboards and timers feel secondary. Stamps and paper metaphors can tip into nostalgia. The left-aligned hero conflicts with the approved centred hero. |
| **Audience fit** | Strong for writers, consultants and strategists. Weaker for developers and product designers who expect a modern tool aesthetic. |
| **Relationship to Hirely** | Keeps the whitespace and restraint but **departs most in mood**: serif instead of a single grotesque, hairlines instead of tone-only surfaces, paper instead of airy gradients. |

### Direction B: "Thread" (connected clarity) ⭐ recommended

| Aspect | Proposal |
|---|---|
| **Creative rationale** | FlowDesk's single idea is **one continuous thread from enquiry to paid**. Thread makes that literal and ownable: a fine accent line that runs through the page, connecting hero → dashboard → five lifecycle steps → final form. In every product visual, the record being followed (Fernhill Bakery) is marked with the same accent "thread" marker. Around it: bright, airy, tone-separated surfaces in the spirit of the reference, with sage-tinted neutrals and a warm apricot accent of its own. |
| **Personality** | Clear, warm, quietly clever. Modern product, human tone. |
| **Palette** | White `#FFFFFF` · Mist `#F4F4EF` · Sage `#EAEBE3` · **Forest Ink `#18201C`** (text, dark surfaces) · Moss `#535B56` (secondary) · Lichen `#646C67` (muted) · Hairline `#DEE0D8` · Field `#868D88` (input borders) · **Thread Orange `#FF7A33`** (accent fill) · Ember `#B4430A` (accent as text) · Apricot Tint `#FFE8DA` |
| **Primary accent** | Thread Orange `#FF7A33` **with Forest Ink labels** (6.40 : 1, AA). Never white on orange (2.60 fails), and never orange text on white; use Ember `#B4430A` (5.60) for accent text. |
| **Backgrounds and surfaces** | White page; Mist cards and product "stages"; Sage for alternating bands; Forest Ink for the closing block. Apricot Tint marks "the followed record" and the active step. |
| **Typography** | **Display: Bricolage Grotesque** (variable grotesque with optical sizes; set at ≈ 600 with slightly tight tracking). **Body and UI: Inter** with tabular numerals. |
| **Typographic character** | Display type with warmth and a hint of craft (ink-trap details at large sizes) over a neutral, highly legible UI face. Large and confident without shouting. |
| **Layout philosophy** | The reference's centred and split rhythm, on a **strict 12-column grid** with a narrower content width. The thread line gives vertical continuity between sections. Atmosphere at three bookends only (hero, problem, closing). |
| **Buttons** | **Pill-shaped**, 48 px tall. Primary: Thread Orange fill + Forest Ink label + a small arrow that nudges on hover. Secondary: Forest Ink fill + white label (nav, S05, S08 buttons on light backgrounds; see STYLE_EXPLORATIONS for the rule). The waitlist form is a **single pill**: white field + orange button inside one rounded container. |
| **Cards** | Mist fill, radius 24, no border, no shadow (tone separation, as in [Ref] A3). Product fragments inside are white with a radius of 12–16. |
| **Borders and shadows** | Borders only where function needs them (inputs, table rows inside product UI). **One elevation style** for floating product layers: a tinted soft shadow (Forest Ink at ≈ 8 %, long blur). |
| **Corner radius** | Soft and nested: pill (controls, chips) · 12 / 16 (product UI) · 24 (cards) · 32 (closing block). Inner radius = outer − padding (concentric, [Ref] A7). |
| **Product UI art direction** | A coherent white app on Mist stages. The **thread marker** (a 2 px orange line plus a dot) highlights Fernhill Bakery's row or card in every visual, so the eye follows one client across PV-01 → PV-07. Status chips: icon + label + soft colour. |
| **Decoration** | (1) **The thread:** a single 2 px line that enters at the hero form, runs behind the dashboard, becomes the S05 step connector, and ends as a dot at the closing form. (2) **Soft apricot-to-mist atmosphere** (a smooth radial gradient, no grain) behind the hero and S03. Nothing else. |
| **Hero** | Centred, as approved (IA S01): small badge → two-line H1 → sub-copy → pill form → microline. The dashboard rises from the bottom edge, and the thread runs from the form down into the Fernhill row of the dashboard. |
| **Feature section (S05)** | Sticky split. On the left, the 5-step list is joined by **a vertical thread with step dots**; the active dot fills orange and its description expands. On the right, stacked Mist cards slide over each other, each carrying one PV fragment, with the Fernhill marker visible throughout. |
| **Closing CTA** | A **Forest Ink block** (radius 32). The thread arrives from above and ends in an orange dot beside the form. White headline; the pill form in white + orange. It's the only dark surface on the page, so it's unmistakably the end. |
| **Responsive** | The thread becomes a short vertical connector on each step and is omitted between sections on mobile. Pill form stacks into field + full-width button. Product visuals use the mobile compositions defined in PRODUCT_VISUALS.md. |
| **Accessibility** | Text contrast ≥ 7 : 1 (body), accent label 6.4 : 1, muted 5.41 : 1. The orange is never used alone for meaning; the thread is decorative (`aria-hidden`). See STYLE_EXPLORATIONS §B. |
| **Strengths** | **The decorative idea and the product idea are the same idea.** It's distinct from Hirely while keeping every principle that made it work. Warm accent that's uncommon in SaaS (no blue or purple). Scales naturally into a design system. Product UI feels native. |
| **Weaknesses** | Orange sits near warning and error hues, so status colours need disciplined labelling (overdue = red with an icon and the word). The thread motif needs restraint to avoid looking like a gimmick. Bricolage's character must be kept to display sizes only. |
| **Audience fit** | Strong across designers, developers, writers and consultants: modern without being cold, warm without being twee. |
| **Relationship to Hirely** | **Closest in compositional principles** (centred hero with product rise, tone-separated cards, sticky stack, contained closing block). **Different in identity**: hue, type, geometry (pills, 24 px cards), atmosphere (smooth, no grain), the thread motif and the dark closing block. |

### Direction C: "Ledger Grid" (structured precision)

| Aspect | Proposal |
|---|---|
| **Creative rationale** | The business side, made legible. Ledger Grid turns FlowDesk's promise of accuracy into an aesthetic: a visible Swiss-style grid, hairline cells, index numbers, monospaced figures, and one cobalt accent. Everything lines up, the way the numbers should. |
| **Personality** | Precise, rational, confident, a little editorial-technical. |
| **Palette** | Chalk `#F6F6F3` · White `#FFFFFF` (cells) · Fog `#ECECE7` · **Carbon `#111113`** · Graphite `#4B4B52` · Slate `#5F5F66` (muted) · Rule `#D4D4CE` · Field `#86868C` · **Cobalt `#2D3FE0`** · Cobalt Tint `#E6E8FD` |
| **Primary accent** | Cobalt `#2D3FE0`: white text 7.24 : 1 (AAA); as text on Chalk 6.69 : 1. |
| **Backgrounds and surfaces** | Chalk page; white bordered cells for content; Fog for "inactive" cells. No gradients. |
| **Typography** | **Display and body: Geist.** **Figures, labels and captions: Geist Mono.** |
| **Typographic character** | Tight, engineered display. Mono for every number, ID (INV-0027) and eyebrow, which makes FlowDesk feel exact. |
| **Layout philosophy** | Visible 12-column grid with hairline column rules in the hero. Content in bordered cells. Left-aligned. Section index labels ("02 / How it works"). The lifecycle is a **horizontal 5-column timeline** rather than a sticky stack. |
| **Buttons** | Square-ish (radius 4), 48 px. Primary Cobalt fill + white label. Secondary is an outline in Carbon. |
| **Cards** | White cells with a 1 px Rule border, radius 0–4, no shadow. |
| **Borders and shadows** | Borders everywhere (structure is the decoration); no shadows at all. |
| **Corner radius** | 0–4 only. Sharp and architectural. |
| **Product UI art direction** | Flat, bordered, table-first UI; mono numerals; status as bracketed mono labels ("[ PARTIALLY PAID ]"). Visuals cropped to align exactly with grid columns. |
| **Decoration** | Grid lines, registration-style crosshairs at cell corners, index numbers. Nothing organic. |
| **Hero** | Left-aligned oversized H1 spanning 8 columns; form beneath; the dashboard below the fold in a bordered cell, aligned to the grid. *Departs from the approved centred hero.* |
| **Feature section (S05)** | A horizontal 5-column timeline (Enquiry · Proposal · Project · Time · Invoice) with one fragment per column. On scroll, the active column inverts (Carbon background). Mobile: a vertical list. |
| **Closing CTA** | A full-width Cobalt band (not rounded), white type, form in a white cell. |
| **Responsive** | Grids collapse predictably; mono figures stay legible. The 5-column timeline needs a separate vertical mobile layout. |
| **Accessibility** | Highest contrast of the three (body 17 : 1). Borders aid structure for low-vision users. Mono at small sizes needs a minimum of 13 px. |
| **Strengths** | Instantly communicates accuracy (P5). Very systematic and easy to implement in Figma. Distinctive among soft SaaS sites. |
| **Weaknesses** | **Cold for creative freelancers.** Reads as a developer tool or fintech dashboard. Cobalt is a common SaaS hue. Heavy borders fight the reference's calm, tone-only surfaces. Less emotional relief. The left hero departs from the approved IA. |
| **Audience fit** | Strong for developers and consultants. Weak for designers, writers and new freelancers, who need warmth and reassurance. |
| **Relationship to Hirely** | Keeps hierarchy, restraint and product-led storytelling, but **rejects its soft surface language** (borders instead of tone, sharp instead of round, no atmosphere). |

---

## 4. Typography exploration (summary)

Full pairing specs are in [STYLE_EXPLORATIONS.md §4](STYLE_EXPLORATIONS.md).

| Typeface | Role tested | Licence | In Figma | Large headlines | Small/mobile text | Personality | Verdict |
|---|---|---|---|---|---|---|---|
| **Inter** | Body, product UI | SIL OFL 1.1 [Verify] | Yes (Google Fonts) [Verify] | Good, neutral | Excellent; tabular numerals | Neutral, trusted | **Body/UI for A and B** |
| **Bricolage Grotesque** | Display | SIL OFL 1.1 [Verify] | Yes (Google Fonts) [Verify] | Excellent (optical sizes) | Avoid below ≈ 20 px | Warm, crafted, distinctive | **B display** |
| **Fraunces** | Display | SIL OFL 1.1 [Verify] | Yes (Google Fonts) [Verify] | Excellent | Not for UI | Soft literary serif | **A display** |
| **Geist / Geist Mono** | Display, body, figures | SIL OFL 1.1 [Verify] | Yes (Google Fonts) [Verify] | Very good | Very good | Precise, technical | **C system**; B alternative display |
| Newsreader | Display | SIL OFL 1.1 [Verify] | Yes [Verify] | Good | Fair | Editorial | A alternative |
| Instrument Serif | Display | SIL OFL 1.1 [Verify] | Yes [Verify] | Striking | No (one weight) | Fashion-editorial | Too narrow a range |
| Plus Jakarta Sans | Display, body | SIL OFL 1.1 [Verify] | Yes [Verify] | Good | Good | Friendly, common | Safe but generic |
| Manrope | Display, body | SIL OFL 1.1 [Verify] | Yes [Verify] | Good | Good | Friendly geometric | Generic in SaaS |
| IBM Plex Sans / Mono | Body, figures | SIL OFL 1.1 [Verify] | Yes [Verify] | Fair | Very good | Corporate-technical | C alternative |
| Space Grotesk | Display | SIL OFL 1.1 [Verify] | Yes [Verify] | Good | Fair | Quirky-tech, overused | Rejected |
| General Sans | Display | ITF Free Font Licence [Verify] | Requires local install | Very good | Good | Contemporary | Rejected: not native in Figma, licence less familiar |
| **Creato Display** (Hirely) | — | **Unverified** | Unknown | — | — | Hirely's identity | **Excluded** ([Ref] X13) |

**Update 2026-12-07 (verified for the two approved faces):**
- **Inter:** SIL OFL 1.1. Sources: rsms/inter `LICENSE.txt` and google/fonts `ofl/inter/OFL.txt`. Axes: wght 100–900, opsz 14–32.
- **Bricolage Grotesque:** SIL OFL 1.1, "Copyright 2022 The Bricolage Grotesque Project Authors". Source: google/fonts `ofl/bricolagegrotesque/OFL.txt`. Axes: wght 200–800, opsz 12–96, wdth 75–100.
- The OFL permits commercial use and embedding. The only restriction is that the fonts can't be sold by themselves.
- Figma's help centre states that Google Fonts are included in files by default.

Other rows remain unverified.

**Original note:** licence and Figma availability are stated from my existing knowledge of the Google Fonts catalogue. They were **not** checked online in this phase. Before approval, confirm each chosen family's licence file and run `figma.listAvailableFontsAsync()` in the target file (a read-only check that needs a file; see §6).

---

## 5. Decision matrix

Scores are 1 (weak) to 5 (strong). The weights reflect PRD priorities: clarity and audience fit matter most for a waitlist page.

| Criterion | Weight | A Paper Trail | B Thread | C Ledger Grid |
|---|---|---|---|---|
| Brand relevance (connected lifecycle, not accounting) | ×3 | 2 | **5** | 3 |
| Freelancer audience suitability | ×3 | 4 | **5** | 2 |
| Visual sophistication | ×2 | **5** | 4 | 4 |
| Product clarity (UI reads as the hero) | ×3 | 3 | **5** | 4 |
| Originality (vs Hirely and generic SaaS) | ×2 | **5** | 4 | 3 |
| Alignment with reference principles | ×2 | 3 | **5** | 2 |
| Accessibility | ×2 | **5** | 4 | **5** |
| Responsive suitability | ×2 | 4 | **5** | 4 |
| Design-system scalability | ×1 | 3 | **5** | **5** |
| Figma implementation feasibility | ×1 | 4 | **5** | **5** |
| **Weighted total (max 105)** | | **78** | **99** | **73** |
| Unweighted (max 50) | | 38 | **47** | 37 |

## 6. Recommendation (pending approval)

**Recommend Direction B, "Thread".**

1. **The art direction is the product story.** The thread line and the followed-record marker make "one connected workspace" visible in every section. It's original because it comes from FlowDesk's own value proposition, not from a trend.
2. **It keeps everything that made the reference look premium:**
   - centred hero with the product rising out of it
   - tone-separated cards
   - sticky stacked workflow
   - contained closing block
   - two-voice type

   Its identity is still its own: warm orange, sage neutrals, pills, Bricolage and a dark closing block.
3. **It avoids the PRD's named risk.** Unlike A, it doesn't evoke accounting or legal paperwork. Unlike C, it doesn't read as fintech or a developer tool.
4. **It fits the approved IA without changes.** A and C both need a left-aligned hero.
5. **It scales:** two typefaces, one accent, three neutrals and one elevation style.

**Borrow from the others** (optional refinements, also pending approval):
- from **A**: present proposals and invoices as crisp white "documents" inside the app (PV-04, PV-07, PV-11)
- from **C**: tabular figures, IDs set in a consistent style, and strict column alignment inside product UI

**Risks to manage:**
- the orange accent vs warning/error status hues (solved with icons, labels and a red error colour)
- the thread over-used (limited to the hero → S05 → S09 path)
- Bricolage at small sizes (display only)

---

## 7. Figma capability verification (read-only, 2026-12-07)

**Method:**
- `whoami` (read-only)
- loaded the tool schemas with ToolSearch
- read the Figma MCP's `figma-use` skill resource

**No file was created, opened or modified.** No `create_new_file`, `use_figma`, `upload_assets` or `generate_figma_design` call was made.

### 7.1 Account and seats (from `whoami`)
| Plan | Tier | Seat | Role | Can be used for canvas writes? |
|---|---|---|---|---|
| christopher kayode's team | Starter | **View** | admin | **No.** A View seat can't edit design files. |
| Team$ | Starter | **Full** | member | Likely yes [Verify] |
| Website | Starter | **Full** | member | Likely yes [Verify] |
| PD - 2 | Student | **Full** | guest | Possibly; guest permissions may restrict file creation in team projects [Verify] |

`code_layers_enabled: true` on all plans. Starter-tier teams may have file-count limits [Verify].

### 7.2 Capabilities
| Capability | Supported? | Tool | Evidence and caveats |
|---|---|---|---|
| Create design files | **Directly** (not executed) | `mcp__figma__create_new_file` (`editorType: "design"`, needs `planKey`) | Schema requires a plan key. Must target a Full-seat plan. Default location is drafts. |
| Create native frames | **Directly** (not executed) | `mcp__figma__use_figma` (runs Plugin API JavaScript) | Skill docs list Frame, Section and Page as available in design mode; `figma.createAutoLayout()` is documented |
| Create text layers | **Directly** (not executed) | `use_figma` | Fonts must be loaded first (`loadFontAsync`); style names must be checked via `listAvailableFontsAsync` |
| Create shapes | **Directly** (not executed) | `use_figma`; `upload_assets` (SVG → editable vectors) | Rectangle, Ellipse, Line, Vector, Polygon, Star and BooleanOperation; `createNodeFromSvg` |
| Create components | **Directly** (not executed) | `use_figma` | Component, component sets and variants documented (`combineAsVariants`, component properties) |
| Apply Auto Layout | **Directly** (not executed) | `use_figma` | `createAutoLayout`, `layoutSizing*`, documented gotchas |
| Create styles or variables | **Directly** (not executed) | `use_figma`; read back with `get_variable_defs`, `search_design_system` | Variables API (collections, modes, scopes), text and effect styles documented |
| Edit existing nodes | **Directly** (not executed) | `use_figma`; inspect with `get_metadata`, `get_screenshot`, `get_design_context` | `node.query()`, `node.set()` documented |
| Import rendered interfaces as editable layers | **Alternative workflow only** | `generate_figma_design` (captures a **live web page URL**); `send_code_to_figma` (creates **Code layers, not native design shapes**) | Both need a running web page or source code. Under the current "no application code" restriction, the native route is building the UI directly with `use_figma`. |
| Raster images | **Alternative** | `upload_assets` (PNG/JPG/WebP as image fills) | `createImageAsync` is **not supported** inside `use_figma` |
| AI-generated imagery or vectors | Available, **not recommended for product UI** | `generate_image`, `generate_vector_illustration` | Could be used for icons only, after approval |

**Session requirement:** `create_session` must be called with the file key before any file tool. Limits: `use_figma` code ≤ 50,000 characters and requests ≤ 100 KiB.

### 7.3 What remains unverified
1. Actual write permission in each Full-seat team (only provable by creating or editing a file, which isn't allowed in this phase).
2. Whether the chosen Google Fonts are listed in the file's font list.
3. Starter-tier file limits in the target team.

**Recommendation:** at the start of Phase 5 (after approval), create one file in a Full-seat team you choose (e.g. "Website" or "Team$"), run a read-only font check, then proceed.

---

## 8. Unresolved decisions for the stakeholder
| # | Decision | Options | My recommendation |
|---|---|---|---|
| V-01 | Creative direction | A · B · C · hybrid | **B "Thread"** (+ document-style PV-04/07/11 from A, tabular figures from C) |
| V-02 | Accent hue | Thread Orange `#FF7A33` · an alternative warm accent (e.g. a deeper apricot) | Thread Orange, with Ember `#B4430A` for accent text |
| V-03 | Display typeface | Bricolage Grotesque · Geist (calmer) | Bricolage, display sizes only |
| V-04 | Closing block | Forest Ink (dark) · Apricot Tint (light) | Forest Ink |
| V-05 | Thread motif extent | Hero→S05→S09 path only · every section · product visuals only | Hero → S05 → S09 path + followed-record marker in visuals |
| V-06 | Atmosphere texture | Smooth gradient · subtle grain | Smooth (grain is a Hirely signature) |
| V-07 | Wordmark / logo (OQ-08) | Type-only wordmark · wordmark + thread-knot mark | Explore both in Phase 5 |
| V-08 | Figma team for Phase 5 | Website · Team$ · PD - 2 | Website or Team$ (Full seat, member role) |
| V-09 | Font licence check | Confirm OFL files before use | Required before Phase 5 build |
