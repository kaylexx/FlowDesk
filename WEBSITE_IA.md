# FlowDesk Marketing Homepage: Information Architecture

**Phase:** 3. Website information architecture and content strategy.
**Date:** 2026-12-07
**Status:** **Approved** 2026-12-07, with the stakeholder decisions and refinements recorded in §0 (applied throughout this revision).
**Inputs:** [PRD.md](PRD.md) (authoritative) · [PRODUCT_CONTEXT.md](PRODUCT_CONTEXT.md) (approved clarifications AC-01 to AC-12) · [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md) · [REFERENCE_TOKENS.md](REFERENCE_TOKENS.md) · [references/INDEX.md](references/INDEX.md)
**Companion files:** [WEBSITE_COPY.md](WEBSITE_COPY.md) (all proposed copy) · [PRODUCT_VISUALS.md](PRODUCT_VISUALS.md) (product UI inventory, IDs `PV-xx`)

> **Out of scope for this document:** colour palette, typography, design tokens, pixel dimensions and high-fidelity layouts. Composition notes below describe *arrangement and hierarchy* only. They borrow Hirely's compositional principles and none of its assets or copy.

### Evidence tags
| Tag | Meaning |
|---|---|
| **[PRD]** | Stated in PRD.md (section or FR given). |
| **[Approved]** | A stakeholder clarification AC-xx in PRODUCT_CONTEXT.md §A. |
| **[Ref]** | An observed Hirely pattern, with a REFERENCE_ANALYSIS.md section or an Adopt/Adapt ID (A1–A10, B1–B13). |
| **[Interpretation]** | My reading of the sources. |
| **[Recommendation]** | My proposal. Needs approval. |
| **[Gap]** | Undefined; the item is listed in §12 and not invented. |
| **[Decision]** | A Phase 3 stakeholder decision (D-xx) or refinement (RF-xx), recorded in §0. |

---

## 0. Stakeholder decisions and refinements (Phase 3 review, 2026-12-07)

### 0.1 Decisions on the open questions
| ID | Resolves | Decision | Where applied |
|---|---|---|---|
| D-01 | OQ-01 | The hero contains an **email-only waitlist form**. The final CTA (S09) reuses the **same form component**. | S01, S09, §6 |
| D-02 | OQ-02 | Design an **on-screen confirmation state** only. Email delivery and invitation processes are outside this design experiment. | §6.3, WEBSITE_COPY form states, FAQ 9 |
| D-03 | OQ-03 | **Reserve space** for privacy information beside each form. Do not invent a legally binding privacy policy. The forms are design artefacts and **do not collect real personal information**. | §6.3, S01, S09, S10 |
| D-04 | OQ-04 | Illustrative product data uses **USD** and **unambiguous English dates** (e.g. "Dec 7, 2026"; compact UI form "Mar 18"). This does **not** establish a launch region. | PRODUCT_VISUALS R6, R9, dataset |
| D-05 | OQ-05 | The footer **clearly discloses that FlowDesk is a fictional product design concept**. Product demonstrations are identified as illustrative. | S02 caption, S10 |
| D-06 | OQ-09 | "Outside FlowDesk's scope" is replaced with **"Not included"**. | S07, AS-06 |
| D-07 | OQ-07 | **No fabricated** contact email addresses, social accounts, legal entities or external destinations. | S10 |

### 0.2 Refinements
| ID | Refinement | What changed |
|---|---|---|
| RF-01 | Reduce repetition of the payment-processing disclaimer | The disclaimer now appears **3 times, each in a different form**: one clause inside S05 step 5, one "Not included" item in S07, and the full answer in FAQ 2. The separate step-5 clarification line and the note inside PV-07 are removed. |
| RF-02 | Keep the hero visually focused | The hero is reduced to **5 elements** (badge, H1, sub-copy, form, one microline). The "See how it works" link is removed (the nav covers it), privacy and launch status are merged into one microline, and the product preview only peeks into the first viewport. Hierarchy rules are in S01. |
| RF-03 | Accurate proposal version-history terminology | "Agreements don't change behind your back" and "versioned agreements" are replaced with **"proposal version history"** wording. PRD FR-05 versions *proposals*; contracts (which hold agreements) are P1. |
| RF-04 | "What's included" emphasises value | S07 leads with the first-release capabilities, each with a one-line benefit. "Planned" is a short secondary list, and "Not included" is reduced to one compact line of 3 items. The H2 now speaks to value. |
| RF-05 | Consistent CTA counts | One canonical CTA inventory (§6.1) is now mirrored exactly in WEBSITE_COPY.md: **6 waitlist entry points** made up of 2 forms, 3 buttons and 1 footer text link. |

---

## 1. Website strategy

### 1.1 Objectives
| | Objective | Source |
|---|---|---|
| **Primary** | Visitors join the early-access waitlist (email only). | [PRD] §12 · [Approved] AC-09, AC-10 |
| Secondary 1 | Visitors understand the connected client-to-invoice workflow and can judge whether FlowDesk fits their business. | [PRD] §12 |
| Secondary 2 | Visitors leave with an accurate picture of the product: what is in the first release, what is planned, and what FlowDesk does not do (payments, accounting). | [PRD] §12, §14, §15 risk · [Interpretation] |
| Secondary 3 | The page supports the message-comprehension target: ≥ 4 of 5 test participants can explain what FlowDesk is and who it's for. | [PRD] §13 (a hypothesis to test, never shown on the site) |

### 1.2 Personas
These are working personas built from PRD §4. They are **not** research findings ([PRD] §2, §15).

**Primary: the established independent ([PRD] §4 primary · [Approved] AC-01)**
- **Who:** an independent designer, developer, writer or consultant with roughly 3–8 active clients at once, a mix of fixed-price and hourly work. [Interpretation]
- **Current setup:** proposals in a document editor, tasks in a to-do or board app, hours in a spreadsheet or a timer app, invoices in an invoicing tool or a template, payment status in their head or inbox. [PRD] §2
- **Arrives** from a referral, a social post or a search for "freelance proposal and invoicing tool". [Interpretation]

**Secondary A: the small studio lead ([PRD] §4 secondary · [Approved] AC-02, AC-03)**
- **Who:** runs a 2–10 person creative studio and still handles admin personally.
- **What they need to know:** FlowDesk works for them as the person running the business now; **team collaboration is planned, not available at launch.**

**Secondary B: the new freelancer ([PRD] §4 secondary)**
- **Who:** recently independent, without an established process.
- **What they need:** a repeatable workflow, and reassurance that FlowDesk doesn't require accounting knowledge.

