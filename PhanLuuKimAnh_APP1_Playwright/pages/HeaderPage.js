const BasePage = require('./BasePage');

class HeaderPage extends BasePage {
  constructor(page) {
    super(page);
    this.headerContainer = page.locator('header').first();
    this.logoLink = this.headerContainer.locator('a[href="/"], a').first();
    this.logoImg = this.headerContainer.locator('img').first();

    this.menuLichChieu = this.headerContainer.getByText('Lịch Chiếu', { exact: false });
    this.menuCumRap = this.headerContainer.getByText('Cụm Rạp', { exact: false });
    this.menuTinTuc = this.headerContainer.getByText('Tin Tức', { exact: false });
    this.menuUngDung = this.headerContainer.getByText('Ứng Dụng', { exact: false });

    this.loginLink = this.headerContainer.locator('a[href="/sign-in"]').or(
      this.headerContainer.getByText('Đăng Nhập', { exact: false })
    ).first();
    this.registerLink = this.headerContainer.locator('a[href="/sign-up"]').or(
      this.headerContainer.getByText('Đăng Ký', { exact: false })
    ).first();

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

  async goToUserProfile(fullName) {
    const userNameLink = this.headerContainer.getByText(fullName, { exact: false });
    await this.clickElement(userNameLink, `Tên người dùng "${fullName}" trên Header`);
  }

  async clickLogoutAndConfirm() {
    await this.clickElement(this.logoutLink, 'Nút "Đăng xuất" trên Header');
    const confirmBtn = this.page.locator('.swal2-confirm');
    if (await this.isVisibleWithin(confirmBtn)) {
      await this.clickElement(confirmBtn, 'Nút xác nhận "Đồng ý" đăng xuất');

      const secondOk = this.page.locator('.swal2-confirm');
      if (await this.isVisibleWithin(secondOk)) {
        await this.clickElement(secondOk, 'Nút "OK" đóng thông báo đăng xuất thành công');
      }
    }
  }
}

module.exports = HeaderPage;
