const BasePage = require('./BasePage');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('form').first();
    this.taiKhoanInput = page.locator('input[name="taiKhoan"]');
    this.matKhauInput = page.locator('input[name="matKhau"]');
    this.nhapLaiMatKhauInput = page.locator(
      'input[name="confirmPassWord"], input[name="nhapLaiMatKhau"]'
    ).first();
    this.hoTenInput = page.locator('input[name="hoTen"]');
    this.emailInput = page.locator('input[name="email"]');
    this.soDtInput = page.locator('input[name="soDt"], input[name="soDT"]');

    this.submitBtn = page.getByRole('button', { name: /đăng ký/i });
    this.loginRedirectLink = page.locator('a[href="/sign-in"]').last();

    // Thông báo lỗi inline dưới từng input (Material-UI FormHelperText) & Alert / SweetAlert2
    this.fieldErrors = page.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error');
    this.alertMessage = page.locator('.MuiAlert-message');
    this.swalPopup = page.locator('.swal2-popup');
    this.swalTitle = page.locator('#swal2-title, .swal2-title');
    this.swalContent = page.locator('#swal2-content, .swal2-html-container');
  }

  async open() {
    await this.navigateTo('/sign-up');
  }

  async fillRegisterForm(data) {
    if (data.taiKhoan !== undefined) {
      await this.fillInput(this.taiKhoanInput, data.taiKhoan, 'trường Tài khoản');
    }
    if (data.matKhau !== undefined) {
      await this.fillInput(this.matKhauInput, data.matKhau, 'trường Mật khẩu');
    }
    if (data.nhapLaiMatKhau !== undefined) {
      const hasConfirm = await this.nhapLaiMatKhauInput.count();
      if (hasConfirm > 0) {
        await this.fillInput(
          this.nhapLaiMatKhauInput,
          data.nhapLaiMatKhau,
          'trường Nhập lại mật khẩu'
        );
      }
    }
    if (data.hoTen !== undefined) {
      await this.fillInput(this.hoTenInput, data.hoTen, 'trường Họ tên');
    }
    if (data.email !== undefined) {
      await this.fillInput(this.emailInput, data.email, 'trường Email');
    }
    if (data.soDt !== undefined) {
      const hasPhone = await this.soDtInput.count();
      if (hasPhone > 0) {
        await this.fillInput(this.soDtInput.first(), data.soDt, 'trường Số điện thoại');
      }
    }
  }

  async submit() {
    await this.clickElement(this.submitBtn, 'nút "Đăng ký"');
  }

  async register(data) {
    await this.fillRegisterForm(data);
    await this.submit();
  }

  async getAllInlineErrors() {
    return await this.fieldErrors.allInnerTexts();
  }
}

module.exports = RegisterPage;
