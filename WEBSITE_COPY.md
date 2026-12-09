# FlowDesk Marketing Homepage: Proposed Copy

**Phase:** 3. Website information architecture and content strategy.
**Date:** 2026-12-07
**Status:** Approved 2026-12-07, revised to apply the Phase 3 decisions D-01 to D-07 and refinements RF-01 to RF-05 (see WEBSITE_IA.md §0). Section IDs match [WEBSITE_IA.md](WEBSITE_IA.md); visual IDs match [PRODUCT_VISUALS.md](PRODUCT_VISUALS.md).
**Phase 9.3 update (2026-12-09, closure corrections approved):** O-01 success copy, the demo microline in every form context (Decision 07), the FAQ 1 and FAQ 9 answers (Decisions 05–06), the submission-error copy and "Try again" (Decisions 02–04) are applied in Figma. Apostrophes are curly throughout (DC-02).

## Voice and writing rules

**Voice:** a calm, competent peer who has freelanced. Plain words, short sentences, specific nouns ("proposal", "billable hours", "balance") rather than abstractions ("productivity", "seamless", "supercharge").

| Do | Don't |
|---|---|
| Name the real object: proposal, invoice, hours, balance | "Streamline", "seamless", "all-in-one", "revolutionise", "supercharge", "effortless", "AI-powered" |
| Say what FlowDesk *does*, in the present tense, for P0 features | Claim outcomes: "save 10 hours a week", "get paid faster", "trusted by…" |
| Say "planned" for contracts, expanded reporting and team collaboration | Give dates or an order for planned features |
| Say "records" or "tracks" payments | "Get paid", "Pay now", "collect payments", "accept payments" |
| Say "early access" / "join the waitlist" | "Sign up", "Get started", "Start free", "Try", "Book a demo" |
| Say "not announced yet" for price and date | Hint at pricing ("free forever", "affordable") or launch ("coming soon", "this spring") |
| Use sentence case for every heading, label and button | Title Case or ALL CAPS copy (visual styling of eyebrows is decided later) |

**Source key** (the last column of each table): `PRD §/FR` · `AC-xx` (approved clarification) · `—` (structural or microcopy only). Anything marked **⚠ Pending** depends on an open question in WEBSITE_IA.md §12. Placeholder wording is shown in square brackets and must not ship as written.

---

## Page metadata

| Item | Copy | Notes |
|---|---|---|
| Page title | FlowDesk: from first enquiry to final invoice | ≈ 45 characters |
| Meta description | FlowDesk is a design concept for freelancers: clients, proposals, projects, time and invoices in one connected workspace. Explore it and try the demo waitlist. | 159 characters. **Replaced 2026-12-09 (MD-01, D9-15)**; previous wording implied real early access. |
| Social share title | FlowDesk: the business side of freelancing, connected | |
| Social share description | One workspace from first enquiry to final invoice. A product design concept with a demo waitlist. | **Replaced 2026-12-09 (MD-01)** |

---

## S00 Navigation

| Element | Copy | Source |
|---|---|---|
| Logo | FlowDesk | ⚠ OQ-08 (lockup) |
| Link 1 | How it works | — |
| Link 2 | Features | — |
| Link 3 | What's included | — |
| Link 4 | FAQ | — |
| Button | Join the waitlist | AC-09 |
| Mobile menu button (accessible name) | Open menu / Close menu | — |
| Skip link (first focusable element) | Skip to content | PRD §11 |

---

## S01 Hero

| Element | Copy | Source |
|---|---|---|
| Badge | Early access · Built for independent freelancers | AC-01, AC-09 |
| **H1** | **From first enquiry to final invoice.** | PRD §3 |
| Sub-copy | FlowDesk keeps your clients, proposals, projects, time and invoices in one connected workspace. Enter details once, and always know what's due and who owes you. | PRD §1, §3, §5 |
| Form label | Email address | AC-10 |
| Field placeholder | you@example.com | — |
| Button | Join the waitlist | AC-09 |
| Microline | This is a demo waitlist. Your email won't be submitted or stored. [Privacy notice] | **Decision 07 (9.3 approval, 2026-12-09).** Was "In development, with no launch date yet." Visible before submission; wraps to 2 lines (no longer one line). The [Privacy notice] link is underlined (AX-10) and goes to the concept privacy-notice page (D9-07). The launch status is still stated by the badge, the FAQ 1 answer and the S09 supporting line. |

