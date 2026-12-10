// D2 – D4 acceptance checks (IMPLEMENTATION_PLAN §D2 – §D4) against the production build.
// Partial coverage of the cited verification IDs; full cross-browser / AT verification is D6.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SECTIONS = ['top', 'how-it-works', 'features', 'scope', 'faq', 'waitlist'];

test.describe('D2 homepage', () => {
  test('structure: one h1, landmarks, anchors in order (AT-01, AT-02 partial)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('header')).toHaveCount(1);
    await expect(page.locator('main#main')).toHaveCount(1);
    await expect(page.locator('footer')).toHaveCount(1);
    const ids = await page.locator('main > section[id]').evaluateAll((els) => els.map((e) => e.id));
    expect(ids).toEqual(SECTIONS);
    // Every nav anchor resolves to a section on the page
    const hrefs = await page.locator('header a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!));
    for (const h of hrefs.filter((x) => x !== '#main')) await expect(page.locator(h)).toHaveCount(1);
  });

  test('all content is present without JavaScript; FAQ expanded; S05 stacked (A-10, INT-FAQ-01, INT-S05-14)', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('#faq .fd-faq')).toHaveCount(9);
    for (const a of await page.locator('#faq .fd-faq__a').all()) await expect(a).toBeVisible();
    await expect(page.locator('#how-it-works')).not.toHaveAttribute('data-mode', /.+/);
    await expect(page.locator('#how-it-works .fd-step')).toHaveCount(5);
    await expect(page.locator('#how-it-works .fd-step__description').nth(4)).toBeVisible();
    await expect(page.locator('#waitlist h2')).toBeVisible();
    await ctx.close();
  });
});

test.describe('D3 product visuals', () => {
  for (const width of [390, 768, 1440]) {
    test(`PVs at ${width}: role=img with a name, inert inside, ≥ 12 px text, no scale transform (AT-14, AT-20, AT-21 partial)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      const report = await page.evaluate(() => {
        const pvs = [...document.querySelectorAll<HTMLElement>('.fd-pv')];
        const issues: string[] = [];
        let visible = 0;
        for (const pv of pvs) {
          if (pv.getAttribute('role') !== 'img' || !pv.getAttribute('aria-label')) issues.push('name: ' + pv.className);
          const inner = pv.querySelector('.fd-pv__inner');
          if (!inner || !inner.hasAttribute('inert') || inner.getAttribute('aria-hidden') !== 'true') issues.push('inner: ' + pv.className);
          if (pv.querySelector('a, button, input, select, textarea, [tabindex]')) issues.push('focusable: ' + pv.className);
          if (pv.getBoundingClientRect().width === 0) continue; // the other breakpoint's composition (display: none)
          visible++;
          const walker = document.createTreeWalker(pv, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            if (!n.textContent!.trim()) continue;
            const fs = parseFloat(getComputedStyle(n.parentElement!).fontSize);
            if (fs < 12) issues.push(`${fs}px "${n.textContent!.trim().slice(0, 30)}"`);
          }
          for (const el of [pv, ...pv.querySelectorAll<HTMLElement>('*')]) {
            const t = getComputedStyle(el).transform;
            if (t && t !== 'none') {
              const m = new DOMMatrix(t);
              if (Math.abs(m.a - 1) > 0.001 || Math.abs(m.d - 1) > 0.001) issues.push('scale: ' + el.className);
            }
          }
        }
        return { count: pvs.length, visible, issues };
      });
      expect(report.issues).toEqual([]);
      expect(report.visible).toBeGreaterThanOrEqual(width >= 1440 ? 5 : 10);
    });
  }

  test('no focus stop inside any PV: Tab order skips them (A-08 partial)', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit needs Option+Tab for links by default');
    await page.goto('/');
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement?.closest('.fd-pv'))).toBe(false);
    }
  });
});

test.describe('D4 privacy, 404, metadata', () => {
  test('privacy: one h1, footer link current, nav links resolve to /#… (AT-15 partial)', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Privacy notice');
    await expect(page.locator('footer a[href="/privacy"]')).toHaveAttribute('aria-current', 'page');
    const navs = await page.locator('header nav a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(navs.length).toBeGreaterThan(0);
    for (const h of navs) expect(h).toMatch(/^\/#[a-z-]+$/);
    await expect(page).toHaveTitle('Privacy notice · FlowDesk');
  });

  test('404: numeral hidden from AT, one h1, primary link home, noindex (AT-29 partial)', async ({ page }) => {
    const res = await page.goto('/404');
    expect(res?.status()).toBeLessThan(500);
    await expect(page.locator('h1')).toHaveText('Page not found');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('[aria-hidden="true"]', { hasText: '404' })).toHaveCount(1);
    await expect(page.locator('main a[href="/"]', { hasText: 'Go to the homepage' })).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  });

  test('no absolute URL and no OG/Twitter tags without SITE_URL', async ({ page }) => {
    for (const path of ['/', '/privacy', '/404']) {
      await page.goto(path);
      await expect(page.locator('meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]')).toHaveCount(0);
      const abs = await page.evaluate(() => [...document.querySelectorAll('[href], [src]')]
        .map((e) => e.getAttribute('href') ?? e.getAttribute('src') ?? '')
        .filter((u) => /^https?:/.test(u)));
      expect(abs).toEqual([]);
    }
  });

  for (const path of ['/privacy', '/404']) {
    for (const width of [320, 768, 1440, 2560]) {
      test(`${path}: no horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      });
    }
  }
});

test.describe('axe on every page (AT-06 partial)', () => {
  for (const path of ['/', '/privacy', '/404']) {
    for (const width of [390, 1440]) {
      test(`axe: ${path} at ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
      });
    }
  }
});
