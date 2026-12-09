# FlowDesk — Product Context

**Purpose of this document:** Central source of product knowledge for all research and design work on FlowDesk. It explains [PRD.md](PRD.md) and draws conclusions from it. It does not replace the PRD.
**Source:** PRD.md, Version 1.0 (Proposed MVP, fictional product for a design experiment)
**Phase:** 1 — Product Discovery and Understanding
**Last updated:** 2026-12-06 (Phase 1 approved; clarifications added in §A)

---

## How to read this document

Every statement is tagged with where it comes from:

| Tag | Meaning |
|---|---|
| **[PRD]** | Stated in PRD.md. Section or requirement references (e.g. §6, FR-08) are given. |
| **[Interpretation]** | My reading of the PRD where the text implies something but doesn't say it outright. |
| **[Recommendation]** | My proposal for later phases. Not a requirement. Needs approval. |
| **[Gap]** | Information that is missing, ambiguous or contradictory. Listed in full in §5. |
| **[Approved]** | A clarification approved by the project stakeholder after Phase 1. Recorded in §A. Not part of the PRD text. |

If this document and PRD.md disagree, **PRD.md wins**. The one exception is where an **[Approved]** clarification in §A deliberately resolves a PRD gap or ambiguity.

---

## A. Approved product clarifications (stakeholder decisions)

**Approved:** 2026-12-06, at the close of Phase 1.
**Status:** These are stakeholder decisions. They are **not** PRD requirements and PRD.md has not been modified. They take precedence over the [Interpretation] and [Recommendation] notes elsewhere in this document.

| ID | Clarification | Resolves |
|---|---|---|
| AC-01 | FlowDesk is a **freelancer-first** product. | G-01 |
| AC-02 | Small creative agencies remain a **secondary** target audience. | G-01 |
| AC-03 | Team collaboration is **planned for a future release** (not in the MVP). | G-01, G-02 |
| AC-04 | **Basic dashboard reporting is included in the MVP.** | G-03 |
| AC-05 | **Advanced analytics and expanded reporting are planned** for future releases. | G-03 |
| AC-06 | **Accepted proposals can be converted into projects**, carrying relevant client information, scope and pricing into the project. | G-05 |
| AC-07 | FlowDesk **tracks externally received payments; it does not process payments.** | Confirms FR-09 / §5 |
| AC-08 | **Pricing has not been announced.** | G-21 |
| AC-09 | The primary website conversion goal is **joining the early-access waitlist**. | Confirms §12 |
| AC-10 | The waitlist requires **an email address only**. | G-23 (form fields) |
| AC-11 | **The launch date has not been announced.** | G-22 (timing) |
| AC-12 | **Do not fabricate** testimonials, customer logos, usage statistics or business performance claims. | Confirms §12 |

**What these mean for later work:**
- Marketing describes FlowDesk as a freelancer tool first. Agency and team capabilities appear only as planned.
- Business insight can be claimed **only** at the level of the dashboard summaries (FR-02). Reports and analytics beyond that are planned.
- The proposal-to-project conversion (AC-06) is a valid feature to show in the "enquiry to invoice" story.
- The FAQ must say that pricing and launch date are not yet announced. Launch geography (G-22) is still open.
- The waitlist form has one field (email), plus the required privacy information. Still open: privacy policy content, what happens after someone joins (G-25), and data retention.

**Phase 3 website decisions (2026-12-07):** recorded in full in [WEBSITE_IA.md §0](WEBSITE_IA.md). In summary:
- D-01: the hero has the waitlist form, and the final CTA reuses it.
- D-02: on-screen confirmation only (G-25 is out of scope for the experiment).
- D-03: privacy space is reserved, no policy text is invented and no real data is collected (G-23).
- D-04: illustrative data uses USD and month-first dates, which doesn't set a launch region.
- D-05: the footer discloses that FlowDesk is a fictional design concept.
- D-06: "Not included" wording.
- D-07: no fabricated contacts, socials, entities or external links.

---

## 0. Context that frames everything else

