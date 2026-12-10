// D1 shared components, verified in real browsers against the development-only showcase build
// (FD_SHOWCASE=1 → .showcase/, served on 4323). Production CSS and CSP apply there too.
// Geometry expectations are the Figma component sizes (read 2026-12-09); tolerance absorbs text-box
// rounding (Figma rounds text heights) and engine glyph-advance differences. IDs cite the AT matrix
// (ACCESSIBILITY_SPECIFICATION) where a check covers part of one; none is claimed complete in D1.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const S = 'http://127.0.0.1:4323/_dev/';
const fontsReady = (page: Page) => page.evaluate(() => document.fonts.ready.then(() => true));
async function open(page: Page, path: string, width = 1440, height = 900) {
  await page.setViewportSize({ width, height });
  await page.goto(S + path);
  await fontsReady(page);
}
async function size(page: Page, selector: string, nth = 0) {
  const b = await page.locator(selector).nth(nth).boundingBox();
  if (!b) throw new Error(`no box: ${selector}[${nth}]`);
  return b;
}
function near(actual: number, expected: number, tol: number, what: string) {
  expect(Math.abs(actual - expected), `${what}: ${actual.toFixed(1)} vs Figma ${expected}`).toBeLessThanOrEqual(tol);
}

test.describe('D1 geometry vs Figma (review page, 1440)', () => {
  test.beforeEach(({ page }) => open(page, 'components'));

  // [selector, nth, Figma width or null (text-dependent), Figma height, Figma node]
  const H: Array<[string, number, number | null, number, string]> = [
    ['#brand .fd-logo', 0, 122, 44, '7:96 + AD-05 hit area'],
    ['.fd-badge', 0, 333, 32, '14:156'],
    ['#navigation .fd-nav-item', 0, null, 37, '7:88'],
    ['.fd-menu-trigger', 0, 48, 48, '7:105'],
    ['.dv-spec .fd-skip-link', 0, 158, 48, '90:898'],
    ['#buttons .fd-btn--primary', 0, 195, 48, '7:10'],
    ['#buttons .fd-btn[data-loading]', 0, 142, 48, '7:25'],
    ['#buttons .fd-btn--secondary', 0, 195, 48, '7:30'],
    ['#forms .fd-form', 1, 480, 136, '8:77 Inline Light Default'],
    ['#forms .fd-form__control', 1, 480, 62, '8:77 pill'],
    ['#forms .fd-form', 4, 480, 164, '90:341 Error empty'],
    ['#forms .fd-form', 7, 480, 74, '8:130 Success'],
    ['#forms .fd-form', 9, 480, 134, '8:143 Inline Dark Default'],
    ['#forms .fd-form__control', 9, 480, 60, '8:143 pill (no border on dark)'],
    ['#faq .fd-faq', 1, 588, 60, '14:221 Closed'],
    ['#faq .fd-faq', 4, 588, 170, '14:229 Open'],
    ['.fd-step', 0, 486, 122, '56:313 Sequential'],
    ['.fd-step', 1, 486, 177, '14:209 Active'],
    ['.fd-step', 2, 486, 79, '14:200 Inactive'],
    ['#marketing .fd-tile', 0, 282, 175, '14:240 Stacked'],
    ['.fd-pv-chip', 0, 55, 23, '17:209 Success'],
    ['.fd-pv-chip', 1, 105, 23, '17:215 Warning'],
    ['.fd-pv-chip', 2, 79, 23, '17:221 Error'],
    ['.fd-pv-tag', 1, 33, 25, '17:247 Outline'],
    ['.fd-pv-avatar', 0, 24, 24, '17:201 Sm'],
    ['.fd-pv-toggle', 0, 32, 18, '17:309 On'],
    ['.fd-pv-btn', 0, 127, 32, '17:281 Primary Sm'],
    ['.fd-pv-btn', 1, 131, 36, '17:281 Primary Md'],
    ['.fd-pv-input', 0, 240, 36, '17:297'],
    ['.fd-pv-side', 1, 196, 36, '17:341 Active'],
    ['.fd-pv-progress', 0, 240, 6, '17:321'],
    ['.fd-pv-event', 0, 360, 54, '20:462 Muted'],
  ];
  for (const [sel, nth, w, h, node] of H) {
    test(`${node}`, async ({ page }) => {
      const b = await size(page, sel, nth);
      if (w !== null) near(b.width, w, 3, `${node} width`);
      near(b.height, h, 2.5, `${node} height`);
    });
  }
});

