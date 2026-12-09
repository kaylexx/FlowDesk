# FlowDesk Marketing Homepage: Product Visual Inventory

**Phase:** 3. Website information architecture and content strategy.
**Date:** 2026-12-07
**Status:** Approved 2026-12-07, revised for decisions D-04 (USD, US-style dates), D-05 (illustrative labelling), RF-01 and RF-03. **These are not interface designs.** Layout, styling and visual treatment are decided in later phases.
**Phase 9.3 (2026-12-09):** the product visuals were consolidated with no visual change. Every illustrative control is classified as non-interactive (COMPONENT_SPECIFICATION.md §F). The Fernhill date correction (DC-01) and the "Next up" label (DC-03) are applied.
**Phase 9.6 (2026-12-09, pending approval):** the accessibility treatment of every visual is in [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md) §9. Each visual is one image unit with one accessible name (the alt text below); internal text and fictional controls are not exposed; mobile and desktop variants share the alt text. A Figma scan of all 20 PV components found every text segment ≥ 4.90:1. The content and data are unchanged.

**Phase 9.4 (approved 2026-12-09):** responsive and narrow-mobile rules for every visual are in [RESPONSIVE_SPECIFICATION.md](RESPONSIVE_SPECIFICATION.md) §10–11 (summary in §7 below). Content and data are unchanged.
**Related:** [WEBSITE_IA.md](WEBSITE_IA.md) (section IDs S00–S10) · [WEBSITE_COPY.md](WEBSITE_COPY.md) · [PRD.md](PRD.md) · [PRODUCT_CONTEXT.md](PRODUCT_CONTEXT.md)

## 1. Global rules for every product visual

| # | Rule | Source |
|---|---|---|
| R1 | **Fictional data only.** People, businesses and amounts are invented. Email addresses use the reserved `.example` domain. No real brands, logos or products appear anywhere, not even as "tools". | PRD §11, §12 |
| R2 | **Visibly illustrative.** PV-01 carries the caption "Illustrative concept. All data shown is fictional." The footer repeats it. No visual is framed as a real screenshot (no fake browser chrome with a real-looking URL). | PRD §12 |
| R3 | **P0 only as UI.** No screens, menu items or buttons for contracts, expanded reports, team management, integrations, payment processing, bank sync, AI or mobile apps. | PRD §5, §14 · AC-03, AC-05 |
| R4 | **Exact PRD status vocabulary** (sentence case). Client: lead · active · inactive. Project: planned · active · on hold · completed · archived. Task: to do · in progress · done. Proposal: draft · shared · accepted · declined · expired. Invoice: draft · issued · partially paid · paid · overdue · void. | FR-03 to FR-05, FR-08 |
| R5 | **Payments are recorded, never taken.** Allowed action labels: "Record payment", "Payment recorded". Never "Pay", "Pay now", "Collect", "Request payment", "Charge" or card brands. | AC-07, FR-09 · [Ref] X9 |
| R6 | **One currency: USD ($)** throughout (workspace default). This doesn't establish a launch region. | FR-10 · D-04 |
| R7 | **Numbers reconcile.** Every total shown must equal the sum of its visible or specified parts, across all visuals (see §3). | FR-02 acceptance |
| R8 | **Single-user workspace.** One owner (avatar initials "JA"). No team avatars, no "assigned to" other people, no member counts. Task assignee, if shown, is the owner. | AC-03 · G-02 |
| R9 | **Unambiguous English dates, month first.** Compact UI form "Mar 18"; full form "Mar 18, 2026" only where a year is natural (none currently needed). 12-hour times ("10:42 AM"). No weekdays. "Today" is Mar 18 in all visuals. | AC-11 · D-04 |
| R10 | **No upsell, plan, trial or billing-plan UI** (no "Upgrade", no plan badge). | AC-08 · [Ref] X5 |
| R11 | **Built as editable vector UI** in Figma, with separate desktop and mobile compositions. | [Ref] §8.6 |
| R12 | **Readable on mobile.** UI text inside a fragment must stay legible at the mobile display size; otherwise recompose, crop or simplify. Never shrink the desktop composition. | [Ref] §8.4, insight 5 |
| R13 | **Alt text states the point,** starts with "Illustrative", and repeats any key figure. | PRD §11 |
| R14 | **Navigation inside the app frame** (when visible): Dashboard · Clients · Projects · Proposals · Time · Invoices · Settings. No Reports, Contracts or Team items. | PRD §9 minus P1 · AC-05 |

