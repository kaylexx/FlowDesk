// FlowDesk: static, progressively enhanced marketing site (IMPLEMENTATION_PLAN D0, DEVELOPER_HANDOFF §5).
import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  // Static HTML only: no server runtime, no adapter.
  output: 'static',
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
