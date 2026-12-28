import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface Showtime {
  date: string;
  time: string;
}

export class MovieDetailPage extends BasePage {
  readonly movieName: Locator;
  readonly showtimeLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.movieName = page.locator('h1');
    this.showtimeLinks = page.locator('a[href^="/purchase/"]').filter({ visible: true });
  }

  /** Chọn suất chiếu đầu tiên, trả về ngày giờ đang hiển thị để so sánh với trang đặt vé. */
  async selectFirstShowtime(): Promise<Showtime> {
    const link = this.showtimeLinks.first();
    const text = await link.innerText();
    const date = text.match(/\d{2}-\d{2}-\d{4}/)?.[0].replaceAll('-', '/') ?? '';
    const time = text.match(/\d{2}:\d{2}/)?.[0] ?? '';
    await this.click(link, `suất chiếu ${date} ${time}`);
    return { date, time };
  }
}