- **[PRD]** FlowDesk is a **fictional product** created for a **design experiment** (header, §15). No research, live application, customers or commercial claims exist.
- **[PRD]** The concrete deliverable of the experiment is a **responsive marketing homepage with an early-access (waitlist) path**, editable in Figma where possible (§12, §16). The experiment does **not** require application implementation.
- **[PRD]** The product is **pre-launch**. The site must not suggest that sign-up, payments or live product access are available (§12).
- **[Interpretation]** The product requirements (FR-01 to FR-12) mostly serve to make sure the marketing site describes the product **accurately**. Any conceptual product UI shown on the site has to match these requirements.

---

## 1. Product understanding

### 1.1 Purpose and vision
- **[PRD] Summary:** A single business workspace for independent freelancers and small creative agencies. It brings client management, projects, proposals, contracts, time tracking, invoicing and business reporting into one connected experience (§1).
- **[PRD] Purpose:** Reduce administrative fragmentation so independent professionals can focus on client work (§1).
- **[PRD] Vision:** "Make running an independent service business as manageable as doing the work itself." (§3)

### 1.2 Mission and value proposition
- **[PRD] Mission:** "Connect the administrative lifecycle of client work in a single accessible workspace." (§3)
- **[PRD] Value proposition:** "Manage the journey from first client enquiry to final invoice without repeatedly entering the same information across disconnected tools." (§3)

### 1.3 Problems the product solves
**[PRD]** (§2). The PRD calls these **hypotheses, not validated findings**:
1. Business operations are spread across spreadsheets, email, task managers, document editors and invoicing tools.
2. As a result, information becomes fragmented.
3. Deadlines are missed.
4. Payment follow-ups are missed.
5. It is hard to understand the overall health of the business.
6. Small agencies face the same problems, and they get worse as client and project volume grows.

### 1.4 Target audiences
| Segment | Need | Priority | Source |
|---|---|---|---|
| Independent designers, developers, writers and consultants | Manage several clients, deliverables and invoices without complex administration | **Primary** | [PRD] §4 |
| Small creative agencies (2–10 people) | Coordinate projects, responsibilities and client records | Secondary | [PRD] §4 |
| New freelancers | Establish a repeatable business workflow | Secondary | [PRD] §4 |

**[Approved AC-01–03]** Freelancer-first; agencies secondary; team collaboration planned. *(Original note:)* **[Interpretation]** Team features (FR-11) are P1, so in the MVP a small agency would effectively use FlowDesk like a solo user. The primary segment is the one the MVP fully serves. See Gap G-01.

### 1.5 User pain points and needs
**[PRD] Jobs to be done (§4):**
- **Capture and propose:** when a new client approaches, capture their details and prepare a proposal so I can move towards an agreement.
- **Organise:** when a project begins, organise tasks and deadlines so I know what needs attention.
- **Bill accurately:** when work is complete, prepare an accurate invoice and track its status so I can follow up.
- **Understand the business:** see workload and recorded revenue without manually combining spreadsheets.

**[Interpretation]** These reduce to four underlying needs:
- **Continuity:** information entered once flows through to later steps.
- **Visibility:** know what's due, what's owed and what needs attention now.
- **Accuracy and trust:** financial documents are correct and can't silently change.
- **Low overhead:** administration shouldn't need accounting expertise or complex setup.

### 1.6 Core product capabilities
**[PRD]** One connected record of: clients → proposals → contracts → projects and tasks → time → invoices → payment records → reporting. Plus onboarding, dashboard, team collaboration and settings (§7, §10).

### 1.7 Product positioning
- **[PRD] Category:** freelance business management SaaS. Responsive web application (header).
- **[PRD] What it is not (§5 non-goals):** not accounting, tax, payroll or banking software. Not a marketplace or lead-generation platform. Not a payment processor (no money is moved, FR-09). Not a certified e-signature tool. Not AI-driven automation. No third-party integrations in the MVP. No native mobile apps.
- **[Interpretation] Position:** a lightweight **operating workspace for the client lifecycle**. It sits between generic task tools and full accounting software, and owns the admin path from enquiry to final invoice.

