const { defineConfig, devices } = require('@playwright/test');
const EnvConfig = require('./config/env.config');

// Cấu hình thiết bị cho từng giá trị BROWSER khai báo trong .env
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

  // Parallel Execution để tối ưu tốc độ thực thi (Bonus)
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : EnvConfig.retries,
  workers: process.env.CI ? 2 : EnvConfig.workers,

  // Báo cáo: Console List + HTML Report + Allure Report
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

    // Screenshot khi Fail do fixtures/baseTest.js tự chụp Full-page và đính kèm (tránh 2 ảnh trùng nhau)
    screenshot: 'off',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects,
});
