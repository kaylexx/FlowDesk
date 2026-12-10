import { defineConfig, devices } from '@playwright/test';

// Tests run against the production build served by `astro preview` (static output, production CSP).
// Build first: `npm run build` (or `npm run verify`).
// The D1 component tests (components.spec.ts) run against a separate, development-only showcase build
// (FD_SHOWCASE=1 → .showcase/), served on SHOWCASE_PORT. It never touches dist/.
const PORT = 4322;
export const SHOWCASE_PORT = 4323;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  // Bounded parallelism: with more workers, Firefox launches timed out on this machine (D1 run, 2026-12-10).
  workers: 4,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
    // Visual comparisons against exports/references are at DPR 1 (BASELINE.json).
    deviceScaleFactor: 1,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], deviceScaleFactor: 1 } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], deviceScaleFactor: 1 } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], deviceScaleFactor: 1 } },
  ],
  webServer: [
    {
      command: `npx astro preview --port ${PORT} --host 127.0.0.1 --ignore-lock`,
      url: `http://127.0.0.1:${PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: `npx astro build && npx astro preview --port ${SHOWCASE_PORT} --host 127.0.0.1 --ignore-lock`,
      url: `http://127.0.0.1:${SHOWCASE_PORT}/_dev/components`,
      env: { FD_SHOWCASE: '1' },
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
  ],
});
