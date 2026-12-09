# Reference Screenshot Index: hirely-template.webflow.io

**Captured:** 2026-12-07 with Playwright MCP (Chromium), homepage only.
**Used by:** [REFERENCE_ANALYSIS.md](../REFERENCE_ANALYSIS.md) and [REFERENCE_TOKENS.md](../REFERENCE_TOKENS.md).

> These screenshots show a third-party Webflow template. They are kept **for research only**. None of the imagery, logos, illustrations or copy may be reused in FlowDesk.

## How the screenshots were taken

| Step | What was done | Why |
|---|---|---|
| 1. Scroll pass | Each viewport was scrolled top to bottom in 250 px steps, then the page waited 1.5 s before capture. | Many elements start at `opacity: 0` and appear on scroll (measured). Lazy images also need the scroll. |
| 2. Template-store overlay hidden | Injected local CSS `.website-banner-wrapper, .w-webflow-badge { display:none !important }`. | These are fixed promotions from the template seller ("Trusted by 5,000+ Users", "Customize Template", "Unlock 200+ Template", "Made in Webflow"). They are not part of the page design. One unedited capture is kept as `interactions/00-…`. |
| 3. Navbar made non-fixed (section shots only) | Injected `.navbar { position:absolute !important }` before the per-section captures. | Stops the fixed navbar covering the top of every section. The navbar has its own `01-navbar-…` capture taken in its real fixed state. |
| 4. Scrollbar | Windows Chromium shows a 15 px classic scrollbar. | Captured content width is 1425 / 753 / 375 px for the 1440 / 768 / 390 viewports. Layout measurements use the real `innerWidth`. |

Nothing else was changed. The site's own CSS, content and animations ran as normal.

## Desktop (viewport 1440 × 900)

| File | Section | Notes |
|---|---|---|
| [desktop/00-full-page-1440.png](desktop/00-full-page-1440.png) | Whole page | 8,384 px document. The navbar appears only at the top because it is fixed. |
| [desktop/01-navbar-viewport-1440.png](desktop/01-navbar-viewport-1440.png) | Navbar + first viewport | Transparent navbar on top of the hero gradient. |
| [desktop/02-hero-1440.png](desktop/02-hero-1440.png) | §1 Hero | Badge, two-line 86 px headline, CTA pair, dashboard emerging at the bottom. |
| [desktop/03-dashboard-preview-1440.png](desktop/03-dashboard-preview-1440.png) | §2 Dashboard preview | Raster dashboard, 1064 px wide. Hero gradient shows behind its top 200 px. Bottom fades out. |
| [desktop/04-benefits-1440.png](desktop/04-benefits-1440.png) | §3 Benefits | Centred heading plus a 3-column icon row. Shows the "timeStay" typo. |
| [desktop/05-key-features-1440.png](desktop/05-key-features-1440.png) | §4 Key features | Static capture of a sticky section. The cards appear stacked vertically with empty space below. See interactions 06 for the live behaviour. |
| [desktop/06-testimonial-1440.png](desktop/06-testimonial-1440.png) | §5 Testimonial | Large quote on a soft gradient band. |
| [desktop/07-app-bento-1440.png](desktop/07-app-bento-1440.png) | §6 "App" bento | Two cards, 414 + 630 px: neutral card and lime card. |
| [desktop/08-logo-strip-1440.png](desktop/08-logo-strip-1440.png) | §7 Logo strip | Marquee caught mid-scroll. |
| [desktop/09-faq-1440.png](desktop/09-faq-1440.png) | §8 FAQ | Two columns. First item open (pastel green). |
| [desktop/10-cta-band-1440.png](desktop/10-cta-band-1440.png) | §9 CTA band | Lime card with a two-tone geometric background, radius 40. |
| [desktop/11-footer-1440.png](desktop/11-footer-1440.png) | §10 Footer | Brand and email, link columns, newsletter field. |

## Tablet (viewport 768 × 1024)

