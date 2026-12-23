const { logAction, logStep } = require('../utils/logger');
const EnvConfig = require('../config/env.config');

class BasePage {

  constructor(page) {
    this.page = page;
  }

  async navigateTo(pathUrl = '/') {
    logStep(`Điều hướng tới đường dẫn: "${pathUrl}"`);
    await this.page.goto(pathUrl, { waitUntil: 'domcontentloaded' });
  }

  async clickElement(locator, description = 'phần tử') {
    logAction(`Click vào ${description}`);
    await locator.click();
  }

  async fillInput(locator, value, description = 'trường nhập liệu') {
    const safeDisplay = description.toLowerCase().includes('mật khẩu') && value
      ? '********'
      : value;
    logAction(`Nhập "${safeDisplay}" vào ${description}`);
    await locator.fill(String(value ?? ''));
  }

  async typeText(locator, text, description = 'trường nhập liệu') {
    logAction(`Gõ thêm "${text}" vào ${description}`);
    await locator.pressSequentially(String(text));
  }

  async clearInput(locator, description = 'trường nhập liệu') {
    logAction(`Xóa trắng dữ liệu tại ${description}`);
    await locator.clear();
  }

  async hoverElement(locator, description = 'phần tử') {
    logAction(`Rê chuột (Hover) lên ${description}`);
    await locator.hover();
  }

  async scrollToElement(locator, description = 'khu vực') {
    logAction(`Cuộn màn hình đến ${description}`);
    await locator.scrollIntoViewIfNeeded();
  }

  async selectDropdown(locator, option, description = 'dropdown') {
    logAction(`Chọn giá trị ${JSON.stringify(option)} tại ${description}`);
    await locator.selectOption(option);
  }

  async getElementText(locator) {
    await locator.first().waitFor({ state: 'visible' });
    return (await locator.first().innerText()).trim();
  }

  getCurrentUrl() {
    return this.page.url();
  }

  async isVisibleWithin(locator, timeout = EnvConfig.timeouts.shortExpect) {
    return locator
      .first()
      .waitFor({ state: 'visible', timeout })
      .then(() => true)
      .catch(() => false);
  }

  async confirmSweetAlertIfVisible() {
    const confirmBtn = this.page.locator('.swal2-confirm');
    if (await this.isVisibleWithin(confirmBtn)) {
      await this.clickElement(confirmBtn, 'nút xác nhận đóng popup thông báo (SweetAlert2)');
    }
  }
}

module.exports = BasePage;
