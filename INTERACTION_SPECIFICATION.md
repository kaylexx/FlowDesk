# FlowDesk — Interaction and Motion Specification (Phase 9.5)

**Status:** **Approved 2026-12-09** (Phase 9.5), with closure decisions applied the same day: MC-01 to MC-07 approved, MC-08 provisionally approved as a tunable parameter (§15); the 960 px S05/S06 block confirmed; static loading indicator under reduced motion (INT-FORM-07); stricter progressive enhancement (§3.1); FAQ find-in-page marked as browser-dependent (INT-FAQ-08). Accessibility requirements are consolidated in [ACCESSIBILITY_SPECIFICATION.md](ACCESSIBILITY_SPECIFICATION.md) (Phase 9.6), which is authoritative for WCAG mapping; this document stays authoritative for timing and behaviour.

**What this document is**
- The primary implementation reference for every interaction and motion on the FlowDesk marketing homepage.
- It consolidates and supersedes:
  - ART_DIRECTION §5 (candidate motion);
  - WEBSITE_DESIGN §10 and §21 (7B/8 motion annotations);
  - the motion placeholders in COMPONENT_SPECIFICATION §2.5 and §3.D.2.

**Three levels are kept apart throughout**

| Level | Meaning in this document |
|---|---|
| **Documented** | Specified here. Everything in this document is at this level. |
| **Figma prototype** | **None.** No prototype interactions were added in 9.5. The Figma file shows end states (component variants) and the 7B annotation cards only. Design-level changes at closure: Nav item `7:88` Active indicator → Ink (MC-07); Workflow step `14:210` Active dot ring (AX-06). |
| **Browser implementation** | **Not started.** Nothing here has been implemented or tested in a browser. Acceptance criteria are written for 9.6 / 9.9 verification. |

**Sources:** PRD.md (authoritative), RESPONSIVE_SPECIFICATION.md (including RS-06 C and RS-08 A), COMPONENT_SPECIFICATION.md, DESIGN_SYSTEM.md, ART_DIRECTION.md §5, WEBSITE_DESIGN.md §10 and §21, DESIGN_AUDIT.md (IX-01, IX-02, AX-06, AX-07).

**Tags:** [Approved] carried over unchanged · [Decision] made in this phase within approved rules · [Change] differs from an approved 7B/Phase 4 motion value; **all approved at the 9.5 closure** (§15) · [Gap] needs browser verification.

## Contents
1. Motion principles
2. Motion tokens
3. Global rules (progressive enhancement, reduced motion, performance)
4. Navigation (INT-NAV)
5. Hero (INT-HERO)
6. S02 product preview and S03 statement (INT-S02, INT-S03)
7. S05 walkthrough (INT-S05)
8. S06 bento (INT-S06)
9. Scroll reveals (INT-REV)
10. FAQ (INT-FAQ)
11. Waitlist form (INT-FORM)
12. Component microinteractions (INT-CMP)
13. Responsive interaction rules
14. Reduced-motion alternatives (summary)
15. Changes from the approved 7B motion spec (need approval)
16. Accessibility checks for later phases
17. Browser verification checklist (9.6 / 9.9)
18. Change log

---

## 1. Motion principles

FlowDesk motion follows the approved Phase 4 principle ("motion explains **sequence and connection**; it never decorates", ART_DIRECTION §5). Its character is restrained, professional, purposeful, responsive, calm, consistent, and premium without excess.

| # | Principle | Rule that enforces it |
|---|---|---|
| P1 | **Content first** | Nothing that carries meaning waits for an animation. The hero heading, copy and form are visible and usable at first paint. No intro sequence, no preloader. |
| P2 | **Motion has a job** | Every motion is one of: *feedback* (control states, form), *orientation* (nav state, anchors, scroll-spy), *continuity* (S05 step change, FAQ height), *sequence* (one-shot reveals, thread). Anything else is cut. |
| P3 | **Small and short** | Distances ≤ 24 px. Durations ≤ 500 ms for UI (800 ms only for the one-off thread draw). Opacity and transform only, never layout properties, except the FAQ / step height, which uses the grid-rows technique. |
| P4 | **Native scrolling is sacred** | No scroll-jacking, no snapping, no wheel or touch interception, no parallax, no continuous floating or looping decoration. Sticky positioning and observers only *react* to scroll. |
| P5 | **Complete without motion** | With JavaScript off, or `prefers-reduced-motion: reduce`, the page is complete and in its final visual state. Motion is an enhancement layer. |
| P6 | **Never motion alone** | State is always also carried by text, shape or ARIA (`aria-expanded`, `aria-current`, messages). |
| P7 | **One system** | Every value comes from the tokens in §2. No per-component one-off timings. |

## 2. Motion tokens

These are CSS custom properties. They are specified here and added to DESIGN_SYSTEM.md §18. They are *not* Figma variables: Figma has no motion variable type, and prototype timings are out of scope.

### 2.1 Duration

| Token | Value | Use | Restrictions |
|---|---|---|---|
| `--fd-motion-duration-instant` | 0 ms | Focus ring, skip link reveal, `aria-*` state swaps | Focus must never animate in |
| `--fd-motion-duration-fast` | 160 ms | Hover and pressed colour, arrow nudge, menu close, icon crossfade, input border | Hover and press only |
| `--fd-motion-duration-base` | 200 ms | Nav Top → Scrolled, menu open, scrim, FAQ icon rotation, error message in, success crossfade | Default for UI state changes |
| `--fd-motion-duration-moderate` | 240 ms | Height changes (FAQ panel, S05 description), S05 visual swap, thread progress, S03 line fill | Anything that moves layout must use this or shorter |
| `--fd-motion-duration-slow` | 500 ms | One-shot scroll reveals, S02 preview reveal | Entrances only; never on interaction feedback |
| `--fd-motion-duration-draw` | 800 ms | Hero thread draw (once per page load) | The only use |
| `--fd-motion-duration-reduced` | 150 ms | Maximum fade under reduced motion | Opacity only |
| `--fd-demo-submit-delay` | 800 ms | Simulated "submitting" time of the demo form | Not a motion token. A behaviour constant (D9-08), not affected by reduced motion |

### 2.2 Easing

| Token | Value | Use | Restrictions |
|---|---|---|---|
| `--fd-motion-ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` [Approved] | Entrances, open, reveal, nav state | Default |
| `--fd-motion-ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Two-way state changes: heights, S05 swap, thread progress, FAQ icon | Reversible changes |
| `--fd-motion-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exits: menu close, scrim out | Exits only, ≤ 160 ms |
| `--fd-motion-ease-linear` | `linear` | Spinner rotation, thread stroke draw | — |

### 2.3 Distance, scale and opacity