> No secondary hero link (RF-02). "How it works" is reached from the nav.

**Alternative H1s** (for review; the recommended one is above):
- "Your client work, connected from enquiry to invoice." (more descriptive, less punchy)
- "Run the business side without the five tabs." (problem-led; puts category clarity on the sub-copy)

**Why this H1:** it states the value proposition from PRD §3 in six words, and it names the start and end of the journey. Freelancers recognise both as their own milestones. It is not generic: it couldn't describe Hirely or a to-do app.

---

## S02 Product preview + audience line

| Element | Copy | Source |
|---|---|---|
| Visual | PV-01 / PV-01m | FR-02 |
| Caption | Illustrative concept. All data shown is fictional. | PRD §12 · D-05 |
| Audience line | Made for independent designers, developers, writers and consultants, and the small studios they grow into. | PRD §4 · AC-01, AC-02 |
| Optional marquee items (if the mechanism is used) | Brand designers · Web developers · Copywriters · UX consultants · Illustrators · Strategists · Photographers · Small creative studios | PRD §4 (disciplines are illustrative, not customers) |

> The marquee lists **kinds of work**, never company names, so it cannot be read as a client list. If it might still be mistaken for social proof, use the static audience line only.

---

## S03 Problem statement

| Element | Copy | Source |
|---|---|---|
| Eyebrow | The problem | — |
| **Statement** | **A proposal in one doc. Hours in a spreadsheet. Invoices in another app. And the only thing connecting them is you.** | PRD §2 |
| Supporting line | Each tool does its own job. None of them know about the others, so client details get copied from place to place and the full picture lives in your head. | PRD §2 |

**Alternative statement:** "Your client work happens in one place. The admin around it lives in five."

> Written as a recognisable situation, not a statistic (PRD §2: these are hypotheses). No "most freelancers…" claims.

---

## S04 Connected approach

| Element | Copy | Source |
|---|---|---|
| Eyebrow | The connected way | — |
| **H2** | **Enter it once. Use it all the way through.** | PRD §3, §5 |
| Description | In FlowDesk, each step starts with what the last one produced. | PRD §3 · AC-06 |
| Principle 1 title | One record per client | PRD §5, FR-03 |
| Principle 1 text | Contact details, proposals, projects and invoices sit together, so the latest version is always where you expect it. | FR-03 |
| Principle 2 title | Details carry forward | AC-06, FR-07, FR-08 |
| Principle 2 text | An accepted proposal becomes a project with its scope and pricing. Billable hours become invoice lines. | AC-06, FR-07, FR-08 |
| Principle 3 title | See what's due and owed | FR-02, PRD §5 |
| Principle 3 text | Your dashboard shows upcoming deadlines, outstanding invoices and the payments you've recorded. | FR-02 · AC-04 |

---

## S05 How it works (`#how-it-works`)

| Element | Copy | Source |
|---|---|---|
| Eyebrow | How it works | — |
| **H2** | **One thread, from enquiry to paid.** | PRD §8 B–D |
| Description | Follow one client through FlowDesk. Each step picks up where the last one finished. | PRD §3 |
| Button | Join the waitlist | AC-09 |
| Skip link (accessible, before the scroll track) | Skip the walkthrough | PRD §11 |

### Steps

| # | Step title | Step description | Fragment caption (inside or under the visual) | Visual | Source |
|---|---|---|---|---|---|
| 1 | **Capture the enquiry** | Add a new client as a lead, with their contact details and notes. Everything that follows links back to them. | New lead · Contact details · Notes | PV-03 | FR-03, Journey B |
| 2 | **Send a proposal they can accept** | Set out the scope, deliverables, timeline and price, then share a private link. When your client accepts, FlowDesk records when they did and the exact version they agreed to. | Accepted · Version 2 · Timestamp recorded | PV-04 | FR-05 |
| 2a | *Planned note (small, under step 2)* | Contracts created from accepted proposals are planned for a later release. | — | — | FR-06 (P1), PRD §14 |
| 3 | **Turn it into a project** | Convert the accepted proposal into a project, and the client, scope and pricing come with it. Break the work into tasks and switch between list and board. | Created from proposal · Board view | PV-05 | AC-06, FR-04 |
| 4 | **Track your time** | Start a timer or add hours afterwards. Mark what's billable and fix entries before you invoice. | Timer running · Billable | PV-06 | FR-07 |
| 5 | **Invoice, then record what's paid** | Build the invoice from fixed-price items or billable hours. When your client pays you directly, record the payment and the balance updates. FlowDesk tracks payments; it never processes them. | Partially paid · Balance updated | PV-07 | FR-08, FR-09 · AC-07 |

