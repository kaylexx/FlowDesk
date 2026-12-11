/** Shared helpers for the D5 enhancement modules (INTERACTION_SPECIFICATION §3). */

export const mq = (q: string): MediaQueryList => window.matchMedia(q);
export const reducedMotion = mq('(prefers-reduced-motion: reduce)');
export const motionOk = (): boolean => !reducedMotion.matches;

/** Reads a duration token (e.g. --fd-motion-duration-base) in ms, honouring the reduced-motion overrides. */
export function token(name: string): number {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!v) return 0;
  return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
}

export const nextFrame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

/** Header offset used by anchors (72 bar + 16), or 16 when the header is not sticky (INT-NAV-01). */
export function anchorOffset(): number {
  return mq('(max-height: 479.98px)').matches ? 16 : 88;
}

/** Runs one module; a failure never affects the others (§3.1: the page stays in its D2 state). */
export function safe(name: string, fn: () => void): void {
  try {
    fn();
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(`[FlowDesk] ${name} not enhanced`, err);
  }
}

export function onChange(list: MediaQueryList, fn: () => void): void {
  if (list.addEventListener) list.addEventListener('change', fn);
  else list.addListener(fn);
}