| File | Section | Notes |
|---|---|---|
| [tablet/00-full-page-768.png](tablet/00-full-page-768.png) | Whole page | 6,439 px. Two columns are kept for features, app and benefits. |
| [tablet/01-navbar-viewport-768.png](tablet/01-navbar-viewport-768.png) | Navbar | Collapses to logo, cart and hamburger (≤ 991 px). |
| [tablet/02-hero-768.png](tablet/02-hero-768.png) | §1 Hero | H1 drops to 50 px. |
| [tablet/03-dashboard-preview-768.png](tablet/03-dashboard-preview-768.png) | §2 Dashboard | Image scales down, so the UI text becomes very small. |
| [tablet/04-benefits-768.png](tablet/04-benefits-768.png) | §3 Benefits | 3 columns kept (≈228 px each). |
| [tablet/05-key-features-768.png](tablet/05-key-features-768.png) | §4 Key features | 2 columns kept (349.5 px each). |
| [tablet/06-testimonial-768.png](tablet/06-testimonial-768.png) | §5 Testimonial | Quote at 30 px. |
| [tablet/07-app-bento-768.png](tablet/07-app-bento-768.png) | §6 App bento | Equal 351.5 / 351.5 columns. |
| [tablet/08-logo-strip-768.png](tablet/08-logo-strip-768.png) | §7 Logo strip | |
| [tablet/09-faq-768.png](tablet/09-faq-768.png) | §8 FAQ | Stacks: heading above the accordion. |
| [tablet/10-cta-band-768.png](tablet/10-cta-band-768.png) | §9 CTA | Padding drops from 130 to 100. |
| [tablet/11-footer-768.png](tablet/11-footer-768.png) | §10 Footer | Brand block on top, columns below. |

## Mobile (viewport 390 × 844)

| File | Section | Notes |
|---|---|---|
| [mobile/00-full-page-390.png](mobile/00-full-page-390.png) | Whole page | 7,625 px. Everything is in one column. |
| [mobile/01-navbar-viewport-390.png](mobile/01-navbar-viewport-390.png) | Navbar | Logo, cart, hamburger. |
| [mobile/02-hero-390.png](mobile/02-hero-390.png) | §1 Hero | H1 36 px. CTAs stack vertically. |
| [mobile/03-dashboard-preview-390.png](mobile/03-dashboard-preview-390.png) | §2 Dashboard | Shrunk to about 345 px wide, so the UI text can't be read. This is a weakness. |
| [mobile/04-benefits-390.png](mobile/04-benefits-390.png) | §3 Benefits | Icon items stacked. |
| [mobile/05-key-features-390.png](mobile/05-key-features-390.png) | §4 Key features | All three accordion items expanded. Cards follow below. |
| [mobile/06-testimonial-390.png](mobile/06-testimonial-390.png) | §5 Testimonial | Quote at 26 px. |
| [mobile/07-app-bento-390.png](mobile/07-app-bento-390.png) | §6 App bento | Cards stacked. Fragments scale up and stay readable. |
| [mobile/08-logo-strip-390.png](mobile/08-logo-strip-390.png) | §7 Logo strip | |
| [mobile/09-faq-390.png](mobile/09-faq-390.png) | §8 FAQ | |
| [mobile/10-cta-band-390.png](mobile/10-cta-band-390.png) | §9 CTA | Radius 40 → 16. Padding 40. |
| [mobile/11-footer-390.png](mobile/11-footer-390.png) | §10 Footer | Newsletter moves to the bottom. |

## Interaction and state captures (1440 unless noted)

| File | What it shows |
|---|---|
| [interactions/00-browser-test-hero-with-overlay.png](interactions/00-browser-test-hero-with-overlay.png) | **Unedited** first viewport, with the template-store overlay visible (bottom right). |
| [interactions/01-hero-entrance-300ms.png](interactions/01-hero-entrance-300ms.png) | Hero about 300 ms after DOM ready, mid-entrance. |
| [interactions/02-navbar-scrolled-600.png](interactions/02-navbar-scrolled-600.png) | Navbar after scrolling 600 px: solid white background. |
| [interactions/03-button-hover.png](interactions/03-button-hover.png) | Hero CTAs with the primary button hovered (label has rolled up). |
| [interactions/04-navlink-hover.png](interactions/04-navlink-hover.png) | First visible nav link hovered. No visible change was detected. |
| [interactions/05-pages-dropdown-open.png](interactions/05-pages-dropdown-open.png) | "Pages" mega-dropdown opened by click. Black panel. |
| [interactions/06-features-sticky-f1.png](interactions/06-features-sticky-f1.png) … [f4](interactions/06-features-sticky-f4.png) | Four scroll positions through the sticky features section: cards stack and the left accordion follows. |
| [interactions/07-testimonial-fill-q_a.png](interactions/07-testimonial-fill-q_a.png) … [q_c](interactions/07-testimonial-fill-q_c.png) | The quote's colour fills line by line as the page scrolls. |
| [interactions/08-faq-second-item-open.png](interactions/08-faq-second-item-open.png) | FAQ after clicking item 2. Item 1 closed automatically. |
| [interactions/09-mobile-menu-open-390.png](interactions/09-mobile-menu-open-390.png) | Mobile menu open (390). |
| [interactions/10-mobile-menu-pages-expanded-390.png](interactions/10-mobile-menu-pages-expanded-390.png) | Mobile menu with "Pages" expanded. The column alignment is broken. |