---

## 2. Fictional dataset (the shared source of truth for all visuals)

**Workspace owner:** Jules Arden · business name **Arden Design** · avatar initials **JA** · default currency **USD ($)** · "today" = **Mar 18**.

### 2.1 Clients
| Client | Contact | Status | Role in the story |
|---|---|---|---|
| **Fernhill Bakery** | Priya Nair, Owner · priya@fernhill.example | active (was lead) | **The thread client** in S05 (PV-03 → PV-07) |
| Halden & Co. | Tomás Reyes · tomas@halden.example | active | Fixed-price contrast (PV-09) |
| Mosswood Books | Elif Demir · elif@mosswood.example | active | Overdue invoice |
| Tessellate Labs | Sam Okoro · sam@tessellate.example | active | Completed project, final invoice issued |
| Brightwater Physio | Dana Whitlock · dana@brightwater.example | lead | Shared proposal (PV-11) |

### 2.2 Projects
| Project | Client | Billing model | Status | Due |
|---|---|---|---|---|
| Website redesign | Fernhill Bakery | Hourly · $80/h · est. 60 h | active | Apr 15 |
| Brand identity | Halden & Co. | Fixed price · $3,500 | active | Apr 4 |
| Catalogue redesign | Mosswood Books | Hourly · $80/h | active | Mar 25 |
| Product launch site | Tessellate Labs | Fixed price · $5,640 | completed | — |

**Active projects = 3.**

### 2.3 Upcoming deadlines (tasks)
| Task | Project | Due |
|---|---|---|
| Homepage design review | Fernhill Bakery · Website redesign | Mar 20 |
| Logo concepts | Halden & Co. · Brand identity | Mar 21 |
| Final print files | Mosswood Books · Catalogue redesign | Mar 25 |

### 2.4 Proposals
| No. | Client | Title | Status | Version | Key dates | Total |
|---|---|---|---|---|---|---|
| **P-0014** | Fernhill Bakery | Website redesign | **accepted** | v2 | v1 shared Feb 27 · v2 shared Mar 1 (timeline changed) · **accepted Mar 3, 10:42 AM** by Priya Nair | **$4,800** (60 h × $80) |
| P-0016 | Brightwater Physio | Booking site refresh | shared | v1 | shared Mar 17 · valid until Mar 31 | $2,880 (36 h × $80) |

P-0014 line items: Discovery & sitemap, 10 h × $80 = $800 · Page design (homepage + 5 pages), 30 h × $80 = $2,400 · Build & launch support, 20 h × $80 = $1,600 · **Total $4,800**. Valid until Mar 14. Timeline Mar 3 to Apr 15.

### 2.5 Time entries (Fernhill Bakery · Website redesign)
| Date | Task | Description | Duration | Billable | Billing status |
|---|---|---|---|---|---|
| Mar 4–7 | Discovery & sitemap | Workshop, sitemap draft | 10 h 00 m | ✓ | Billed · INV-0027 |
| Mar 8–13 | Homepage design | Homepage and menu page designs | 20 h 00 m | ✓ | Billed · INV-0027 |
| Mar 14 | — | Discovery call notes tidy-up | 0 h 45 m | ✗ | — |
| Mar 17 | Homepage design | Revisions after feedback | 3 h 00 m | ✓ | Not yet billed |
| Mar 18 (today) | Homepage design | **Timer running · 1:24:10** | — | ✓ | Not yet billed |

