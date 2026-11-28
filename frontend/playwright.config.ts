import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests run against a production build.
 *
 *   npm run build && npm run test:e2e
 *
 * By default Playwright starts `next start` on port 3100 (or reuses one already running).
 * Set BASE_URL to test a deployed environment instead, for example:
 *
 *   BASE_URL=https://dev.techsarasolutions.com npm run test:e2e
 *
 * No test submits a real booking, contact message or job application: those requests are
 * intercepted in the browser and answered by the test.
 */
const PORT = 3100;
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // One local server answers every worker. Beyond four, client-side navigations queue
  // behind each other and time out, which reads as a failure but is only contention.
  workers: 4,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL,
    // Traces keep DOM snapshots but not a screen recording: several pages animate
    // continuously, and recording every frame of them slows the whole run.
    trace: { mode: "retain-on-failure", screenshots: false, snapshots: true, sources: false },
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
      // The mobile project covers what differs on a phone: navigation, layout and forms.
      testMatch: /(navigation|responsive|forms)\.spec\.ts/,
    },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: baseURL,
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
