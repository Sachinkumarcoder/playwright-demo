// @ts-check
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  timeout: 30*1000,
  fullyParallel: false,
  expect: {
    timeout: 5*1000
  },
  reporter: 'html',
  retries: process.env.CI?2:0,
  // workers: 1,



  use: {
    trace: 'retain-on-failure',
    screenshot: 'off',
    headless: !!process.env.CI,
    // viewport: {width: 1280, height: 720}
    video: 'retain-on-failure',
    // actionTimeout: 10*1000,
    // navigationTimeout: 10*1000,
    ignoreHTTPSErrors: false
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome']
       },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'], channel: 'firefox'},
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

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
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },

    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: process.env.API_BASE_URL,
        extraHTTPHeaders: {
          Accept: 'application/json' 
        }
      }
    }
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