### 2.6 Invoices
| No. | Client | Issued | Due | Total | Recorded payments | Balance | Status |
|---|---|---|---|---|---|---|---|
| **INV-0027** | Fernhill Bakery | Mar 14 | Mar 28 | $2,400 (30 h × $80) | $1,200 on Mar 18 · ref "Bank transfer" | **$1,200** | **partially paid** |
| INV-0026 | Tessellate Labs | Mar 16 | Mar 30 | $2,540 | — | $2,540 | issued |
| INV-0025 | Halden & Co. | Mar 7 | Mar 21 | $1,750 (deposit line, 50 %) | — | $1,750 | issued |
| INV-0024 | Mosswood Books | Feb 16 | Mar 2 | $960 (12 h × $80) | — | $960 | **overdue** |
| INV-0023 | Tessellate Labs | Feb 20 | Mar 6 | $3,100 | $3,100 on Mar 6 | $0 | paid |

**Outstanding total = $1,200 + $2,540 + $1,750 + $960 = $6,450 across 4 invoices (1 overdue).**
**Payments recorded in March = $3,100 (Mar 6) + $1,200 (Mar 18) = $4,300.**
Tessellate check: $3,100 + $2,540 = $5,640 = the project's fixed price ✓.

> INV-0025's "deposit line" is a fixed-price line item labelled "Brand identity: 50 % deposit". The PRD supports fixed-price line items but doesn't define deposits or milestones (G-10). This is just one line item, not a deposit feature. If that is too close to G-10, relabel it "Brand identity: stage 1".

### 2.7 Recent activity (newest first)
1. Payment of $1,200 recorded · INV-0027 · Fernhill Bakery · today
2. Proposal P-0016 shared · Brightwater Physio · Mar 17
3. Invoice INV-0026 issued · Tessellate Labs · Mar 16
4. Brightwater Physio added as a lead · Mar 15
5. Invoice INV-0027 issued · Fernhill Bakery · Mar 14

---

## 3. Visual inventory overview

| ID | Name | Section | Capability | PRD | Format |
|---|---|---|---|---|---|
| PV-01 | Dashboard overview | S02 | Consolidated view | FR-02 · AC-04 | Full dashboard (framed, faded base) |
| PV-01m | Dashboard, mobile composition | S02 (mobile) | Same | FR-02 | 2–3 stacked cards |
| PV-02 | Fragmented admin collage *(optional)* | S03 | Problem illustration | PRD §2 | Abstract layered generic documents |
| PV-03 | New client lead | S05 step 1 | Client record | FR-03 | Single card |
| PV-04 | Proposal accepted | S05 step 2 | Proposal + acceptance + versioning | FR-05 | Layered (document + event card) |
| PV-05 | Proposal → project | S05 step 3 | Conversion + tasks | AC-06 · FR-04 | Layered (conversion panel over board) |
| PV-06 | Timer and entries | S05 step 4 | Time tracking | FR-07 | Cropped interface + floating timer |
| PV-07 | Invoice with recorded payment | S05 step 5 | Invoicing + payment record + balance | FR-08 · FR-09 | Layered (invoice + payment panel) |
| PV-08 | What needs attention | S06 A | Dashboard visibility | FR-02 | Cropped, edge-bleed |
| PV-09 | Fixed-price or hourly | S06 B | Billing models + billed time | PRD §5 · FR-04 · FR-07 · FR-08 | Two small cards + list |
| PV-10 | Proposal version history | S06 C | Integrity / audit | FR-05 · FR-08 · FR-09 · §11 | Single card (timeline) |
| PV-11 | Client's shared view | S06 D | Scoped sharing | PRD §6 · FR-05 | Layered (shared view + "private link" chip) |

**Not included on purpose:** contract screens (P1), reports (P1), team settings (P1), the onboarding flow (not a marketing priority), the settings screen (low persuasion value; mentioned in S07 text only), and empty, loading or error states (product-design work, not marketing).

---

## 4. Visual specifications

