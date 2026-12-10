// D0 smoke tests: foundation only (fonts, tokens, head, CSP, privacy guardrails, reflow, axe).
// Verification IDs are cited where a check covers part of an existing ID; none is claimed complete in D0.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('D0 foundation', () => {
  test('document head: lang, title, robots, theme colour, icons (AT-03 partial, MD-02)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(/FlowDesk/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#FFFFFF');
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', '/favicon.svg');
    // No production domain: no canonical or og:url is emitted (DEVELOPER_HANDOFF §12)
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
  });

  test('CSP baseline present; no inline script or style', async ({ page }) => {
    await page.goto('/');
    const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    expect(csp).toContain("connect-src 'none'");
    expect(csp).toContain("form-action 'none'");
    expect(csp).toContain("script-src 'self'");
    expect(await page.locator('script:not([src])').count()).toBe(0);
    expect(await page.locator('style').count()).toBe(0);
    expect(await page.locator('[style]').count()).toBe(0);
  });

  test('only first-party requests; no console errors or CSP violations', async ({ page, baseURL }) => {
    const origins = new Set<string>();
    const problems: string[] = [];
    page.on('request', (r) => origins.add(new URL(r.url()).origin));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
    page.on('pageerror', (e) => problems.push(e.message));
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect([...origins]).toEqual([new URL(baseURL!).origin]);
    expect(problems).toEqual([]);
  });

  test('self-hosted fonts load (Inter 400/500/600, Bricolage 500/600)', async ({ page, browserName }, testInfo) => {
    const fontRequests: string[] = [];
    page.on('requestfinished', (r) => { if (r.resourceType() === 'font') fontRequests.push(new URL(r.url()).pathname); });
    await page.goto('/');
    const status = await page.evaluate(async () => {
      await document.fonts.ready;
      const faces = ['400 16px Inter', '500 16px Inter', '600 16px Inter', '500 16px "Bricolage Grotesque"', '600 16px "Bricolage Grotesque"'];
      const out: Record<string, boolean> = {};
      for (const f of faces) { await document.fonts.load(f); out[f] = document.fonts.check(f); }
      return out;
    });
    for (const [face, ok] of Object.entries(status)) expect(ok, face).toBe(true);
    expect([...new Set(fontRequests)].sort()).toEqual([
      '/fonts/bricolage-grotesque-latin-wght500-600-opszauto.woff2',
      '/fonts/inter-latin-wght400-600-opszauto.woff2',
    ]);
    // Record (not fail) duplicate font fetches: a preload that is not reused costs bandwidth (D6 performance item).
    if (fontRequests.length > 2) {
      testInfo.annotations.push({ type: 'perf', description: `${browserName}: ${fontRequests.length} font fetches for 2 files (preload not reused)` });
    }
    const families = await page.evaluate(() => ({
      body: getComputedStyle(document.body).fontFamily,
      h1: getComputedStyle(document.querySelector('h1')!).fontFamily,
    }));
    // Serialisation differs by engine (quoted or not); compare without quotes.
    expect(families.body.replace(/"/g, '')).toMatch(/^Inter, Inter Fallback,/);
    expect(families.h1.replace(/"/g, '')).toMatch(/^Bricolage Grotesque, Bricolage Fallback,/);
  });

  test('design tokens resolve to the approved values', async ({ page }) => {
    await page.goto('/');
    const v = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      const get = (n: string) => cs.getPropertyValue(n).trim();
      return {
        page: get('--fd-color-bg-page'), ink: get('--fd-color-neutral-900'), orange: get('--fd-color-orange-500'),
        deep: get('--fd-color-orange-700'), delay: get('--fd-demo-submit-delay'), zSkip: get('--fd-z-skip'),
        bodyColor: getComputedStyle(document.body).color,
      };
    });
    // The CSS minifier may lowercase or shorten hex values (#FFFFFF -> #fff); compare normalised hex.
    const hex = (c: string) => {
      const h = c.trim().toLowerCase().replace('#', '');
      return '#' + (h.length === 3 ? h.split('').map((x) => x + x).join('') : h);
    };
    expect({ page: hex(v.page), ink: hex(v.ink), orange: hex(v.orange), deep: hex(v.deep), zSkip: v.zSkip })
      .toEqual({ page: '#ffffff', ink: '#18201c', orange: '#ff7a33', deep: '#84430a', zSkip: '5' });
    // The CSS minifier may rewrite 800ms as .8s; compare the duration value.
    const ms = v.delay.endsWith('ms') ? parseFloat(v.delay) : parseFloat(v.delay) * 1000;
    expect(ms).toBe(800);
    expect(v.bodyColor).toBe('rgb(24, 32, 28)');
  });

  test('skip link is the first focusable element and moves focus to main (AT-05 partial)', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit needs Option+Tab for links by default; covered in manual pass');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('.fd-skip-link');
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
  });

  for (const width of [320, 390, 768, 1024, 1440, 2560]) {
    test(`no horizontal overflow at ${width}px (AT-31 partial)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('container follows the exact fluid margin (RESPONSIVE §21-2)', async ({ page }) => {
    const widths: Record<number, number> = {};
    for (const vw of [390, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width: vw, height: 900 });
      await page.goto('/');
      widths[vw] = await page.locator('.fd-container').first().evaluate((el) => el.getBoundingClientRect().width);
    }
    // Viewport minus scrollbar is the containing width; compare against the spec formula.
    expect(widths[390]).toBeCloseTo(390 - 40 - (await scrollbar(page, 390)), 0);
    expect(widths[1440]).toBeLessThanOrEqual(1200);
    expect(widths[1920]).toBe(1200);
  });

  test('axe: no violations on the foundation page', async ({ page }) => {
    await page.goto('/');
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
});

async function scrollbar(page: import('@playwright/test').Page, vw: number) {
  await page.setViewportSize({ width: vw, height: 900 });
  await page.goto('/');
  return page.evaluate(() => window.innerWidth - document.documentElement.clientWidth);
}

test.describe('D1: the component showcase is excluded from production', () => {
  test('no /_dev route and no showcase-only attributes in the production build', async ({ page, request }) => {
    expect((await request.get('/_dev/components')).status()).toBe(404);
    expect((await request.get('/_dev/frame/header-top')).status()).toBe(404);
    await page.goto('/');
    expect(await page.locator('[data-sim], .dv, [class*="dv-"]').count()).toBe(0);
    expect(await page.content()).not.toContain('/_dev/');
  });
});
