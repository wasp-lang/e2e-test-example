import { defineConfig, devices } from "@playwright/test";

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: "http://localhost:3000",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  /**
   * Starts the Wasp app before the tests and stops it after them.
   * `wasp db migrate-dev` and `wasp dev` also start the development database, if the app needs one.
   * Outside of CI, the tests use the app you already started with `wasp dev`, if there is one.
   */
  webServer: {
    command: "wasp db migrate-dev && wasp dev",
    // The Wasp project's root directory.
    cwd: "..",
    // Wait for the server to start.
    url: "http://localhost:3001/up",
    reuseExistingServer: !process.env.CI,
    timeout: 180 * 1000,
    // Shows Wasp's output, so you can see why the app didn't start.
    stdout: "pipe",
    // Lets Wasp stop the development database. Playwright's default (SIGKILL) leaves it running.
    gracefulShutdown: { signal: "SIGTERM", timeout: 10 * 1000 },
  },
});