### 1.8 Potential competitive differentiators
The PRD names no competitors, and external research was out of scope for this phase. The points below come only from PRD content. They are **[Interpretation]** and need validation in the research phase:
1. **One connected record across the full lifecycle.** Proposal, project, time, invoice and payment are linked, not separate tools (§3, §10).
2. **Financial integrity by design.** Accepted proposals, acknowledged contracts and issued invoices are versioned and never silently overwritten. Payment corrections keep audit history (FR-05, FR-06, FR-08, FR-09, §11).
3. **Supports fixed-price and hourly work**, with billable time turned into invoice lines without duplicate billing (§5, FR-07, FR-08).
4. **Honest scope.** Payment *tracking* is clearly separate from payment *processing*, and contract acknowledgement is not presented as a certified signature (FR-06, FR-09, §15).
5. **Clients get scoped document links, not workspace access** (§6).
6. **Low-friction start.** A new owner can reach the dashboard and create a first client without billing information (FR-01).

### 1.9 Business objectives
**[PRD]** Product goals (§5):
- One connected record of clients, projects and billing documents.
- Less duplicate data entry across the client lifecycle.
- Upcoming deadlines and outstanding invoices are easy to identify.
- Support for fixed-price and hourly engagements.
- Low-friction onboarding for a new workspace.

**[PRD]** Validation targets (§13). All are **proposed hypotheses, not results**:
| Metric | Proposed target |
|---|---|
| Marketing conversion | 5% of unique eligible visitors complete the waitlist (hypothesis) |
| Message comprehension | ≥4 of 5 usability participants can explain the product and its audience |
| Activation | ≥60% of new workspaces create a client and project within 7 days |
| Core task usability | ≥80% complete client-to-invoice tasks without help |
| Financial accuracy | All invoice and payment reconciliation test cases pass |
| Retention | Week-4 active workspace rate; baseline first, then a target |

> These figures must **never** appear in marketing as achieved outcomes.

### 1.10 Constraints and limitations
**[PRD]**
- **Scope:** all §5 non-goals (see 1.7).
- **Platform:** responsive web only. Key workflows must be usable on small screens (§11).
- **Accessibility:** target WCAG 2.2 AA, including keyboard navigation, visible focus, semantic labels and contrast (§11).
- **States:** loading, empty, error, success and permission-denied states for major workflows (§11).
- **Data safety:** validate input, preserve unsaved work where practical, confirm destructive actions (§11).
- **Security:** secure authentication, encrypted transport, tenant isolation, scoped links, permissions enforced on the server. Revoked or expired links expose nothing (§6, §11).
- **Currency:** never aggregate different currencies without an explicit conversion method. New invoices use the workspace default currency (FR-10).
- **Settings:** settings changes never retroactively alter issued financial documents (FR-12).
- **Performance (proposed):** common authenticated views load in ≤2s at p75 (§11).
- **Content integrity:** synthetic and fictional data only. No invented testimonials, logos, statistics, revenue claims, awards, pricing, integrations or security certifications. Conceptual screenshots must not be presented as a live product (§11, §12).
- **Release:** P1 features (contracts, expanded reporting, team collaboration) can only be presented as *planned* (§14).

---

## 2. Functional understanding

