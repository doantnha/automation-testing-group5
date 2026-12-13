const BasePage = require('./BasePage');

class HomeSectionsPage extends BasePage {
  constructor(page) {
    super(page);
    // Tin tức (News)
    this.tabDienAnh24h = page.getByRole('tab', { name: /điện ảnh 24h/i }).or(
      page.getByText('Điện Ảnh 24h', { exact: false })
    ).first();
    this.tabReview = page.getByRole('tab', { name: /review/i }).or(
      page.getByText('Review', { exact: true })
    ).first();
    this.tabKhuyenMai = page.getByRole('tab', { name: /khuyến mãi/i }).or(
      page.getByText('Khuyến Mãi', { exact: false })
    ).first();
    this.xemThemBtn = page.getByRole('button', { name: /xem thêm/i });
    this.thuGonBtn = page.getByRole('button', { name: /thu gọn/i });

    // Ứng dụng (App)
    this.appSectionHeading = page.getByText(/ứng dụng tiện lợi/i).first();
    this.downloadAppBtn = page.getByRole('button', { name: /app miễn phí|tải về ngay/i }).or(
      page.getByText(/app miễn phí|tải về ngay/i)
    ).first();

    // Footer
    this.footerSection = page.locator('footer').or(page.getByText(/ĐỐI TÁC/i).locator('..')).first();
    this.partnerText = page.getByText('ĐỐI TÁC', { exact: false }).first();
    this.zionCopyright = page.getByText(/ZION|TIX/i).last();
  }

  async scrollToNewsSection() {
    await this.scrollToElement(this.tabDienAnh24h, 'Khu vực Tin Tức');
  }

  async clickReviewTab() {
    await this.scrollToNewsSection();
    await this.clickElement(this.tabReview, 'Tab "Review"');
  }

  async clickKhuyenMaiTab() {
    await this.scrollToNewsSection();
    await this.clickElement(this.tabKhuyenMai, 'Tab "Khuyến Mãi"');
  }

  async clickXemThem() {
    await this.scrollToElement(this.xemThemBtn, 'Nút "XEM THÊM"');
    await this.clickElement(this.xemThemBtn, 'Nút "XEM THÊM"');
  }

  async scrollToAppSection() {
    await this.scrollToElement(this.appSectionHeading, 'Khu vực Ứng Dụng');
  }

  async scrollToFooter() {
    await this.scrollToElement(this.partnerText, 'Khu vực Footer');
  }
}

module.exports = HomeSectionsPage;
