import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const viewport = { width: 1440, height: 900 };

const browsers: Record<string, object> = {
  // channel 'chromium': chạy headless bằng đúng trình duyệt Chromium đầy đủ, giống khi chạy headed
  chromium: { ...devices['Desktop Chrome'], channel: 'chromium', viewport },
  firefox: { ...devices['Desktop Firefox'], viewport },
  webkit: { ...devices['Desktop Safari'], viewport },
};

if (!browsers[env.browser]) {
  throw new Error(`BROWSER="${env.browser}" không hợp lệ. Chọn: ${Object.keys(browsers).join(', ')}`);
}

export default defineConfig({
  testDir: './tests',
  timeout: env.timeout.test,
  expect: { timeout: env.timeout.expect },
  fullyParallel: true,
  workers: env.workers,
  retries: env.retries,
  forbidOnly: !!process.env.CI,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    proxy: env.proxy ? { server: env.proxy } : undefined,
    timezoneId: 'Asia/Ho_Chi_Minh',
    actionTimeout: env.timeout.action,
    navigationTimeout: env.timeout.navigation,
    screenshot: { mode: 'only-on-failure', fullPage: true },
    trace: 'retain-on-failure',
  },
  projects: [{ name: env.browser, use: browsers[env.browser] }],
});