| Token | Value | Use |
|---|---|---|
| `--fd-motion-distance-press` | 1 px | Button pressed `translateY` [Approved CP-04] |
| `--fd-motion-distance-nudge` | 3 px | Button arrow on hover [Approved] |
| `--fd-motion-distance-xs` | 4 px | Error and success message rise |
| `--fd-motion-distance-sm` | 8 px | Menu panel drop |
| `--fd-motion-distance-md` | 16 px | Reveals on mobile (< 768) [Approved] |
| `--fd-motion-distance-lg` | 24 px | Reveals ≥ 768 [Approved]; S02 preview rise |
| `--fd-motion-scale-recede` | 0.96 | S05 previous visual recedes [Approved] |
| `--fd-motion-opacity-recede` | 0.8 | S05 previous visual dims ("slightly") |
| `--fd-motion-opacity-hidden` | 0 | Start of fades |

### 2.4 Stagger and thresholds

| Token | Value | Use |
|---|---|---|
| `--fd-motion-stagger` | 60 ms | Sibling reveals; max 4 siblings ≥ 768, max 2 on mobile [Approved] |
| `--fd-motion-stagger-row` | 80 ms | S06 second row of cards (≥ 1440 bento) [Approved] |
| Reveal threshold | 20 % visible, once | IntersectionObserver `threshold: 0.2`, then unobserve |
| Nav scrolled threshold | `scrollY > 24` | INT-NAV-02 |
| Scroll-spy line | 88 px + 40 % of (viewport − 88) | INT-NAV-07 |
| S05 activation line | 50 % of the viewport height | INT-S05 |

### 2.5 CSS mapping

```css
:root{
  --fd-motion-duration-instant:0ms; --fd-motion-duration-fast:160ms; --fd-motion-duration-base:200ms;
  --fd-motion-duration-moderate:240ms; --fd-motion-duration-slow:500ms; --fd-motion-duration-draw:800ms;
  --fd-motion-duration-reduced:150ms; --fd-demo-submit-delay:800ms;
  --fd-motion-ease-out:cubic-bezier(.2,.7,.2,1); --fd-motion-ease-in-out:cubic-bezier(.4,0,.2,1);
  --fd-motion-ease-in:cubic-bezier(.4,0,1,1);
  --fd-motion-distance-press:1px; --fd-motion-distance-nudge:3px; --fd-motion-distance-xs:4px;
  --fd-motion-distance-sm:8px; --fd-motion-distance-md:16px; --fd-motion-distance-lg:24px;
  --fd-motion-scale-recede:.96; --fd-motion-opacity-recede:.8;
  --fd-motion-stagger:60ms; --fd-motion-stagger-row:80ms;
  --fd-motion-reveal-distance:var(--fd-motion-distance-md);
}
@media (min-width:768px){ :root{ --fd-motion-reveal-distance:var(--fd-motion-distance-lg); } }
@media (prefers-reduced-motion:reduce){
  :root{
    --fd-motion-distance-nudge:0px; --fd-motion-distance-xs:0px; --fd-motion-distance-sm:0px;
    --fd-motion-reveal-distance:0px; --fd-motion-distance-lg:0px; --fd-motion-scale-recede:1;
    --fd-motion-duration-slow:var(--fd-motion-duration-reduced);
    --fd-motion-duration-moderate:0ms; --fd-motion-duration-draw:0ms; --fd-motion-stagger:0ms;
  }
  html{ scroll-behavior:auto; }
}
```

Token values are global. Components never hard-code a duration or easing.

## 3. Global rules

### 3.1 Progressive enhancement (tightened at the 9.5 closure)
- **Visible by default.** Default HTML and CSS render every section in its final state:
  - all FAQ answers reachable (expanded without JS, see INT-FAQ-01);
  - S05 as the stacked sequence;
  - every reveal target fully visible.
- **No animation-dependent initial state until the enhancement has initialised.** The reveal module sets `html.fd-reveal-ready` (not a blanket `html.js`) **only after** all of these succeed:
  1. `IntersectionObserver` exists;
  2. `prefers-reduced-motion: no-preference`;
  3. the observer has been created and every target registered.

  Only `.fd-reveal-ready .fd-reveal:not(.is-revealed)` gets `opacity:0` and the offset. If any step throws, the class is never added and the content stays visible.
- **Above the current scroll position = revealed.** On initialisation, every target whose top is above the bottom of the viewport (including everything above it) is marked revealed immediately, without animation. This covers:
  - direct navigation to an anchor (`/#faq`);
  - browser scroll restoration (reload, back / forward, `pageshow` from the bfcache);
  - the first viewport.
- **Fail-safe timer:** 3 s after initialisation, any target in or above the viewport that is still unrevealed is revealed.
- **Reduced motion switched on at runtime:** remove `fd-reveal-ready` immediately; everything shows.
- **CSS must never hide content on its own.** Animation CSS may only reference the `fd-reveal-ready`, `fd-s05-sticky`, `fd-s03-fill` and `fd-faq-ready` state classes, each set by its JS module after a successful initialisation. Verification: V-11 (§17).

### 3.2 Reduced motion
- `prefers-reduced-motion: reduce` is read in CSS (§2.5) and in JS (`matchMedia`, listening for changes).
- **Reduced motion means:**
  - no translate or scale;
  - fades ≤ 150 ms or instant;
  - no thread drawing (drawn statically);
  - S03 shown filled;
  - S05 stacked;
  - instant anchor jumps;
  - **no rotating spinner:** a static loading indicator plus the "Joining…" label and status text (closure decision 2.2; INT-FORM-07).
- **No other user setting is required.** There is no motion toggle on the page [Decision]: the system preference is the control.

### 3.3 Performance
- **What may animate:** only `transform`, `opacity`, `color`, `background-color`, `border-color`, `box-shadow` (hover elevation is not used), `stroke-dashoffset`, and `grid-template-rows` for the two height cases.
- **Layout stability:**
  - No animation may cause layout shift. The nav state change does not change its height (72 px).
  - The menu overlays content; it does not push it.
  - Scroll locking reserves the scrollbar gutter (`scrollbar-gutter: stable` on `html`).
- **Observers:**
  - One shared IntersectionObserver for reveals and one for scroll-spy.
  - The S05 observer exists only in sticky mode.
  - No `scroll` event listeners except a passive, rAF-throttled one for the nav threshold (or a sentinel observer, preferred).
- **No libraries:** no external animation library is needed (§3.4).

### 3.4 Implementation approach
- CSS transitions and custom properties plus about 3 small vanilla modules:
  - **`nav.js`:** menu, scrolled state, scroll-spy.
  - **`walkthrough.js`:** S05 mode switch and active step.
  - **`form.js`:** validation and simulation.
  - Plus a 15-line reveal observer.
- No GSAP / Framer / Lottie: no interaction here needs timeline control or physics.
- CSS scroll-driven animations (`animation-timeline`) are **not** required. They may be used for S03 only behind `@supports`, with the observer version as the baseline.

---

## 4. Navigation (INT-NAV)

**Anchor map (resolves IX-02)**

| ID | Target | Section | Nav label |
|---|---|---|---|
| `#top` | `<body>` start (hero) | S01 | Logo link ("FlowDesk, back to top") |
| `#main` | `<main tabindex="-1">` | — | Skip link |
| `#how-it-works` | S05 | S05 | How it works |
| `#features` | S06 | S06 | Features (also the target of "Skip the walkthrough") |
| `#scope` | S07 | S07 | What's included |
| `#faq` | S08 | S08 | FAQ |
| `#waitlist` | S09 | S09 | Every "Join the waitlist" link-button |

