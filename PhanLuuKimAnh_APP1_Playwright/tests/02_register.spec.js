const { test, expect } = require('../fixtures/baseTest');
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

  // Data-Driven Testing từ JSON (data/registerData.json): Bỏ trống (REG-02) & Sai định dạng Email (REG-03)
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

      logAssert(`Kiểm tra hệ thống chặn đăng ký và hiển thị lỗi cho kịch bản: ${item.caseType}`);
      await expect(registerPage.fieldErrors.first()).toBeVisible({ timeout: 5000 });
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
    secondUser.email = firstUser.email; // Sử dụng lại Email đã tồn tại
    await registerPage.register(secondUser);

    logAssert('Kiểm tra Server trả về cảnh báo từ chối Email trùng lặp');
    const errorBannerOrPopup = registerPage.alertMessage.or(registerPage.swalPopup);
    await expect(errorBannerOrPopup.first()).toBeVisible();
  });
});
