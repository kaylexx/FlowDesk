# FlowDesk — Product Requirements Document

**Version:** 1.0  
**Status:** Proposed MVP — fictional product for a design experiment  
**Product category:** Freelance business management SaaS  
**Platform:** Responsive web application  
**Audience:** Product, design and engineering teams

## 1. Executive summary
FlowDesk is a unified business workspace for independent freelancers and small creative agencies. It brings client management, projects, proposals, contracts, time tracking, invoicing and business reporting into one connected experience. Its purpose is to reduce administrative fragmentation so independent professionals can focus on delivering client work.

## 2. Background and problem statement
Freelancers often distribute business operations across spreadsheets, email, task managers, document editors and invoicing tools. Information becomes fragmented, deadlines and payment follow-ups are missed, and it is difficult to understand the overall health of the business. Small agencies face similar problems as their client and project volume grows.

These are product hypotheses, not validated research findings. Discovery should validate their frequency and severity before commercial launch.

## 3. Vision and value proposition
**Vision:** Make running an independent service business as manageable as doing the work itself.

**Mission:** Connect the administrative lifecycle of client work in a single accessible workspace.

**Value proposition:** Manage the journey from first client enquiry to final invoice without repeatedly entering the same information across disconnected tools.

## 4. Target users
| Segment | Needs | Priority |
|---|---|---|
| Independent designers, developers, writers and consultants | Manage several clients, deliverables and invoices without complex administration | Primary |
| Small creative agencies (2–10 people) | Coordinate projects, responsibilities and client records | Secondary |
| New freelancers | Establish a repeatable business workflow | Secondary |

### Jobs to be done
- When a new client approaches me, I want to capture their details and prepare a proposal so I can move towards an agreement.
- When a project begins, I want to organise tasks and deadlines so I know what needs attention.
- When I complete work, I want to prepare an accurate invoice and track its status so I can follow up appropriately.
- When reviewing my business, I want to understand workload and recorded revenue without manually combining spreadsheets.

## 5. Goals and non-goals
### Goals
- Establish one connected record of clients, projects and billing documents.
- Reduce duplicate data entry across the client lifecycle.
- Make upcoming deadlines and outstanding invoices easy to identify.
- Support both fixed-price and hourly service engagements.
- Provide a low-friction onboarding experience for a new workspace.

### Non-goals for MVP
- Full accounting, tax filing, payroll or banking services.
- Native mobile applications.
- Public freelancer marketplace or lead generation.
- Integrated payment processing, automatic bank reconciliation or escrow.
- Legally certified electronic signatures.
- Advanced resource planning, AI automation or third-party integrations.

## 6. Roles and permissions
| Role | Permissions |
|---|---|
| Workspace owner | Manage workspace, members, clients, projects, documents, invoices and reporting |
| Team member | Access assigned projects, tasks and time entries; no financial reporting or workspace administration by default |
| External client | View only explicitly shared proposals, contracts or invoices through scoped links; no workspace access |

All access must be enforced server-side. Revoked or expired links must not expose document content.

## 7. Core product requirements
### FR-01 — Account and onboarding (P0)
Users can create an account, sign in, reset credentials and establish a workspace with a business name, timezone and default currency. Users may skip optional profile details and sample data. Empty workspaces provide a clear next action. Acceptance: a new owner can reach the dashboard and create a first client without entering billing information.

### FR-02 — Dashboard (P0)
Provide a consolidated view of active projects, upcoming deadlines, outstanding invoices, recorded payments and recent activity. Offer shortcuts to create a client, project, proposal or invoice. Financial summaries are visible only to authorised roles. Acceptance: dashboard values reconcile with underlying records; empty, loading and error states are distinguishable.

### FR-03 — Client management (P0)
Create, view, search, edit and archive client records. Store name, company, contact details, notes and status (lead, active, inactive). A client detail view exposes linked projects, proposals, contracts and invoices. Acceptance: archiving a client preserves historical records; duplicate names do not cause accidental merging.