### 2.1 Core modules and priority
| ID | Module | Priority | Summary | Key acceptance criteria |
|---|---|---|---|---|
| FR-01 | Account & onboarding | **P0** | Sign up, sign in, reset credentials. Workspace with business name, timezone and default currency. Optional profile details and sample data can be skipped. Empty workspaces show a clear next action. | Owner reaches the dashboard and creates a first client with no billing info. |
| FR-02 | Dashboard | **P0** | Active projects, upcoming deadlines, outstanding invoices, recorded payments, recent activity. Quick-create for client, project, proposal and invoice. Financials visible only to authorised roles. | Values reconcile with records. Empty, loading and error states are distinguishable. |
| FR-03 | Clients | **P0** | Create, view, search, edit and archive. Name, company, contact, notes. Status: lead, active, inactive. Detail view links projects, proposals, contracts and invoices. | Archiving preserves history. Duplicate names never merge accidentally. |
| FR-04 | Projects & tasks | **P0** | Project linked to a client: title, description, billing model, start and due dates, status (planned, active, on hold, completed, archived), optional budget. Tasks with assignee, due date, status (to do, in progress, done). List and board views. | Task changes stay consistent across both views. Completed projects keep their history. |
| FR-05 | Proposals | **P0** | Created from a client record: scope, deliverables, timeline, line items, total, validity date, terms. Drafts, scoped share link. States: draft, shared, accepted, declined, expired. Acceptance records a timestamp and the accepted version. | Editing a shared proposal creates a new version. |
| FR-06 | Contracts | P1 | From an accepted proposal or created manually: parties, scope, terms, dates. States: draft, shared, acknowledged. PDF export. Acknowledgement is a workflow event, not a certified signature. | The acknowledged version is preserved. Changes require a new version. |
| FR-07 | Time tracking | **P0** | Timer or manual entry against a project, optionally a task. Duration, date, description, billable flag. No overlapping active timers per user. Entries can be corrected before billing; billed history is preserved. | Billable totals feed hourly invoice lines without duplicate billing. |
| FR-08 | Invoicing | **P0** | Linked to a client, optionally a project. Fixed-price lines or billable time, quantities, rates, optional tax and discounts, issue and due dates, payment instructions. PDF export and scoped link. States: draft, issued, partially paid, paid, overdue, void. | Consistent totals. Invoice numbers unique per workspace. Issued invoices are never silently overwritten. |
| FR-09 | Payment records | **P0** | Owner manually records external payments (amount, date, optional reference). Balance = invoice total − recorded payments. Partial payments allowed. Corrections keep audit history. FlowDesk moves no money. | A partial payment updates the balance; full payment sets the invoice to paid. Reporting uses recorded payments only. |
| FR-10 | Reporting | P1 | For a selected period: invoiced amounts, recorded payments, outstanding balances, billable hours, project counts. Filter by client and project. No cross-currency totals without conversion. | Totals match source records. Invoiced and received are kept distinct. |
| FR-11 | Team collaboration | P1 | Owner invites and removes members, assigns projects and tasks. Members update assigned work and log time. | Removed members lose access immediately. Historical attribution is kept. |
| FR-12 | Workspace settings | **P0** | Business profile, default currency, timezone, invoice numbering, notification settings. Data export and deletion-request flows. | Changes never retroactively alter issued financial documents. |

### 2.2 Relationships between modules
**[PRD] §10 data model:**

```
Workspace
 ├── Users (owner, team members)
 └── Clients
      ├── Proposals ──(may lead to)──► Contract / Project
      ├── Contracts ──(may reference)──► Proposal
      ├── Projects
      │    ├── Tasks (optional assignee)
      │    └── Time entries (belong to User + Project; may reference Task, Invoice)
      └── Invoices (may reference Project + Time entries)
           └── Payment records (externally received payments)
```

**[Interpretation]** Data flows through the system like this:
- **Client** is the root of all commercial records. Archiving it must keep everything beneath it.
- **Proposal → Contract / Project:** acceptance is the commercial "handshake" that starts work.
- **Time entry → Invoice:** the link that prevents double billing. Once a time entry is billed it becomes part of the record.
- **Invoice → Payment record → Balance → Dashboard / Reporting:** the financial truth chain. Every summary figure has to trace back to these records.
- **Dashboard** reads from projects, tasks, invoices, payments and the activity log. It creates nothing except through its shortcuts.

### 2.3 User roles and permissions
| Role | Permissions | Source |
|---|---|---|
| **Workspace owner** | Everything: workspace, members, clients, projects, documents, invoices, reporting. The only role that records payments (FR-09). | [PRD] §6, FR-09 |
| **Team member** | Assigned projects, tasks and time entries only. No financial reporting or workspace admin "by default". | [PRD] §6, FR-11 (P1) |
| **External client** | Views only explicitly shared proposals, contracts and invoices via scoped links. No workspace access. Can accept a proposal (FR-05) and acknowledge a contract (FR-06). | [PRD] §6, FR-05, FR-06 |

**[PRD]** Access is enforced on the server. Revoked or expired links expose no content.
**[Gap]** "By default" suggests configurable permissions, but detailed team permissions are an open question (§15). See G-02.

### 2.4 Primary user journeys
All five come from **[PRD] §8**:

