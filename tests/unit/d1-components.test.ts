// D1 shared components: source invariants (IMPLEMENTATION_PLAN D1 acceptance; COMPONENT_SPECIFICATION §2.6, §3.D.2).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ICON_NAMES } from '../../src/components/icon-names';

const read = (p: string) => readFileSync(p, 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const components = walk('src/components').filter((f) => f.endsWith('.astro'));
const pvPrimitives = walk('src/components/pv').filter((f) => f.endsWith('.astro'));
// Template part of an .astro file (after the frontmatter, before <style>)
const template = (src: string) => src.replace(/^---[\s\S]*?---/, '').replace(/<style[\s\S]*?<\/style>/g, '');

describe('icons', () => {
  it('ICON_NAMES lists exactly the approved masters in assets/icons/', () => {
    const files = readdirSync('assets/icons').map((f) => f.replace(/^icon-(.*)\.svg$/, '$1')).sort();
    expect([...ICON_NAMES].sort()).toEqual(files);
  });
  it('every master strokes with currentColor (themeable, no hard-coded colour)', () => {
    for (const n of ICON_NAMES) expect(read(`assets/icons/icon-${n}.svg`)).not.toMatch(/(stroke|fill)="#/);
  });
});

describe('waitlist form fail-safe (AX-12; ACCESSIBILITY §11.6)', () => {
  const src = template(read('src/components/WaitlistForm.astro'));
  it('has no <form> element, no action and no name on the input', () => {
    expect(src).not.toMatch(/<form[\s>]/);
    expect(src).not.toMatch(/\baction=/);
    expect(src).not.toMatch(/<input[^>]*\sname=/);
  });
  it('serves an aria-disabled type="button", three live regions and both notices', () => {
    expect(src).toContain('aria-disabled="true"');
    expect(read('src/components/Button.astro')).toContain("{ type: 'button' }");
    expect(src).toContain('aria-live="assertive"');
    expect(src).toContain('role="alert"');
    expect(src).toContain('role="status"');
    expect(src).toContain('<noscript>');
    expect(src).toContain('data-fd-init-notice hidden');
  });
  it('no component uses a <form> element or a submit button', () => {
    for (const f of components) {
      expect(template(read(f)), f).not.toMatch(/<form[\s>]/);
      expect(read(f), f).not.toMatch(/type=["']submit["']/);
    }
  });
});

describe('illustrative product primitives are inert (D9-02, AX-04, COMPONENT §4)', () => {
  it.each(pvPrimitives)('%s draws no real control and no role=button', (f) => {
    const t = template(read(f));
    expect(t).not.toMatch(/<(button|a|input|select|textarea)[\s>]/);
    expect(t).not.toMatch(/role="button"|tabindex=/);
  });
  it('PvFrame exposes one named image and hides + inerts its inner tree', () => {
    const t = template(read('src/components/pv/ui/PvFrame.astro'));
    expect(t).toMatch(/role="img" aria-label=\{alt\}/);
    expect(t).toMatch(/aria-hidden="true" inert/);
  });
});

describe('no duplicated or hard-coded design values in components', () => {
  it('component CSS uses tokens for colour (no hex/rgb literals)', () => {
    for (const f of components) {
      const css = (read(f).match(/<style[\s\S]*?<\/style>/g) ?? []).join('\n');
      expect(css, f).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(/);
    }
  });
  it('components set no transition duration or easing literal (motion tokens only)', () => {
    for (const f of components) {
      const css = (read(f).match(/<style[\s\S]*?<\/style>/g) ?? []).join('\n');
      expect(css, f).not.toMatch(/\b\d+m?s\b(?![^;]*var\()/);
    }
  });
});

describe('showcase is development-only', () => {
  it('no showcase file lives under src/pages/ (routes are injected only for dev / FD_SHOWCASE)', () => {
    for (const f of walk('src/pages')) expect(read(f)).not.toMatch(/src\/dev|_dev|data-sim/);
    const cfg = read('astro.config.mjs');
    expect(cfg).toMatch(/command !== 'dev' && !SHOWCASE/);
    expect(cfg).toMatch(/outDir: SHOWCASE \? '\.\/\.showcase' : '\.\/dist'/);
  });
});
