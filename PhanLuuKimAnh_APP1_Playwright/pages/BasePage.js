const { logAction, logStep } = require('../utils/logger');

/**
 * BasePage - Lớp cơ sở quản lý toàn bộ thao tác tương tác trên trình duyệt
 * Tuân thủ nghiêm ngặt:
 * 1. Sử dụng cơ chế Auto-waiting của Playwright.
 * 2. TUYỆT ĐỐI KHÔNG dùng hard-sleep (page.waitForTimeout / static sleep).
 * 3. KHÔNG chứa Assertion (expect) - việc kiểm chứng chỉ nằm ở tầng tests/.
 * 4. Ghi log chi tiết từng thao tác qua Winston Logger.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Điều hướng tới đường dẫn tương đối hoặc tuyệt đối
   * @param {string} pathUrl
   */
  async navigateTo(pathUrl = '/') {
    logStep(`Điều hướng tới đường dẫn: "${pathUrl}"`);
    await this.page.goto(pathUrl, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Click vào phần tử với cơ chế Auto-waiting của Playwright
   * @param {import('@playwright/test').Locator} locator
   * @param {string} description Mô tả phần tử để ghi log
   */
  async clickElement(locator, description = 'phần tử') {
    logAction(`Click vào ${description}`);
    await locator.click();
  }

  /**
   * Nhập văn bản vào ô input (xóa dữ liệu cũ trước khi điền)
   * @param {import('@playwright/test').Locator} locator
   * @param {string} value Giá trị cần điền
   * @param {string} description Mô tả trường nhập liệu
   */
  async fillInput(locator, value, description = 'trường nhập liệu') {
    const safeDisplay = description.toLowerCase().includes('mật khẩu') && value
      ? '********'
      : value;
    logAction(`Nhập "${safeDisplay}" vào ${description}`);
    await locator.fill(String(value ?? ''));
  }

  /**
   * Gõ từng ký tự vào ô nhập liệu (mô phỏng người dùng gõ phím, không xóa dữ liệu cũ)
   * @param {import('@playwright/test').Locator} locator
   * @param {string} text
   * @param {string} description
   */
  async typeText(locator, text, description = 'trường nhập liệu') {
    logAction(`Gõ thêm "${text}" vào ${description}`);
    await locator.pressSequentially(String(text));
  }

  /**
   * Xóa sạch giá trị trong ô input
   * @param {import('@playwright/test').Locator} locator
   * @param {string} description
   */
  async clearInput(locator, description = 'trường nhập liệu') {
    logAction(`Xóa trắng dữ liệu tại ${description}`);
    await locator.clear();
  }

  /**
   * Rê chuột (Hover) lên phần tử
   * @param {import('@playwright/test').Locator} locator
   * @param {string} description
   */
  async hoverElement(locator, description = 'phần tử') {
    logAction(`Rê chuột (Hover) lên ${description}`);
    await locator.hover();
  }

  /**
   * Cuộn màn hình tới phần tử cần thao tác
   * @param {import('@playwright/test').Locator} locator
   * @param {string} description
   */
  async scrollToElement(locator, description = 'khu vực') {
    logAction(`Cuộn màn hình đến ${description}`);
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Chọn giá trị trong thẻ <select> chuẩn bằng index hoặc label/value
   * @param {import('@playwright/test').Locator} locator
   * @param {object|string} option
   * @param {string} description
   */
  async selectDropdown(locator, option, description = 'dropdown') {
    logAction(`Chọn giá trị ${JSON.stringify(option)} tại ${description}`);
    await locator.selectOption(option);
  }

  /**
   * Lấy nội dung văn bản của phần tử (chờ phần tử hiển thị trước khi đọc)
   * @param {import('@playwright/test').Locator} locator
   */
  async getElementText(locator) {
    await locator.first().waitFor({ state: 'visible' });
    return (await locator.first().innerText()).trim();
  }

  /**
   * Lấy đường dẫn URL hiện tại
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Đóng hộp thoại thông báo SweetAlert2 (nếu xuất hiện)
   */
  async confirmSweetAlertIfVisible() {
    const confirmBtn = this.page.locator('.swal2-confirm');
    if (await confirmBtn.isVisible()) {
      logAction('Xác nhận đóng popup thông báo (SweetAlert2)');
      await confirmBtn.click();
    }
  }
}

module.exports = BasePage;
