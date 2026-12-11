/**
 * FAQ accordion (INTERACTION_SPECIFICATION §10, INT-FAQ-01 – 11; COMPONENT_SPECIFICATION §3.E.4).
 * Served HTML: every answer expanded, questions are plain headings. This module upgrades each question
 * to <button aria-expanded aria-controls>, wraps the answer for the grid-rows height transition,
 * collapses items 2–9, and only then sets `fd-faq-ready` on the list.
 */
import { motionOk, token } from './util';

const untilFound = 'onbeforematch' in document.body;

export function initFaq(): void {
  const list = document.querySelector<HTMLElement>('[data-fd-faq]');
  const tpl = document.querySelector<HTMLTemplateElement>('#fd-faq-icons');
  if (!list || !tpl) return;
  const items = [...list.querySelectorAll<HTMLElement>('.fd-faq')];
  const wired = items.map((item, i) => wire(item, tpl, i === 0));
  if (wired.some((w) => !w)) throw new Error('FAQ markup incomplete');
  list.classList.add('fd-faq-ready');
}

function wire(item: HTMLElement, tpl: HTMLTemplateElement, startOpen: boolean): boolean {
  const q = item.querySelector<HTMLElement>('.fd-faq__q');
  const a = item.querySelector<HTMLElement>('.fd-faq__a');
  if (!q || !a) return false;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'fd-faq__q';
  btn.id = q.id;
  btn.setAttribute('aria-controls', a.id);
  btn.append(...q.childNodes, tpl.content.firstElementChild!.cloneNode(true));
  q.replaceWith(btn);

  // panel (grid rows 0fr ↔ 1fr) > clip (min-height 0) > answer (keeps its padding)
  const panel = document.createElement('div');
  panel.className = 'fd-faq__panel';
  const clip = document.createElement('div');
  clip.className = 'fd-faq__clip';
  a.replaceWith(panel);
  clip.append(a);
  panel.append(clip);

  let timer = 0;
  const apply = (open: boolean, animate: boolean) => {
    clearTimeout(timer);
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      a.removeAttribute('hidden');
      a.setAttribute('role', 'region');
      a.setAttribute('aria-labelledby', btn.id);
      if (animate) requestAnimationFrame(() => requestAnimationFrame(() => item.setAttribute('data-open', '')));
      else item.setAttribute('data-open', '');
    } else {
      item.removeAttribute('data-open');
      a.removeAttribute('role');
      a.removeAttribute('aria-labelledby');
      const hide = () => (untilFound ? a.setAttribute('hidden', 'until-found') : (a.hidden = true));
      if (animate && motionOk()) timer = window.setTimeout(hide, token('--fd-motion-duration-moderate'));
      else hide();
    }
  };

  apply(startOpen, false);
  btn.addEventListener('click', () => apply(btn.getAttribute('aria-expanded') !== 'true', true));
  // INT-FAQ-08: find-in-page opens a collapsed answer where hidden="until-found" is supported.
  a.addEventListener('beforematch', () => apply(true, false));
  return true;
}
