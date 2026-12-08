import { defineConfig, devices } from '@playwright/test';
import reportingLabs from './reporting-labs.config';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
// import path from 'path';
//get run time env
const ENV = process.env.ENV || "qa"
const result = dotenv.config({ path: `config/.env.${ENV}` });
/*
console.log(`*** DotEnv Data = ${result} and the app url is => ${process.env.APP_URL!}`)
console.log(`*** pwd is = ${process.env.APPPASSWORD!} and the app user name=> ${process.env.APPPASSWORD!}`)
*/
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  /*workers: process.env.CI ? 1 : undefined, */
  workers: process.env.CI ? '50% ' : undefined,  //can pass as % #29 tp pass as number of workers for free version better to use %
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */

  reporter: [['html', {
    outputFolder: 'reports/html-report',
    open: 'never'
  }], ["allure-playwright"], ['reporting-labs', reportingLabs],],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://www.saucedemo.com/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // headless: false, // this for test later we can change it to true for headless mode
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium-ui',
      testIgnore: '**/api/**',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api',
      testMatch: '**/api/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    /*   {
         name: 'firefox',
         use: { ...devices['Desktop Firefox'] },
       },
   
       {
         name: 'webkit',
         use: { ...devices['Desktop Safari'] },
       },
   */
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