### PV-01: Dashboard overview
| Field | Specification |
|---|---|
| Section | S02 (rises out of the S01 hero) |
| Capability | Consolidated view of active projects, upcoming deadlines, outstanding invoices, recorded payments and recent activity, with create shortcuts. **[PRD] FR-02** · basic dashboard reporting **[Approved] AC-04** |
| User problem | "I can't see the state of my business without opening five tools." [PRD] §2, JTBD 4 |
| Interface | The main dashboard inside an app frame: sidebar (R14), top bar with workspace name "Arden Design", a "+ New" shortcut (client · project · proposal · invoice) and the owner avatar "JA". |
| Information | **Summary row:** Active projects **3** · Outstanding **$6,450** (4 invoices, 1 overdue) · Recorded in March **$4,300** · Next deadline **Mar 20**. **Upcoming deadlines:** list from §2.3. **Outstanding invoices:** table from §2.6 (no., client, due, balance, status chip); INV-0024 shows overdue. **Active projects:** 3 rows with client, billing model and due date. **Recent activity:** §2.7. |
| Must not show | Charts implying analytics or trends (expanded reporting is P1, AC-05) · revenue growth % · team avatars · plan or upgrade UI · a Reports nav item · notification counts implying a delivery feature (G-14). |
| Copy relationship | Supports the hero's "always know what's due and who owes you" directly: those two answers are the most prominent cards. The S02 caption labels it illustrative. |
| Format | **Full dashboard**, framed, wide, with the bottom faded out ([Ref] §2). The top portion sits inside the hero. |
| Mobile | Not used at this size; replaced by **PV-01m**. Tablet: crop the sidebar, keep the summary row and the two main cards. |
| Alt text | "Illustrative FlowDesk dashboard with fictional data: three active projects, the next deadline on March 20, and four outstanding invoices totalling $6,450, one of them overdue." |

### PV-01m: Dashboard, mobile composition
| Field | Specification |
|---|---|
| Section | S02 (mobile only) |
| Capability | Same as PV-01 |
| Interface | Not a phone screenshot (FlowDesk has no native app; avoid suggesting one). Instead, **2–3 dashboard cards stacked and slightly overlapped**, at a readable scale. |
| Information | Card 1 **Outstanding · $6,450 · 4 invoices · 1 overdue** (with the INV-0024 row). Card 2 **Upcoming deadlines** (2 rows). Card 3 (optional, peeking) **Recent activity**: "Payment of $1,200 recorded". |
| Copy relationship | Same as PV-01. The caption is kept directly beneath. |
| Format | Card stack (layered). |
| Alt text | Same as PV-01. |

### PV-02: Fragmented admin collage *(optional)*
| Field | Specification |
|---|---|
| Section | S03 |
| Capability | None. This illustrates the *problem*, not FlowDesk. |
| User problem | Information scattered across tools. [PRD] §2 |
| Interface | Abstract, generic shapes suggesting a spreadsheet row, an email snippet, a sticky note and a document page, loosely scattered. **No brand logos, app icons or recognisable product UI.** |
| Information | Placeholder fragments only, e.g. "Fernhill: final price?" on a note, "Hours (Mar)" on a sheet. Deliberately inconsistent, to contrast with PV-01. |
| Copy relationship | Echoes the statement "A proposal in one doc. Hours in a spreadsheet…". |
| Format | Layered decorative composition behind or beside the statement. Must not compete with the type. |
| Mobile | Omit, or reduce to 2 small fragments. |
| Alt text | Decorative (`alt=""`); the statement carries the meaning. |
| Decision | Include only if the statement band looks too sparse in visual design. Recommended default: **omit**. |

### PV-03: New client lead (S05 step 1)
| Field | Specification |
|---|---|
| Capability | Create and view a client record with status. **[PRD] FR-03** · Journey B "create lead" |
| User problem | "Enquiry details end up scattered across email and notes." |
| Interface | Client detail card |
| Information | **Fernhill Bakery** · status chip **lead** · contact Priya Nair, Owner · priya@fernhill.example · Notes: "Wants a new website before the summer menu launch." · Linked records section with tabs Projects · Proposals · Invoices, all empty, with a primary action **"Create proposal"** · added ~~Feb 28~~ **Feb 24** (approved consistency correction D9-05, 2026-12-08: the client must exist before proposal v1 is shared on Feb 27. **Applied in Figma in Phase 9.3** (DC-01): PV-03 desktop `47:1004` and mobile `55:2360` read "Added Feb 24", and every instance inherits it. The Phase 8 archive on page 99 keeps Feb 28 as the frozen baseline.) |
| Copy relationship | Step title "Capture the enquiry". The empty linked-records area reads as "everything that follows links back to them". |
| Format | **Single card** on a tinted stage, floating slightly. |
| Mobile | Full-width card. Drop the notes line if it makes the card too long. |
| Alt text | "Illustrative client record for the fictional Fernhill Bakery, marked as a lead, with contact details and an option to create a proposal." |