### 1.3 Motivations, pain points, objections, expectations
| | Primary persona | Source |
|---|---|---|
| **Motivations** | Spend less time on admin. Stop re-typing client details. Look professional to clients. Know at a glance what is due and who owes them. | [PRD] §3, §4 JTBD · [Interpretation] |
| **Pain points** | Information scattered across tools. Missed deadlines. Missed payment follow-ups. No clear picture of the business. Same data entered repeatedly. | [PRD] §2 (hypotheses) |
| **Objections** | "Another tool to learn." "Will it replace my accounting software?" "Will it take payments?" "Is it actually available?" "What will it cost?" "Is it only for agencies or teams?" "Does it work on my phone?" "Does it connect to my other tools?" "What happens to my email?" | [Interpretation] from PRD §5, §12 · [Approved] AC-07, AC-08, AC-11 |
| **Expectations** | A clear one-line explanation. Real-looking product UI. Honest scope. A quick, low-commitment way to register interest. | [Interpretation] · [Ref] §10.2 "proof before pitch" |

### 1.4 What a visitor must understand, believe and feel before joining
| | Before joining, the visitor… | Delivered by |
|---|---|---|
| **Understand** | …knows FlowDesk is one workspace for clients, proposals, projects, time, invoices and payment records, built for freelancers. | S01, S02, S05 |
| | …knows it is **pre-launch**: there's no sign-up and no launch date, only a waitlist. | S01 badge, S09, FAQ |
| | …knows FlowDesk **records** payments and does not process them. | S05 step 5, S07, FAQ |
| **Believe** | …believes the product is thought through: the UI is specific, consistent and plausible. | PV-01 to PV-11 |
| | …believes the claims are honest because the page states its limits plainly. | S07, S08 |
| **Feel** | …feels recognised ("that's my week"). | S03 |
| | …feels relief: one thread instead of five tools. | S04, S05 |
| | …feels that joining is low-risk: email only, nothing to pay, no commitment. | S01 form, S09 |

### 1.5 Conversion actions
| Type | Action | Label | Destination |
|---|---|---|---|
| **Primary** | Join the waitlist | "Join the waitlist" (the same label everywhere) | Email-only form (S01 inline, S09 main) |
| Secondary (navigation) | Learn the workflow, features, scope, FAQ | "How it works", "Features", "What's included", "FAQ" (nav links) | `#how-it-works`, `#features`, `#scope`, `#faq` |
| Supporting | Read privacy information | "Privacy notice" | Reserved placeholder link ([Decision] D-03; no policy content invented) |

**Not offered** ([PRD] §12 · [Approved] AC-08 · [Ref] X4, X5): sign up, sign in, free trial, book a demo, pricing, newsletter.

### 1.6 Positioning
- **Positioning statement (internal):** For independent freelancers who run client work across disconnected tools, FlowDesk is a connected business workspace that carries each client from first enquiry to final invoice and recorded payment, so details are entered once and nothing slips. Unlike a stack of single-purpose apps, every record is linked to the client and to the step before it. [Recommendation], built from [PRD] §1, §3
- **Category language:** "workspace for the business side of freelancing". Avoid "accounting", "payments platform", "all-in-one" and "AI". [Recommendation] · [PRD] §5
- **Differentiators the page may claim** (all traceable to the PRD):
  1. One connected record per client ([PRD] §3, §10)
  2. Accepted proposals become projects ([Approved] AC-06)
  3. Billable time becomes invoice lines without double billing ([PRD] FR-07, FR-08)
  4. Fixed-price and hourly work ([PRD] §5)
  5. Agreements and issued invoices can't change silently ([PRD] FR-05, FR-08, FR-09)
  6. Clients only see what you share ([PRD] §6)
  7. An honest scope ([PRD] FR-09, §15)

### 1.7 Key messages, in priority order
| # | Message | Source |
|---|---|---|
| M1 | FlowDesk takes client work from first enquiry to final invoice in one connected workspace. | [PRD] §3 |
| M2 | Enter details once. They carry forward from client to proposal, project and invoice. | [PRD] §3, §5 · [Approved] AC-06 |
| M3 | Always know what's due and who owes you. | [PRD] §5, FR-02 |
| M4 | Built for independent freelancers first. Small studios are welcome; team features are planned. | [Approved] AC-01 to AC-03 |
| M5 | FlowDesk records payments you receive; it doesn't process or move money. | [Approved] AC-07 · [PRD] FR-09 |
| M6 | It's in development. Join the waitlist for early access. | [PRD] §12 · [Approved] AC-09, AC-11 |

### 1.8 Communication priorities
1. **Clarity over cleverness** in the first viewport: what it is, who it's for, what to do. [PRD] §12
2. **Show the product doing a specific job.** Every claim sits next to a matching UI fragment. [Ref] §8.5 lesson
3. **Honesty as a feature.** Scope and limits are stated openly, not hidden in the FAQ. [Ref] insight 4
4. **One action.** "Join the waitlist" is the only conversion; everything else is an anchor link. [Approved] AC-09
5. **No borrowed credibility.** No testimonials, logos, numbers or ratings. [Approved] AC-12

---

## 2. Marketing narrative

### 2.1 Narrative arc
**Recognise → Understand → See it work → Trust the details → Know what you get → Resolve doubts → Act**

| Stage | The visitor thinks | Section(s) |
|---|---|---|
| Orient | "What is this, who is it for, and can I use it yet?" | S00 Nav, S01 Hero |
| Glimpse | "It looks real and specific." | S02 Product preview |
| Recognise | "Yes, that's exactly how my admin works." | S03 Problem |
| Understand | "So the idea is that everything's connected." | S04 Connected approach |
| See it work | "Here is one client from enquiry to paid." | S05 How it works |
| Trust | "They've thought about the awkward details." | S06 Built for the details |
| Know what you get | "That covers my whole client workflow, and I know what isn't there yet." | S07 What's included |
| Resolve | "My remaining questions are answered." | S08 FAQ |
| Act | "Joining costs me nothing but an email." | S09 Waitlist |

### 2.2 Why this sequence and not Hirely's
Hirely's order is promise → proof → reasons → features → testimonial → outcomes → logos → FAQ → CTA ([Ref] §10.1). I kept the parts of that arc that work and changed the rest:

| Decision | Reasoning |
|---|---|
| **Keep:** hero + product rising out of it (S01–S02) | Proof before pitch. The first viewport shows the product exists as a concept and what it covers. [Ref] A4, §3.5 |
| **Change:** the problem comes *after* the product glimpse, not before the hero | The visitor first needs to know what the page is about (PRD §12: "explain the product and audience clearly on first view"). Starting with a problem headline delays that. Once the visitor is oriented, the problem lands as recognition rather than as a puzzle. [Recommendation] |
| **Replace:** testimonial band → **problem statement** band (S03) | Testimonials are prohibited (AC-12). The large-statement-with-scroll-fill pattern suits a problem statement just as well. [Ref] B5 |
| **Keep but make specific:** benefits row → **three connected principles** (S04) | Hirely's benefits are generic and repeat the hero. FlowDesk's three principles each map to a PRD goal. [Ref] B4 |
| **Upgrade:** sticky feature stack → **the lifecycle** (S05) | Hirely wastes its best mechanism on identical captions. FlowDesk has a real 5-step sequence that suits it. [Ref] B2 |
| **Re-purpose:** outcome bento → **integrity and visibility details** (S06) | Shows the differentiators that make the connected workflow trustworthy, without repeating S05. [Ref] B3 |
| **Replace:** logo strip → **audience line** (inside S02) and **scope section** (S07) | Borrowed credibility is prohibited. Credibility comes from specificity and candour instead. [Ref] X2, insight 4 · [PRD] §15 risk |
| **Keep:** FAQ before the final CTA (S08) | Objections are resolved just before the ask. [Ref] A9 |
| **Change:** final CTA becomes the **real waitlist form** (S09) | The final block is where the conversion happens, not a link to it. [Ref] A8, B7 |

