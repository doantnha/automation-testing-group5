const { defineConfig, devices } = require('@playwright/test');
const EnvConfig = require('./config/env.config');

const BROWSER_PROFILES = {
  chromium: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
  firefox: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } },
  webkit: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } },
  'mobile-chrome': { ...devices['Pixel 5'] },
};

const projects = EnvConfig.browsers.map((name) => {
  if (!BROWSER_PROFILES[name]) {
    throw new Error(
      `[CONFIG] BROWSER="${name}" không hợp lệ. Chọn một trong: ${Object.keys(BROWSER_PROFILES).join(', ')}`
    );
  }
  return { name, use: BROWSER_PROFILES[name] };
});

module.exports = defineConfig({
  testDir: './tests',
  timeout: EnvConfig.timeouts.test,
  expect: {
    timeout: EnvConfig.timeouts.expect,
  },

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.RETRIES ? EnvConfig.retries : process.env.CI ? 2 : EnvConfig.retries,
  workers: process.env.WORKERS ? EnvConfig.workers : process.env.CI ? 2 : EnvConfig.workers,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }],
  ],

  use: {
    baseURL: EnvConfig.baseUrl,
    headless: EnvConfig.headless,
    actionTimeout: EnvConfig.timeouts.action,
    navigationTimeout: EnvConfig.timeouts.navigation,
    ignoreHTTPSErrors: true,

    screenshot: 'off',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects,
});