test.describe('D1 responsive frames at exact layout viewports', () => {
  const F: Array<[string, number, string, number | null, number]> = [
    ['header-top', 1440, '.fd-header__bar', 1440, 72],
    ['header-menu-ready', 768, '.fd-header__bar', 768, 72],
    ['header-menu-ready', 390, '.fd-header__bar', 390, 72],
    ['header-menu-open', 390, '.fd-menu', 390, 324],
    ['header-menu-open', 768, '.fd-menu', 768, 252],
    ['header-menu-open', 390, '.fd-nav-list__row', 350, 55],
    ['footer-home', 1440, '.fd-footer', 1440, 388],
    ['footer-home', 768, '.fd-footer', 768, 547],
    ['footer-home', 1440, '.fd-footer-link', null, 27],
    ['footer-home', 390, '.fd-footer-link', null, 47],
    ['form-light', 390, '.fd-form', 350, 178],
    ['tiles', 390, '.fd-tile', 350, 104],
    ['tiles', 1440, '.fd-tile', 282, 175],
  ];
  for (const [name, vw, sel, w, h] of F) {
    test(`${name} @${vw}: ${sel}`, async ({ page }) => {
      await open(page, `frame/${name}`, vw);
      // The CSS layout viewport must equal the Figma reference width (no scrollbar, no overflow)
      expect(await page.evaluate(() => document.documentElement.clientWidth)).toBe(vw);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(vw);
      const b = await size(page, sel);
      if (w !== null) near(b.width, w, 3, `${name} ${sel} width`);
      near(b.height, h, 4, `${name} ${sel} height`);
    });
  }

  test('header layout per breakpoint: links ≥ 1024, CTA ≥ 768, trigger only in menu mode < 1024', async ({ page }) => {
    const vis = (s: string) => page.locator(s).first().isVisible();
    await open(page, 'frame/header-top', 1024);
    expect([await vis('.fd-nav-list'), await vis('.fd-header__cta'), await vis('.fd-menu-trigger')]).toEqual([true, true, false]);
    await open(page, 'frame/header-menu-ready', 768);
    expect([await vis('.fd-nav-list'), await vis('.fd-header__cta'), await vis('.fd-menu-trigger')]).toEqual([false, true, true]);
    await open(page, 'frame/header-menu-ready', 390);
    expect([await vis('.fd-nav-list'), await vis('.fd-header__cta'), await vis('.fd-menu-trigger')]).toEqual([false, false, true]);
    // No JS (served HTML) below 1024: trigger hidden, links visible as a wrapped row (DEVELOPER_HANDOFF §10)
    await open(page, 'frame/header-top', 390);
    expect([await vis('.fd-nav-list'), await vis('.fd-menu-trigger')]).toEqual([true, false]);
  });

  test('no horizontal overflow at 320 for header, footer, form and tiles', async ({ page }) => {
    for (const n of ['header-top', 'header-menu-open', 'footer-home', 'form-light', 'form-dark', 'tiles', 'faq']) {
      await open(page, `frame/${n}`, 320);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), n).toBe(320);
    }
  });
});

