// D5 interaction and motion acceptance (INTERACTION_SPECIFICATION; IMPLEMENTATION_PLAN §D5) against the production build.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// The page sets scroll-behavior: smooth (INT-NAV-06); test jumps must be instant.
const jumpTo = (page: Page, y: number) => page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
const scrollThrough = (page: Page) =>
  page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 40));
    }
  });
const ready = (page: Page) => page.waitForFunction(() => document.documentElement.classList.contains('fd-nav-ready'));

test.describe('D5 navigation', () => {
  test('mobile menu: open, focus, inert, Esc closes and returns focus (INT-NAV-02/03, AT-08)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await ready(page);
    const trigger = page.locator('.fd-menu-trigger');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#site-menu')).toBeHidden();
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-menu')).toBeVisible();
    await expect(page.locator('main')).toHaveAttribute('inert', '');
    await expect(page.locator('html')).toHaveClass(/fd-scroll-locked/);
    await expect(page.locator('#site-menu a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(page.locator('main')).not.toHaveAttribute('inert', '');
    await expect(trigger).toBeFocused();
  });

  test('menu link closes the menu, scrolls and focuses the section heading (INT-NAV-05)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await ready(page);
    await page.locator('.fd-menu-trigger').click();
    await page.locator('#site-menu a[href="#faq"]').first().click();
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(page.locator('#faq-h')).toBeFocused({ timeout: 4000 });
    await expect.poll(() => page.locator('#faq').evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 4000 }).toBe(88);
    expect(page.url()).toContain('#faq');
  });

  test('menu closes when the viewport grows to desktop (INT-NAV-03)', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto('/');
    await ready(page);
    await page.locator('.fd-menu-trigger').click();
    await expect(page.locator('main')).toHaveAttribute('inert', '');
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(page.locator('main')).not.toHaveAttribute('inert', '');
    await expect(page.locator('html')).not.toHaveClass(/fd-scroll-locked/);
  });

  test('scrolled state and scroll-spy aria-current="location" (INT-NAV-04, INT-NAV-07)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await ready(page);
    const header = page.locator('header.fd-header');
    await expect(header).not.toHaveAttribute('data-scrolled', /.*/);
    await page.locator('#features').evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-scrolled', '');
    await expect(page.locator('.fd-header .fd-nav-item[aria-current="location"]')).toHaveAttribute('href', '#features');
    await expect(page.locator('.fd-header .fd-nav-item[aria-current]')).toHaveCount(1);
    await jumpTo(page, 0);
    await expect(page.locator('.fd-header .fd-nav-item[aria-current]')).toHaveCount(0);
    await expect(header).not.toHaveAttribute('data-scrolled', /.*/);
  });

  test('#waitlist link focuses the S09 email field (INT-NAV-05)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await ready(page);
    await page.locator('.fd-header .fd-header__cta').click();
    await expect(page.locator('#waitlist-email')).toBeFocused({ timeout: 4000 });
  });
});

