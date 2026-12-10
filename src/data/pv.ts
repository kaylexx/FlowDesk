/**
 * Fictional product-visual dataset (PRODUCT_VISUALS.md §2; DEVELOPER_HANDOFF §8).
 * Display strings are copied verbatim from the Figma components. Nothing is computed for display;
 * tests/unit/d3-pv.test.ts checks that the totals shown equal the sum of their rows (R7).
 */

export type Tone = 'success' | 'warning' | 'error' | 'neutral' | 'info';

/** Accessible names (ACCESSIBILITY §9, HD-04 amendments applied). Desktop and mobile share one name. */
export const PV_ALT = {
  pv01: 'Illustrative FlowDesk dashboard with fictional data: three active projects, the next deadline on March 20, and four outstanding invoices totalling $6,450, one of them overdue.',
  pv03: 'Illustrative client record for the fictional Fernhill Bakery, marked as a lead, with contact details and an option to create a proposal.',
  pv04: 'Illustrative proposal for Fernhill Bakery totalling $4,800, accepted by the client on March 3 at 10:42 AM, with version 2 recorded.',
  pv05: 'Illustrative project created from accepted proposal P-0014, carrying over the client, scope and hourly pricing of $80 an hour, with tasks on a board.',
  pv06: 'Illustrative time tracker with a timer running on the Fernhill Bakery homepage design task, and entries marked billable or non-billable.',
  pv07: 'Illustrative invoice INV-0027 for $2,400, marked partially paid after a $1,200 payment was recorded, leaving a balance of $1,200.',
  pv08: 'Illustrative dashboard cards showing three upcoming deadlines and four outstanding invoices totalling $6,450, one overdue.',
  pv09: 'Illustrative comparison of a fixed-price project at $3,500 and an hourly project at $80 an hour, with hourly time entries marked as billed on invoice INV-0027 or not yet billed.',
  pv10: 'Illustrative history showing proposal P-0014 moving from version 1 to version 2 and being accepted, an invoice locked after it was issued, and a corrected payment with its original amount preserved.',
  pv11: 'Illustrative client view of proposal P-0016 from Arden Design for $2,880, opened through a private link, with options to accept or decline.',
} as const;

export interface InvoiceRow {
  no: string;
  client: string;
  due: string;
  balance: string;
  status: string;
  tone: Tone;
  /** The Fernhill thread row (Figma "Followed" state, PV-01 only). */
  followed?: boolean;
}

/** Outstanding invoices, by due date (PV-01 and PV-08). Total shown: $6,450.00. */
export const OUTSTANDING: readonly InvoiceRow[] = [
  { no: 'INV-0024', client: 'Mosswood Books', due: 'Mar 2', balance: '$960.00', status: 'Overdue', tone: 'error' },
  { no: 'INV-0025', client: 'Halden & Co.', due: 'Mar 21', balance: '$1,750.00', status: 'Issued', tone: 'neutral' },
  { no: 'INV-0027', client: 'Fernhill Bakery', due: 'Mar 28', balance: '$1,200.00', status: 'Partially paid', tone: 'warning', followed: true },
  { no: 'INV-0026', client: 'Tessellate Labs', due: 'Mar 30', balance: '$2,540.00', status: 'Issued', tone: 'neutral' },
];
export const OUTSTANDING_TOTAL = '$6,450.00';

export const DEADLINES = [
  { task: 'Homepage design review', due: 'Mar 20', context: 'Fernhill Bakery · Website redesign' },
  { task: 'Logo concepts', due: 'Mar 21', context: 'Halden & Co. · Brand identity' },
  { task: 'Final print files', due: 'Mar 25', context: 'Mosswood Books · Catalogue redesign' },
] as const;

export const PROJECTS = [
  { name: 'Catalogue redesign', client: 'Mosswood Books', billing: 'Hourly · $80/h', due: 'Due Mar 25' },
  { name: 'Brand identity', client: 'Halden & Co.', billing: 'Fixed · $3,500', due: 'Due Apr 4' },
  { name: 'Website redesign', client: 'Fernhill Bakery', billing: 'Hourly · $80/h', due: 'Due Apr 15' },
] as const;

export const ACTIVITY = [
  { title: 'Payment of $1,200 recorded', meta: 'INV-0027 · Fernhill Bakery · Today', tone: 'success' },
  { title: 'Proposal P-0016 shared', meta: 'Brightwater Physio · Mar 17', tone: 'default' },
  { title: 'Invoice INV-0026 issued', meta: 'Tessellate Labs · Mar 16', tone: 'default' },
  { title: 'Brightwater Physio added as a lead', meta: 'Mar 15', tone: 'default' },
  { title: 'Invoice INV-0027 issued', meta: 'Fernhill Bakery · Mar 14', tone: 'default' },
] as const;

/** Line items: qty, rate, amount. P-0014 total $4,800.00; INV-0027 total $2,400.00. */
export const P0014_LINES = [
  ['Discovery & sitemap', '10 h', '$80.00', '$800.00'],
  ['Page design (homepage + 5 pages)', '30 h', '$80.00', '$2,400.00'],
  ['Build & launch support', '20 h', '$80.00', '$1,600.00'],
] as const;
export const P0014_TOTAL = '$4,800.00';

export const INV0027_LINES = [
  ['Discovery & sitemap', '10 h', '$80.00', '$800.00'],
  ['Page design', '20 h', '$80.00', '$1,600.00'],
] as const;
export const INV0027_TOTAL = '$2,400.00';
export const INV0027_PAID = '$1,200.00';
export const INV0027_BALANCE = '$1,200.00';

/** Parses "$1,750.00" → 1750. Used by the reconciliation test only. */
export const money = (s: string): number => Number(s.replace(/[$,]/g, ''));