### PV-04: Proposal accepted (S05 step 2)
| Field | Specification |
|---|---|
| Capability | Proposal with scope, line items, total, validity, share link, client acceptance with timestamp and accepted version, versioning. **[PRD] FR-05** |
| User problem | "I'm never sure which version the client agreed to." |
| Interface | Proposal document (owner view) + a floating acceptance event card |
| Information | **Back layer:** P-0014 "Website redesign" · Fernhill Bakery · status **accepted** · version **v2** · scope summary · 3 line items with total **$4,800** (§2.4) · valid until Mar 14 · timeline Mar 3 to Apr 15 · "Shared via private link" indicator. **Front layer (event card):** "Accepted by Priya Nair · Mar 3, 10:42 AM · Version 2". Optional small "v1 → v2" version chip. |
| Must not show | Signature fields, "Signed", "e-signature", "legally binding" (FR-06 is P1, certified signatures are a non-goal) · a Contract tab |
| Copy relationship | "When your client accepts, FlowDesk records when they did and the exact version they agreed to." The event card *is* that sentence. |
| Format | **Layered**: document card (cropped at the bottom) + overlapping event card. |
| Mobile | Show the event card on top of the document header and total only. Drop the line items. |
| Alt text | "Illustrative proposal for Fernhill Bakery totalling $4,800, accepted by the client on March 3 at 10:42 AM, with version 2 recorded." |

### PV-05: Proposal → project (S05 step 3)
| Field | Specification |
|---|---|
| Capability | Convert an accepted proposal into a project carrying client, scope and pricing ([Approved] AC-06); project with tasks in list or board view ([PRD] FR-04) |
| User problem | "I retype the same scope and price into my project tool." |
| Interface | A conversion confirmation panel layered over the resulting project board |
| Information | **Panel:** "Create project from P-0014 (v2)" with three carried items ticked: Client **Fernhill Bakery** · Scope **Website redesign** · Pricing **Hourly, $80/h, est. 60 h**. Action "Create project". **Board behind:** project "Website redesign" · status **active** · source chip "From proposal P-0014". List/board toggle (board selected). Columns **to do** (Build & launch prep, Menu page) · **in progress** (Homepage design, due Mar 20) · **done** (Discovery & sitemap). |
| Must not show | Field mappings beyond client, scope and pricing (field-level mapping is open, AS-05) · assignees other than "JA" |
| Copy relationship | "The client, scope and pricing come with it. Break the work into tasks and switch between list and board." |
| Format | **Layered**: panel in front, board behind, bleeding off one edge. |
| Mobile | **Two-step crop:** the panel with its three ticks, plus a strip of one board column below. No full board. |
| Alt text | "Illustrative project created from accepted proposal P-0014, carrying over the client, scope and hourly pricing of $80 an hour, with tasks on a board." |

### PV-06: Timer and entries (S05 step 4)
| Field | Specification |
|---|---|
| Capability | Timer or manual entry against a project and optional task, billable flag, correction before billing. **[PRD] FR-07** |
| User problem | "Hours live in a separate app or spreadsheet and get lost before invoicing." |
| Interface | A floating running-timer chip + a time-entries list |
| Information | **Timer chip:** "Homepage design · Fernhill Bakery · 1:24:10 ● running", with a stop control. **Entries (this week):** Mar 17 Revisions after feedback 3 h 00 m · billable ✓ · Mar 14 Discovery call notes tidy-up 0 h 45 m · billable ✗. Footer: "Unbilled billable time: 3 h 00 m + running". Optional "Add entry" for manual time. |
| Must not show | More than one running timer (FR-07) · team members' time · automatic tracking or AI |
| Copy relationship | "Start a timer or add hours afterwards. Mark what's billable and fix entries before you invoice." |
| Format | **Cropped interface** with an overlapping floating chip. |
| Mobile | Timer chip + 2 entries. Readable at full width. |
| Alt text | "Illustrative time tracker with a timer running on the Fernhill Bakery homepage design task, and entries marked billable or non-billable." |

