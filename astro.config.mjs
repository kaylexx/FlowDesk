// FlowDesk: static, progressively enhanced marketing site (IMPLEMENTATION_PLAN D0, DEVELOPER_HANDOFF §5).
import { defineConfig, passthroughImageService } from 'astro/config';

/**
 * Development-only component review (D1). The routes live outside src/pages/ and are injected only
 * by `astro dev` or by a showcase build (FD_SHOWCASE=1, written to .showcase/ for the Playwright
 * component tests). A normal `astro build` never contains them; tests/unit/d1-components.test.ts and
 * tests/e2e/components.spec.ts check dist/.
 */
const SHOWCASE = process.env.FD_SHOWCASE === '1';
const devShowcase = {
  name: 'flowdesk-dev-showcase',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev' && !SHOWCASE) return;
      injectRoute({ pattern: '/_dev/components', entrypoint: './src/dev/ComponentReview.astro' });
      injectRoute({ pattern: '/_dev/frame/[name]', entrypoint: './src/dev/Frame.astro' });
    },
  },
};

export default defineConfig({
  // Static HTML only: no server runtime, no adapter.
  output: 'static',
  // The showcase build never writes to dist/.
  outDir: SHOWCASE ? './.showcase' : './dist',
  integrations: [devShowcase],
  // No production domain exists (MD-02, D9-15). When SITE_URL is set, canonical/OG URLs are emitted;
  // otherwise they are omitted rather than invented (DEVELOPER_HANDOFF §12).
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'never',
  build: {
    // /privacy -> privacy.html (served without a redirect on most static hosts)
    format: 'file',
    // CSP: no inline <style> (style-src 'self'); scripts are emitted as files (verified in D0 smoke test)
    inlineStylesheets: 'never',
    assets: '_assets',
  },
  // No image optimisation is used; avoids the sharp dependency at build time.
  image: { service: passthroughImageService() },
  // Dev server stays on localhost only (see IMPLEMENTATION_PLAN §7, esbuild advisory).
  server: { host: 'localhost', port: 4321 },
  devToolbar: { enabled: false },
  // Prefetch and view transitions are not used (no client runtime).
  prefetch: false,
});