| ID | Interaction | Trigger · preconditions | Initial → final state | Duration · easing | Responsive | Keyboard | Reduced motion | Edge cases | Implementation | Acceptance criteria | Verify |
|---|---|---|---|---|---|---|---|---|---|---|---|
| INT-NAV-01 | Header positioning | Always | `position: sticky; top: 0`, 72 px, `z-index` above content, below the skip link and menu. **Below 480 CSS px viewport height: `position: relative`** (not sticky; AD-02, initial threshold) | — | All widths | — | Same | Anchored targets never hide under it (`scroll-padding-top: 88`, or 16 when not sticky). Crossing 480 with the menu open closes the menu | CSS | Header never changes height; no CLS from header | Browser: CLS = 0 from header; AT-51 heights 479 / 480 / 481 |
| INT-NAV-02 | Top → Scrolled | Scroll position > 24 px [MC-05 approved; supersedes the 8 px recommendation in COMPONENT_SPECIFICATION B.2] | Transparent → `bg/page` + `border/subtle` hairline (Scrolled variant) | 200 ms · ease-out (background and border colour only) | All widths | — | Instant swap | Page loaded mid-page (restore): state set on load without transition; scrolling back to ≤ 24 returns to Top | Sentinel element at 24 px observed with IntersectionObserver; toggle `data-scrolled` | The hairline appears only after 24 px; no flicker at the threshold | Browser |
| INT-NAV-03 | Desktop links (≥ 1024) | Hover / focus / click | Default → Hover (indicator `border/subtle`, 160 ms) → click scrolls (INT-NAV-06) | 160 ms · ease-out | ≥ 1024 only | Tab order: logo → 4 links → CTA. Enter follows the link | Instant colour change | — | Native `<a>` | Hover never the only cue; focus ring instant | Browser keyboard pass |
| INT-NAV-04 | Menu open (< 1024) | Activate the trigger (click, Enter, Space) | Closed → open. The bar takes the Scrolled variant; panel drops 8 px + fades in; scrim (Ink 40 %) fades in; `main` and `footer` get `inert`; scroll locked; focus moves to the first panel link; trigger `aria-expanded="true"`, label "Close menu", icon swaps to ×. | Panel and scrim 200 ms · ease-out; icon crossfade 160 ms | Tablet: panel lists 4 anchors (CTA stays in the bar). Mobile: 4 anchors + "Join the waitlist" button | Focus lands on the first link; Tab cycles bar → panel (rest of page inert) | Panel and scrim appear instantly (or ≤ 150 ms fade); no drop | Double activation during the transition toggles to the final requested state (no queue). Panel taller than the viewport scrolls internally | `<button aria-controls="site-menu">`; toggle `hidden` on the panel, then add `.is-open` next frame | Opening causes no layout shift (scrollbar gutter reserved); focus visible on the first link | Browser + screen reader |
| INT-NAV-05 | Menu close | Esc; the trigger (×); scrim click or tap; choosing a link; viewport resized to ≥ 1024 | Open → closed. Reverse of open; `inert` removed; scroll unlocked; focus returns to the trigger. If closed by a link: focus goes to the link's target heading (INT-NAV-06) | 160 ms · ease-in | Resize to ≥ 1024 closes instantly (no animation) and releases the lock | Esc works anywhere inside the bar or panel | Instant | Esc while a field outside the menu is focused is impossible (inert). Browser back button while open: close, no navigation trap | Single `closeMenu({returnFocus})` function | Focus never lost to `<body>`; the page scroll position is unchanged after close | Browser + SR |
| INT-NAV-06 | Anchor navigation | Activating any in-page link (nav, menu, footer, "Skip the walkthrough") | Scroll to target with offset 88; the target heading receives focus (`tabindex="-1"`, `preventScroll: true`) so the screen reader announces it; URL hash updated (`history.pushState`) | Native `scroll-behavior: smooth` | Same at all widths; from the menu the panel closes first (INT-NAV-05), then scroll starts | Enter on a link | `scroll-behavior: auto` (instant jump) | User scrolls during a smooth scroll: native behaviour (user wins). Hash on load (`/#faq`): native jump with offset, no smooth scroll, no forced focus | Mostly native: CSS `scroll-margin-top` + `scroll-behavior`; JS only for focus after scroll (`scrollend`, with a 600 ms fallback timer) | Target heading visible below the bar; focus on target; back button returns to the previous hash | Browser |
| INT-NAV-07 | Scroll-spy (resolves IX-01; AX-07) | Scrolling, ≥ 1024 (links visible) and in the menu panel | The section containing the activation line (88 px + 40 % of the remaining viewport) is current. Its nav link gets `aria-current="location"` and the Active variant. Tracked: `#how-it-works`, `#features`, `#scope`, `#faq`. **None** is current in S01–S04 or S09–S10 | Indicator 160 ms · ease-out | Desktop links and menu panel items (the panel shows the current item when opened) | Not focus-related; never moves focus | Instant | Very short sections or fast scroll: the last section crossing the line wins; no flicker (state updates at most once per frame). Deep link on load: state computed immediately | One IntersectionObserver with `rootMargin` = `-(88 + 40 %)` top / `-(60 % − 88)` bottom approximation; or a rAF check of section rects | Exactly 0 or 1 current link; `aria-current` matches the visual | Browser + SR |
| INT-NAV-08 | Waitlist CTA navigation | Activating any "Join the waitlist" `<a href="#waitlist">` (nav, menu, S05, S08) | Scroll to S09 (INT-NAV-06), then focus the **S09 email field** [Approved] | As INT-NAV-06 | On touch devices the field focus opens the keyboard; the field stays above the keyboard (`scroll-margin`) | Enter | Instant jump | S09 already in success state: focus the success heading instead | JS after scroll end | Focus is on the S09 input (or success heading); the label is visible | Browser + device |
| INT-NAV-09 | Skip to content | First Tab on the page | Hidden → visible pill at top 12, left = page margin, above the bar; activation moves focus to `<main tabindex="-1">` | Instant (no animation) [Decision] | All widths | Tab, Enter | Same | — | CSS clip pattern + `:focus-visible` | It is the first focus stop; activation skips the nav | Browser keyboard |

**Nav Active indicator (AX-07, MC-07 applied).** The Active variant of `7:88` shows a 2 px bar in `text/primary` (Ink): 16.64:1 against White, the only background behind the desktop nav (Top state over the white hero; Scrolled state `bg/page`). The bar's presence is a shape cue (Default has no bar), so the state is not conveyed by colour alone, and `aria-current="location"` conveys it programmatically. Hover uses a `border/subtle` bar (1.33:1); hover is not a required state indicator, and Hover never coincides with Active styling ambiguously because Active is darker and persistent. Menu-panel rows (AD-01, applied 2026-12-09): the current row shows the same 2 px Ink bar under its label (Menu panel `56:368`) with `aria-current="location"`; desktop links and panel rows are the same elements. Inactive links carry no `aria-current` attribute; scroll-spy changes are never announced.

