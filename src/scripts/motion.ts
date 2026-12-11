/**
 * One-shot reveals (INT-REV), the S02 preview reveal and hero thread draw (INT-S02-01, INT-HERO-05),
 * and the S03 statement fill (INT-S03-01). INTERACTION_SPECIFICATION §3.1, §5, §6, §9.
 * Every hidden starting state is keyed to a class this module sets only after it has initialised.
 */
import { mq, motionOk, onChange, reducedMotion, token } from './util';

const REVEAL_TARGETS = [
  '.fd-s04 .fd-heading-group', '.fd-s04__item',
  '.fd-s05__intro > .fd-heading-group',
  '.fd-s06__title', '.fd-s06__card',
  '.fd-s07 .fd-heading-group', '.fd-s07__tiles > *', '.fd-s07__limit',
  '[data-fd-reveal]', '.fd-s09__block',
].join(', ');

/* ---------- INT-REV ---------- */
export function initReveals(): void {
  const root = document.documentElement;
  const targets = [...document.querySelectorAll<HTMLElement>(REVEAL_TARGETS)];
  if (!targets.length || !('IntersectionObserver' in window) || !motionOk()) return;
  const mobile = mq('(max-width: 767.98px)');
  const bento = mq('(min-width: 1440px)');
  const reveal = (el: HTMLElement) => el.classList.add('is-revealed');

  const io = new IntersectionObserver((entries) => {
    const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
    const cap = mobile.matches ? 2 : 4;
    const stagger = token('--fd-motion-stagger');
    // Siblings revealed together are staggered 60 ms (max 4, or 2 on mobile); S06 bento row 2 starts 80 ms later.
    const groups = new Map<Element | null, HTMLElement[]>();
    batch.forEach((el) => groups.set(el.parentElement, [...(groups.get(el.parentElement) ?? []), el]));
    groups.forEach((els) => els.forEach((el, i) => {
      let d = Math.min(i, cap - 1) * stagger;
      if (bento.matches && el.matches('.fd-s06__card--c, .fd-s06__card--d')) d = token('--fd-motion-stagger-row');
      if (d) el.style.setProperty('--_reveal-delay', `${d}ms`);
      reveal(el);
      io.unobserve(el);
    }));
  }, { threshold: 0.2 });

  // Everything at or above the viewport bottom at init is shown at once, without animation (§3.1).
  const vh = window.innerHeight;
  targets.forEach((el) => {
    el.classList.add('fd-reveal');
    if (el.getBoundingClientRect().top < vh) {
      el.classList.add('is-revealed', 'fd-reveal--instant');
    } else io.observe(el);
  });
  root.classList.add('fd-reveal-ready');
  requestAnimationFrame(() => targets.forEach((el) => el.classList.remove('fd-reveal--instant')));

  // Fail-safe: 3 s after init, anything in or above the viewport is shown.
  window.setTimeout(() => targets.forEach((el) => {
    if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top < window.innerHeight) reveal(el);
  }), 3000);
  // Back/forward cache restore: show everything already passed.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) targets.forEach((el) => el.getBoundingClientRect().top < window.innerHeight && reveal(el));
  });
  // Reduced motion switched on at runtime: drop the hidden state immediately.
  onChange(reducedMotion, () => reducedMotion.matches && root.classList.remove('fd-reveal-ready'));
}

/* ---------- INT-S02-01 + INT-HERO-05 ---------- */
export function initPreviewAndThread(): void {
  const root = document.documentElement;
  const win = document.querySelector<HTMLElement>('.fd-s02__window');
  const thread = document.querySelector<HTMLElement>('.fd-s01__thread');
  const done = () => root.classList.remove('fd-s02-intro');
  if (!win) return done();

  const svg = thread ? buildThread(thread) : null;
  const drawThread = () => svg?.draw();

  if (!root.classList.contains('fd-s02-intro') || !motionOk() || !('IntersectionObserver' in window)) {
    done();
    svg?.show();
    return;
  }
  const play = () => {
    const anim = win.animate(
      [{ opacity: 0, transform: `translateY(${mq('(min-width: 768px)').matches ? 24 : 16}px)` }, { opacity: 1, transform: 'none' }],
      { duration: token('--fd-motion-duration-slow'), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
    );
    done(); // the running animation now holds the start state
    anim.finished.then(drawThread, drawThread);
  };
  // PVs are HTML: wait for the fonts (max 1 s), then reveal when ≥ 20 % is visible.
  const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1000))]);
  fontsReady.then(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      play();
    }, { threshold: 0.2 });
    io.observe(win);
  });
}

/** Replaces the static CSS thread (≥ 1024) with an SVG path drawn once (stroke-dashoffset 1 → 0). */
function buildThread(host: HTMLElement): { draw: () => void; show: () => void } {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'fd-s01__thread-svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('pathLength', '1');
  svg.append(path);
  host.append(svg);
  const layout = () => {
    const { width: w, height: h } = host.getBoundingClientRect();
    if (!w || !h) return;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));
    // 2 px stroke centred on the CSS border box: top edge y = 1, right edge x = w − 1, turn radius 16.
    path.setAttribute('d', `M0 1 H${w - 17} A16 16 0 0 1 ${w - 1} 17 V${h}`);
  };
  layout();
  new ResizeObserver(layout).observe(host); // recomputed on resize, never re-animated
  host.classList.add('fd-thread-ready');
  return {
    draw: () => {
      if (!motionOk()) return host.classList.add('fd-thread-drawn');
      path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: token('--fd-motion-duration-draw'), easing: 'linear', fill: 'backwards',
      }).finished.finally(() => host.classList.add('fd-thread-drawn'));
      host.classList.add('fd-thread-drawing');
    },
    show: () => host.classList.add('fd-thread-drawn'),
  };
}

/* ---------- INT-S03-01: line-by-line fill (≥ 768, motion allowed) ---------- */
export function initStatementFill(): void {
  const section = document.querySelector<HTMLElement>('.fd-s03');
  const lines = [...document.querySelectorAll<HTMLElement>('.fd-s03__fragment')];
  if (!section || !lines.length || !('IntersectionObserver' in window)) return;
  const wide = mq('(min-width: 768px)');
  let io: IntersectionObserver | null = null;
  const setup = () => {
    io?.disconnect();
    io = null;
    lines.forEach((l) => l.classList.remove('is-filled'));
    if (!wide.matches || !motionOk()) {
      section.classList.remove('fd-s03-fill');
      return;
    }
    // One activation line at 60 % of the viewport height (inside the approved 70 % → 35 % band): a line is
    // filled while its centre is above it. Lines cross it one at a time; scrolling back reverses (240 ms).
    const vh = window.innerHeight;
    io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const r = e.boundingClientRect;
      (e.target as HTMLElement).classList.toggle('is-filled', e.intersectionRatio >= 0.5 || r.bottom <= 0);
    }), { rootMargin: `0px 0px -${Math.round(0.4 * vh)}px 0px`, threshold: [0, 0.5, 1] });
    lines.forEach((l) => io!.observe(l));
    section.classList.add('fd-s03-fill');
  };
  setup();
  onChange(wide, setup);
  onChange(reducedMotion, setup);
  let t = 0;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(setup, 150);
  });
}