test.describe('D1 semantics and names', () => {
  test('waitlist form served HTML is fail-safe (AX-12 static part, AT-43 partial)', async ({ page }) => {
    await open(page, 'components');
    const form = page.locator('#forms .fd-form').first();
    await expect(page.locator('form')).toHaveCount(0);
    await expect(form.locator('input[name]')).toHaveCount(0);
    await expect(form.getByRole('textbox', { name: 'Email address' })).toHaveAttribute('type', 'email');
    await expect(form.getByRole('textbox', { name: 'Email address' })).toHaveAttribute('autocomplete', 'email');
    const btn = form.getByRole('button', { name: 'Join the waitlist' });
    await expect(btn).toHaveAttribute('type', 'button');
    await expect(btn).toHaveAttribute('aria-disabled', 'true');
    await expect(form.locator('[aria-live="assertive"]')).toBeEmpty();
    await expect(form.locator('[role="alert"]')).toBeEmpty();
    await expect(form.locator('[role="status"]')).toBeEmpty();
    // The error element is referenced first, then the microline
    const input = form.locator('input');
    const ids = (await input.getAttribute('aria-describedby'))!.split(' ');
    expect(ids).toEqual(['r-static-email-error', 'r-static-email-note']);
    await expect(page.locator(`#${ids[1]}`)).toContainText('This is a demo waitlist.');
  });

  test('error state: aria-invalid, icon + text + thicker border (never colour alone)', async ({ page }) => {
    await open(page, 'components');
    const form = page.locator('#forms .fd-form').nth(4);
    await expect(form.locator('input')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('.fd-form__error').first()).toHaveText('Enter your email address.');
    await expect(form.locator('.fd-form__error svg')).toHaveCount(1);
    const shadow = await form.locator('.fd-form__control').evaluate((e) => getComputedStyle(e).boxShadow);
    expect(shadow).toMatch(/inset/); // 1 px border + 0.5 px inset = 1.5 px emphasis
  });

  test('header: landmarks, names, aria-current, trigger states (AT-10/11/12 static part)', async ({ page }) => {
    await open(page, 'frame/header-menu-open', 390);
    await expect(page.getByRole('banner')).toHaveCount(1);
    await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(1);
    const trig = page.getByRole('button', { name: 'Close menu' });
    await expect(trig).toHaveAttribute('aria-expanded', 'true');
    await expect(trig).toHaveAttribute('aria-controls', 'site-menu');
    await expect(page.locator('#site-menu')).toBeVisible();
    // One list for bar and panel (AD-01); exactly one current item
    await expect(page.locator('.fd-nav-list')).toHaveCount(1);
    await expect(page.locator('[aria-current="location"]')).toHaveText('Features');
    await expect(page.getByRole('link', { name: 'FlowDesk, back to top' })).toHaveAttribute('href', '#top');
    await open(page, 'frame/header-other', 1440);
    await expect(page.getByRole('link', { name: 'FlowDesk home' })).toHaveAttribute('href', '/');
    await expect(page.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/#faq');
    await expect(page.getByRole('link', { name: 'Join the waitlist' })).toHaveAttribute('href', '/#waitlist');
  });

  test('footer: nav landmark, three h2 groups, no contact or © line (D-07)', async ({ page }) => {
    await open(page, 'frame/footer-home', 1440);
    const nav = page.getByRole('navigation', { name: 'Footer' });
    await expect(nav.getByRole('heading', { level: 2 })).toHaveText(['Product', 'Early access', 'Legal']);
    await expect(nav.getByRole('link')).toHaveCount(6);
    await expect(page.getByRole('contentinfo')).not.toContainText(/©|contact|@/i);
  });

  test('FAQ served HTML has no dead buttons; enhanced markup is a disclosure', async ({ page }) => {
    await open(page, 'components');
    const served = page.locator('#faq .fd-faq').first();
    await expect(served.getByRole('heading', { level: 3 })).toHaveText('Is FlowDesk available now?');
    await expect(served.getByRole('button')).toHaveCount(0);
    await expect(served.locator('.fd-faq__a')).toBeVisible();
    const closed = page.locator('#faq .fd-faq').nth(1);
    const btn = closed.getByRole('button', { name: 'Is FlowDesk available now?' });
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(closed.locator('.fd-faq__a')).toBeHidden();
  });

  test('product primitives are inert images: no focus stops inside, one name each (AX-04)', async ({ page }) => {
    await open(page, 'components');
    const frames = page.locator('#product .fd-pv');
    const n = await frames.count();
    expect(n).toBeGreaterThan(5);
    for (let i = 0; i < n; i++) {
      await expect(frames.nth(i)).toHaveAttribute('role', 'img');
      await expect(frames.nth(i).locator('.fd-pv__inner')).toHaveAttribute('aria-hidden', 'true');
      await expect(frames.nth(i).locator('.fd-pv__inner')).toHaveAttribute('inert', '');
    }
    await expect(page.locator('#product .fd-pv :is(a, button, input, [tabindex])')).toHaveCount(0);
    // Product text never below 12 px (ASSET §5.2)
    const min = await page.locator('#product .fd-pv').evaluateAll((els) =>
      Math.min(...els.flatMap((e) => [...e.querySelectorAll('*')]).filter((e) => e.childNodes[0]?.nodeType === 3).map((e) => parseFloat(getComputedStyle(e).fontSize))),
    );
    expect(min).toBeGreaterThanOrEqual(12);
  });

  test('icons are decorative and use the stroke rule (1.5 at 16, 1.75 at 24, E-exception 1.75)', async ({ page }) => {
    await open(page, 'components');
    expect(await page.locator('svg.fd-icon:not([aria-hidden="true"])').count()).toBe(0);
    const sw = (sel: string) => page.locator(sel).first().evaluate((e) => getComputedStyle(e.querySelector('[stroke]')!).strokeWidth);
    expect(await sw('.dv-icon svg.fd-icon--default')).toBe('1.5px');
    expect(await sw('.dv-icon svg.fd-icon--strong')).toBe('1.75px');
    expect(await sw('.fd-pv-btn svg.fd-icon--strong')).toBe('1.75px');
  });
});

test.describe('D1 focus, keyboard and motion', () => {
  test('focus ring uses the token on light and on dark (AT-08 partial)', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit needs Option+Tab to focus links; covered in Chromium and Firefox (D0-05)');
    await open(page, 'frame/footer-home', 1440);
    await page.keyboard.press('Tab'); // skip link
    await page.keyboard.press('Tab'); // logo
    const ring = await page.evaluate(() => getComputedStyle(document.activeElement!).boxShadow);
    expect(ring).toMatch(/rgb\(255, 255, 255\) 0px 0px 0px 2px.*rgb\(24, 32, 28\) 0px 0px 0px 4px/);
    await open(page, 'components');
    const dark = await page.locator('.dv-spec--dark .fd-btn[data-sim="focus"]').evaluate((e) => getComputedStyle(e).boxShadow);
    expect(dark).toMatch(/rgb\(24, 32, 28\) 0px 0px 0px 2px.*rgb\(255, 255, 255\) 0px 0px 0px 4px/);
  });

  test('keyboard order: skip link → logo → links → CTA (desktop); logo → trigger → CTA (tablet) (AT-05 partial)', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit needs Option+Tab to focus links (D0-05)');
    const order = async (n: number) => {
      const out: string[] = [];
      for (let i = 0; i < n; i++) {
        await page.keyboard.press('Tab');
        out.push(await page.evaluate(() => { const a = document.activeElement as HTMLElement; return a.getAttribute('aria-label') ?? a.textContent!.trim(); }));
      }
      return out;
    };
    await open(page, 'frame/header-top', 1440);
    expect(await order(7)).toEqual(['Skip to content', 'FlowDesk, back to top', 'How it works', 'Features', 'What’s included', 'FAQ', 'Join the waitlist']);
    await open(page, 'frame/header-menu-ready', 768);
    expect(await order(4)).toEqual(['Skip to content', 'FlowDesk, back to top', 'Open menu', 'Join the waitlist']);
    // The skip link is visible while focused and sits above the header
    await open(page, 'frame/header-top', 1440);
    await page.keyboard.press('Tab');
    const b = await size(page, '.fd-skip-link');
    near(b.height, 48, 1, 'skip link height');
    expect(b.y).toBe(12);
  });

  test('reduced motion: static loading glyph, no arrow nudge distance', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(S + 'components');
    const anim = await page.locator('#buttons .fd-btn[data-loading] .fd-btn__spinner').evaluate((e) => getComputedStyle(e).animationName);
    expect(anim).toBe('none');
    const nudge = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--fd-motion-distance-nudge').trim());
    expect(nudge).toBe('0px');
    await ctx.close();
    const ctx2 = await browser.newContext({ reducedMotion: 'no-preference' });
    const p2 = await ctx2.newPage();
    await p2.goto(S + 'components');
    expect(await p2.locator('#buttons .fd-btn[data-loading] .fd-btn__spinner').evaluate((e) => getComputedStyle(e).animationName)).toBe('fd-spin');
    await ctx2.close();
  });
});

test.describe('D1 accessibility scan (axe, WCAG 2.2 AA rules; not a conformance claim)', () => {
  for (const [path, vw] of [['components', 1440], ['frame/header-menu-open', 390], ['frame/header-top', 1440], ['frame/footer-home', 390], ['frame/form-dark', 390], ['frame/form-light', 768]] as const) {
    test(`${path} @${vw}`, async ({ page }) => {
      test.setTimeout(120_000); // the review page holds ~200 specimens and 20 iframes
      await open(page, path, vw);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target}`)).toEqual([]);
    });
  }
});
