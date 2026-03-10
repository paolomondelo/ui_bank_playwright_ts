import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
 // workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'https://www.globalsqa.com/angularJs-protractor/BankingProject',
    trace: 'on-first-retry',
    screenshot: 'on', // capture screenshot for every test; step screenshots added via attachStepScreenshot
    /** Delay in ms between actions (slow motion). Set to 0 to disable. */
    launchOptions: { slowMo:300 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // Run only @smoke tests: npx playwright test --project=smoke
    { name: 'smoke', use: { ...devices['Desktop Chrome'] }, grep: /@smoke/ },
  ],
});
