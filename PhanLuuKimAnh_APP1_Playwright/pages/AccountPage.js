const BasePage = require('./BasePage');

class AccountPage extends BasePage {
  constructor(page) {
    super(page);
    this.taiKhoanInput = page.locator('input[name="taiKhoan"]');
    this.matKhauInput = page.locator('input[name="matKhau"]');
    this.hoTenInput = page.locator('input[name="hoTen"]');
    this.emailInput = page.locator('input[name="email"]');
    this.soDtInput = page.locator('input[name="soDt"], input[name="soDT"]').first();
    this.maLoaiNguoiDungSelect = page.locator(
      'select[name="maLoaiNguoiDung"], input[name="maLoaiNguoiDung"]'
    ).first();

    this.passwordToggleBtn = page.locator('button[aria-label*="password"], input[name="matKhau"] ~ div button').first();
    this.updateBtn = page.getByRole('button', { name: /cập nhật/i });
    this.bookingHistoryHeading = page.getByText(/lịch sử đặt vé/i).first();

    this.fieldErrors = page.locator('.MuiFormHelperText-root.Mui-error, p.Mui-error');
    this.swalPopup = page.locator('.swal2-popup');
    this.swalTitle = page.locator('#swal2-title, .swal2-title');
    this.swalConfirmBtn = page.locator('.swal2-confirm');
  }

  async open() {
    await this.navigateTo('/account');
  }

  async togglePasswordVisibility() {
    await this.clickElement(this.passwordToggleBtn, 'Biểu tượng Mắt ẩn/hiện mật khẩu');
  }

  /** Thử gõ thêm ký tự vào ô Tài khoản (dùng để kiểm tra ô này bị khóa chỉnh sửa) */
  async tryEditUsername(text) {
    await this.typeText(this.taiKhoanInput, text, 'ô Tài khoản (ID đăng nhập)');
  }

  async updateProfile({ hoTen, email, soDt }) {
    if (hoTen !== undefined) {
      await this.fillInput(this.hoTenInput, hoTen, 'trường Họ tên (Tài khoản)');
    }
    if (email !== undefined) {
      await this.fillInput(this.emailInput, email, 'trường Email (Tài khoản)');
    }
    if (soDt !== undefined) {
      await this.fillInput(this.soDtInput, soDt, 'trường Số điện thoại (Tài khoản)');
    }
    await this.clickElement(this.updateBtn, 'nút "Cập nhật"');
  }
}

module.exports = AccountPage;
