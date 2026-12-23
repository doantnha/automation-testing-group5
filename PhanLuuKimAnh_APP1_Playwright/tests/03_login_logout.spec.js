const { test, expect } = require('../fixtures/baseTest');
const { createRegisteredUser } = require('../fixtures/userSetup');
const DataReader = require('../utils/dataReader');
const { logAssert } = require('../utils/logger');

const loginCsvCases = DataReader.readCsv('loginData.csv');

test.describe('03. Đăng nhập & Đăng xuất (Login & Logout - DDT CSV Validation)', () => {
  let sharedUser;

  test.beforeAll(async ({ browser }) => {
    sharedUser = await createRegisteredUser(browser, 'cyblogin');
  });

  test('LOG-01: Kiểm tra hệ thống đăng nhập thành công với tài khoản hợp lệ và đăng xuất về trạng thái Khách @smoke @happy', async ({
    loginPage,
    headerPage,
    page,
  }) => {
    await loginPage.open();
    await loginPage.login(sharedUser.taiKhoan, sharedUser.matKhau);
    await loginPage.dismissSuccessModalIfPresent();

    logAssert('Kiểm tra đăng nhập thành công, Header hiển thị tên người dùng và nút Đăng xuất');
    await expect(headerPage.logoutLink).toBeVisible();
    await expect(headerPage.headerContainer).toContainText(sharedUser.hoTen);
    await expect(page).not.toHaveURL(/\/sign-in/);

    await headerPage.clickLogoutAndConfirm();
    logAssert('Kiểm tra đăng xuất thành công, Header hiển thị lại nút Đăng Nhập & Đăng Ký');
    await expect(headerPage.loginLink).toBeVisible();
    await expect(headerPage.registerLink).toBeVisible();
  });

  for (const row of loginCsvCases) {
    test(`${row.tcId}: ${row.title} @validation`, async ({ loginPage }) => {
      await loginPage.open();
      const usernameToTest = row.taiKhoan === 'USE_DYNAMIC_USER' ? sharedUser.taiKhoan : row.taiKhoan;
      await loginPage.login(usernameToTest, row.matKhau);

      logAssert(`Kiểm tra hệ thống hiển thị thông báo lỗi "${row.expectedMessage}" cho kịch bản: ${row.caseType}`);
      const expectedPattern = DataReader.toTextPattern(row.expectedMessage);
      if (row.caseType.startsWith('empty')) {
        const fieldError = loginPage.fieldErrors.filter({ hasText: expectedPattern }).first();
        await expect(fieldError).toBeVisible();
        await expect(fieldError).toContainText(expectedPattern);
      } else {
        const serverError = loginPage.alertError.or(loginPage.swalPopup).first();
        await expect(serverError).toBeVisible();
        await expect(serverError).toContainText(expectedPattern);
      }
    });
  }
});
