const BasePage = require('./BasePage');

class HeaderPage extends BasePage {
  constructor(page) {
    super(page);
    this.headerContainer = page.locator('header').first();
    this.logoLink = this.headerContainer.locator('a[href="/"], a').first();
    this.logoImg = this.headerContainer.locator('img').first();

    // Navigation menu items
    this.menuLichChieu = this.headerContainer.getByText('Lịch Chiếu', { exact: false });
    this.menuCumRap = this.headerContainer.getByText('Cụm Rạp', { exact: false });
    this.menuTinTuc = this.headerContainer.getByText('Tin Tức', { exact: false });
    this.menuUngDung = this.headerContainer.getByText('Ứng Dụng', { exact: false });

    // Guest buttons
    this.loginLink = this.headerContainer.locator('a[href="/sign-in"]').or(
      this.headerContainer.getByText('Đăng Nhập', { exact: false })
    ).first();
    this.registerLink = this.headerContainer.locator('a[href="/sign-up"]').or(
      this.headerContainer.getByText('Đăng Ký', { exact: false })
    ).first();

    // Logged-in user elements
    this.accountLink = this.headerContainer.locator('a[href="/account"], a[href="/taikhoan"]');
    this.logoutLink = this.headerContainer.getByText('Đăng xuất', { exact: false });
  }

  async openHomePage() {
    await this.navigateTo('/');
  }

  async clickLogo() {
    await this.clickElement(this.logoLink, 'Logo CyberSoft trên Header');
  }

  async clickMenuLichChieu() {
    await this.clickElement(this.menuLichChieu, 'Menu "Lịch Chiếu"');
  }

  async clickMenuCumRap() {
    await this.clickElement(this.menuCumRap, 'Menu "Cụm Rạp"');
  }

  async clickMenuTinTuc() {
    await this.clickElement(this.menuTinTuc, 'Menu "Tin Tức"');
  }

  async clickMenuUngDung() {
    await this.clickElement(this.menuUngDung, 'Menu "Ứng Dụng"');
  }

  async goToLoginPage() {
    await this.clickElement(this.loginLink, 'Nút "Đăng Nhập" trên Header');
  }

  async goToRegisterPage() {
    await this.clickElement(this.registerLink, 'Nút "Đăng Ký" trên Header');
  }

  /**
   * Mở trang Hồ sơ tài khoản bằng cách nhấn vào tên người dùng trên Header
   * @param {string} fullName Họ tên người dùng đang đăng nhập
   */
  async goToUserProfile(fullName) {
    const userNameLink = this.headerContainer.getByText(fullName, { exact: false });
    await this.clickElement(userNameLink, `Tên người dùng "${fullName}" trên Header`);
  }

  async clickLogoutAndConfirm() {
    await this.clickElement(this.logoutLink, 'Nút "Đăng xuất" trên Header');
    const confirmBtn = this.page.locator('.swal2-confirm');
    if (await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await this.clickElement(confirmBtn, 'Nút xác nhận "Đồng ý" đăng xuất');
      // Đóng tiếp popup thông báo "Đã đăng xuất" nếu có
      const secondOk = this.page.locator('.swal2-confirm');
      if (await secondOk.isVisible({ timeout: 3000 }).catch(() => false)) {
        await secondOk.click();
      }
    }
  }
}

module.exports = HeaderPage;
