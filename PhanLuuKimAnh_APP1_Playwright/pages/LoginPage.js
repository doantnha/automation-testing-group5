const BasePage = require('./BasePage');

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
    // Chờ phản hồi xác thực từ Server hoàn tất (Popup SweetAlert2 xuất hiện hoặc URL chuyển khỏi /sign-in)
    await Promise.race([
      this.swalPopup.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {}),
      this.page.waitForURL((url) => !url.pathname.includes('/sign-in'), { timeout: 10000 }).catch(() => {}),
    ]);

    const confirmBtn = this.page.locator('.swal2-confirm');
    if (await confirmBtn.isVisible().catch(() => false)) {
      await confirmBtn.click();
    }
    await this.page.waitForURL((url) => !url.pathname.includes('/sign-in'), { timeout: 10000 }).catch(() => {});
  }
}

module.exports = LoginPage;
