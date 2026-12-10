// D0 foundation integrity (IMPLEMENTATION_PLAN D0; DEVELOPER_HANDOFF §15).
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { generate } from '../../tools/tokens.mjs';

const sha256 = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex');

interface ManifestFile { path: string; bytes: number; sha256: string }
interface ManifestAsset { id: string; file?: ManifestFile; files?: ManifestFile[] }
const manifest = JSON.parse(readFileSync('ASSET_MANIFEST.json', 'utf8')) as { assets: ManifestAsset[] };
const masterFiles = manifest.assets.flatMap((a) => a.files ?? (a.file ? [a.file] : []));
const master = (p: string) => {
  const f = masterFiles.find((m) => m.path === p);
  if (!f) throw new Error(`Not in ASSET_MANIFEST.json: ${p}`);
  return f;
};

describe('public/ copies equal the approved masters (assets/ + ASSET_MANIFEST.json)', () => {
  const copies: Array<[string, string]> = [
    ['public/favicon.svg', 'assets/brand/favicon.svg'],
    ['public/favicon.ico', 'assets/brand/favicon.ico'],
    ['public/apple-touch-icon.png', 'assets/brand/apple-touch-icon.png'],
    ['public/og-image-1200x630.jpg', 'assets/brand/og-image-1200x630.jpg'],
    ['public/fonts/inter-latin-wght400-600-opszauto.woff2', 'assets/fonts/inter-latin-wght400-600-opszauto.woff2'],
    ['public/fonts/bricolage-grotesque-latin-wght500-600-opszauto.woff2', 'assets/fonts/bricolage-grotesque-latin-wght500-600-opszauto.woff2'],
  ];
  it.each(copies)('%s matches %s', (copy, src) => {
    const m = master(src);
    expect(sha256(src)).toBe(m.sha256);
    expect(sha256(copy)).toBe(m.sha256);
  });

  it('ships the OFL licence with each font', () => {
    expect(readFileSync('public/fonts/OFL-Inter.txt', 'utf8')).toBe(readFileSync('assets/fonts/OFL-Inter.txt', 'utf8'));
    expect(readFileSync('public/fonts/OFL-BricolageGrotesque.txt', 'utf8')).toBe(
      readFileSync('assets/fonts/OFL-BricolageGrotesque.txt', 'utf8'),
    );
  });

  it('every manifest-hashed master file exists and matches', () => {
    for (const f of masterFiles) {
      expect(existsSync(f.path), f.path).toBe(true);
      expect(sha256(f.path), f.path).toBe(f.sha256);
    }
  });
});

describe('generated token stylesheets match the specifications', () => {
  for (const [file, css] of Object.entries(generate() as Record<string, string>)) {
    it(`${file} is up to date`, () => {
      expect(readFileSync(file, 'utf8').replace(/\r\n/g, '\n')).toBe(css);
    });
  }

  it('Deep Orange is #84430A (CLAUDE.md decision)', () => {
    expect(readFileSync('src/styles/tokens.css', 'utf8')).toContain('--fd-color-orange-700:#84430A');
  });

  it('demo submit delay is 800ms (D9-08)', () => {
    expect(readFileSync('src/styles/motion.css', 'utf8')).toContain('--fd-demo-submit-delay:800ms');
  });
});

describe('privacy guardrails in source (DEVELOPER_HANDOFF §13)', () => {
  it('no network or storage APIs in src/', async () => {
    const { globSync } = await import('node:fs');
    const banned = /\b(fetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie|WebSocket\s*\()/;
    const files = globSync('src/**/*.{ts,js,mjs,astro}');
    const hits = files.filter((f: string) => banned.test(readFileSync(f, 'utf8')));
    expect(hits).toEqual([]);
  });
});