### FR-04 — Project and task management (P0)
Create a project linked to a client, with title, description, billing model, start date, due date, status and optional budget. Project statuses: planned, active, on hold, completed, archived. Create tasks with assignee, due date and status (to do, in progress, done). Support list and board views. Acceptance: task changes appear consistently in both views; completed projects retain their history.

### FR-05 — Proposals (P0)
Create proposals from a client record with scope, deliverables, timeline, line items, total, validity date and terms. Save drafts and share a scoped link. Track draft, shared, accepted, declined and expired states. Client acceptance records a timestamp and accepted version. Acceptance: editing a shared proposal creates a new version rather than silently changing an accepted agreement.

### FR-06 — Contracts (P1)
Create a contract document from an accepted proposal or manually, including parties, scope, terms and dates. Support draft, shared and acknowledged states and PDF export. Acknowledgement is a recorded workflow event, not a claim of certified electronic signature. Acceptance: an acknowledged version is preserved and subsequent changes require a new version.

### FR-07 — Time tracking (P0)
Record time against projects and optional tasks using a timer or manual entry. Store duration, date, description and billable status. Prevent overlapping active timers for one user. Allow correction before billing; preserve billed entry history. Acceptance: billable time totals can be used to prepare hourly invoice line items without duplicate billing.

### FR-08 — Invoicing (P0)
Create invoices linked to clients and optionally projects. Support fixed-price line items or billable time, quantities, rates, optional tax and discounts, issue date, due date and payment instructions. Export PDF and share a scoped link. Track draft, issued, partially paid, paid, overdue and void states. Acceptance: totals are calculated consistently, invoice numbers are unique per workspace, and issued invoices cannot be silently overwritten.

### FR-09 — Payment records (P0)
Owners manually record external payments against issued invoices with amount, date and optional reference. Outstanding balance is calculated from invoice total minus recorded payments. Support partial payments and correction with audit history. No money is moved by FlowDesk. Acceptance: a partial payment updates the balance; a fully paid invoice is marked paid; reporting uses recorded payments, not assumed bank deposits.

### FR-10 — Business reporting (P1)
Show invoiced amounts, recorded payments, outstanding balances, billable hours and project counts for a selected period. Provide filters by client and project. Do not aggregate different currencies into a single total without an explicit conversion method; MVP uses workspace default currency for new invoices. Acceptance: reporting totals match source records and distinguish invoiced amounts from received payments.

### FR-11 — Team collaboration (P1)
Owners can invite and remove team members and assign projects and tasks. Members can update assigned work and record time. Acceptance: removed members lose access immediately; historical assignments remain attributable.

### FR-12 — Workspace settings (P0)
Manage business profile, default currency, timezone, invoice numbering preferences and notification settings. Provide account and workspace data export and deletion request flows. Acceptance: settings changes do not retroactively alter issued financial documents.

## 8. End-to-end user journeys
### Journey A — First-time activation
Sign up → create workspace → add first client → create first project → add first task → view dashboard.

### Journey B — Client acquisition
Create lead → prepare proposal → share proposal → client accepts → optionally prepare contract → create project → mark client active.

### Journey C — Work to invoice
Open project → complete tasks → record billable time (if hourly) → prepare invoice → review totals → issue invoice → share with client.

### Journey D — Payment follow-up
Review outstanding invoices → open invoice → follow up externally → record payment → review updated balance and dashboard.

### Journey E — Business review
Select reporting period → inspect recorded payments, invoices and workload → identify outstanding items → open relevant records.

## 9. Product information architecture
The following describes functional destinations, not prescribed navigation styling.
- Authentication and onboarding
- Dashboard
- Clients: directory and client detail
- Projects: directory, project detail, task list and board
- Proposals and contracts: document list, editor, detail and shared view
- Time tracking: timer, entries and summaries
- Invoices: list, editor, detail and shared view
- Reports
- Workspace and account settings

## 10. Core data entities and relationships
| Entity | Key relationships |
|---|---|
| Workspace | Owns users, clients and business records |
| Client | Belongs to workspace; has projects and documents |
| Project | Belongs to client; has tasks and time entries |
| Task | Belongs to project; may have assignee |
| Proposal | Belongs to client; may lead to contract or project |
| Contract | Belongs to client; may reference proposal |
| Time entry | Belongs to user and project; may reference task or invoice |
| Invoice | Belongs to client; may reference project and time entries |
| Payment record | Belongs to invoice; represents externally received payment |

