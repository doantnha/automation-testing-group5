import { Locator, Page } from '@playwright/test';
import { step } from '../utils/logger';

export abstract class BasePage {
  readonly popup: Locator;
  readonly popupTitle: Locator;
  readonly popupContent: Locator;
  readonly popupConfirmButton: Locator;

  constructor(protected readonly page: Page) {
    this.popup = page.locator('.swal2-popup');
    this.popupTitle = page.locator('.swal2-title');
    this.popupContent = page.locator('.swal2-html-container, #swal2-content');
    this.popupConfirmButton = page.locator('.swal2-confirm');
  }

  protected async goto(path: string) {
    await step(`Mở trang ${path}`, async () => {
      await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    });
  }

  protected async click(locator: Locator, name: string) {
    await step(`Click ${name}`, () => locator.click());
  }

  /** Truyền secret = true để log và report không hiện giá trị thật (dùng cho mật khẩu). */
  protected async fill(locator: Locator, value: string, name: string, secret = false) {
    await step(`Nhập ${name}: ${secret ? '******' : value}`, () => locator.fill(value));
  }

  async confirmPopup() {
    await this.click(this.popupConfirmButton, 'nút xác nhận trên popup');
  }
}