### PV-07: Invoice with recorded payment (S05 step 5)
| Field | Specification |
|---|---|
| Capability | Invoice from billable time, status, payment instructions, manual payment record, partial payment and balance. **[PRD] FR-08, FR-09** · [Approved] AC-07 |
| User problem | "I lose track of who has paid what, especially part-payments." |
| Interface | Invoice detail (owner view) + a payments panel |
| Information | **Invoice:** INV-0027 · Fernhill Bakery · Website redesign · issued Mar 14 · due Mar 28 · lines Discovery & sitemap 10 h × $80 = $800 · Page design 20 h × $80 = $1,600 · **Total $2,400** · payment instructions: "Bank transfer to Arden Design, details on invoice" · status **partially paid**. **Payments panel:** "Payment recorded · Mar 18 · $1,200 · Ref: bank transfer" · **Balance due $1,200** · action **"Record payment"**. No disclaimer note inside the visual; the step 5 copy carries it (RF-01). |
| Must not show | "Pay now", card logos, a payment link, "Request payment", "Send reminder" (notification delivery is undefined, G-14), bank-sync indicators |
| Copy relationship | Step 5 text. The "Record payment" action and the recorded-payment row show manual tracking without needing a note. |
| Format | **Layered**: invoice document behind, payments panel in front. |
| Mobile | Payments panel (status, recorded payment, balance) + the invoice total row only. |
| Alt text | "Illustrative invoice INV-0027 for $2,400, marked partially paid after a $1,200 payment was recorded, leaving a balance of $1,200." |

### PV-08: What needs attention (S06 card A)
| Field | Specification |
|---|---|
| Capability | Dashboard visibility of deadlines and outstanding invoices, with shortcuts. **[PRD] FR-02** · AC-04 |
| User problem | "Deadlines and unpaid invoices slip because nothing shows them together." |
| Interface | A zoomed crop of PV-01: the Upcoming deadlines and Outstanding invoices cards, plus the "+ New" shortcut menu open (client · project · proposal · invoice) |
| Information | From §2.3 and §2.6. INV-0024 **overdue** is the visual focal point. |
| Copy relationship | Card A title "See what needs you today". |
| Format | **Cropped interface, edge-bleed** off the card's right and bottom edges ([Ref] §6). |
| Mobile | Recompose: the outstanding card above, one deadline row, and the shortcut menu dropped. |
| Alt text | "Illustrative dashboard cards showing three upcoming deadlines and four outstanding invoices totalling $6,450, one overdue." |

### PV-09: Fixed-price or hourly (S06 card B)
| Field | Specification |
|---|---|
| Capability | Project billing model; billable time to invoice lines; no duplicate billing. **[PRD] §5, FR-04, FR-07, FR-08** |
| User problem | "My tools assume one way of charging, and I double-check hours by hand so I don't bill twice." |
| Interface | Two compact project tiles + a short time-entry list with billing markers |
| Information | **Tiles:** Halden & Co. · Brand identity · **Fixed price $3,500**; Fernhill Bakery · Website redesign · **Hourly $80/h**. **List (Fernhill):** 10 h 00 m · **Billed · INV-0027** · 20 h 00 m · **Billed · INV-0027** · 3 h 00 m · **Not yet billed**. Action: "Add 3 h to new invoice". |
| Must not show | Rate cards per team member (G-19) · currency conversion |
| Copy relationship | "Billable time becomes invoice lines, and hours that are already billed can't be billed again." |
| Format | **Individual cards** (two tiles) + a cropped list. |
| Mobile | Tiles side by side if they fit, otherwise stacked. List limited to 3 rows. |
| Alt text | "Illustrative comparison of a fixed-price project at $3,500 and an hourly project at $80 an hour, with hourly time entries marked as billed on invoice INV-0027 or not yet billed." |

