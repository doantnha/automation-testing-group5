const { test, expect } = require('../fixtures/baseTest');
const EnvConfig = require('../config/env.config');
const DataReader = require('../utils/dataReader');
const { logAssert } = require('../utils/logger');

const registerData = DataReader.readJson('registerData.json');

test.describe('02. Đăng ký tài khoản (Register - Happy Path & DDT JSON Validation)', () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.open();
  });

  test('REG-01: Kiểm tra hệ thống đăng ký tài khoản mới thành công khi nhập hợp lệ tất cả các trường @smoke @happy', async ({
    registerPage,
  }) => {
    const newUser = DataReader.generateUniqueUser('cybreg');
    await registerPage.register(newUser);

    logAssert('Kiểm tra hộp thoại thông báo "Đăng ký thành công" hiển thị');
    await expect(registerPage.swalPopup).toBeVisible();
    await expect(registerPage.swalTitle).toContainText(/đăng ký thành công/i);
  });

  for (const item of registerData.validationCases) {
    test(`${item.tcId}: ${item.title} @validation`, async ({ registerPage }) => {
      let payload = item;
      if (item.useDynamicAccount) {
        const dynamicUser = DataReader.generateUniqueUser('cybmail');
        payload = {
          ...dynamicUser,
          email: `${item.email}.${Date.now().toString().slice(-5)}`,
        };
      }

      await registerPage.register(payload);

      logAssert(`Kiểm tra hệ thống chặn đăng ký và hiển thị lỗi "${item.expectedErrorKeyword}" cho kịch bản: ${item.caseType}`);
      const expectedError = registerPage.fieldErrors
        .filter({ hasText: DataReader.toTextPattern(item.expectedErrorKeyword) })
        .first();
      await expect(expectedError).toBeVisible({ timeout: EnvConfig.timeouts.shortExpect });
      await expect(expectedError).toContainText(DataReader.toTextPattern(item.expectedErrorKeyword));
    });
  }

  test('REG-04: Kiểm tra hệ thống báo lỗi khi đăng ký bằng Email đã tồn tại trong hệ thống (Server-side) @validation', async ({
    registerPage,
  }) => {
    const firstUser = DataReader.generateUniqueUser('cybdup');
    await registerPage.register(firstUser);
    await expect(registerPage.swalPopup).toBeVisible();
    await registerPage.confirmSweetAlertIfVisible();

    await registerPage.open();
    const secondUser = DataReader.generateUniqueUser('cybdupnew');
    secondUser.email = firstUser.email;
    await registerPage.register(secondUser);

    logAssert('Kiểm tra Server trả về cảnh báo từ chối Email trùng lặp');
    const errorBannerOrPopup = registerPage.alertMessage.or(registerPage.swalPopup);
    await expect(errorBannerOrPopup.first()).toBeVisible();
  });
});