---

## S06 Built for the details (`#features`)

| Element | Copy | Source |
|---|---|---|
| Eyebrow | Built for the details | — |
| **H2** | **The details that keep the business side honest.** | PRD §5, §11 |
| Description | Clear numbers, a full proposal history, and a professional face for your clients. | FR-05, FR-08, FR-09, §6 |

| Card | Title | Description | Visual | Source |
|---|---|---|---|---|
| A | **See what needs you today** | Active projects, upcoming deadlines and outstanding invoices on one screen, with shortcuts to create what comes next. | PV-08 | FR-02 · AC-04 |
| B | **Fixed-price or hourly** | Choose a billing model for each project. For hourly work, billable time becomes invoice lines, and hours that are already billed can't be billed again. | PV-09 | PRD §5, FR-04, FR-07, FR-08 |
| C | **Every proposal version, on record** | Editing a shared proposal creates a new version, so you can always see which version your client accepted and when. Issued invoices can't be silently overwritten either. | PV-10 | FR-05, FR-08, §11 · RF-03 |
| D | **Clients see only what you share** | Send proposals and invoices as private links. Your clients never get access to your workspace. | PV-11 | PRD §6, FR-05, FR-08 |

---

## S07 What's included (`#scope`)

Value first (RF-04). The capabilities dominate; "Planned" and "Not included" are short and secondary.

| Element | Copy | Source |
|---|---|---|
| Eyebrow | What's included | — |
| **H2** | **Everything from enquiry to invoice, in the first release.** | PRD §14 P0 |
| Description | The tools a freelancer needs to run client work, connected from day one. | PRD §1, §3 |

### Capability tiles (primary, 8)
| # | Name | One-line benefit | Source |
|---|---|---|---|
| 1 | Clients | Every contact, note and document for a client in one record. | FR-03 |
| 2 | Proposals | Share a private link and see exactly which version your client accepted. | FR-05 |
| 3 | Projects and tasks | Turn accepted proposals into projects, then plan in a list or on a board. | AC-06, FR-04 |
| 4 | Time tracking | Run a timer or log hours later, and mark what's billable. | FR-07 |
| 5 | Invoices | Bill fixed-price items or billable hours, as a PDF or a private link. | FR-08 |
| 6 | Payment records | Record what you've received and see the balance still owed. | FR-09 |
| 7 | Dashboard | Deadlines, outstanding invoices and recent activity on one screen. | FR-02 · AC-04 |
| 8 | Workspace settings | Set your currency, timezone and invoice numbering, and export your data. | FR-12 |

### Secondary
| Element | Copy | Source |
|---|---|---|
| Planned (heading) | Planned | PRD §14 |
| Planned (items) | Contracts from accepted proposals · Expanded reporting · Team collaboration for small studios | FR-06, FR-10, FR-11 · AC-03, AC-05 |
| Not included (single line) | **Not included:** payment processing · accounting, tax or payroll · native mobile apps | PRD §5 · AC-07 · D-06 |
| Footnote (optional) | Planned features aren't scheduled yet. | AC-11 · OQ-06 |

> "Certified e-signatures" was removed from the list. It only matters in the context of contracts, which are planned, and listing it added a limitation without helping the visitor (RF-04).

---

## S08 FAQ (`#faq`)

| Element | Copy | Source |
|---|---|---|
| **H2** | **Questions, answered.** | — |
| Description | Still wondering about something? Here's what we can say right now. | — |
| Button | Join the waitlist | AC-09 |

Questions are ordered by how strongly they block conversion. All items start collapsed; item 1 can start open.

