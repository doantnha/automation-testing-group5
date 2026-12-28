import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PurchasePage extends BasePage {
  readonly bookButton: Locator;
  readonly totalPrice: Locator;
  readonly movieName: Locator;
  readonly showtime: Locator;
  readonly selectedSeats: Locator;

  constructor(page: Page) {
    super(page);
    this.bookButton = page.getByRole('button', { name: 'ĐẶT VÉ' });
    this.totalPrice = page.getByText(/^\d+VND$/);
    this.movieName = this.infoRow('Tên Phim:');
    this.showtime = this.infoRow('Ngày giờ chiếu:');
    this.selectedSeats = this.infoRow('Chọn:');
  }

  async open(showtimeId: string) {
    await this.goto(`/purchase/${showtimeId}`);
    await this.bookButton.waitFor();
  }

  async toggleSeat(seatName: string) {
    await this.click(this.page.getByRole('button', { name: seatName, exact: true }), `ghế ${seatName}`);
  }

  async clickBook() {
    await this.click(this.bookButton, 'nút ĐẶT VÉ');
  }

  /** Mỗi dòng ở bảng thông tin vé gồm nhãn h3 và giá trị nằm ngay sau nhãn. */
  private infoRow(label: string): Locator {
    return this.page.locator(`h3:text-is("${label}") + *`);
  }
}