### 2.3 Why scope (S07) sits before the FAQ
The PRD flags a specific risk: financial terminology could suggest payment processing or accounting compliance ([PRD] §15). The scope section deals with that risk visibly, as a designed section, so the FAQ can stay short and conversational. It also sets the planned features (contracts, expanded reporting, team) apart from the first-release features in one place, instead of tagging them across the page. [Recommendation]

---

## 3. Homepage structure overview

| ID | Section | Anchor | Narrative job | Hirely analogue | Density |
|---|---|---|---|---|---|
| S00 | Navigation | — | Wayfinding + persistent CTA | §0 | — |
| S01 | Hero | `#top` | What, who, act | §1 | Loud |
| S02 | Product preview + audience line | — | Proof of concept and breadth | §2 (+ §7 position) | Dense |
| S03 | Problem statement | — | Recognition | §5 (pattern only) | Sparse |
| S04 | Connected approach | — | The idea in 3 principles | §3 | Sparse |
| S05 | How it works (lifecycle) | `#how-it-works` | Workflow, step by step | §4 | Medium (long scroll) |
| S06 | Built for the details | `#features` | Differentiators | §6 | Medium |
| S07 | What's included | `#scope` | Value recap + honest scope | — (new) | Medium |
| S08 | FAQ | `#faq` | Objections | §8 | Medium |
| S09 | Early-access waitlist | `#waitlist` | Conversion | §9 | Loud |
| S10 | Footer | — | Closure, legal, links | §10 | Sparse |

**9 content sections plus navigation and footer.** That's the same count as Hirely. Logos and the testimonial are removed; the scope section and the audience line are added.

**Rhythm** (following [Ref] §2.6): loud → dense → sparse → sparse → medium → medium → medium → medium → loud → sparse. S03 and S04 give two quiet beats in a row on purpose: the visitor needs a pause after the dense dashboard, before the long lifecycle section. Atmosphere ("bookend" moments, [Ref] §2.1) goes on **S01, S03 and S09**.

**Considered and merged** (none get their own section):
| Candidate | Where it went | Reason |
|---|---|---|
| Client management | S05 step 1, S06 card D | Strongest as the start of the thread |
| Proposals | S05 step 2, S06 card C | Ditto |
| Project and task management | S05 step 3 | Familiar category; depth isn't the differentiator |
| Time tracking | S05 step 4, S06 card B | Its value is the link to invoicing |
| Invoicing and payment tracking | S05 step 5, S06 card B, S07, FAQ | The payment distinction recurs on purpose |
| Business visibility | S02, S06 card A | Basic dashboard only (AC-04). A dedicated section would over-claim reporting (AC-05). |
| Product benefits | S04 | Merged with "value proposition" into one quiet section |
| Separate audience section | S02 audience line, FAQ 1 | A full section would be thin; one line + one FAQ covers it |

---

## 4. Section-level architecture

