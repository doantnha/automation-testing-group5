import { test, expect } from '../fixtures/baseTest';
import { readCsv } from '../utils/dataReader';
import { newUser } from '../utils/userFactory';

interface RegisterCase {
  id: string;
  title: string;
  account: 'new' | 'existing';
  password: string;
  errorType: 'field' | 'server';
  expectedMessage: string;
}

const cases = readCsv<RegisterCase>('register.csv');

test.describe('Register', () => {
  test('RGV-001: Verify the UI and default values of the Register page @smoke @ui', async ({ registerPage }) => {
    await registerPage.open();

    for (const label of ['Tài Khoản', 'Mật Khẩu', 'Nhập lại mật khẩu', 'Họ Tên', 'Email']) {
      await expect(registerPage.label(label)).toBeVisible();
    }
    for (const name of registerPage.fieldNames) {
      await expect(registerPage.input(name)).toHaveValue('');
    }
    await expect(registerPage.submitButton).toBeEnabled();
    await expect(registerPage.loginLink).toBeVisible();
  });

  for (const data of cases) {
    test(`${data.id}: ${data.title} @validation`, async ({ movieApi, registerPage }) => {
      const user = newUser();
      if (data.account === 'existing') user.taiKhoan = (await movieApi.createUser()).taiKhoan;
      if (data.password) user.matKhau = data.password;

      await registerPage.open();
      await registerPage.register(user);

      const error = data.errorType === 'field' ? registerPage.fieldError : registerPage.serverError;
      await expect(error).toContainText(data.expectedMessage);
      await expect(registerPage.popup).toBeHidden();
    });
  }
});
