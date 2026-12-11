/**
 * Navigation (INTERACTION_SPECIFICATION §4, INT-NAV-01 – 08; ACCESSIBILITY AD-01, AD-02).
 * Scrolled state (sentinel at 24 px), menu (< 1024), in-page anchors with focus, scroll-spy.
 */
import { anchorOffset, mq, motionOk, nextFrame, onChange, token } from './util';

const TRACKED = ['how-it-works', 'features', 'scope', 'faq'];
const desktop = mq('(min-width: 1024px)');
const shortViewport = mq('(max-height: 479.98px)');

export function initNav(): void {
  const header = document.querySelector<HTMLElement>('.fd-header');
  if (!header) return;
  initScrolled(header);
  initMenu(header);
  initAnchors(header);
  initScrollSpy(header);
}

/* ---------- INT-NAV-02: Top → Scrolled after 24 px (sentinel observer, no scroll listener) ---------- */
function initScrolled(header: HTMLElement): void {
  const sentinel = document.createElement('div');
  sentinel.className = 'fd-scroll-sentinel';
  sentinel.setAttribute('aria-hidden', 'true');
  document.body.prepend(sentinel);
  let first = true;
  new IntersectionObserver(([entry]) => {
    const scrolled = !entry.isIntersecting;
    if (first) {
      // Restored mid-page: set the state without a transition.
      header.classList.add('fd-no-transition');
      requestAnimationFrame(() => requestAnimationFrame(() => header.classList.remove('fd-no-transition')));
      first = false;
    }
    header.toggleAttribute('data-scrolled', scrolled);
  }).observe(sentinel);
}

/* ---------- INT-NAV-04 / 05: menu ---------- */
let closeMenuRef: ((opts?: { returnFocus?: boolean; instant?: boolean }) => void) | null = null;
export const closeMenu = (opts?: { returnFocus?: boolean; instant?: boolean }) => closeMenuRef?.(opts);

function initMenu(header: HTMLElement): void {
  const trigger = header.querySelector<HTMLButtonElement>('.fd-menu-trigger');
  const panel = header.querySelector<HTMLElement>('#site-menu');
  const scrim = header.querySelector<HTMLElement>('.fd-menu-scrim');
  if (!trigger || !panel) return;
  const root = document.documentElement;
  const outside = () => [document.querySelector('main'), document.querySelector('footer'), document.querySelector('.fd-skip-link')]
    .filter((el): el is HTMLElement => !!el);
  let open = false;
  let timer = 0;

  const setTrigger = (expanded: boolean) => {
    trigger.setAttribute('aria-expanded', String(expanded));
    trigger.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
  };

  const openMenu = async () => {
    if (open) return;
    open = true;
    clearTimeout(timer);
    setTrigger(true);
    header.setAttribute('data-menu-open', '');
    outside().forEach((el) => (el.inert = true));
    // Classic scrollbars: replace the scrollbar's width with body padding so nothing underneath moves; the header
    // bar and panel extend back over it (enhance.css / Header.astro). Overlay scrollbars measure 0: no change.
    const scrollbar = Math.max(0, window.innerWidth - root.clientWidth);
    root.style.setProperty('--fd-scrollbar-comp', `${scrollbar}px`);
    root.classList.add('fd-scroll-locked');
    await nextFrame();
    if (!open) return; // closed again during the frame: the latest request wins
    header.setAttribute('data-menu-shown', '');
    // preventScroll: the header is sticky; without it Chromium/WebKit scroll the page to clear scroll-padding-top.
    panel.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  };

  const close = ({ returnFocus = true, instant = false } = {}) => {
    if (!open) return;
    open = false;
    setTrigger(false);
    header.removeAttribute('data-menu-shown');
    outside().forEach((el) => (el.inert = false));
    root.classList.remove('fd-scroll-locked');
    root.style.removeProperty('--fd-scrollbar-comp');
    const finish = () => header.removeAttribute('data-menu-open');
    clearTimeout(timer);
    if (instant || !motionOk()) finish();
    else timer = window.setTimeout(finish, token('--fd-motion-duration-fast'));
    if (returnFocus) trigger.focus({ preventScroll: true });
  };
  closeMenuRef = close;

  trigger.addEventListener('click', () => (open ? close() : void openMenu()));
  scrim?.addEventListener('click', () => close());
  header.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      close();
    }
  });
  // Resize to ≥ 1024 or below 480 px height while open: close instantly, release the lock.
  onChange(desktop, () => desktop.matches && close({ returnFocus: false, instant: true }));
  onChange(shortViewport, () => close({ returnFocus: false, instant: true }));
  window.addEventListener('popstate', () => close({ returnFocus: false, instant: true }));

  header.setAttribute('data-menu-ready', '');
  root.classList.add('fd-nav-ready');
  root.classList.remove('fd-nav-pending');
}

