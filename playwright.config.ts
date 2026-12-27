import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

const uiMatch = ['tests/ui/**/*.spec.ts', 'tests/hybrid/**/*.spec.ts']

export default defineConfig({
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'api',
      testDir: './tests/api'
    },
    {
      name: 'chromium',
      testMatch: uiMatch,
      use: { ...devices['Desktop Chrome'] }
    },

    {
      name: 'firefox',
      testMatch: uiMatch,
      use: { ...devices['Desktop Firefox'] }
    },

    {
      name: 'webkit',
      testMatch: uiMatch,
      use: { ...devices['Desktop Safari'] }
    },

    {
      name: 'mobile-chrome',
      testMatch: uiMatch,
      use: { ...devices['Pixel 10'] }
    },

    {
      name: 'mobile-safari',
      testMatch: uiMatch,
      use: { ...devices['iPhone 15'] }
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