Field key: **Purpose** · **Question** (the user's question it answers) · **Message** · **Content** (hierarchy, in order) · **Composition** · **Visual** · **CTA** · **← Prev / Next →** · **Reference → adaptation** · **Mobile priority** · **Why here**

Copy is proposed in [WEBSITE_COPY.md](WEBSITE_COPY.md). Headlines are repeated here for context.

### S00 Navigation
| Field | Detail |
|---|---|
| Purpose | Wayfinding and a persistent route to the waitlist. |
| Question | "Where can I go, and how do I join?" |
| Message | One action: join the waitlist. |
| Content | 1. Logo (links to top) · 2. Anchor links: How it works · Features · What's included · FAQ · 3. Button: "Join the waitlist" (→ `#waitlist`) |
| Composition | Single bar. Logo left, links in a left-weighted group, CTA right. Fixed; transparent over the hero, solid once scrolled, with a subtle separator (fixes [Ref] §0 weakness "no separation"). |
| Visual | None. |
| CTA | One primary button. |
| ← / → | — / S01 |
| Reference → adaptation | [Ref] §0, B8. Remove the cart, sign-up/sign-in pair, pricing link and mega-menu. Add visible hover and focus states (Hirely's hover was invisible). Highlight the active anchor while scrolling. [Recommendation] |
| Mobile priority | Logo + "Join the waitlist" stay visible in the bar (compact). The links move into a menu. |
| Why here | Global. |

### S01 Hero
| Field | Detail |
|---|---|
| Purpose | State what FlowDesk is, who it's for and that it's pre-launch, and offer the waitlist immediately. |
| Question | "What is this, is it for me, and can I use it?" |
| Message | M1 + M6: from first enquiry to final invoice, in one workspace. Early access by waitlist. |
| Proposed headline | **"From first enquiry to final invoice."** |
| Content | **Five elements only** ([Decision] RF-02): 1. Status badge "Early access · Built for independent freelancers" · 2. H1 (2 lines) · 3. Sub-copy (≤ 2 lines at desktop) · 4. Inline waitlist form (email + "Join the waitlist") · 5. **One** microline merging launch status and the reserved privacy link |
| Composition | Centred single column on an atmospheric background ([Ref] A4). The form takes the place of Hirely's button pair. The top of the product preview (S02) rises into the bottom of the hero. **Focus rules:** (a) the H1 is the only display-scale element; (b) the form is a single compact row, the same height as one button, with no extra card or container; (c) the badge and microline are the smallest text in the hero; (d) the product preview shows only its top strip (≈ the bottom 15–20 % of the first desktop viewport) and is quieter than the form; (e) the accent colour appears once in the first viewport, on the form button. |
| Visual | Top edge of PV-01 (belongs to S02). |
| CTA | Primary: inline form ([Decision] D-01). No secondary hero link; "How it works" lives in the nav. |
| ← / → | — / S02. The product rising out of the hero pulls the eye down. |
| Reference → adaptation | [Ref] §1, A4, B6. Same anatomy (badge → 2-line H1 → sub → action → product peek). The badge states *availability* as well as category; the CTA is the waitlist, not a trial; the H1 is specific to FlowDesk, not generic. |
| Mobile priority | Badge → H1 → sub → email field → button (full width) → microline. Everything through the button sits within the first screen. The H1 must stay visibly larger than section titles ([Ref] B13). |
| Why here | PRD §12: explain the product and audience "on first view". |

**Decided (D-01):** an inline hero form sharing one component, one privacy line and one success behaviour with S09.

### S02 Product preview + audience line
| Field | Detail |
|---|---|
| Purpose | Make the concept tangible and show its breadth in one view. Name the audience without fabricated logos. |
| Question | "Is this real and specific, or just a promise?" |
| Message | Everything about a client's work is visible in one place. |
| Content | 1. PV-01 conceptual dashboard · 2. Caption: "Illustrative concept. All data shown is fictional." ([Decision] D-05) · 3. Audience line: "Made for independent designers, developers, writers and consultants, and the small studios they grow into." |
| Composition | Wide framed product image, centred, overlapping the hero bottom ([Ref] §3.5), fading out at its base. The audience line sits below in a quiet single row. Optionally a slow marquee of discipline names (the only honest re-use of the logo-strip mechanism, [Ref] §7). |
| Visual | **PV-01** (desktop/tablet). **PV-01m** (mobile composition). |
| CTA | None (the hero form is just above). |
| ← / → | S01 / S03: having seen the tidy, connected version, the visitor is shown the messy reality. |
| Reference → adaptation | [Ref] §2, B1. Original FlowDesk dashboard built from FR-02 contents, with fictional data and a visible "illustrative" label ([PRD] §12). It gets a dedicated mobile composition instead of a shrunk image. No upsell or trial UI. |
| Mobile priority | PV-01m shows two or three readable cards (outstanding invoices, upcoming deadlines, recent activity), not the whole dashboard. The caption is kept. The audience line wraps to 2–3 lines; the marquee is optional. |
| Why here | Proof before pitch ([Ref] §10.2). Visual curiosity carries the scroll. |

### S03 Problem statement
| Field | Detail |
|---|---|
| Purpose | Make the visitor recognise their own situation. |
| Question | "Why would I need this? My tools work." |
| Message | Each tool works; the gaps between them are the problem, and you are the thing connecting them. |
| Proposed headline (statement) | **"A proposal in one doc. Hours in a spreadsheet. Invoices in another app. And the only thing connecting them is you."** |
| Content | 1. Eyebrow "The problem" · 2. Large statement (3–4 lines) · 3. One short supporting sentence |
| Composition | Full-bleed atmospheric band with a centred large statement ([Ref] §5). The statement can fill line by line as the visitor scrolls. |
| Visual | Typographic only. An optional low-key collage of *generic* document types (PV-02, optional). No real product logos. |
| CTA | None. A pause, not a pitch. |
| ← / → | S02 / S04: the problem is stated, then the answer. |
| Reference → adaptation | [Ref] §5, B5. Testimonial content is removed (AC-12) and the band carries the problem instead. **The unfilled text state must meet contrast requirements** (Hirely's was 3.05:1). Under reduced motion, show the fully filled statement. |
| Mobile priority | The statement stays the focus. Write it so each sentence can stand on its own line (avoids Hirely's awkward mobile wraps). |
| Why here | Recognition works best after orientation (see §2.2). The problems are described as recognisable situations, not as statistics ([PRD] §2: hypotheses). |

### S04 Connected approach
| Field | Detail |
|---|---|
| Purpose | Turn the problem into FlowDesk's idea, in three memorable principles. |
| Question | "So what does FlowDesk do differently?" |
| Message | M2 + M3: enter it once, it carries forward, and you can see what's due and owed. |
| Proposed headline | **"Enter it once. Use it all the way through."** |
| Content | 1. Eyebrow "The connected way" · 2. H2 · 3. One-line description · 4. Three principles (icon + title + 1–2 lines): *One record per client* · *Details carry forward* · *See what's due and owed* |
| Composition | Centred title block above a 3-column row of unboxed icon items ([Ref] §3). No cards. |
| Visual | Simple line icons only (to be designed later). No product UI, which keeps the beat quiet. |
| CTA | None (the next section has one). |
| ← / → | S03 / S05: three principles, then shown in action. |
| Reference → adaptation | [Ref] §3, B4. The same quiet pattern, with each principle traceable to a PRD goal and no integration claims ([Ref] X6). |
| Mobile priority | Stack the three items. Keep the descriptions to 2 lines so the stack stays short (Hirely's stack had a lot of empty space). |
| Why here | The bridge between problem and demonstration. Abstract first, concrete next. |

### S05 How it works: the lifecycle
| Field | Detail |
|---|---|
| Purpose | Show the connected workflow end to end, one step at a time (the PRD's "secondary objective"). |
| Question | "How does it actually work, from enquiry to getting paid?" |
| Message | One thread runs through every step; each step starts with what the previous one produced. |
| Proposed headline | **"One thread, from enquiry to paid."** |
| Content | Left (sticky on desktop): eyebrow "How it works" · H2 · description · "Join the waitlist" button · 5-item step list. Right: 5 stacked step cards, each a product fragment. Steps: **1 Capture the enquiry** (PV-03) · **2 Send a proposal they can accept** (PV-04) · **3 Turn it into a project** (PV-05) · **4 Track your time** (PV-06) · **5 Invoice, then record what's paid** (PV-07). A small "planned" note in step 2 for contracts ([PRD] FR-06 P1). Step 5's description includes one clause saying FlowDesk tracks payments and doesn't process them ([Decision] RF-01). |
| Composition | Two columns: sticky text with step list on the left, sticky stacked cards on the right that cover one another as you scroll ([Ref] §4). The active step in the list expands to show its description. |
| Visual | PV-03 to PV-07. **All five fragments use the same fictional client and amounts**, so the thread is visible: the client name, proposal number and amounts recur from card to card. |
| CTA | "Join the waitlist" button in the sticky column. |
| ← / → | S04 / S06: once the flow is clear, the next section shows the details that make it trustworthy. |
| Reference → adaptation | [Ref] §4, B2. Five distinct, one-to-one captions (fixing Hirely's identical captions). The step list is ordered and numbered. A static/no-motion fallback shows all five steps as a list with images. A "skip" anchor lets keyboard users jump past the scroll track. |
| Mobile priority | **Not sticky.** Five sequential blocks: step number + title + description, then the fragment beneath (fragment crops designed for mobile, see PRODUCT_VISUALS.md). An optional mini progress indicator. The thread continuity (same client) matters most on mobile. |
| Why here | This is the core of the page and the PRD's priority journey ("prioritise client-to-invoice", [PRD] §15). Placed after the principles so the visitor knows what to look for. |

### S06 Built for the details
| Field | Detail |
|---|---|
| Purpose | Show the qualities that set FlowDesk apart without repeating the lifecycle. |
| Question | "Will it hold up in the messy reality of client work?" |
| Message | Clear numbers, a full proposal version history and professional sharing. |
| Proposed headline | **"The details that keep the business side honest."** |
| Content | 1. Eyebrow "Built for the details" · 2. H2 · 3. Short description · 4. Four bento cards: **A** See what needs you today (PV-08) · **B** Fixed-price or hourly (PV-09) · **C** Every proposal version, on record (PV-10, [Decision] RF-03) · **D** Clients see only what you share (PV-11) |
| Composition | Asymmetric 2 × 2 bento (wide/narrow, then narrow/wide), [Ref] §6. In each card the visual leads and the copy sits at the bottom. Fragments bleed off card edges where appropriate. One card can use the accent tint as the "good outcome" card (decided in the visual phase). |
| Visual | PV-08 to PV-11. |
| CTA | None inside the cards (Hirely's in-card button was CTA overload, [Ref] §6). |
| ← / → | S05 / S07: after the strengths, the honest limits. |
| Reference → adaptation | [Ref] §6, B3. Each card pairs one claim with one matching vignette. No "Pay now", no compliance claims ([Ref] X7, X9). |
| Mobile priority | Single column in the order A → B → C → D. Fragments are recomposed at a larger relative scale ([Ref] §8.4) so their text stays legible. |
| Why here | Answers "the flow looks good, but can I trust it?" before scope and FAQ. |

### S07 What's included
| Field | Detail |
|---|---|
| Purpose | Sum up everything the first release gives a freelancer, then set expectations about planned features and what isn't included, briefly. ([Decision] RF-04) |
| Question | "What exactly will I get?" |
| Message | Everything from enquiry to invoice is in the first release. A few things are planned, and a few aren't included. |
| Proposed headline | **"Everything from enquiry to invoice, in the first release."** |
| Content | 1. Eyebrow "What's included" · 2. H2 · 3. One-line description · 4. **Primary: 8 first-release capabilities**, each a short name + one-line benefit · 5. **Secondary: "Planned"**, a short list of 3 (contracts, expanded reporting, team collaboration) · 6. **Tertiary: "Not included"**, a single compact line of 3 items (payment processing · accounting, tax or payroll · native mobile apps) ([Decision] D-06) |
| Composition | Centred title block. The **capabilities form a 4 × 2 grid of small tiles** (an icon or tick, a name and one line), which dominates the section. Below it, a narrower row splits into "Planned" (left) and "Not included" (right) at a visibly smaller scale. Both must keep readable contrast. Value takes about 75 % of the section's area and limitations about 25 %. |
| Visual | None. **Planned features are never shown as UI** (no screens exist, and showing them would imply availability). |
| CTA | None. |
| ← / → | S06 / S08: specific scope, then common questions. |
| Reference → adaptation | No Hirely equivalent. This is the "honesty as a design feature" insight ([Ref] §12.4) and the "what it is / isn't" recommendation (PRODUCT_CONTEXT §6.4). |
| Mobile priority | Capabilities in a 2-column grid of tiles (or 1 column at the narrowest width), then Planned, then the Not included line. Nothing collapsed. |
| Why here | Recaps the value just before the FAQ and conversion, and settles the PRD §15 risk (financial wording could imply processing) without turning the section into a list of limitations. |

### S08 FAQ
| Field | Detail |
|---|---|
| Purpose | Resolve the remaining objections in the visitor's own words. |
| Question | "What about pricing, launch, payments, my phone, my team, my data?" |
| Message | Straight answers, including "not announced yet". |
| Proposed headline | **"Questions, answered."** |
| Content | Left: H2 + one line + "Join the waitlist" button. Right: 9 accordion items (see WEBSITE_COPY.md §S08). |
| Composition | Two columns: heading block left, accordion right ([Ref] §8, A9). The heading block can stay sticky so the left column isn't empty. |
| Visual | None. |
| CTA | "Join the waitlist" button in the left column. |
| ← / → | S07 / S09: with no questions left, the visitor reaches the ask. |
| Reference → adaptation | [Ref] §8, A9, B10. A true accordion: each item toggles on its own and several can be open (Hirely used single-open tabs). Proper button/region semantics. No integration or security claims. |
| Mobile priority | Heading block, then accordion. Questions ordered by objection weight: availability first, then payments, pricing, audience. |
| Why here | Objection handling immediately before the conversion ([Ref] §10.2). |

### S09 Early-access waitlist
| Field | Detail |
|---|---|
| Purpose | Convert. |
| Question | "OK, how do I get in, and what am I agreeing to?" |
| Message | Join with just an email. Restate M1 one last time. |
| Proposed headline | **"Bring the business side of your work together."** |
| Content | 1. Eyebrow "Early access" · 2. Display headline · 3. One-line value restatement + pre-launch status · 4. Email-only form (visible label, button), the same component as S01 · 5. Reserved privacy microline ([Decision] D-03) · 6. On-screen success state in place ([Decision] D-02) |
| Composition | Contained, rounded, accent-coloured closing block ([Ref] §9, A8, B7) with the form inline (field + button side by side on desktop). |
| Visual | Atmospheric background only. No product UI, so the form is the focus. |
| CTA | The form. |
| ← / → | S08 / S10 |
| Reference → adaptation | [Ref] §9, B7. The trial button becomes the real form. No newsletter competes with it. |
| Mobile priority | Headline → one line → field → full-width button → privacy line. The block keeps generous padding but a smaller radius. |
| Why here | The loudest block, placed last ([Ref] §9). |

### S10 Footer
| Field | Detail |
|---|---|
| Purpose | Closure, secondary navigation, legal and integrity notes. |
| Question | "Who's behind this, and where's the small print?" |
| Message | Calm restatement: what FlowDesk is, and a clear disclosure that it is a fictional product design concept with illustrative screens. |
| Content | Brand block (logo + one-line description) · Link columns: *Product* (How it works, Features, What's included, FAQ) · *Early access* (Join the waitlist) · *Legal* (Privacy notice: a reserved placeholder) · Bottom row: **concept disclosure** "FlowDesk is a fictional product design concept. Product screens are illustrative and use fictional data." ([Decision] D-05). No © line naming a legal entity, no contact address, no social links ([Decision] D-07). |
| Composition | Brand left, link columns right ([Ref] §10). A hairline above the bottom row. |
| Visual | None. |
| CTA | A text link to `#waitlist` only (no second form, no newsletter, [Ref] B9). |
| ← / → | S09 / — |
| Reference → adaptation | [Ref] §10, B9. Template utility pages, vendor credit and newsletter are removed. Social links and a contact address are deliberately left out ([Decision] D-07). |
| Mobile priority | Brand block, then columns stacked (or 2-up), then the bottom row. |

---

## 5. Product visualization strategy (summary)

Full inventory: [PRODUCT_VISUALS.md](PRODUCT_VISUALS.md).

| Principle | Detail |
|---|---|
| **Breadth → step → detail** | PV-01 (breadth, S02) → PV-03 to PV-07 (one step each, S05) → PV-08 to PV-11 (one quality each, S06). This mirrors Hirely's breadth → depth → outcome ([Ref] §8.1). |
| **One fictional story** | A single fictional freelancer and a recurring fictional client run through all S05 fragments, so the "connected" claim can be seen. Other fictional clients fill out the dashboard. |
| **One-to-one captions** | Each fragment's headline names exactly what the fragment shows ([Ref] §8.5 lesson). |
| **Only P0 features as UI** | Only first-release features appear as UI. Contracts, expanded reporting and team features never appear as working screens. Non-goals (payment buttons, bank sync, AI, integrations) never appear at all. |
| **Visibly illustrative** | A caption on PV-01 and a footer note ([PRD] §12: conceptual screenshots must not be presented as a live product). |
| **Built for mobile** | Each visual has a defined mobile treatment (a crop, a recomposition or a simplified layer), never a shrunken desktop image ([Ref] insight 5). |
| **Vector, not raster** | Built as editable UI components in Figma so each breakpoint gets its own crop ([Ref] §8.6). |

---

## 6. Conversion strategy

### 6.1 CTA placement
| # | Location | Form | Label | Target |
|---|---|---|---|---|
This is the **canonical inventory**. WEBSITE_COPY.md mirrors it exactly ([Decision] RF-05).

| # | Location | Type | Label | Target |
|---|---|---|---|---|
| 1 | S00 Nav (persistent) | Button | Join the waitlist | `#waitlist` |
| 2 | S01 Hero | **Form** (shared component) | Join the waitlist | Submits in place |
| 3 | S05 sticky column | Button | Join the waitlist | `#waitlist` |
| 4 | S08 FAQ left column | Button | Join the waitlist | `#waitlist` |
| 5 | S09 Final block | **Form** (shared component) | Join the waitlist | Submits in place |
| 6 | S10 Footer | Text link | Join the waitlist | `#waitlist` |

**Total: 6 waitlist entry points made up of 2 forms, 3 buttons and 1 footer text link, all labelled "Join the waitlist".** There are no other CTAs. The nav's anchor links ("How it works", "Features", "What's included", "FAQ") are navigation, not CTAs. That's fewer than Hirely's 8 conversion buttons, but the nav button keeps the waitlist one click away at all times. [Recommendation]

### 6.2 Consistency rules
- **One label:** "Join the waitlist". Never "Sign up", "Get started", "Try", "Start free" or "Book a demo". [PRD] §12 · [Ref] X4
- **One form component:** same field, label, button, validation, privacy line and success message in S01 and S09.
- **One style for the primary action:** the accent style is used only for "Join the waitlist" (mirrors [Ref] §2.4 "saturation means action"; the accent hue is decided later).
- Buttons that jump to `#waitlist` move focus to the email field on arrival.
- Submitting in one form marks the visitor as joined in both instances (the other form shows the success state, or the anchors stop leading to a form). [Recommendation]

### 6.3 Waitlist form requirements
| Requirement | Detail | Source |
|---|---|---|
| Fields | **Email only.** No name, role or company. | [Approved] AC-10 |
| Label | Visible label "Email address" (not placeholder-only). | [PRD] §11 WCAG |
| Validation | Format check on submit (and on blur after the first error). Clear inline error text tied to the field. | [PRD] §11 |
| States | Default · focus · invalid · submitting · success · error (couldn't submit) · already on the list (**[Gap]** behaviour undefined). | [PRD] §11 states |
| Privacy | **Reserved space**: a microline beside or under the button with a "Privacy notice" link placeholder. No policy text is invented, and the forms are design artefacts that collect no real data. | [PRD] §12 · [Decision] D-03 |
| Consent | No checkbox (email only, AC-10). Space for a consent line can be reserved in the component in case it's ever needed. | [Approved] AC-10 · [Decision] D-03 |
| Success | **An on-screen confirmation only.** No promises about emails, invites or timing. | [Decision] D-02 |
| Accessibility | Errors and success announced to assistive technology; the button is disabled only *while* submitting; focus is managed on success. | [PRD] §11 |

### 6.4 Navigation behaviour
- Fixed bar. It turns solid after the hero, with a subtle separator.
- Anchor links scroll smoothly (instant under reduced motion) and account for the fixed bar's height.
- The current section is highlighted in the nav (scroll-spy).
- Mobile: logo + compact "Join the waitlist" + menu button. The menu panel lists the four anchors and closes on selection.

### 6.5 Internal anchors
`#top` (S01) · `#how-it-works` (S05) · `#features` (S06) · `#scope` (S07) · `#faq` (S08) · `#waitlist` (S09)

### 6.6 How the page handles objections
| Objection | Where it's answered |
|---|---|
| "Is it available?" | S01 badge + microline, S02 caption, S09, FAQ 2 |
| "Will it take payments / move money?" | S05 step 5 (one clause), S07 "Not included", FAQ 2 |
| "Is it accounting software?" | S07 "Not included", FAQ 5 |
| "What does it cost?" | FAQ 3 (not announced) |
| "Is it for teams/agencies?" | S02 audience line, S07 planned, FAQ 1, FAQ 7 |
| "Another tool to learn?" | S04 (fewer tools, not more) and S05 (familiar steps) |
| "Phone?" | FAQ 6 (responsive web, no native apps) |
| "Integrations?" | FAQ 8 (not in the first release, plus data export) |
| "What happens to my email?" | Reserved privacy microline + FAQ 9 (D-02, D-03) |

### 6.7 How the final CTA reinforces the value proposition
S09's headline restates the M1 benefit in the visitor's terms ("bring the business side together") rather than asking them to "sign up". The supporting line repeats the pre-launch status and the email-only promise, so the last thing the visitor reads before acting is both *the value* and *the low commitment*.

---

## 7. Responsive information architecture

No pixel values here. Breakpoint values are set in the design-system phase.

### 7.1 Per-section behaviour
| Section | Desktop | Tablet | Mobile |
|---|---|---|---|
| S00 | Full link group + CTA | Links collapse into the menu; CTA stays | Logo + compact CTA + menu |
| S01 | Centred; inline form field + button side by side | Same, narrower | Stacked: field above a full-width button. H1 stays clearly larger than H2. |
| S02 | PV-01 full dashboard, overlapping the hero | PV-01 cropped to the main content area (sidebar trimmed) | **PV-01m**: 2–3 readable cards. Caption kept. |
| S03 | Large statement, line fill | Same | Same, each sentence on its own line(s); fill optional |
| S04 | 3 columns | 3 columns if readable, otherwise stack | Stacked |
| S05 | Sticky two columns, stacking cards | Sticky two columns if each fragment stays legible; otherwise the mobile pattern | **Non-sticky** sequence of 5 steps (title → text → fragment) |
| S06 | Asymmetric 2 × 2 bento | 2 × 2 equal | Single column, A → D |
| S07 | 3 columns | 3 columns or 1 + 2 | Stacked lists |
| S08 | Two columns (sticky heading) | Stacked | Stacked |
| S09 | Form inline in the block | Same | Stacked form |
| S10 | Brand left, columns right | Brand on top, columns below | Stacked |

### 7.2 Content priorities on mobile
| Must stay visible | Can be simplified | Reordered | Needs a mobile-specific composition |
|---|---|---|---|
| H1, sub-copy, waitlist form, pre-launch status, "illustrative" caption, every step title and description in S05, the payment-tracking clarification, all S07 lists, all FAQ questions, privacy line | S02 audience marquee (static text) · S03 scroll fill (static) · S06 card descriptions (one sentence) · decorative atmosphere | S05: text precedes each fragment (on desktop, text is to the left) · S08: heading above the accordion | PV-01m · PV-03 to PV-07 (portrait crops) · PV-08 to PV-11 (recomposed, larger UI scale) |

### 7.3 Readability and accessibility risks to design against
1. **Unreadable product UI.** Fragment text must stay readable at the mobile scale; otherwise recompose ([Ref] §8.4).
2. **Scroll-linked effects.** The sticky stack and the statement fill need reduced-motion fallbacks, and their static state must look intentional ([Ref] §4 weakness).
3. **Contrast.** Muted text, the unfilled statement, the "Planned" list and the "Not included" line and text on the accent all need AA contrast ([Ref] B12).
4. **Long scroll track.** S05 can trap keyboard and screen-reader users, so include skip links and make sure the step list is real content, not only visual.
5. **Mobile heading collapse.** Keep a visible step between H1 and H2 ([Ref] B13).
6. **Form error handling.** Errors must be visible, tied to the field and announced.
7. **Product images.** Each PV needs a text alternative that states the point, not a pixel description (drafts in PRODUCT_VISUALS.md).
8. **Fixed nav covering anchor targets.** Offset the anchor scroll.

---

## 8. Low-fidelity structural wireframe

### 8.1 Page flow (Mermaid)
```mermaid
flowchart TD
    N["S00 Navigation<br/>Logo · How it works · Features · What's included · FAQ · [Join the waitlist]"]
    H["S01 Hero ▲ atmosphere<br/>Badge · H1 · Sub · [email][Join the waitlist] · one microline"]
    P["S02 Product preview<br/>PV-01 dashboard (rises into hero) · 'Illustrative concept' caption · audience line"]
    PR["S03 Problem ▲ atmosphere<br/>Large statement (scroll fill)"]
    C["S04 Connected approach<br/>H2 · 3 principles"]
    HW["S05 How it works #how-it-works<br/>Sticky list 1–5 + [Join] | stacked cards PV-03 → PV-07"]
    D["S06 Built for the details #features<br/>Bento A–D · PV-08 → PV-11"]
    S["S07 What's included #scope<br/>8 capability tiles · Planned (3) · Not included (1 line)"]
    F["S08 FAQ #faq<br/>Heading + [Join] | 9 questions"]
    W["S09 Waitlist #waitlist ▲ atmosphere<br/>Display headline · [email][Join the waitlist] · privacy line"]
    FT["S10 Footer<br/>Brand · links · Privacy placeholder · concept disclosure · [Join the waitlist] link"]
    N --> H --> P --> PR --> C --> HW --> D --> S --> F --> W --> FT
    N -. button .-> W
    HW -. button .-> W
    FT -. link .-> W
    F -. button .-> W
```

### 8.2 Desktop wireframe (text)
```
┌──────────────────────────────────────────────────────────────────────────┐
│ S00 [FlowDesk]   How it works  Features  What's included  FAQ  [Join ▸]  │ fixed
├──────────────────────────────────────────────────────────────────────────┤
│ S01 HERO                  ░░ atmosphere ░░                               │
│                 ( Early access · Built for independent freelancers )     │
│                       FROM FIRST ENQUIRY                                  │ display
│                       TO FINAL INVOICE.                                   │
│               Sub-copy: modules + benefit (2–3 lines)                     │
│               [ Email address        ][ Join the waitlist ]               │ form
│               In development · no launch date yet · Privacy notice        │ microline
│   ┌──────────────────────────────────────────────────────────────┐       │
├───│ S02  PV-01  CONCEPTUAL DASHBOARD  (overlaps hero)            │───────┤
│   │ sidebar │ attention cards │ deadlines │ outstanding │ activity│       │
│   └──────────────── fades out ───────────────────────────────────┘       │
│        Illustrative concept · fictional data                             │
│        Made for designers · developers · writers · consultants …         │ quiet
├──────────────────────────────────────────────────────────────────────────┤
│ S03 PROBLEM               ░░ atmosphere band ░░                          │
│   The problem                                                            │
│   "A proposal in one doc. Hours in a spreadsheet.                        │ statement
│    Invoices in another app. And the only thing connecting them is you."  │ (fills)
├──────────────────────────────────────────────────────────────────────────┤
│ S04 CONNECTED APPROACH          The connected way                        │
│                ENTER IT ONCE. USE IT ALL THE WAY THROUGH.                │ H2
│    (icon) One record     (icon) Details carry     (icon) See what's      │
│           per client            forward                  due and owed    │
├──────────────────────────────────────────────────────────────────────────┤
│ S05 HOW IT WORKS #how-it-works                                           │
│ ┌ sticky ───────────────────┐   ┌ stacked sticky cards ───────────────┐  │
│ │ How it works              │   │ ┌─────────────────────────────────┐ │  │
│ │ ONE THREAD, FROM          │   │ │ PV-07 Invoice + payment record   │ │  │
│ │ ENQUIRY TO PAID.          │   │ │ ┌──────────────────────────────┐ │ │  │
│ │ description               │   │ │ │ PV-06 Timer + entries       │ │ │  │
│ │ [Join the waitlist]       │   │ │ │ (cards 1–5 stack as you     │ │ │  │
│ │ ▣ 1 Capture the enquiry   │   │ │ │  scroll)                    │ │ │  │
│ │ ▢ 2 Send a proposal …     │   │ │ └──────────────────────────────┘ │ │  │
│ │ ▢ 3 Turn it into a project│   │ └─────────────────────────────────┘ │  │
│ │ ▢ 4 Track your time       │   └─────────────────────────────────────┘  │
│ │ ▢ 5 Invoice, then record… │         ↕ long scroll track               │
│ └───────────────────────────┘                                            │
├──────────────────────────────────────────────────────────────────────────┤
│ S06 BUILT FOR THE DETAILS #features                                      │
│                 THE DETAILS THAT KEEP THE BUSINESS SIDE HONEST.          │
│   ┌──────────── wide ────────────┐ ┌──── narrow ─────┐                   │
│   │ PV-08 attention   (bleeds)   │ │ PV-09 fixed /   │                   │
│   │ A See what needs you today   │ │ hourly  B …     │                   │
│   └──────────────────────────────┘ └─────────────────┘                   │
│   ┌──── narrow ─────┐ ┌──────────── wide ────────────┐                   │
│   │ PV-10 proposal  │ │ PV-11 client shared view      │                   │
│   │ history C …     │ │ D Clients see only what …     │                   │
│   └─────────────────┘ └──────────────────────────────┘                   │
├──────────────────────────────────────────────────────────────────────────┤
│ S07 WHAT'S INCLUDED #scope                                               │
│        EVERYTHING FROM ENQUIRY TO INVOICE, IN THE FIRST RELEASE.         │
│   ┌ tile ─────┐ ┌ tile ─────┐ ┌ tile ─────┐ ┌ tile ─────┐                 │
│   │✓ Clients  │ │✓ Proposals│ │✓ Projects │ │✓ Time     │  8 capability   │
│   └───────────┘ └───────────┘ └───────────┘ └───────────┘  tiles (4 × 2)  │
│   ┌ tile ─────┐ ┌ tile ─────┐ ┌ tile ─────┐ ┌ tile ─────┐                 │
│   │✓ Invoices │ │✓ Payments │ │✓ Dashboard│ │✓ Settings │                 │
│   └───────────┘ └───────────┘ └───────────┘ └───────────┘                 │
│   ◷ Planned: contracts · expanded reporting · team   │ Not included: …    │ smaller
├──────────────────────────────────────────────────────────────────────────┤
│ S08 FAQ #faq                                                             │
│   QUESTIONS, ANSWERED.          │ ▸ Is FlowDesk available now?           │
│   one line                      │ ▸ Does FlowDesk process payments?      │
│   [Join the waitlist]  (sticky) │ ▸ … 9 items                            │
├──────────────────────────────────────────────────────────────────────────┤
│ S09 WAITLIST #waitlist  ╭───────── accent block, rounded ─────────╮       │
│                         │ Early access                            │       │
│                         │ BRING THE BUSINESS SIDE OF YOUR         │       │
│                         │ WORK TOGETHER.                          │       │
│                         │ one line                                │       │
│                         │ [ Email address ][ Join the waitlist ]  │       │
│                         │ privacy line                            │       │
│                         ╰─────────────────────────────────────────╯       │
├──────────────────────────────────────────────────────────────────────────┤
│ S10 FOOTER  [FlowDesk] one-liner          │ Product │ Early access │ Legal│
│ FlowDesk is a fictional product design concept. Screens are illustrative.│
└──────────────────────────────────────────────────────────────────────────┘
```

### 8.3 Mobile wireframe (text)
```
┌──────────────────────────┐
│ [FD]      [Join ▸]  [≡]  │ S00
├──────────────────────────┤
│ ( Early access · … )     │ S01
│ FROM FIRST               │
│ ENQUIRY TO               │
│ FINAL INVOICE.           │
│ sub-copy                 │
│ [ Email address        ] │
│ [  Join the waitlist   ] │
│ status · privacy notice  │
├──────────────────────────┤
│ PV-01m  2–3 cards        │ S02
│ caption · audience line  │
├──────────────────────────┤
│ The problem              │ S03
│ "A proposal in one doc.  │
│  Hours in a spreadsheet. │
│  …connecting them is you"│
├──────────────────────────┤
│ H2 + 3 stacked principles│ S04
├──────────────────────────┤
│ How it works / H2 / text │ S05
│ 1 Capture the enquiry    │
│   text · [PV-03m]        │
│ 2 Send a proposal …      │
│   text · [PV-04m]        │
│ … 3, 4, 5                │
│ [ Join the waitlist ]    │
├──────────────────────────┤
│ H2 · cards A, B, C, D    │ S06
├──────────────────────────┤
│ ✓ 8 capability tiles     │ S07
│   (2 columns)            │
│ ◷ Planned (3)            │
│ Not included (1 line)    │
├──────────────────────────┤
│ H2 · [Join] · 9 items    │ S08
├──────────────────────────┤
│ ╭ accent block ────────╮ │ S09
│ │ headline · line      │ │
│ │ [ Email address    ] │ │
│ │ [ Join the waitlist ]│ │
│ │ privacy line         │ │
│ ╰──────────────────────╯ │
├──────────────────────────┤
│ brand · links · notes    │ S10
└──────────────────────────┘
```

---

## 9. Page length and rhythm check

- **[Estimate]** At desktop scale, the page should come out roughly comparable to Hirely's (≈ 8,400 px). S05's five-card scroll track is the longest part; keep each step's scroll distance short so the stack doesn't drag (to be tuned in prototyping).
- No two neighbouring sections use the same composition pattern:
  centred → product → band → centred row → split sticky → bento → 3-column → split → block.
- The payment-tracking clarification appears **3 times, each in a different form** ([Decision] RF-01): a clause in S05 step 5, an item in S07 "Not included", and the full answer in FAQ 2. No product visual carries a disclaimer note. All other messages appear once in full.

---

## 10. Quality checklist

| Requirement | Status |
|---|---|
| Every section has a stated purpose and question | ✓ §4 |
| Narrative coherent from hero to footer | ✓ §2 |
| Claims traceable to PRD/AC | ✓ §1.6, WEBSITE_COPY.md source column |
| One conversion, consistently labelled | ✓ §6 |
| P1 shown only as planned; non-goals never implied | ✓ S05 step 2 note, S07 |
| No fabricated proof | ✓ No testimonials, logos, stats, ratings |
| Pre-launch never contradicted | ✓ No sign-up/trial/pricing language |
| Payment processing never implied | ✓ No "Pay now" (PV rules) |
| Mobile hierarchy considered per section | ✓ §4, §7 |
| Reference used for principles, not assets | ✓ [Ref] mappings only |

---

## 11. Assumptions made in this phase
| # | Assumption | Tag |
|---|---|---|
| AS-01 | The homepage is a single page with anchor navigation. No other public pages except a privacy notice. | [Recommendation] (PRD §12 allows other pages but doesn't require them) |
| AS-02 | The workspace currency shown in fictional data is USD throughout (FR-10 single-currency rule). This doesn't imply a launch region. | [Decision] D-04 |
| AS-03 | "Small studio" is used as friendlier language for "small creative agency". | [Recommendation] |
| AS-04 | The client accepting a proposal via a shared link is shown as a simple "Accept" action. The exact mechanism is G-06. | [Interpretation] |
| AS-05 | The proposal-to-project conversion shows only client, scope and pricing carrying over. Field-level mapping is open. | [Approved] AC-06 · [Gap] |
| AS-06 | MVP non-goals are described as "Not included", without promising or ruling out the future. | [Decision] D-06 |

---

## 12. Open questions and unresolved requirements

**Resolved at the Phase 3 review** (see §0): OQ-01 → D-01 · OQ-02 → D-02 · OQ-03 → D-03 · OQ-04 → D-04 · OQ-05 → D-05 · OQ-07 → D-07 · OQ-09 → D-06.

**Still open:**
| ID | Question | Why it matters | Handling until decided |
|---|---|---|---|
| **OQ-06** | Does the page need a "planned" visual treatment (e.g. a tag), and may "Planned" items show an approximate order? | P1 framing | Text-only "Planned" list, no dates or order |
| **OQ-08** | The brand name and tagline lockup (S00/S10) | Identity phase | Wordmark placeholder "FlowDesk"; explored in VISUAL_STRATEGY.md |
| **OQ-10** | Is it acceptable to show the "Accept" action on the client's shared proposal view and an "Overdue" invoice state, given G-06 and G-07 aren't specified? | PV-04, PV-08, PV-11 accuracy | Show states only (FR-05 and FR-08 list them); don't depict automation |
| **OQ-11** | "Already on the waitlist" behaviour | Form states | Treat it like success (don't reveal whether an email is registered) |
