const { test, expect } = require('../fixtures/baseTest');
const { createRegisteredUser } = require('../fixtures/userSetup');
const DataReader = require('../utils/dataReader');
const { logAssert } = require('../utils/logger');

const accountData = DataReader.readJson('accountData.json');

test.describe('05. Quản lý Tài khoản cá nhân (Account Profile)', () => {
  let profileUser;

  test.beforeAll(async ({ browser }) => {
    profileUser = await createRegisteredUser(browser, 'cybacc');
  });

  test('ACC-01: Kiểm tra giao diện hồ sơ (khóa sửa Tài khoản) và cập nhật thông tin cá nhân thành công @smoke @happy', async ({
    loginPage,
    headerPage,
    accountPage,
  }) => {
    await loginPage.open();
    await loginPage.login(profileUser.taiKhoan, profileUser.matKhau);
    await loginPage.dismissSuccessModalIfPresent();

    await headerPage.goToUserProfile(profileUser.hoTen);

    logAssert('Kiểm tra hiển thị đúng ID Tài khoản và mục Lịch sử đặt vé');
    await expect(accountPage.taiKhoanInput).toHaveValue(profileUser.taiKhoan);
    await expect(accountPage.bookingHistoryHeading).toBeVisible();

    await accountPage.tryEditUsername('Z');
    logAssert('Kiểm tra ô Tài khoản bị khóa chỉnh sửa: giá trị ID không thay đổi sau khi gõ thêm ký tự');
    await expect(accountPage.taiKhoanInput).toHaveValue(profileUser.taiKhoan);

    await accountPage.updateProfile({
      hoTen: accountData.validUpdate.hoTen,
      soDt: accountData.validUpdate.soDt,
    });

    logAssert('Kiểm tra hộp thoại thông báo "Cập nhật thành công" hiển thị');
    await expect(accountPage.swalPopup).toBeVisible();
    await expect(accountPage.swalTitle).toContainText(/thành công/i);
  });
});