| # | Question | Answer | Source |
|---|---|---|---|
| 1 | **Is FlowDesk available now?** | Not yet. FlowDesk is a product concept in development, and no launch date has been announced. You can explore the proposed features and try the demo waitlist. | PRD §12 · AC-09, AC-11 · **Decision 06 (2026-12-09)**: removes the implication that the demo form leads to early-access updates. Was: "…we haven't announced a launch date. Join the waitlist to hear about early access." |
| 2 | **Does FlowDesk process payments?** | No. Your clients pay you the way they already do, by bank transfer or whatever you've agreed. You record each payment in FlowDesk, and the invoice balance updates. FlowDesk never holds, moves or collects money. | FR-09 · AC-07 |
| 3 | **How much will it cost?** | We haven't announced pricing yet. Joining the waitlist is free and doesn't commit you to anything. | AC-08 |
| 4 | **Who is FlowDesk for?** | Independent freelancers first: designers, developers, writers, consultants and anyone running client work on their own. Small studios can use it to run the business side today. Team features are planned. | PRD §4 · AC-01 to AC-03 |
| 5 | **Is it accounting software?** | No. FlowDesk covers the client side of your business: proposals, projects, time, invoices and payment records. It doesn't do bookkeeping, tax filing or payroll. You can add tax to an invoice, but FlowDesk doesn't work out what you owe. | PRD §5, FR-08 |
| 6 | **Can I use it on my phone?** | Yes, in your mobile browser. FlowDesk is a responsive web app built to work on desktop and mobile screens. There are no native iOS or Android apps. | PRD header, §5, §11 |
| 7 | **Can my team use FlowDesk?** | At launch, FlowDesk is designed for the person running the business. Inviting team members and assigning them work is planned for a later release. | FR-11 (P1) · AC-03 |
| 8 | **Does it connect to my other tools?** | Not in the first release. FlowDesk doesn't include integrations with other software. You'll be able to export your workspace data from settings. | PRD §5, FR-12 |
| 9 | **What happens after I join the waitlist?** | This waitlist is part of the FlowDesk product concept. You can try the sign-up experience, but your email address won't be submitted or stored, and no confirmation email will be sent. | D9-08 · **Decision 05 (2026-12-09)**. Supersedes the 9.3 interim wording ("…our privacy notice explains more."). |

> **Resolved (Decision 06, 2026-12-09):** the FAQ 1 answer no longer implies that the demo waitlist sends early-access updates.

> **Removed on purpose:** "Is my data secure?" A truthful answer needs security details the PRD doesn't commit to publicly ([Ref] X7). Revisit if a security statement is approved.

---

## S09 Early-access waitlist (`#waitlist`)

| Element | Copy | Source |
|---|---|---|
| Eyebrow | Early access | AC-09 |
| **Display headline** | **Bring the business side of your work together.** | PRD §1, §3 |
| Supporting line | FlowDesk is in development. All it takes to join the waitlist is your email. | AC-10, AC-11 · D-02 |
| Form label | Email address | AC-10 |
| Placeholder | you@example.com | — |
| Button | Join the waitlist | AC-09 |
| Privacy microline | This is a demo waitlist. Your email won't be submitted or stored. [Privacy notice] | **O-02 (approved 2026-12-08, applied Phase 9.3).** Was: "We'll only use your email for FlowDesk early-access updates." The link goes to the concept privacy-notice page (D9-07). Applies to the S09 form at every breakpoint. |

**Alternative headline:** "One place for every client, from enquiry to invoice."

### Form states (shared by S01 and S09)

> **Partly superseded by approved decisions D9-07 and D9-08 (2026-12-08, DESIGN_AUDIT.md §7).**
> - The form is a **simulated client-side demonstration**: no email is transmitted or stored.
> - The success copy below implies a real list ("We've saved your place…"), so it must be replaced with wording that states it is a demonstration.
> - The privacy microline "We'll only use your email for FlowDesk early-access updates" needs the same review.
> - The "[Privacy notice]" link goes to a dedicated concept privacy-notice page (D9-07).
> - The required states are: default, focused, empty error, invalid error, valid, submitting, simulated success, testable submission error, retry.
>
> **Resolved in Phase 9.3 (2026-12-09).** O-01 (success copy) and O-02 (microline) were approved with the 9.2 approval and are now applied in Figma (`8:329`, all instances). The table below is the current copy. The full behaviour spec is in [COMPONENT_SPECIFICATION.md](COMPONENT_SPECIFICATION.md) §D.

**Current form copy (Phase 9.3)**

