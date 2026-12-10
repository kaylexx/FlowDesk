/**
 * Approved homepage copy (WEBSITE_COPY.md, Phase 9.3 state; curly apostrophes, DC-02).
 * Single source for the repeated structures (steps, cards, tiles, FAQ). One-off strings stay in the sections.
 */

export const STEPS = [
  {
    title: 'Capture the enquiry',
    text: 'Add a new client as a lead, with their contact details and notes. Everything that follows links back to them.',
    caption: 'New lead · Contact details · Notes',
  },
  {
    title: 'Send a proposal they can accept',
    text: 'Set out the scope, deliverables, timeline and price, then share a private link. When your client accepts, FlowDesk records when they did and the exact version they agreed to.',
    caption: 'Accepted · Version 2 · Timestamp recorded',
  },
  {
    title: 'Turn it into a project',
    text: 'Convert the accepted proposal into a project, and the client, scope and pricing come with it. Break the work into tasks and switch between list and board.',
    caption: 'Created from proposal · Board view',
  },
  {
    title: 'Track your time',
    text: 'Start a timer or add hours afterwards. Mark what’s billable and fix entries before you invoice.',
    caption: 'Timer running · Billable',
  },
  {
    title: 'Invoice, then record what’s paid',
    text: 'Build the invoice from fixed-price items or billable hours. When your client pays you directly, record the payment and the balance updates. FlowDesk tracks payments; it never processes them.',
    caption: 'Partially paid · Balance updated',
  },
] as const;

export const PLANNED_NOTE = 'Contracts created from accepted proposals are planned for a later release.';

export const CARDS = [
  {
    title: 'See what needs you today',
    text: 'Active projects, upcoming deadlines and outstanding invoices on one screen, with shortcuts to create what comes next.',
  },
  {
    title: 'Fixed-price or hourly',
    text: 'Choose a billing model for each project. For hourly work, billable time becomes invoice lines, and hours that are already billed can’t be billed again.',
  },
  {
    title: 'Every proposal version, on record',
    text: 'Editing a shared proposal creates a new version, so you can always see which version your client accepted and when. Issued invoices can’t be silently overwritten either.',
  },
  {
    title: 'Clients see only what you share',
    text: 'Send proposals and invoices as private links. Your clients never get access to your workspace.',
  },
] as const;

export const TILES = [
  ['Clients', 'Every contact, note and document for a client in one record.'],
  ['Proposals', 'Share a private link and see exactly which version your client accepted.'],
  ['Projects and tasks', 'Turn accepted proposals into projects, then plan in a list or on a board.'],
  ['Time tracking', 'Run a timer or log hours later, and mark what’s billable.'],
  ['Invoices', 'Bill fixed-price items or billable hours, as a PDF or a private link.'],
  ['Payment records', 'Record what you’ve received and see the balance still owed.'],
  ['Dashboard', 'Deadlines, outstanding invoices and recent activity on one screen.'],
  ['Workspace settings', 'Set your currency, timezone and invoice numbering, and export your data.'],
] as const;

export const FAQ = [
  ['Is FlowDesk available now?', 'Not yet. FlowDesk is a product concept in development, and no launch date has been announced. You can explore the proposed features and try the demo waitlist.'],
  ['Does FlowDesk process payments?', 'No. Your clients pay you the way they already do, by bank transfer or whatever you’ve agreed. You record each payment in FlowDesk, and the invoice balance updates. FlowDesk never holds, moves or collects money.'],
  ['How much will it cost?', 'We haven’t announced pricing yet. Joining the waitlist is free and doesn’t commit you to anything.'],
  ['Who is FlowDesk for?', 'Independent freelancers first: designers, developers, writers, consultants and anyone running client work on their own. Small studios can use it to run the business side today. Team features are planned.'],
  ['Is it accounting software?', 'No. FlowDesk covers the client side of your business: proposals, projects, time, invoices and payment records. It doesn’t do bookkeeping, tax filing or payroll. You can add tax to an invoice, but FlowDesk doesn’t work out what you owe.'],
  ['Can I use it on my phone?', 'Yes, in your mobile browser. FlowDesk is a responsive web app built to work on desktop and mobile screens. There are no native iOS or Android apps.'],
  ['Can my team use FlowDesk?', 'At launch, FlowDesk is designed for the person running the business. Inviting team members and assigning them work is planned for a later release.'],
  ['Does it connect to my other tools?', 'Not in the first release. FlowDesk doesn’t include integrations with other software. You’ll be able to export your workspace data from settings.'],
  ['What happens after I join the waitlist?', 'This waitlist is part of the FlowDesk product concept. You can try the sign-up experience, but your email address won’t be submitted or stored, and no confirmation email will be sent.'],
] as const;