## 11. Experience and non-functional requirements
- Responsive layouts for desktop and mobile browsers; key workflows remain usable on smaller screens.
- Target WCAG 2.2 AA accessibility, including keyboard navigation, focus visibility, semantic labels and contrast.
- Provide loading, empty, error, success and permission-denied states for major workflows.
- Validate input and preserve unsaved work where practical; confirm destructive actions.
- Use secure authentication, encrypted transport, tenant isolation and scoped sharing links.
- Avoid exposing client personal information in public marketing materials; use synthetic demo data.
- Preserve financial document versions and payment correction history.
- Proposed performance target: common authenticated views load within two seconds at the 75th percentile under representative test conditions; validate during implementation.

## 12. Marketing website requirements
### Objective
Communicate FlowDesk's value to prospective freelancers and small agencies and encourage them to express interest in the product.

### Primary conversion
Join the waitlist for early access. The product is pre-launch; do not imply that sign-up, payments or live product access are currently available.

### Secondary objective
Help visitors understand how the connected client-to-invoice workflow works and whether the product suits their business.

### Required communication outcomes
- Explain the product and audience clearly on first view.
- Communicate the problem of fragmented administration and the benefit of a connected workspace.
- Demonstrate client management, project management, proposals, time tracking, invoicing and payment tracking using accurate conceptual UI.
- Explain the end-to-end workflow and distinguish payment tracking from payment processing.
- Address common questions about audience, platform, availability and product scope.
- Provide a clear early-access conversion path and appropriate privacy information for waitlist collection.

### Website scope
Design a responsive marketing homepage, including an early-access form or clear path to it. Other public pages may be proposed but are not required for this experiment. Section order, visual hierarchy, copy, visual assets, typography, colour palette and component styling are intentionally delegated to the design process.

### Content integrity
Use fictional client names and illustrative dashboard data. Do not invent testimonials, customer logos, adoption statistics, revenue improvements, awards, pricing, integrations or security certifications. Conceptual product screenshots must not be presented as evidence of a live product.

## 13. Success metrics and validation
The following are proposed hypotheses and targets, not measured results.
| Metric | Definition / initial target |
|---|---|
| Marketing conversion | Completed waitlist submissions / unique eligible visitors; initial hypothesis 5% |
| Message comprehension | At least 4 of 5 representative usability participants can explain the product and its intended audience |
| Activation | At least 60% of new workspaces create a client and project within seven days of access |
| Core task usability | At least 80% of representative test participants complete client-to-invoice tasks without moderator assistance |
| Financial accuracy | All defined invoice and payment reconciliation test cases pass |
| Retention | Measure week-four active workspace rate after launch; establish baseline before setting a target |

## 14. Release priorities
P0 is required for the initial usable MVP: onboarding, dashboard, clients, projects, proposals, time tracking, invoices, manual payment records and settings. P1 is the next release increment: contracts, expanded reporting and team collaboration. Marketing may describe P1 as planned, not currently available.

## 15. Risks, assumptions and open questions
- Assumption: independent service professionals prefer a unified workflow over separate specialist tools; validate through interviews.
- Risk: broad feature scope may dilute the initial experience; prioritise the client-to-invoice journey.
- Risk: financial terminology may imply payment processing or accounting compliance; communicate limitations clearly.
- Open: pricing model, launch geography, tax requirements, notification delivery, data retention policy and detailed team permissions.
- Open: brand identity, visual design system, marketing information architecture and product art direction.
- No user research, live application or commercial claims have been verified because FlowDesk is fictional.

## 16. Definition of done for the design experiment
The marketing design accurately represents the PRD, clearly communicates the value proposition, uses original product-specific content, distinguishes planned from MVP features, and provides a coherent responsive early-access journey. The design should be editable in Figma where the available tools permit. No application implementation is required in this phase.
