// Main navigation (WEBSITE_COPY S00; INTERACTION §4 anchor map). One list, used by the bar and the menu panel (AD-01).
export interface NavItem {
  label: string;
  /** Anchor id without '#'. */
  id: string;
}

export const MAIN_NAV: readonly NavItem[] = [
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Features', id: 'features' },
  { label: 'What’s included', id: 'scope' },
  { label: 'FAQ', id: 'faq' },
];

export type PageKind = 'home' | 'other';

/** Homepage links are in-page anchors; other pages link to the homepage anchors (DEVELOPER_HANDOFF §6). */
export const anchorHref = (id: string, page: PageKind): string => (page === 'home' ? `#${id}` : `/#${id}`);
