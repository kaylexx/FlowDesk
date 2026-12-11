/**
 * S05 sticky walkthrough (INTERACTION_SPECIFICATION INT-S05; RS-08 A, MC-08).
 * Sticky only at ≥ 1440 wide, ≥ 760 tall, motion allowed and JS running; otherwise the server-rendered
 * sequential presentation stays. The active step is the scroll segment containing the viewport's 50 % line.
 * No snapping, no wheel interception.
 */
import { mq, reducedMotion, onChange } from './util';

type Pos = 'active' | 'back-1' | 'back-2' | 'past' | 'next';

export function initWalkthrough(): void {
  const found = document.querySelector<HTMLElement>('.fd-s05');
  if (!found) return;
  const section: HTMLElement = found;
  const inner = section.querySelector<HTMLElement>('.fd-s05__inner')!;
  const stepsList = section.querySelector<HTMLElement>('.fd-s05__steps')!;
  const col = section.querySelector<HTMLElement>('.fd-s05__col')!;
  const intro = section.querySelector<HTMLElement>('.fd-s05__intro')!;
  const steps = Array.from(section.querySelectorAll<HTMLElement>('.fd-s05__steps > .fd-step'));
  const cards = Array.from(section.querySelectorAll<HTMLElement>('.fd-s05__card'));
  const dots = Array.from(section.querySelectorAll<HTMLElement>('.fd-s05__dot'));
  const markers = Array.from(section.querySelectorAll<HTMLElement>('.fd-s05__marker'));
  const counter = section.querySelector<HTMLElement>('.fd-s05__counter');
  const fragment = section.querySelector<HTMLElement>('.fd-s05__fragment');
  const stage = section.querySelector<HTMLElement>('.fd-s05__stage')!;
  const captions = steps.map((s) => s.querySelector('.fd-s05__caption')?.textContent ?? '');
  if (!steps.length || steps.length !== cards.length || markers.length !== steps.length) return;

  const wide = mq('(min-width: 1440px) and (min-height: 760px)');
  let sticky = false;
  let active = 1;
  let ro: ResizeObserver | null = null;

  const pos = (i: number): Pos => {
    const d = i + 1 - active;
    return d === 0 ? 'active' : d === -1 ? 'back-1' : d === -2 ? 'back-2' : d < 0 ? 'past' : 'next';
  };

  function render(): void {
    steps.forEach((li, i) => {
      const on = i + 1 === active;
      li.dataset.state = sticky ? (on ? 'active' : 'inactive') : 'sequential';
      if (sticky && on) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    cards.forEach((c, i) => (c.dataset.pos = pos(i)));
    dots.forEach((d, i) => (d.dataset.pos = i + 1 < active ? 'done' : i + 1 === active ? 'active' : 'next'));
    if (counter) counter.textContent = `Step ${active} of ${steps.length}`;
    if (fragment) fragment.textContent = captions[active - 1];
    section.dataset.active = String(active);
  }

  function layout(): void {
    if (!sticky) return;
    // Measured from the intro (static), never from the sticky list itself, whose position depends on the scroll.
    const gap = parseFloat(getComputedStyle(col).rowGap) || 0;
    const stepsTop = intro.getBoundingClientRect().bottom - inner.getBoundingClientRect().top + gap;
    const pinTop = parseFloat(getComputedStyle(section).getPropertyValue('--fd-sticky-top')) || 112;
    // Centre the list on the stage using a height that does not depend on which step is active: the list with
    // every description collapsed plus the tallest description. Using the live height made the markers move as
    // descriptions expanded and collapsed, so the active step could oscillate at a segment boundary.
    const descs = Array.from(stepsList.querySelectorAll<HTMLElement>('.fd-step__description'));
    const rendered = descs.reduce((sum, d) => sum + d.getBoundingClientRect().height, 0);
    const tallest = descs.reduce((max, d) => Math.max(max, d.scrollHeight), 0);
    const listHeight = stepsList.getBoundingClientRect().height - rendered + tallest;
    const shift = Math.max(0, (stage.offsetHeight - listHeight) / 2);
    const mid = window.innerHeight / 2;
    // Segment 1 starts when the list pins (its top at pinTop + shift reaches the 50 % line offset);
    // the section ends, and both columns release, as segment 5 ends.
    const trackTop = stepsTop + mid - (pinTop + shift);
    const tail = pinTop + stage.offsetHeight - mid;
    section.style.setProperty('--_track-top', `${Math.round(trackTop)}px`);
    section.style.setProperty('--_track-tail', `${Math.round(tail)}px`);
    section.style.setProperty('--_steps-shift', `${Math.round(shift)}px`);
    update();
  }

  // Active step = the segment that contains the viewport's 50 % line (INT-S05-03); read on scroll, one rAF per frame.
  let raf = 0;
  function update(): void {
    raf = 0;
    if (!sticky) return;
    const mid = window.innerHeight / 2;
    let n = 1;
    markers.forEach((m, i) => {
      if (m.getBoundingClientRect().top <= mid) n = i + 1;
    });
    if (n !== active) {
      active = n;
      render();
    }
  }
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  const onResize = () => layout();

  function enable(): void {
    sticky = true;
    section.dataset.mode = 'sticky';
    section.classList.add('fd-s05-sticky');
    render();
    layout();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    // The step list is deliberately not observed: its height changes whenever the active description expands,
    // and the track must not move with it (only resize, font load and mode changes recompute the geometry).
    ro = new ResizeObserver(() => layout());
    ro.observe(stage);
  }

  function disable(): void {
    sticky = false;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    ro?.disconnect();
    ro = null;
    delete section.dataset.mode;
    section.classList.remove('fd-s05-sticky');
    section.style.removeProperty('--_track-top');
    section.style.removeProperty('--_steps-shift');
    section.style.removeProperty('--_track-tail');
    render();
  }

  const wanted = (): boolean => wide.matches && !reducedMotion.matches;

  let timer = 0;
  function reevaluate(): void {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      const want = wanted();
      if (want === sticky) return;
      // Keep the reader on the same step across the switch (INT-S05-12).
      const current = active;
      const r = section.getBoundingClientRect();
      const inView = r.top < window.innerHeight && r.bottom > 0;
      if (want) enable();
      else disable();
      if (inView) {
        if (want) {
          const m = markers[current - 1];
          window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top - window.innerHeight / 2 + 1, behavior: 'instant' });
        } else {
          steps[current - 1].scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      }
    }, 150);
  }

  if (wanted()) enable();
  onChange(wide, reevaluate);
  onChange(reducedMotion, reevaluate);
  window.addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) layout();
  });
  document.fonts?.ready.then(() => layout()).catch(() => undefined);
}