### PV-10: Proposal version history (S06 card C)
| Field | Specification |
|---|---|
| Capability | Proposal versioning, the accepted version preserved, issued invoices not silently overwritten, payment corrections with audit history. **[PRD] FR-05, FR-08, FR-09, §11** |
| User problem | "If a document changes after the client agrees, I have no record of what was agreed." |
| Interface | A single history timeline card |
| Information | **P-0014:** v1 shared · Feb 27 → v2 shared · Mar 1 · "Timeline updated" → **Accepted (v2) · Mar 3, 10:42 AM**. **INV-0027:** Issued · Mar 14 · lock icon "Issued: can't be silently edited". **Payment:** "Payment amount corrected $1,000 → $1,200 · Mar 18" with the original entry kept below, struck through, in a muted style. |
| Must not show | A void or re-issue flow (G-12 is undefined) · "legally binding" or signature language · audit exports |
| Copy relationship | Card C "Every proposal version, on record" (RF-03). The visual leads with the proposal version history; invoice locking and the payment correction are secondary rows. |
| Format | **Single card** (a vertical timeline). |
| Mobile | Show the P-0014 events and the lock line. Drop the payment correction if space is tight. |
| Alt text | "Illustrative history showing proposal P-0014 moving from version 1 to version 2 and being accepted, an invoice locked after it was issued, and a corrected payment with its original amount preserved." |
| Note | The payment correction ($1,000 → $1,200) is consistent with §2.6 (the recorded value is $1,200). |

