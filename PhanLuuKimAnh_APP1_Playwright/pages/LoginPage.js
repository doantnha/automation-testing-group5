const BasePage = require('./BasePage');
const EnvConfig = require('../config/env.config');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('form').first();
    this.taiKhoanInput = page.locator('input[name="taiKhoan"]');
    this.matKhauInput = page.locator('input[name="matKhau"]');
    this.rememberCheckbox = page.locator('input[type="checkbox"]').first();
    this.submitBtn = page.getByRole('button', { name: /đăng nhập/i });
    this.registerRedirectLink = page.locator('a[href="/sign-up"]').last();

    this.fieldErrors = page.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error');
    this.alertError = page.locator('.MuiAlert-message');
    this.swalPopup = page.locator('.swal2-popup');
    this.swalTitle = page.locator('#swal2-title, .swal2-title');
    this.swalContent = page.locator('#swal2-content, .swal2-html-container');
  }

  async open() {
    await this.navigateTo('/sign-in');
  }

  async login(taiKhoan, matKhau) {
    await this.fillInput(this.taiKhoanInput, taiKhoan, 'trường Tài khoản');
    await this.fillInput(this.matKhauInput, matKhau, 'trường Mật khẩu');
    await this.clickElement(this.submitBtn, 'nút "Đăng nhập"');
  }

  async dismissSuccessModalIfPresent() {
    const leftSignInPage = (url) => !url.pathname.includes('/sign-in');

    await Promise.race([
      this.swalPopup.waitFor({ state: 'visible', timeout: EnvConfig.timeouts.expect }).catch(() => {}),
      this.page.waitForURL(leftSignInPage, { timeout: EnvConfig.timeouts.expect }).catch(() => {}),
    ]);

    const confirmBtn = this.page.locator('.swal2-confirm');
    if (await this.isVisibleWithin(confirmBtn)) {
      await this.clickElement(confirmBtn, 'nút xác nhận "Đăng nhập thành công"');
    }
    await this.page.waitForURL(leftSignInPage, { timeout: EnvConfig.timeouts.navigation }).catch(() => {});
  }
}

module.exports = LoginPage;