| Journey | Steps | Modules involved | Priority of modules |
|---|---|---|---|
| **A. First-time activation** | Sign up → create workspace → add first client → create first project → add first task → view dashboard | FR-01, 03, 04, 02 | All P0 |
| **B. Client acquisition** | Create lead → prepare proposal → share → client accepts → *(optional)* contract → create project → mark client active | FR-03, 05, (06), 04 | P0, contract step P1 |
| **C. Work to invoice** | Open project → complete tasks → log billable time *(if hourly)* → prepare invoice → review totals → issue → share | FR-04, 07, 08 | All P0 |
| **D. Payment follow-up** | Review outstanding → open invoice → follow up *externally* → record payment → review balance and dashboard | FR-02, 08, 09 | All P0 |
| **E. Business review** | Select period → inspect payments, invoices, workload → identify outstanding items → open records | FR-10, 02 | Mainly P1 |

### 2.5 End-to-end workflow (the "client-to-invoice" spine)
**[Interpretation]** Journeys B, C and D join into a single lifecycle, which is the core of the product:

```
Lead captured → Proposal drafted → Proposal shared → Accepted (versioned, timestamped)
   → [Contract acknowledged — P1] → Project created → Tasks organised
   → Time tracked (hourly) / milestones done (fixed) → Invoice prepared from records
   → Invoice issued & shared → Client pays externally → Payment recorded
   → Balance updates → Dashboard / reports reflect reality
```

**[PRD]** §15 says to prioritise the client-to-invoice journey because broad scope could dilute the initial experience.

### 2.6 MVP scope (P0)
**[PRD]** §14: onboarding, dashboard, clients, projects and tasks, proposals, time tracking, invoices, manual payment records, settings.

### 2.7 Beyond the MVP
| Category | Items | Source |
|---|---|---|
| **P1 (next increment)**. Marketing may describe these as *planned*. | Contracts, expanded reporting, team collaboration | [PRD] §14 |
| **Explicit non-goals for MVP.** Must not be implied. | Accounting, tax filing, payroll, banking. Native mobile apps. Marketplace or lead generation. Payment processing, bank reconciliation, escrow. Certified e-signatures. Advanced resource planning, AI automation, third-party integrations. | [PRD] §5 |
| **Open / undecided** | Pricing model, launch geography, tax requirements, notification delivery, data retention, detailed team permissions, brand identity, design system, marketing IA, art direction | [PRD] §15 |

> **[Interpretation]** Non-goals are *not* the same as "planned". The marketing site may mention P1 items as planned. It should not promise non-goal items at all.

---

## 3. Marketing understanding

### 3.1 Why the product is valuable to its audience
**[Interpretation]**, based on §2–§5:
- **Fewer tools, less re-typing.** Client details entered once carry through proposals, projects and invoices.
- **Nothing slips.** Deadlines and outstanding invoices are visible in one place.
- **Confidence in the numbers.** Invoices, balances and reports reconcile with records, and agreements don't silently change.
- **Fits how freelancers actually charge.** Fixed-price and hourly are both supported.
- **Professional client experience.** Clients get clean, scoped links to proposals and invoices.
- **Quick to start.** No billing details or complex setup needed to get going.

### 3.2 User problems to emphasise
**[Recommendation]** In order of strength:
1. **Fragmentation:** "your business lives in five different tools." This is the central PRD problem.
2. **Missed payment follow-ups / not knowing who owes what:** concrete and emotionally resonant.
3. **Re-entering the same information:** directly answered by the value proposition.
4. **No clear picture of business health:** strongest for established freelancers and agencies.
5. **Missed deadlines:** relevant, but less of a differentiator, since task tools already address it.

> Present these as **recognisable situations**, not as researched facts or statistics. The PRD says they are unvalidated (§2).

### 3.3 Most compelling features for marketing
**[Recommendation]**
| Feature | Why it's compelling | Priority |
|---|---|---|
| Connected client record (FR-03 detail view) | Shows the "one connected record" promise most directly | P0 |
| Proposals with client acceptance & versioning (FR-05) | Professional, trust-building; starts the lifecycle | P0 |
| Time tracking → invoice lines without double billing (FR-07 + FR-08) | A tangible "no re-typing" moment | P0 |
| Invoice status + partial payment balance (FR-08 + FR-09) | Answers "who owes me what" | P0 |
| Dashboard overview (FR-02) | Single-glance business visibility | P0 |
| List and board project views (FR-04) | Familiar, approachable work management | P0 |
| Contracts, reporting, team | Must be labelled **planned** | P1 |

