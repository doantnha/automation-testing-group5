import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { step } from '../utils/logger';

export type QuickBookingField = 'film' | 'cinema' | 'date';

export class HomePage extends BasePage {
  readonly movieLinks: Locator;
  readonly showtimeLinks: Locator;
  readonly buyNowButton: Locator;
  readonly branchNames: Locator;

  constructor(page: Page) {
    super(page);
    this.movieLinks = page.locator('a[href^="/detail/"]').filter({ visible: true });
    this.showtimeLinks = page.locator('a[href^="/purchase/"]');
    this.buyNowButton = page.getByRole('button', { name: 'MUA VÉ NGAY' });
    this.branchNames = page.getByRole('tabpanel').getByRole('tab').locator('h4').filter({ visible: true });
  }

  async open() {
    await this.goto('/');
  }

  // Danh sách phim
  async openFirstMovie(): Promise<string> {
    const title = this.movieLinks.first().locator('div:has(> span:text-is("C18"))');
    const name = (await title.innerText()).replace(/^C18/, '').trim();
    await this.click(title, `phim "${name}"`);
    return name;
  }

  // Đặt vé nhanh
  dropdown(field: QuickBookingField): Locator {
    return this.page.locator(`select[name="${field}"]`);
  }

  selectedOption(field: QuickBookingField): Locator {
    return this.dropdown(field).locator('option:checked');
  }

  async selectFirstOption(field: QuickBookingField) {
    await step(`Chọn giá trị đầu tiên của dropdown "${field}"`, async () => {
      const options = this.dropdown(field).locator('option:not([disabled])');
      await options.first().waitFor({ state: 'attached' });
      await this.dropdown(field).selectOption({ index: 1 });
    });
  }

  async clickBuyNow() {
    await this.click(this.buyNowButton, 'nút MUA VÉ NGAY');
  }

  // Lịch chiếu theo cụm rạp
  cinemaTab(logoAlt: string): Locator {
    return this.page.getByRole('tab').filter({ has: this.page.locator(`img[alt="${logoAlt}"]`) });
  }

  async selectCinema(logoAlt: string) {
    await this.click(this.cinemaTab(logoAlt), `logo hệ thống rạp "${logoAlt}"`);
  }

  async getShowtimeIds(): Promise<string[]> {
    await this.showtimeLinks.first().waitFor({ state: 'attached' });
    const hrefs = await this.showtimeLinks.evaluateAll((links) => links.map((a) => a.getAttribute('href') ?? ''));
    return [...new Set(hrefs.map((href) => href.split('/').pop() ?? ''))];
  }
}