test.describe('D5 FAQ', () => {
  test('item 1 open, others collapsed; toggles independently; region only when open (INT-FAQ)', async ({ page, browserName }) => {
    await page.goto('/');
    await page.waitForSelector('[data-fd-faq].fd-faq-ready');
    const qs = page.locator('#faq button.fd-faq__q');
    await expect(qs).toHaveCount(9);
    await expect(qs.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#faq-1-a')).toBeVisible();
    for (let i = 1; i < 9; i++) await expect(qs.nth(i)).toHaveAttribute('aria-expanded', 'false');
    const collapsed = (n: number) => page.locator(`#faq-${n}-a`).evaluate((a) => a.hasAttribute('hidden') && a.closest('.fd-faq__panel')!.getBoundingClientRect().height < 1);
    await expect.poll(() => collapsed(2)).toBe(true);
    await expect(page.locator('#faq [role="region"]')).toHaveCount(1);
    await qs.nth(1).click();
    await expect(qs.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#faq-2-a')).toBeVisible();
    await expect(qs.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await qs.nth(0).focus();
    await page.keyboard.press('Enter');
    await expect(qs.nth(0)).toHaveAttribute('aria-expanded', 'false');
    await expect.poll(() => collapsed(1)).toBe(true);
    const until = await page.evaluate(() => 'onbeforematch' in document.body);
    const hiddenAttr = await page.locator('#faq-3-a').getAttribute('hidden');
    expect(hiddenAttr).toBe(until ? 'until-found' : '');
    test.info().annotations.push({ type: 'until-found', description: `${browserName}: ${until}` });
  });
});

test.describe('D5 waitlist demo (INT-FORM)', () => {
  test('empty and invalid errors, busy, success; no network request, no storage', async ({ page }) => {
    const requests: string[] = [];
    await page.goto('/');
    await page.waitForSelector('#waitlist .fd-form[data-fd-ready]');
    page.on('request', (r) => requests.push(r.url()));
    const form = page.locator('#waitlist .fd-form');
    const input = page.locator('#waitlist-email');
    const submit = form.locator('.fd-form__submit');
    await expect(submit).not.toHaveAttribute('aria-disabled', /.*/);
    await submit.click();
    await expect(input).toBeFocused();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('#waitlist-email-error')).toContainText('Enter your email address.');
    await input.fill('not-an-email');
    await input.press('Enter');
    await expect(form.locator('#waitlist-email-error')).toContainText('Enter an email address like name@example.com.');
    await expect(form.locator('[data-fd-validation]')).toContainText('Enter an email address like name@example.com.');
    await input.fill('ada@example.com');
    await expect(input).toHaveAttribute('aria-invalid', 'false');
    // The busy state lasts 800 ms; read it in the same task as the click so slow engines cannot miss it.
    const busy = await page.evaluate(() => {
      const f = document.querySelector('#waitlist .fd-form')!;
      f.querySelector<HTMLButtonElement>('.fd-form__submit')!.click();
      const i = document.querySelector<HTMLInputElement>('#waitlist-email')!;
      return [f.getAttribute('aria-busy'), i.readOnly, f.querySelector('.fd-form__submit')!.textContent!.trim()];
    });
    expect(busy).toEqual(['true', true, 'Joining…']);
    await expect(form.locator('.fd-form__success-heading')).toBeFocused({ timeout: 3000 });
    await expect(form.locator('.fd-form__body')).toBeHidden();
    const sameOrigin = requests.every((u) => u.startsWith('http://127.0.0.1:4322/'));
    expect(sameOrigin).toBe(true);
    expect(requests.filter((u) => !/\.(js|css|woff2|svg|png|jpg|ico)$/.test(u))).toEqual([]);
    const stored = await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]);
    expect(stored).toEqual([0, 0, '']);
  });

  test('?demo=error shows the alert, "Try again", editing clears it, retry succeeds', async ({ page }) => {
    await page.goto('/?demo=error');
    await page.waitForSelector('#hero-email');
    await page.waitForSelector('.fd-s01 .fd-form[data-fd-ready]');
    const form = page.locator('.fd-s01 .fd-form');
    const input = page.locator('#hero-email');
    await input.fill('ada@example.com');
    await form.locator('.fd-form__submit').click();
    await expect(form.locator('[role="alert"]')).toContainText('Something went wrong. Please try again.', { timeout: 3000 });
    await expect(form.locator('.fd-form__submit')).toContainText('Try again');
    await input.press('End');
    await input.type('m');
    await expect(form.locator('[role="alert"]')).toHaveText('');
    await page.goto('/');
    await page.waitForSelector('.fd-s01 .fd-form[data-fd-ready]');
    await input.fill('error@example.com');
    await form.locator('.fd-form__submit').click();
    await expect(form.locator('.fd-form__submit')).toContainText('Try again', { timeout: 3000 });
    await input.fill('ada@example.com');
    await form.locator('.fd-form__submit').click();
    await expect(form.locator('.fd-form__success-heading')).toBeFocused({ timeout: 3000 });
  });

  test('init-failure notice stays hidden when the form initialises (F-9)', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2300);
    await expect(page.locator('[data-fd-init-notice]').first()).toBeHidden();
  });
});

test.describe('D5 motion and progressive enhancement', () => {
  test('reveals: hidden only after JS, everything revealed after scrolling through (INT-REV)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/fd-reveal-ready/);
    await expect(page.locator('.fd-s04__item.is-revealed')).toHaveCount(0);
    await scrollThrough(page);
    await page.waitForTimeout(700);
    const hidden = await page.locator('.fd-reveal:not(.is-revealed)').count();
    expect(hidden).toBe(0);
  });

  test('without IntersectionObserver nothing is hidden (fail-safe)', async ({ page }) => {
    await page.addInitScript(() => {
      // @ts-expect-error simulate an old engine
      delete window.IntersectionObserver;
    });
    await page.goto('/');
    await page.waitForTimeout(300);
    const opacities = await page.locator('.fd-reveal, .fd-s02__window').evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    expect(opacities.every((o) => o === '1')).toBe(true);
  });

  test('reduced motion: content static, hero thread shown, S05 stacked (§9)', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveClass(/fd-s02-intro/);
    await expect(page.locator('.fd-s01__thread')).toHaveClass(/fd-thread-drawn/);
    await expect(page.locator('#how-it-works')).not.toHaveAttribute('data-mode', /.+/);
    const t = await page.locator('.fd-s04__item').first().evaluate((e) => getComputedStyle(e).transform);
    expect(t).toBe('none');
    await ctx.close();
  });

  test('hero thread draws after the preview reveal (INT-S01-02)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('.fd-s01__thread')).toHaveClass(/fd-thread-drawn/, { timeout: 5000 });
    await expect(page.locator('html')).not.toHaveClass(/fd-s02-intro/);
    await expect(page.locator('.fd-s02__window')).toHaveCSS('opacity', '1');
  });
});