### PV-11: Client's shared view (S06 card D)
| Field | Specification |
|---|---|
| Capability | Scoped document link; the external client sees only the shared document and can accept a proposal. **[PRD] §6, FR-05** |
| User problem | "Sending documents as attachments looks messy, and I don't want to give clients access to my tools." |
| Interface | The **client-facing** proposal view of P-0016 + a small "Private link" chip in front |
| Information | Header "Arden Design" (the freelancer's business name, not a FlowDesk-branded portal) · Proposal **P-0016 · Booking site refresh** · for Brightwater Physio · total **$2,880** · valid until **Mar 31** · scope summary · actions **"Accept proposal"** and **"Decline"**. Chip: "Private link · Only this proposal is shared". |
| Must not show | Client login, a workspace navigation sidebar, other documents, comments or chat (G-06 undefined), signature fields |
| Copy relationship | Card D "Clients see only what you share". |
| Format | **Layered**: shared view + chip. |
| Mobile | The shared view **suits mobile naturally** (clients often open links on phones). Show a narrow single-column version of it. This is the one place a phone-width composition is apt, but **framed as a browser view, not a native app** (R2, R3). |
| Alt text | "Illustrative client view of proposal P-0016 from Arden Design for $2,880, opened through a private link, with options to accept or decline." |
| Note | ⚠ OQ-10: the accept and decline mechanism (identity checks, comments) is G-06. The visual shows only the two actions that FR-05 states. |

---

## 5. Traceability

### 5.1 PRD requirement → visual
| Requirement | Visual(s) |
|---|---|
| FR-01 Onboarding | — (mentioned in FAQ/S07 text only) |
| FR-02 Dashboard | PV-01, PV-01m, PV-08 |
| FR-03 Clients | PV-03 (+ client names across all) |
| FR-04 Projects & tasks | PV-05, PV-09 |
| FR-05 Proposals | PV-04, PV-10, PV-11 |
| FR-06 Contracts (P1) | **None**, by design (R3) |
| FR-07 Time tracking | PV-06, PV-09 |
| FR-08 Invoicing | PV-07, PV-09, PV-10 |
| FR-09 Payment records | PV-07, PV-10 |
| FR-10 Reporting (P1) | **None.** Dashboard summaries only (AC-04/05) |
| FR-11 Team (P1) | **None** (R8) |
| FR-12 Settings | — (S07 text) |
| AC-06 Proposal → project | PV-05 |
| AC-07 Tracking, not processing | PV-07 (note), R5 |

### 5.2 Section → visual
| Section | Visuals |
|---|---|
| S02 | PV-01, PV-01m |
| S03 | PV-02 (optional) |
| S05 | PV-03 → PV-07 (same thread client: Fernhill Bakery) |
| S06 | PV-08, PV-09, PV-10, PV-11 |
| S00, S01, S04, S07, S08, S09, S10 | No product UI |

---

## 6. Open items affecting visuals
| ID | Item | Affects |
|---|---|---|
| D-04 | Resolved: USD and month-first dates (Mar 18) | All |
| OQ-10 | Showing "Accept/Decline" and "overdue" given G-06 and G-07 | PV-01, PV-08, PV-11 |
| G-10 | Deposits and milestones undefined (INV-0025 "deposit" label) | PV-01 table |
| G-12 | Void and re-issue undefined, so not shown | PV-10 |
| G-14 | Reminders and notifications undefined, so not shown | PV-07 |
| AS-05 | Conversion carries only client, scope and pricing | PV-05 |

## 7. Responsive rules (Phase 9.4 summary)

The full 15-point specification per visual is in RESPONSIVE_SPECIFICATION.md §10.

**Rules that apply at every width**
- Rule R12 ("readable on mobile; never shrink the desktop composition") holds for all mobile and tablet widths: visuals reflow at 1:1.
- Essential content (amounts, statuses, client and document names, titles) is never cropped.
- Only secondary content may disappear, and only under an existing fade: PV-01m's third card, PV-03's third tab, the lower rows of PV-08 and PV-09.

**Narrow mobile (320–389)**
- PV-01m fills the viewport and its cards stretch.
- Client block (PV-03, PV-05) and document header (PV-04) rows wrap.
- PV-07 title wraps.
- PV-08 panel header wraps.
- PV-09 rate tiles stack one per row.

**Tablet:** PV-01 is shown at 1:1 with the sidebar trimmed, bleeding to the right viewport edge at every tablet width.

**Desktop-fluid (1024–1439)**
- PV-01 is 1:1, right-anchored, and cropped from the left (at most 208 px at 1024).
- S05 and S06 use the tablet compositions with the mobile visuals at 1:1 (**RS-06 → Option C**, approved 2026-12-09). Desktop stages appear from 1440 only. No visual is ever scaled below 12 px effective text, and no financial value, status, action or context is cropped.

**Controls:** all controls inside visuals stay illustrative (§10.2 of the spec).

## 8. Asset format (Phase 9.7, approved 2026-12-09, AS-01)

- **Rendering:** every PV (10 IDs, 20 compositions; PV-02 omitted) is a non-interactive **HTML/CSS composition with inline SVG icons**. The decision matrix, with per-PV rationale, is in ASSET_SPECIFICATION §4 (decision AS-01).
- **Source of the figures:** this document stays authoritative for every record, figure and date. The corrections already applied stay in force: "Added **Feb 24**" (D9-05), "Next up" (DC-03) and "Payments recorded". Implementation copies the strings from the Figma components verbatim; it must not re-type them from memory.
- **Information classes:** each PV's text is classified as decorative, redundant illustrative, meaningful, essential financial, status or workflow (ASSET_SPECIFICATION §4.4). Essential financial and status text is real text and is never cropped.
- **Alt text:** ACCESSIBILITY_SPECIFICATION §9 is authoritative. Alt text is necessary but not sufficient on its own (AX-15). **HD-04 approved 2026-12-09 (D9-15):** PV-05, PV-08, PV-09 and PV-11 now include the figure each visual shows ($80/h; $6,450 total of the four amounts; $3,500 and $80/h; $2,880). Applied to the per-PV rows above and to ACCESSIBILITY §9; re-verified against the Figma text at 9.9.
- **Shared data (9.8):** both compositions of each PV are generated from one data module (DEVELOPER_HANDOFF §8). The records in §2 are the only source; the module must not add or alter any value.
- **DC-04 (recorded as intended):** "Homepage design" (PV-05, PV-06, a task) and "Homepage design review" (PV-01, PV-01m, PV-08, a review milestone on Mar 20) are deliberately different records. Do not merge them.
- **Reference images:** `exports/references/product-visuals/REF-PV-*.png` (1×, for comparison only; never shipped).