## 5. Hero (INT-HERO)

| ID | Interaction | Behaviour | Duration · easing | Reduced motion | Acceptance criteria |
|---|---|---|---|---|---|
| INT-HERO-01 | Hero content | **No entrance animation.** Badge, h1, sub-copy and form render in their final state at first paint [MC-01 approved]. | — | Same | First paint = final state; the form is usable immediately; no LCP delay from animation |
| INT-HERO-02 | Email input and primary CTA | Full lifecycle in INT-FORM; microinteractions in INT-CMP | — | — | — |
| INT-HERO-03 | Privacy notice link | Underlined at rest (AX-10). Hover: colour → `text/primary` (light) / `text/inverse` (dark), 160 ms, underline kept. Focus: ring, instant | 160 ms · ease-out | Instant colour | Link is distinguishable without hover; focus ring visible |
| INT-HERO-04 | Decorative glow | **Static.** No pulse, drift or parallax. `aria-hidden`; `pointer-events: none` | — | Same | No continuous animation anywhere on the page (check with DevTools Animations panel) |
| INT-HERO-05 | Hero thread (desktop ≥ 1024) | Drawn once after the S02 preview reveal (INT-S02-01): `stroke-dashoffset` 100 % → 0 from the form button to the dashboard top. `aria-hidden` | 800 ms · linear, starts when INT-S02-01 ends | Drawn statically | Drawn once per load; not redrawn on scroll back. Path recomputed on resize without animation |

## 6. S02 product preview and S03 statement

| ID | Interaction | Behaviour | Duration · easing | Responsive | Reduced motion | Edge cases | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| INT-S02-01 | Preview reveal | On load (if ≥ 20 % in the viewport) or on first intersection: the PV-01 frame fades in and rises 24 px [MC-02 approved: was 56 px + scale 0.97, 900 ms + 250 ms delay] | 500 ms · ease-out, no delay | Mobile: PV-01m, rise 16 px | Visible immediately (≤ 150 ms fade) | No JS: visible. PVs are HTML compositions (9.7, ASSET_SPECIFICATION §11): the reveal waits for `document.fonts.ready`, max 1 s, then reveals anyway | Never blocks interaction; image never left at opacity 0 |
| INT-S02-02 | Preview interactivity | **None.** PV-01 is `role="img"` / `<img alt>`; inner controls inert. No hover, no cursor change, no tooltip | — | — | — | — | 0 focus stops inside PVs (AX-04) |
| INT-S03-01 | Statement fill | ≥ 768 and motion allowed: the three fragment lines change from `text/secondary` (Moss) to `text/primary` (Forest Ink) one at a time as each line's centre passes 70 % → 35 % of the viewport height [Approved]. Implemented as discrete per-line transitions, not frame-by-frame scrubbing. The payoff line is always Forest Ink | 240 ms colour · ease-in-out per line; reverses when scrolling back up | < 768: shown filled (no effect) [Approved] | Shown filled | Moss on Mist meets AA (`text/secondary`), so unfilled lines are always readable | Text readable in every state; no layout change |

## 7. S05 walkthrough (INT-S05)

This is the primary narrative interaction. The five steps are fixed [Approved; WEBSITE_COPY]:
1. Capture the enquiry
2. Send a proposal they can accept
3. Turn it into a project
4. Track your time
5. Invoice, then record what's paid

### 7.1 One DOM, two presentations

```html
<section id="how-it-works" aria-labelledby="s05-h">
  <h2 id="s05-h">One thread, from enquiry to paid.</h2> …intro…
  <a href="#waitlist" class="btn">Join the waitlist</a> <a href="#features">Skip the walkthrough</a>
  <ol class="fd-steps">
    <li class="fd-step" id="step-1">           <!-- aria-current="step" when active (sticky mode only) -->
      <p class="fd-step__index">Step 1 of 5</p>
      <h3>Capture the enquiry</h3>
      <p class="fd-step__desc">…</p>
      <figure class="fd-step__visual">
        <img alt="(PRODUCT_VISUALS alt for PV-03)" src="pv-03-mobile.svg"  class="fd-pv--mobile">
        <img alt="" aria-hidden="true" src="pv-03-desktop.svg" class="fd-pv--desktop">  <!-- see 7.6 -->
        <figcaption>New lead · Contact details · Notes</figcaption>
      </figure>
    </li>
    … steps 2–5 (step 2 also holds the "Contracts … planned for a later release" note) …
  </ol>
  <svg class="fd-thread" aria-hidden="true">…</svg>
</section>
```

- **Stacked presentation (default):**
  - Steps and visuals in document order, all descriptions visible.
  - Mobile: blocks. Tablet and 1024–1439: rows (RS-06 C).
- **Sticky presentation:** the same DOM restyled.
  - `.fd-steps` becomes the left sticky column; every `figure` is placed in one shared grid area (the stage) on the right.
  - Only the active step's description and visual are shown.