### 3.4 Workflows that can be demonstrated visually
**[Recommendation]** All use fictional data and are labelled as conceptual UI:
1. **The end-to-end spine:** a lead becoming a proposal, then a project, an invoice and a payment. The best fit for a "how it works" section.
2. **Proposal acceptance:** a shared proposal moving from "Shared" to "Accepted" with a timestamp and version marker.
3. **Timer to invoice:** billable entries collected into hourly invoice line items, with billed entries marked.
4. **Partial payment:** an invoice going from Issued to Partially paid to Paid as payments are recorded, with the balance updating.
5. **Dashboard at a glance:** active projects, upcoming deadlines, outstanding invoices, recent activity.
6. **Client detail hub:** one client with linked projects, proposals and invoices.
7. **List ↔ board toggle** for tasks.

### 3.5 Primary website conversion objective
- **[PRD] Primary:** join the waitlist for early access (§12).
- **[PRD] Secondary:** help visitors understand the connected client-to-invoice workflow and whether FlowDesk suits them (§12).
- **[PRD] Required:** appropriate privacy information alongside waitlist collection (§12).
- **[PRD] Prohibited implication:** that sign-up, payments or live access are available now.

### 3.6 Potential messaging and positioning
**[Recommendation]** These are draft directions for exploration, not final copy:

- **Positioning statement (internal):** *For independent freelancers and small creative agencies who juggle clients across disconnected tools, FlowDesk is a connected business workspace that takes client work from first enquiry to final invoice, without re-entering the same information.* (Built from §1 and §3.)
- **Candidate message themes:**
  - *From enquiry to invoice, in one place.* (lifecycle)
  - *Enter it once. Use it everywhere.* (no duplicate entry)
  - *Know what's due and who owes you.* (visibility)
  - *Run the business side without becoming an accountant.* (low overhead. Must not imply accounting features.)
- **Required clarifying messages:**
  - "FlowDesk tracks payments you receive; it doesn't process or move money."
  - "Early access. Join the waitlist." Never "Start free trial" or "Sign up".
  - Contracts, reporting and team features are shown as "coming next" or planned.
  - Contract acknowledgement is not described as a legally binding e-signature.
- **Questions an FAQ must answer (from §12):** Who is it for? What platform (responsive web, no native apps)? When and where is it available (pre-launch; geography undecided)? What's included vs planned? Does it handle payments or accounting (no)? What happens to my waitlist data?

---

## 4. Knowledge gaps — summary
The PRD is consistent at a high level. The issues below would affect design decisions. Full details are in §5.

## 5. Ambiguities, contradictions and missing information

### 5.1 Contradictions and tensions
| ID | Issue | Detail | Impact |
|---|---|---|---|
| **G-01** ✅ AC-01–03 | Agency segment vs P1 team features | Small agencies are a target segment (§4), but team collaboration is P1 (FR-11, §14). Without invitations, a "team member" can't exist in the MVP. | Marketing to agencies must frame team features as planned. The MVP is effectively single-user. |
| **G-02** ◐ AC-03 (permissions detail still open) | Roles exist in P0 requirements, but team setup is P1 | FR-02 (P0) restricts financials to "authorised roles", and FR-04 (P0) has task assignees, yet there's no way to add other users until FR-11 (P1). §6 says "by default", which implies configurable permissions, but detailed permissions are open (§15). | Unclear what "assignee" and "authorised roles" mean in the MVP. |
| **G-03** ✅ AC-04/05 | Reporting in the MVP | FR-10 Reporting is P1, but §14 says "*expanded* reporting" is P1. This suggests some basic reporting is in the MVP, which isn't defined. JTBD #4 and Journey E depend on reporting. FR-02 (P0) already shows outstanding invoices and recorded payments. | Unclear whether "Reports" is an MVP destination or only dashboard summaries. Affects marketing claims about business insight. |
| **G-04** | Journey B includes a P1 step | The optional contract step uses FR-06 (P1). | Journey visuals must show contracts as optional and planned. |