| State | Copy | Notes |
|---|---|---|
| Label | Email address | Visible label, always shown |
| Placeholder | you@example.com | Not a substitute for the label |
| Button (default) | Join the waitlist | — |
| Button (submitting) | Joining… | Spinner. `aria-disabled="true"`; no Disabled variant |
| Error: empty | Enter your email address. | Under the field, with an error icon. Linked by `aria-describedby`; input `aria-invalid="true"` |
| Error: invalid format | Enter an email address like name@example.com. | Same |
| Error: simulated submission failure | Something went wrong. Please try again. | **Decision 02.** It doesn't imply a live backend or list. It is a separate element from the field errors (`role="alert"`); the entered email is kept |
| Button (retry) | Try again | **Decision 03.** The same submit button, relabelled after a failure. **Decision 04:** editing the email clears the submission error and restores "Join the waitlist" |
| **Success** heading | You're all set. | **O-01.** Replaces the form in place; focus moves to the heading |
| Success body | You've completed the FlowDesk waitlist demo. No email address has been submitted or stored. | **O-01.** No "Back to FlowDesk" action: nothing needs dismissing, because the success message replaces the form within the page |
| Already on the list | *Not applicable* | The demo stores nothing, so it can't know |

**Superseded copy (kept for the record)**
- ~~Error: couldn't submit — "Something went wrong on our side and you haven't been added yet. Please try again."~~ and the 9.3 interim "Something went wrong on our side. Please try again."
- ~~Hero microline — "In development, with no launch date yet."~~
- ~~FAQ 1 — "…Join the waitlist to hear about early access."~~
- ~~Success heading — "You're on the list."~~
- ~~Success body — "Thanks for your interest in FlowDesk. We've saved your place on the early-access list."~~
- ~~S09 microline — "We'll only use your email for FlowDesk early-access updates."~~

---

## S10 Footer

| Element | Copy | Source |
|---|---|---|
| Brand line | A connected workspace for freelance client work, from first enquiry to final invoice. | PRD §1 |
| Column: Product | How it works · Features · What's included · FAQ | — |
| Column: Early access | Join the waitlist | AC-09 |
| Column: Legal | Privacy notice | D-03 (reserved placeholder) |
| **Concept disclosure** (bottom row) | FlowDesk is a fictional product design concept. Product screens are illustrative and use fictional data. | PRD §12 · D-05 |
| Contact, social, legal entity, © line | **None.** Deliberately omitted. | D-07 |

---

## CTA inventory (mirrors WEBSITE_IA.md §6.1)

| # | Location | Type | Label |
|---|---|---|---|
| 1 | S00 Nav | Button | Join the waitlist |
| 2 | S01 Hero | Form (shared component) | Join the waitlist |
| 3 | S05 sticky column | Button | Join the waitlist |
| 4 | S08 FAQ left column | Button | Join the waitlist |
| 5 | S09 Final block | Form (shared component) | Join the waitlist |
| 6 | S10 Footer | Text link | Join the waitlist |

**6 entry points: 2 forms, 3 buttons, 1 text link.** No other CTA labels exist on the page.

---

## Product visual text alternatives (summary)

The full drafts are in PRODUCT_VISUALS.md. Every alternative states **the point of the visual**, starting with "Illustrative", for example:
> "Illustrative FlowDesk dashboard with fictional data: three active projects, the next deadline on 20 March, and four outstanding invoices totalling $6,450, one of them overdue."

---

## Words and phrases to avoid on this page

| Avoid | Why | Use instead |
|---|---|---|
| Sign up, Get started, Start free, Try FlowDesk, Book a demo, Log in | Imply a live product (PRD §12) | Join the waitlist |
| Get paid faster, collect payments, accept payments, pay now | Implies processing or outcomes (AC-07) | Record payments, track what's owed |
| Accounting, bookkeeping, tax-ready, compliant | Non-goal / unsupported claim (PRD §5, X7) | Invoices, payment records |
| Integrates with…, connects to… (other tools) | Non-goal (PRD §5) | — |
| AI, smart, automated, auto-… | Non-goal (PRD §5) | — |
| Analytics, insights, reports (as current features) | Expanded reporting is P1 (AC-05) | Dashboard, "expanded reporting is planned" |
| Teams, collaborate, invite (as current features) | P1 (AC-03) | "Team collaboration is planned" |
| Contracts, e-sign (as current features) | P1 / non-goal | "Contracts are planned" |
| Secure, encrypted, GDPR-compliant (as marketing claims) | Unverified (PRD §12) | — |
| Coming soon, launching in… | Launch date not announced (AC-11) | "In development", "not announced yet" |
| Trusted by, loved by, join X freelancers | Fabricated proof (AC-12) | — |
| Seamless, effortless, supercharge, all-in-one, revolutionary | Generic filler | Name the specific thing |

---

## Phase 9.8 additions (approved 2026-12-09, D9-15: HD-01 conditional, HD-02, MD-01, MD-02)

