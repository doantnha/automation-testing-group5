import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { MovieDetailPage } from '../pages/MovieDetailPage';
import { PurchasePage } from '../pages/PurchasePage';
import { RegisterPage } from '../pages/RegisterPage';
import { MovieApi } from '../utils/movieApi';
import { logger } from '../utils/logger';

interface Fixtures {
  homePage: HomePage;
  movieDetailPage: MovieDetailPage;
  purchasePage: PurchasePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  movieApi: MovieApi;
}

/** Test chỉ cần khai báo tên page cần dùng, fixture tự khởi tạo và tự dọn. */
export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  movieDetailPage: async ({ page }, use) => use(new MovieDetailPage(page)),
  purchasePage: async ({ page }, use) => use(new PurchasePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  movieApi: async ({ request }, use) => use(new MovieApi(request)),
});

test.beforeEach(async ({}, testInfo) => {
  logger.info(`===== BẮT ĐẦU: ${testInfo.title}`);
});

test.afterEach(async ({}, testInfo) => {
  if (testInfo.status === testInfo.expectedStatus) {
    logger.info(`===== PASSED: ${testInfo.title}`);
  } else {
    logger.error(`===== FAILED: ${testInfo.title} | ${testInfo.error?.message ?? testInfo.status}`);
  }
});

export { expect };