test.describe('D5 S05 walkthrough mode matrix (RS-08 A, INT-S05)', () => {
  for (const [w, h, sticky] of [[1439, 900, false], [1440, 900, true], [1440, 759, false], [1920, 1080, true], [1024, 900, false]] as const) {
    test(`${w}×${h}: ${sticky ? 'sticky' : 'stacked'}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/');
      await ready(page);
      const s05 = page.locator('#how-it-works');
      if (sticky) await expect(s05).toHaveAttribute('data-mode', 'sticky');
      else await expect(s05).not.toHaveAttribute('data-mode', /.+/);
      await expect(page.locator('#how-it-works .fd-step[aria-current="step"]')).toHaveCount(sticky ? 1 : 0);
    });
  }

  test('sticky: scrolling advances exactly one active step and the stage follows', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await ready(page);
    const markers = page.locator('.fd-s05__marker');
    for (const n of [1, 3, 5, 2]) {
      await markers.nth(n - 1).evaluate((m) => window.scrollTo({ top: window.scrollY + m.getBoundingClientRect().top + m.getBoundingClientRect().height / 2 - window.innerHeight / 2, behavior: 'instant' }));
      await expect(page.locator('#how-it-works .fd-step').nth(n - 1)).toHaveAttribute('aria-current', 'step');
      await expect(page.locator('#how-it-works .fd-step[aria-current="step"]')).toHaveCount(1);
      await expect(page.locator('.fd-s05__card').nth(n - 1)).toHaveAttribute('data-pos', 'active');
      await expect(page.locator('.fd-s05__counter')).toHaveText(`Step ${n} of 5`);
    }
    // The pinned stage stays at the sticky top while the track passes.
    const top = await page.locator('.fd-s05__stage').evaluate((e) => e.getBoundingClientRect().top);
    expect(Math.abs(top - 112)).toBeLessThan(2);
    // Collapsed descriptions stay in the accessibility tree.
    await expect(page.locator('#how-it-works .fd-step').nth(3).locator('.fd-step__description')).toHaveCSS('display', 'block');
  });

  test('sticky → stacked on resize keeps the page usable', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await ready(page);
    await expect(page.locator('#how-it-works')).toHaveAttribute('data-mode', 'sticky');
    await page.setViewportSize({ width: 1200, height: 900 });
    await expect(page.locator('#how-it-works')).not.toHaveAttribute('data-mode', /.+/, { timeout: 2000 });
    await expect(page.locator('#how-it-works .fd-step[data-state="sequential"]')).toHaveCount(5);
  });
});

test.describe('D5 accessibility with JavaScript', () => {
  for (const [w, h] of [[390, 844], [1440, 900]] as const) {
    test(`axe after enhancement at ${w} (menu open where applicable)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/');
      await ready(page);
      await scrollThrough(page);
      await page.waitForTimeout(700);
      const r1 = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r1.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
      if (w < 1024) {
        await jumpTo(page, 0);
        await page.locator('.fd-menu-trigger').click();
        await page.waitForTimeout(300);
        const r2 = await new AxeBuilder({ page }).include('header').analyze();
        expect(r2.violations.map((v) => v.id)).toEqual([]);
      }
    });
  }

  test('keyboard: skip link, then header, every focus visible (AT-05 partial)', async ({ page, browserName }) => {
    // WebKit (Safari default) does not move Tab focus to links unless "Press Tab to highlight each item" is on.
    test.skip(browserName === 'webkit', 'WebKit Tab skips links by default; covered in Chromium and Firefox');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await ready(page);
    await page.keyboard.press('Tab');
    await expect(page.locator('a[href="#main"]')).toBeFocused();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      const ok = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return false;
        // The ring is an outline or box-shadow on the element, or on the field control for inputs (:focus-within).
        const ring = (n: Element | null) => !!n && (getComputedStyle(n).outlineStyle !== 'none' || getComputedStyle(n).boxShadow !== 'none');
        return ring(el) || ring(el.closest('.fd-form__control'));
      });
      expect(ok).toBe(true);
    }
  });
});