### 5.2 Ambiguities in behaviour
| ID | Area | Open question |
|---|---|---|
| G-05 ✅ AC-06 (field-level mapping still open) | Proposal → Project | §10 says a proposal "may lead to" a project, but no requirement defines a conversion or what data carries over. That is central to the "no re-entry" value proposition. |
| G-06 | Client acceptance & decline | How does a client accept or decline via the link? Is any identity check needed? Can the client add comments? |
| G-07 | Expiry & overdue | Are "expired" (proposal) and "overdue" (invoice) applied automatically from dates, or set manually? |
| G-08 | Link lifecycle | §6 mentions revoked and expired links, but no requirement covers revoking links, expiry periods or regenerating links. |
| G-09 | Client status | Is "archived" a fourth status, or separate from lead/active/inactive? Is "mark client active" (Journey B) manual or automatic? |
| G-10 | Fixed-price invoicing | Deposits, milestones and staged billing for fixed-price projects aren't specified. Neither is how budget relates to invoicing. |
| G-11 | Invoice calculation | Order of tax and discount, tax per line or per invoice, rounding rules. "Tax requirements" are open (§15). |
| G-12 | Void & corrections | Who can void an invoice, and what happens to linked time entries and payments when one is voided? |
| G-13 | Proposal PDF | Contracts and invoices support PDF export. Proposals don't mention it. Intentional? |
| G-14 | Sharing/sending | Documents are shared by link, but there is no in-app email sending. Payment follow-up happens "externally". Notification delivery is open, yet settings include notification preferences. |
| G-15 | Recent activity | What events count as "recent activity" on the dashboard, and who sees which events? |
| G-16 | Currency | Can a single invoice use a non-default currency? What happens to historical documents if the default currency changes? Reporting conversion method is undefined. |
| G-17 | Sample data | What does the optional sample data contain, and can it be removed later? |
| G-18 | Data export / deletion | Format, scope and timing of export and deletion requests. Data retention policy is open (§15). |
| G-19 | Time entries by members | Can owners bill a team member's time at a different rate? (Rates are per line item; no rate cards are defined.) |
| G-20 | Search | Only client search is specified. Global search isn't mentioned. |

### 5.3 Missing business & marketing information
| ID | Missing item | Consequence for the website |
|---|---|---|
| G-21 ✅ AC-08 (not announced) | **Pricing model** | The site can't show or hint at pricing. The FAQ must defer the answer. |
| G-22 ◐ AC-11 (date not announced; geography open) | **Launch geography / timing** | "Availability" FAQ answers must stay non-committal. |
| G-23 ◐ AC-10 (email only; privacy notice content open) | **Waitlist form fields & data handling** | Need to define the minimum fields and the privacy notice. No privacy policy exists yet. |
| G-24 | **Brand identity, design system, marketing IA, art direction** | All open (§15). These are deliberately left to later phases. |
| G-25 | **What happens after joining the waitlist** | Confirmation, follow-up communication and invite process are undefined. |
| G-26 | **Marketing measurement** | "Unique eligible visitors" isn't defined (e.g. who is eligible?). |
| G-27 | **Competitor set** | None named. Differentiation can't be checked until the research phase. |

### 5.4 Documented requirement vs interpretation — quick reference
| Statement | Status |
|---|---|
| Primary audience is independent freelancers | **[PRD]** |
| The MVP is effectively single-user | **[Interpretation]** (G-01, G-02) |
| Primary conversion is waitlist sign-up | **[PRD]** |
| Lead the homepage with the fragmentation problem | **[Recommendation]** |
| The lifecycle spine is the hero workflow to show | **[Recommendation]**, supported by §15 "prioritise client-to-invoice" |
| P1 features may be shown as planned | **[PRD]** §14 |
| Non-goal features must not be shown at all | **[Interpretation]** of §5 + §12 content integrity |
| Problem statements are unvalidated hypotheses | **[PRD]** §2 |
| Success metrics are targets, not results | **[PRD]** §13 |

---

> Legend: ✅ resolved by an approved clarification (§A) · ◐ partially resolved.

## 6. Inputs carried forward to later phases
**[Recommendation]**
1. Decide how to handle G-01/G-03 in marketing: present FlowDesk as freelancer-first, with agency and reporting capabilities framed as planned.
2. Resolve or explicitly defer G-21/G-22/G-23 before writing FAQ and form copy.
3. Treat the client-to-invoice spine as the main storyline in research and design.
4. Include a short "what FlowDesk is / isn't" message in the site structure, because of the risk noted in §15 that financial terminology could mislead.
5. Keep all demo data fictional and visibly illustrative. Label conceptual UI as such.