/* ---------- INT-NAV-06 / 08: in-page anchors move focus to the target ---------- */
function focusTarget(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  let el: HTMLElement | null = null;
  if (id === 'waitlist') {
    const form = target.querySelector<HTMLElement>('.fd-form');
    const success = form?.querySelector<HTMLElement>('.fd-form__success:not([hidden]) [tabindex="-1"]');
    el = success ?? form?.querySelector<HTMLElement>('.fd-form__input') ?? null;
  }
  if (!el) {
    const labelled = target.getAttribute('aria-labelledby');
    el = (labelled && document.getElementById(labelled)) || target.querySelector<HTMLElement>('h1, h2') || target;
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  }
  el.focus({ preventScroll: true });
}

function afterScroll(fn: () => void): void {
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    window.removeEventListener('scrollend', run);
    fn();
  };
  if ('onscrollend' in window) window.addEventListener('scrollend', run, { once: true });
  window.setTimeout(run, 'onscrollend' in window ? 2000 : 900);
}

function initAnchors(header: HTMLElement): void {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#main') return;
    const id = decodeURIComponent(url.hash.slice(1));
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const fromMenu = !!a.closest('#site-menu') && header.hasAttribute('data-menu-open');
    if (fromMenu) closeMenu({ returnFocus: false, instant: true });
    const top = target.getBoundingClientRect().top + window.scrollY - (id === 'top' ? 0 : anchorOffset());
    const smooth = motionOk();
    window.scrollTo({ top: id === 'top' ? 0 : top, behavior: smooth ? 'smooth' : 'auto' });
    if (location.hash !== url.hash) history.pushState(null, '', url.hash);
    if (smooth && Math.abs(window.scrollY - top) > 2) afterScroll(() => focusTarget(id));
    else focusTarget(id);
  });
}

/* ---------- INT-NAV-07: scroll-spy (activation line 88 + 40 % of the rest) ---------- */
function initScrollSpy(header: HTMLElement): void {
  const sections = TRACKED.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
  if (!sections.length) return; // not the homepage
  const links = new Map<string, HTMLAnchorElement[]>();
  header.querySelectorAll<HTMLAnchorElement>('.fd-nav-item').forEach((a) => {
    const id = new URL(a.href, location.href).hash.slice(1);
    if (TRACKED.includes(id)) links.set(id, [...(links.get(id) ?? []), a]);
  });
  let current: string | null = null;
  const set = (id: string | null) => {
    if (id === current) return;
    current = id;
    links.forEach((as, key) => as.forEach((a) => (key === id ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'))));
  };
  const inside = new Set<string>();
  let io: IntersectionObserver | null = null;
  const build = () => {
    io?.disconnect();
    inside.clear();
    const vh = window.innerHeight;
    const off = anchorOffset();
    const line = Math.round(off + 0.4 * (vh - off));
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? inside.add(en.target.id) : inside.delete(en.target.id)));
      // Exactly 0 or 1 current link: the last tracked section containing the line wins.
      set([...sections].reverse().find((s) => inside.has(s.id))?.id ?? null);
    }, { rootMargin: `-${line}px 0px -${Math.max(0, vh - line - 1)}px 0px` });
    sections.forEach((s) => io!.observe(s));
  };
  build();
  let t = 0;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(build, 150);
  });
}