- **Screen readers read the same content in both presentations,** in the same order (step text, then its visual's alt text). No content is added or removed by the mode switch.

### 7.2 Mode selection (RS-06 C, RS-08 A)

Sticky mode is enabled only when **all** of these hold. Otherwise the page uses stacked mode (stacked takes precedence):

| Condition | Test |
|---|---|
| Width ≥ 1440 | `matchMedia('(min-width:1440px)')` |
| Available viewport height ≥ 760 | `matchMedia('(min-height:760px)')` (layout viewport, not screen resolution) |
| Motion allowed | `matchMedia('(prefers-reduced-motion: no-preference)')` [Approved: reduced motion → stacked] |
| JS running | `html.js` and the module initialised |

The mode is re-evaluated on every change of these media queries (resize, zoom, orientation, OS setting).

### 7.3 Interaction table

| ID | Interaction | Trigger · preconditions | Initial → final | Duration · easing | Keyboard | Reduced motion | Edge cases | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| INT-S05-01 | Sticky activation and release | Sticky mode; the section scrolls into view | The step column and stage stick at top 112 while the section's scroll track passes. They release at the section end and scroll away with S06 | Native sticky | — | Stacked | Section shorter than expected (font zoom): the track is sized by content, so sticky never overlaps S06 | Stage never clipped (needs ≥ 760 h, guaranteed by 7.2); release has no jump |
| INT-S05-02 | Scroll track | Sticky mode | Each step owns one scroll segment of **80 vh** (5 segments = 400 vh plus the intro) [MC-08 provisionally approved: initial target, **tunable** in development; 7B said "about 5 × 100 vh"]. Segments are invisible markers (one per `li`, sized by CSS) | — | — | n/a | Very tall windows: segment ≥ 640 px floor so steps don't flash past | Native scroll speed unchanged; no snap; wheel, trackpad, touch, keyboard (Space / PageDown / arrows) all behave natively |
| INT-S05-03 | Active-step detection | Sticky mode; scroll | Active = the step whose segment contains the **activation line at 50 % of viewport height**. IntersectionObserver per marker, `rootMargin: '-50% 0px -50% 0px'` | — | Never moves focus | n/a | Between segments (none intersecting): keep the last active. Above the first segment: step 1. Below the last: step 5 | Exactly one `aria-current="step"`; matches the visible stage |
| INT-S05-04 | Visual transition | Active step changes | Incoming visual: opacity 0 → 1, `translateY(24px)` → 0. Outgoing: scale 1 → 0.96, `translateY(-20px)`, opacity 1 → 0.8 → then hidden under the incoming card [Approved behaviour; Change MC-04: state-triggered, not scrubbed] | 240 ms · ease-in-out | — | n/a (stacked) | **Rapid scroll across several steps:** transitions retarget to the latest state; intermediate steps are not replayed (no queue). Only the active and previous visuals are rendered above opacity 0 | No more than 2 visuals animating at once; no jank (≥ 55 fps on a mid laptop, 9.9) |
| INT-S05-05 | Step indicator | Active step changes | Active step: dot filled (`thread/marker`) with a 1 px `text/primary` ring (AX-06), title `text/primary`, description expands (grid rows 0fr → 1fr). Inactive: dot outline, description collapsed (height 0, still in the accessibility tree: not `hidden`, not `display:none`) | 240 ms · ease-in-out | — | n/a | Description collapse must not move the stage (the stage is a separate sticky column) | Active state readable without colour: ring, expanded description, `aria-current` |
| INT-S05-06 | Thread | Active step changes (sticky); static otherwise | The rail fills to the active dot (`scaleY` = index / 4, origin top) | 240 ms · ease-in-out | — | Static, fully drawn | Reverse scroll shrinks it (reversible) | Purely decorative (`aria-hidden`) |
| INT-S05-07 | Forward and reverse scrolling | Scroll either way | All transitions are reversible state changes; reverse plays the same transition back | as above | — | — | — | Steps 5 → 1 on scrolling up show the correct visual at each segment |
| INT-S05-08 | Entering the section | From above | Step 1 active at the first segment; no animation until the first change | — | — | — | Entering from below (scrolling up from S06): step 5 active | Initial state correct in both directions |
| INT-S05-09 | Direct navigation (`#how-it-works`, nav link) | Anchor | Lands at the section top (offset 88); step 1 active; the heading is focused (INT-NAV-06) | Native | Focus on `h2` | Instant jump | Hash on page load: same, without smooth scroll | Step 1 visible with its visual |
| INT-S05-10 | Skip the walkthrough | Activate the link (visible in every mode) | Jumps to `#features`; focus moves to the S06 heading | Native smooth | Enter | Instant | Works whether the walkthrough is sticky or stacked | User is never trapped in S05; one activation leaves it |
| INT-S05-11 | Leaving / returning | Scroll past or back | Release at the end; on return, the state recomputes from position (INT-S05-08) | — | — | — | Back-button return (scroll restoration) lands mid-track: the active step is computed on `pageshow` | Correct step after history navigation |
| INT-S05-12 | Resize / zoom / orientation | Media-query change (7.2) | Sticky ↔ stacked switch: the class swaps without animation; scroll position is kept relative to the active step (`scrollIntoView({block:'start'})` of the active `li` if it was in view, without smooth scrolling) | Instant | Focus is unaffected (no focusable element moves out of the DOM) | — | Rapid resize: debounced to 1 switch per 150 ms | No content lost; no focus loss; no horizontal overflow during the switch |
| INT-S05-13 | Keyboard and AT | Tab | Focus stops in S05: "Join the waitlist", "Skip the walkthrough". Steps and visuals have **no** focus stops (visuals inert; illustrative controls never focusable) | — | Space / PageDown scroll natively through the track | — | — | Tab never enters a PV; SR reads all five steps in order in both modes |
| INT-S05-14 | No-JS | JS disabled or failed | Stacked mode | — | — | — | — | All five steps, descriptions and visuals visible |

### 7.4 Responsive summary

| Viewport | Presentation | Visuals |
|---|---|---|
| < 768 | Stacked blocks | Mobile stage PVs (fill the column), 1:1 |
| 768–1439 (any height) | Stacked rows, max 960 block (RS-06 C) | 350 mobile PVs, 1:1 |
| ≥ 1440 and height ≥ 760, motion allowed, JS | **Sticky** walkthrough | Desktop stage PVs, 1:1 |
| ≥ 1440 and (height < 760, or reduced motion, or no JS) | Stacked rows, max 960 block | 350 mobile PVs, 1:1 |

The 960 px maximum block for the tablet compositions (768–1439 and the stacked fallback ≥ 1440) is **approved** (closure decision 2.1), subject to browser verification (B-01). The 12 px minimum product-visual text size is preserved.

### 7.5 Not allowed
- `scroll-snap`.
- `preventDefault` on wheel or touch.
- Scroll-speed manipulation.
- Locking the user inside the section.
- Auto-advancing steps on a timer.
- Making PV controls focusable.

### 7.6 Visual variants and accessibility
- Each step holds two image variants: mobile (350) and desktop (stage). Only one is displayed.
- **The hidden variant uses `display:none`,** so it is out of the accessibility tree. The displayed one carries the alt text.
- Both variants share the same alt text from PRODUCT_VISUALS.md. The `aria-hidden` in the snippet above applies only while that variant is hidden.

## 8. S06 bento (INT-S06)

| ID | Interaction | Behaviour | Duration · easing | Reduced motion | Acceptance criteria |
|---|---|---|---|---|---|
| INT-S06-01 | Card entrance | One-shot reveal (INT-REV): fade + rise. ≥ 1440 bento: row 2 starts 80 ms after row 1 [Approved]. 768–1439 single column and mobile: each card reveals on its own | 500 ms · ease-out | Visible (≤ 150 ms fade) | Cards visible with JS off |
| INT-S06-02 | Hover | **None** [MC-03 approved: the 7B "fragment lifts 4 px on hover" is removed]. The cards are not links, and hover motion would imply they are clickable. No cursor change, no shadow change | — | — | No hover state on any S06 card or visual |
| INT-S06-03 | Focus | Cards and visuals have no focus stops | — | — | Tab skips S06 entirely except links in the copy (there are none) |

All S06 copy, layout, product visuals and financial data are unchanged.

## 9. Scroll reveals (INT-REV)

| Aspect | Rule |
|---|---|
| Applies to | S04 principles, S06 cards, S07 tiles and the Planned / Not included blocks, S08 accordion list (as one unit), S09 block, section heading groups of S04–S08 [Approved list + S08/S09 made explicit] |
| Never applies to | Hero content (P1), S02 (own rule), S03 (own rule), S05 steps (own rule), footer, anything in the first viewport at load |
| Motion | Opacity 0 → 1 and `translateY(var(--fd-motion-reveal-distance))` → 0: 24 px ≥ 768, 16 px < 768 |
| Timing | 500 ms · ease-out; stagger 60 ms, max 4 siblings (≥ 768) / 2 (< 768) |
| Trigger | 20 % visible, once; never reverses |
| Reduced motion | No translate; ≤ 150 ms fade or instant |
| Fail-safe | §3.1 (visible without JS; 3 s timeout) |
| Acceptance | No element is ever invisible to a user who has scrolled to it. In-page search (Ctrl+F) finds and shows unrevealed text: reveals use opacity only, never `visibility:hidden` |

## 10. FAQ (INT-FAQ)

| ID | Aspect | Specification |
|---|---|---|
| INT-FAQ-01 | Initial state | **Item 1 ("Is FlowDesk available now?") open**; items 2–9 collapsed [Decision; matches all three reference frames]. **Without JS** every answer is expanded and the buttons are plain headings; the FAQ module collapses items 2–9 and sets `fd-faq-ready` only after it has wired every button (§3.1) |
| INT-FAQ-02 | Independence | Independent accordion: any number may be open at once; opening one never closes another [Approved] |
| INT-FAQ-03 | Expand / collapse | Activating the question button toggles `aria-expanded`. The panel height animates with the grid-rows technique (`grid-template-rows: 0fr ↔ 1fr`); answer opacity 0 ↔ 1. Closing finishes, then sets `hidden="until-found"` (or `hidden` where unsupported) |
| INT-FAQ-04 | Timing | Height 240 ms · ease-in-out; icon rotates plus → × (45°) in 200 ms · ease-in-out [Approved values] |
| INT-FAQ-05 | Keyboard | The whole question row is a `<button>` inside `<h3>`. Enter and Space toggle. Tab moves between questions; open answers contain no focus stops (plain text) |
| INT-FAQ-06 | Focus-visible | `Focus/Ring` on the question row (radius 14), instant. Hover: `bg/surface-alt`, 160 ms (pointer devices only) |
| INT-FAQ-07 | Semantics | `aria-expanded` on the button; `aria-controls` → panel; panel `role="region"` + `aria-labelledby` |
| INT-FAQ-08 | Find in page | **Intended behaviour, browser-dependent [Gap].** Where `hidden="until-found"` and the `beforematch` event are supported, the browser's find reveals a collapsed answer and `beforematch` sets `aria-expanded="true"`. Support is **not assumed to be universal** and must be tested on the selected implementation (V-12). **Fallback** (feature test: `'onbeforematch' in document.body`): collapsed answers use plain `hidden`; find-in-page then does not match collapsed text, which is acceptable because every answer is one activation away and all questions are visible. No other workaround (such as forcing all answers open) is required |
| INT-FAQ-09 | Reduced motion | Opens and closes instantly; the icon swaps without rotation |
| INT-FAQ-10 | Edge cases | Rapid double activation: the latest state wins (the transition retargets). Opening an item near the viewport bottom does not auto-scroll. With S08 sticky intro (≥ 1024, height ≥ 400), the heading column stays put |
| INT-FAQ-11 | Acceptance | The state is announced ("expanded" / "collapsed"); the icon and `aria-expanded` always agree; no layout shift outside the accordion column |

## 11. Waitlist form (INT-FORM)

Applies to all 4 contexts (hero Inline Light, hero Stacked Light, S09 Inline Dark, S09 Stacked Dark). Each form instance is independent.

**This is a demonstration only [D9-08].** No request is sent, nothing is stored, no email is sent. Nothing says or implies that the visitor joined a real list (copy per WEBSITE_COPY and COMPONENT_SPECIFICATION §3.D.2).

| ID | State / transition | Trigger | Visual change | Duration · easing | Announcement (AT) | Focus |
|---|---|---|---|---|---|---|
| INT-FORM-01 | Default | Load | Field `border/field`, placeholder, button "Join the waitlist", microline + underlined Privacy link | — | — | — |
| INT-FORM-02 | Focused | Field focus | `Focus/Ring` | Instant (0 ms) | Label + microline read (via `aria-describedby`) | On field |
| INT-FORM-03 | Populated / Valid | Typing | Value in `text/primary`; no validation while typing before the first submit; Valid has no separate visual [Approved] | — | — | — |
| INT-FORM-04 | Empty-field error | Submit with an empty field | Error text "Enter your email address." with icon fades in and rises 4 px under the field; border → 1.5 px `status/error/fg` | Message 200 ms · ease-out; border 160 ms | `aria-invalid="true"`; the error is first in `aria-describedby`; focus moves to the field, so the SR reads label + error | Field |
| INT-FORM-05 | Invalid-email error | Submit with an invalid value | As 04 with "Enter an email address like name@example.com." | As 04 | As 04 | Field |
| INT-FORM-06 | Re-validation after an error | Input after a field error | Error clears as soon as the value is valid → Populated (message fades out 160 ms, border back) | 160 ms · ease-in | `aria-invalid="false"`; no announcement on clearing (avoid chatter) | Stays |
| INT-FORM-07 | Submitting | Valid submit | Button: arrow → spinner (rotation 800 ms linear, during the simulation only), label "Joining…", `aria-disabled="true"`; field `readonly`; form `aria-busy="true"` for `--fd-demo-submit-delay` (800 ms). The button keeps its width (min-width = Default width) so nothing reflows. **Reduced motion:** the spinner is replaced by a **static** loading glyph (the same spinner ring drawn as a static three-quarter arc, no rotation); the "Joining…" label and the status text carry the meaning | Label swap instant; spinner rotates during the 800 ms only; static under reduced motion | `role="status"` (polite): "Joining the waitlist demo…" | Stays on the button |
| INT-FORM-08 | Duplicate-submit prevention | Any activation while submitting | Ignored (guard flag + `aria-disabled`) | — | — | — |
| INT-FORM-09 | Simulated success | Delay ends, no failure trigger | Form contents crossfade to the success message ("You're all set." / "You've completed the FlowDesk waitlist demo. No email address has been submitted or stored."), with the static success icon (MC-06); message rises 4 px. Focus and the announcement happen when the delay ends, **not** after the crossfade. The container height may change; content below moves once, with no animated height | 200 ms · ease-out | Focus moves to the success heading (`tabindex="-1"`), which is read; the status region is cleared | Success heading |
| INT-FORM-10 | Simulated submission error | Delay ends with a failure trigger (`?demo=error` or `error@example.com`) | Email kept; `role="alert"` message "Something went wrong. Please try again." with icon fades in (separate from the field error; `aria-invalid` stays false); button label "Try again" | 200 ms · ease-out | `role="alert"` announces once | Stays on the button |
| INT-FORM-11 | Retry | Activate "Try again" | Back to INT-FORM-07 (Submitting), then outcome | As 07 | As 07 | Button |
| INT-FORM-12 | Edit after a submission error | Any `input` that changes the value | Alert removed immediately (no fade, so no stale message); button back to "Join the waitlist"; editing state [Approved Decision 04] | Instant | None | Stays in the field |
| INT-FORM-13 | Privacy link | Hover / focus | INT-HERO-03 | 160 ms | — | — |

**Form edge cases**
- **Enter key** submits (native).
- **Autofill:** autofilled values are treated as typed. There is no pre-submit validation.
- **Paste with spaces:** the value is trimmed before validation.
- **Forms are independent:** success in the hero does not change S09.
- **No persistence:** reloading resets both forms (no persistence by design).

**Implementation:**
- **Fail-safe architecture (AX-12, revised at the 9.6 closure): ACCESSIBILITY_SPECIFICATION §11.6 is authoritative.** The served HTML has **no `<form>` element**; the button is `type="button"` and `aria-disabled` until the module has attached its click and Enter handlers; both call one `handleSubmit()`.
- Custom validation in `handleSubmit()` (`input.checkValidity()` on `type="email"` plus an empty check).
- `setTimeout` for the 800 ms delay.
- No `fetch` or any network API, no storage, no analytics; CSP `form-action 'none'`, `connect-src 'none'` as defence in depth.
- Error announcement route depends on where focus is (ACCESSIBILITY_SPECIFICATION §11.2).
- Verification: AT-28, AT-43 – AT-49.

## 12. Component microinteractions (INT-CMP)

These reuse the existing variants (COMPONENT_SPECIFICATION §5) and add **no new visual states.**

| Component | Default → Hover (pointer only, `@media (hover:hover)`) | Focus-visible | Pressed (`:active`) | Disabled | Other |
|---|---|---|---|---|---|
| Primary button (Orange) | Fill → `interactive/primary-hover`, arrow nudges 3 px right, 160 ms ease-out | Focus/Ring, instant | `interactive/primary-pressed` + `translateY(1px)`, instant in, 160 ms out | **Not used** | Loading = INT-FORM-07 |
| Secondary button (Ink) | Fill → `interactive/secondary-hover`, arrow nudge, 160 ms | Focus/Ring (on dark: Focus/Ring on dark) | Pressed token + 1 px | Not used | — |
| Text link | Colour one step stronger, 160 ms | Ring radius 4, instant | — | — | Underline rules per COMPONENT_SPECIFICATION §C.2 |
| Privacy notice link | Underline kept; colour → primary / inverse | Ring | — | — | Inline target exemption (AX-09) |
| Nav link | Indicator → `border/subtle`, 160 ms | Ring | — | — | Active = INT-NAV-07 |
| Footer link | Colour stronger, 160 ms | Ring | — | — | 47 px targets on touch |
| Email input | None (D1-04, 2026-12-10: no hover state; default, focus, populated, disabled and error only) | Focus/Ring, instant | — | — | Error / readonly per INT-FORM |
| FAQ question | `bg/surface-alt`, 160 ms | Ring radius 14 | — | — | INT-FAQ |
| Menu trigger / close | Hover background, 160 ms; icon crossfade ☰ ↔ × 160 ms | Ring | — | — | INT-NAV-04/05 |
| Skip link | — (only visible on focus) | Visible + ring, instant | — | — | INT-NAV-09 |

**Rules**
- Focus rings never transition.
- Hover is never the only cue.
- Touch devices get no hover (`hover:hover` gate), so there are no sticky hover states after a tap.
- Pressed applies to buttons only.

## 13. Responsive interaction rules

| Topic | < 768 | 768–1023 | 1024–1439 | ≥ 1440 |
|---|---|---|---|---|
| Nav | Menu (CTA inside the panel) | Menu + CTA in bar | Links + CTA; scroll-spy | Same |
| S03 fill | Static, filled | Scroll-linked lines | Same | Same |
| S05 | Stacked blocks | Stacked rows | Stacked rows (RS-06 C) | Sticky if height ≥ 760, motion allowed, JS; else stacked rows |
| S06 | Single column, per-card reveal | Single column | Single column (RS-06 C) | Bento, row stagger 80 ms |
| Reveals | 16 px, stagger max 2 | 24 px, max 4 | Same | Same |
| S08 intro | Static | Static | Sticky if height ≥ 400 | Same |
| Hover effects | None (touch) | Pointer-dependent | Pointer-dependent | Pointer-dependent |

The gate is capability-based (`hover: hover`, `pointer: fine`), not width-based, where hover is involved.

## 14. Reduced-motion alternatives (summary)

| Interaction | Default | Reduced motion |
|---|---|---|
| Nav Top → Scrolled | 200 ms colour fade | Instant |
| Menu open / close | 8 px drop + fade 200 / 160 ms | Instant (≤ 150 ms fade) |
| Anchor scroll | Smooth | Instant |
| Hero content | Static (no entrance) | Static |
| S02 preview reveal | 24 px rise + fade 500 ms | Visible (≤ 150 ms fade) |
| Hero thread | Draws 800 ms | Static, drawn |
| S03 fill | Line-by-line colour | Filled |
| S05 | Sticky walkthrough (≥ 1440 / ≥ 760 h) | Stacked presentation |
| S06 / scroll reveals | Rise + fade 500 ms | ≤ 150 ms fade or instant |
| FAQ | Height 240 ms, icon rotation 200 ms | Instant; icon swap |
| Form messages | 4 px rise + fade 200 ms | Fade ≤ 150 ms |
| Loading indicator | Spinner rotates during the 800 ms simulation | **Static** loading glyph + "Joining…" + status text (closure decision 2.2) |
| Button arrow nudge | 3 px | None |

## 15. Changes from the approved 7B motion spec (approved 2026-12-09)

**Outcome at the 9.5 closure:** MC-01 to MC-07 **approved and applied**. MC-07 is applied in Figma (Nav item `7:88` Active indicator bound to `text/primary`; the review-board instance `92:566` inherits it). MC-08 is **provisionally approved**: 5 × 80 vh is the initial implementation target and a **tunable parameter**, to be tuned in development against viewport heights, input devices (wheel, trackpad, touch, keyboard), rapid and reverse scrolling, and scrolling fatigue (V-03). MC-06: focus moves to the success heading and the status region updates **immediately when the simulated delay ends**, independent of the crossfade (it must not wait for `transitionend`).

The original proposals are kept below for the record.

| # | Item | Approved 7B / Phase 4 | Proposed | Reason |
|---|---|---|---|---|
| MC-01 | Hero entrance | Badge, h1 lines, copy, form rise 16 px, 600 ms, 70 ms stagger | **No entrance**: final state at first paint | Brief §7: hero heading, copy and CTA must be immediately accessible; protects LCP |
| MC-02 | S02 preview reveal | 56 px rise + scale 0.97 → 1, 900 ms + 250 ms delay | 24 px rise + fade, 500 ms, no delay, no scale | Restraint (P3); one token system |
| MC-03 | S06 hover | Fragment lifts 4 px on pointer hover | **Removed** | Cards are not links; hover would imply clickability (brief §9) |
| MC-04 | S05 card motion | Scroll-scrubbed | State-triggered 240 ms transitions on active-step change; sticky only ≥ 1440 / ≥ 760 h (RS-06 C, RS-08 A) | Robust to rapid scroll and reversal; no scrubbing jank; simpler |
| MC-05 | Nav scrolled threshold | 24 px (WEBSITE_DESIGN §10) vs 8 px [Recommendation] (COMPONENT_SPECIFICATION B.2) | **24 px** | Resolves the conflict in favour of the approved 7B value |
| MC-06 | Form success | Crossfade 300 ms + check icon drawn 400 ms | Crossfade 200 ms, icon static | One token; no decorative drawing |
| MC-07 | Nav Active indicator colour | 2 px bar in `thread/line` (Orange, 2.60:1) | 2 px bar in `text/primary` (Ink) | AX-07 / SC 1.4.11. **Applied 2026-12-09** to `7:88` Active. Ink is 16.64:1 on the only nav backgrounds (White in Top and Scrolled states; White menu panel) |
| MC-08 | S05 track length | "About 5 × 100 vh" | 5 × 80 vh (floor 640 px per step) | Less scrolling per step at ≥ 1440 heights; tune in 9.9 |

Everything else in ART_DIRECTION §5 and WEBSITE_DESIGN §10 / §21 carries over unchanged: easing, button hover and press, nav fade 200 ms, FAQ 240 / 200 ms, error 200 ms with 4 px and no shake, reveals 24 / 16 px at 500 ms with stagger 60 ms, menu behaviour and reduced-motion rules.

## 16. Accessibility checks for later phases

> **Phase 9.6:** A-01 to A-10 keep their IDs and are consolidated into ACCESSIBILITY_SPECIFICATION §16 (AT-01 to AT-51). That document is authoritative for WCAG mapping.

| # | Check | SC | Phase |
|---|---|---|---|
| A-01 | No information conveyed by motion alone (S05 active step: ring + expanded text + `aria-current`; FAQ: `aria-expanded` + icon) | 1.3.1, 1.4.1 | 9.6 |
| A-02 | Nav Active and S05 dot indicators meet 3:1 (depends on MC-07; AX-06) | 1.4.11 | 9.6 |
| A-03 | All functional controls are keyboard-operable; no keyboard trap in the menu or S05 | 2.1.1, 2.1.2 | 9.6 |
| A-04 | Focus order and no unexpected focus moves: only anchor navigation, menu open and close, and form outcomes move focus, all user-initiated | 2.4.3, 3.2.1, 3.2.2 | 9.6 |
| A-05 | Focus not obscured by the sticky header (`scroll-margin-top`), the S05 sticky stage or the menu | 2.4.11 | 9.6 |
| A-06 | Reduced motion honoured everywhere; no animation > 5 s auto-playing | 2.3.3 (AAA, best practice), 2.2.2 | 9.6 |
| A-07 | Status messages announced (form status, alert, success focus) | 4.1.3 | 9.6 |
| A-08 | PVs expose no fictional controls: 0 focus stops, inert, alt text present | 1.1.1, 4.1.2 (AX-04) | 9.6 / 9.7 |
| A-09 | Find-in-page reveals collapsed FAQ answers | — (usability) | 9.6 |
| A-10 | Content complete with JS disabled and with reduced motion | — (P5) | 9.6 |

## 17. Browser verification checklist (9.6 / 9.9)

None of these has been executed. They require the implemented site.

| # | Test | Method |
|---|---|---|
| V-01 | Every INT-* acceptance criterion | Manual + Playwright scripts in Chrome, Safari, Firefox |
| V-02 | S05 mode matrix: 1439 × 900, 1440 × 900, 1440 × 759, 1440 × 760, 1920 × 1080, 1366 × 768, 1536 × 864; reduced motion on/off; JS off | Window resize + DevTools emulation |
| V-03 | S05 rapid scroll (fling), reverse scroll, history back into mid-track, resize across 1440 and 760 while inside the track | Manual + Performance panel (≥ 55 fps, no long tasks > 50 ms) |
| V-04 | Menu: open, Esc, scrim, link, resize to ≥ 1024 while open; focus return; scroll lock without layout shift | Keyboard + VoiceOver / NVDA |
| V-05 | Anchors and scroll-spy: each link, deep links on load, `aria-current` correctness | Manual + SR |
| V-06 | Form: all 10 logical states in all 4 contexts; `?demo=error`; `error@example.com`; edit-clears-error; double-submit; network panel shows 0 requests; no storage writes | Manual + DevTools |
| V-07 | Reduced motion: every row of §14 | OS setting + emulation |
| V-08 | CLS ≤ 0.1 overall; no shift from nav, menu, reveals, form success | Lighthouse / Web Vitals |
| V-09 | No continuous animations at rest | DevTools Animations panel |
| V-10 | Touch devices: no hover artefacts; keyboard not obscuring the S09 field | iOS Safari, Android Chrome |
| V-11 | Progressive enhancement: content visible with JS disabled, with JS throwing during init, without `IntersectionObserver` (stubbed), with reduced motion, on direct anchor load and after back/forward scroll restoration | DevTools (disable JS, override), Playwright |
| V-12 | FAQ find-in-page on collapsed answers in each target browser; fallback path where `beforematch` is unsupported | Manual, per browser |

V-01 to V-12 are consolidated with A-01 to A-10 and B-01 to B-12 into the accessibility verification matrix in ACCESSIBILITY_SPECIFICATION §16 (original IDs preserved).

## 18. Change log

| Date | Change |
|---|---|
| 2026-12-09 | Phase 9.8: engineering mechanisms per interaction group (APIs, state, cleanup, failure, reduced motion) in DEVELOPER_HANDOFF §11; tasks in IMPLEMENTATION_PLAN D5. No behaviour or timing changed. |
| 2026-12-09 | Phase 9.7 cross-reference: motion-dependent asset layers in ASSET_SPECIFICATION §11. INT-S02-01 "decode()" clause replaced by `document.fonts.ready` because PVs are HTML compositions. No timing changed. |
| 2026-12-09 | **Phase 9.6 closure:** INT-NAV-01 non-sticky below 480 px (AD-02); menu-panel current row (AD-01); form implementation notes point to the fail-safe architecture (ACCESSIBILITY_SPECIFICATION §11.6). |
| 2026-12-09 | **Closure (approved).** MC-01 to MC-07 approved and applied (MC-07 in Figma `7:88`); MC-08 provisional and tunable; 960 block approved; reduced-motion static loading indicator; §3.1 progressive enhancement tightened (state classes only after successful init; anchors and scroll restoration); FAQ no-JS expanded and find-in-page marked browser-dependent with fallback; V-11, V-12 added; MC-06 focus independent of animation. AX-06 ring applied to Workflow step `14:210` (Phase 9.6). |
| 2026-12-09 | Created (Phase 9.5). Consolidates and supersedes the motion parts of ART_DIRECTION §5, WEBSITE_DESIGN §10 / §21 and COMPONENT_SPECIFICATION §2.5. Motion tokens defined (DESIGN_SYSTEM §18). IX-01 (scroll-spy) and IX-02 (anchor map) specified; AX-07 specified, pending decision MC-07. No Figma prototype; no implementation. |
