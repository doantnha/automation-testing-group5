const base = require('@playwright/test');
const HeaderPage = require('../pages/HeaderPage');
const RegisterPage = require('../pages/RegisterPage');
const LoginPage = require('../pages/LoginPage');
const QuickBookingPage = require('../pages/QuickBookingPage');
const MoviePage = require('../pages/MoviePage');
const CinemaClusterPage = require('../pages/CinemaClusterPage');
const BookingPage = require('../pages/BookingPage');
const AccountPage = require('../pages/AccountPage');
const HomeSectionsPage = require('../pages/HomeSectionsPage');
const { logger, logPass, logFail } = require('../utils/logger');

/**
 * BaseTest Fixture - Quản lý vòng đời Browser/Page, khởi tạo Page Objects,
 * cấu hình Hooks (Setup / Teardown), ghi log chi tiết và tự động đính kèm Screenshot khi Fail.
 */
const test = base.test.extend({
  headerPage: async ({ page }, use) => {
    await use(new HeaderPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  quickBookingPage: async ({ page }, use) => {
    await use(new QuickBookingPage(page));
  },
  moviePage: async ({ page }, use) => {
    await use(new MoviePage(page));
  },
  cinemaClusterPage: async ({ page }, use) => {
    await use(new CinemaClusterPage(page));
  },
  bookingPage: async ({ page }, use) => {
    await use(new BookingPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  homeSectionsPage: async ({ page }, use) => {
    await use(new HomeSectionsPage(page));
  },
});

// Hook Setup trước mỗi kịch bản kiểm thử
test.beforeEach(async ({}, testInfo) => {
  logger.info(`====================================================================`);
  logger.info(`[START TEST] ${testInfo.title} (File: ${testInfo.file.split(/[\\/]/).pop()})`);
});

// Hook Teardown sau mỗi kịch bản kiểm thử: Ghi log kết quả & Tự động chụp Screenshot nếu Fail
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    const errorMessage = testInfo.error ? testInfo.error.message : 'Test failed';
    logFail(testInfo.title, errorMessage);

    try {
      const screenshotBuffer = await page.screenshot({ fullPage: true });
      await testInfo.attach('Failure-FullPage-Screenshot', {
        body: screenshotBuffer,
        contentType: 'image/png',
      });
      logger.info(`[SCREENSHOT] Đã chụp và đính kèm Screenshot lỗi vào báo cáo cho: ${testInfo.title}`);
    } catch (err) {
      logger.error(`[SCREENSHOT ERROR] Không thể chụp màn hình khi lỗi: ${err.message}`);
    }
  } else {
    logPass(testInfo.title);
  }
});

module.exports = {
  test,
  expect: base.expect,
};