> These are new copy items for the routes defined in DEVELOPER_HANDOFF §6. They state only what the demonstration site does (D9-07, D9-08). **No legal entity, contact, data controller or compliance claim is made.** Statements marked ⚑ depend on the final implementation or hosting configuration. They must be re-checked before launch (IMPLEMENTATION_PLAN D7), and the privacy page as a whole should have legal review if the site is ever used beyond a design concept.

### Privacy notice page (`/privacy`, PC-01, D9-07)

Figma: desktop `156:2095`, mobile `156:2164` (page 04, section `156:2094`).

| Element | Copy | Notes |
|---|---|---|
| `<title>` | Privacy notice · FlowDesk | Already set in ACCESSIBILITY_SPECIFICATION §3.1 |
| Meta description | How the FlowDesk concept site handles information. The demo waitlist doesn't submit or store email addresses. | 109 characters |
| H1 | Privacy notice | One `<h1>` |
| Lead | FlowDesk is a fictional product design concept. This page explains how this demonstration website handles information. It is not the privacy policy of a real service. | |
| H2 | The demo waitlist | |
| Body | The waitlist form on this site is a demonstration. When you enter an email address and select Join the waitlist, the address is checked in your browser and a confirmation message is shown. | Matches D9-08 and FAQ 9 |
| Body | Your email address is not sent anywhere and is not stored, either on a server or in your browser. No confirmation email is sent, and nothing is added to a mailing list. Reloading the page clears the form. | ⚑ Verified by AT-43 – AT-48 (network and storage inspection) |
| H2 | Cookies, analytics and tracking | |
| Body | This site does not set cookies or use analytics, advertising or tracking scripts. Its fonts and images are served from this site, not from third parties. | ⚑ True of the planned build (self-hosted fonts, AS-05; no analytics). Must be re-verified on the deployed site: a hosting platform can inject cookies or analytics |
| H2 | Hosting | |
| Body | Like any website, this site is delivered by a hosting service. That service may keep standard technical logs of page requests, such as IP address, browser type and time, to operate and protect the site. These logs are not connected to the demo waitlist. | ⚑ Generic on purpose: the provider is not chosen (deployment dependency). Review once it is known |
| H2 | If FlowDesk became a real service | |
| Body | A real waitlist would collect email addresses and would need a full privacy policy explaining who collects them, why, how long they are kept and what rights you have. This concept collects none, so no such policy applies here. | D9-07: a production policy is required if real collection is ever introduced |
| Text link | Back to the homepage | → `/` |

The header and footer are the same as on the homepage. The nav links point to homepage anchors (`/#how-it-works` …).

### Not-found page (`/404`)

Figma (Phase 9.9): desktop `162:2377`, mobile `162:2455` (page 04, section `156:2094`). References: `exports/references/not-found/`. Header and footer as on the privacy page; centred content over the apricot glow.

| Element | Copy | Notes |
|---|---|---|
| `<title>` | Page not found · FlowDesk | |
| H1 | Page not found | |
| Numeral | 404 | Display style, `text/accent`; decorative (`aria-hidden`), the h1 carries the meaning |
| Body | This page doesn't exist. FlowDesk is a fictional product design concept with a single homepage. | |
| Primary button (link) | Go to the homepage | → `/`; Button Primary with arrow |
| Robots | `noindex` | |

### Metadata wording conflict (MD-01, **approved 2026-12-09**; applied to the metadata table at the top of this file)

The approved meta description ("…In development. Join the waitlist for early access.") and social description ("…Join the early-access waitlist.") imply the demo leads to real early access. Decision 06 removed that implication from FAQ 1, and D9-08 forbids it.

Proposed replacements:

| Item | Proposed copy | Length |
|---|---|---|
| Meta description | FlowDesk is a design concept for freelancers: clients, proposals, projects, time and invoices in one connected workspace. Explore it and try the demo waitlist. | 159 |
| Social share description | One workspace from first enquiry to final invoice. A product design concept with a demo waitlist. | 97 |
| `og:image:alt` | FlowDesk concept: the headline From first enquiry to final invoice beside an illustrative dashboard with fictional data. | — |

The page title and social title are unchanged. **MD-02 (approved):** every build is `noindex` by default; no production domain is set.

**HD-01 condition:** the ⚑ hosting-dependent statements stay as drafted and are re-checked only if the site is ever deployed (IMPLEMENTATION_PLAN D7, deferred).
