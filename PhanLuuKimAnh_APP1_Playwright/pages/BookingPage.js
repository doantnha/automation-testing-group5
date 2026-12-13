const BasePage = require('./BasePage');

class BookingPage extends BasePage {
  constructor(page) {
    super(page);

    this.allSeatButtons = page.locator('button').filter({ hasText: /^(\d{1,3}|X)$/ });
    this.availableSeats = page.locator('button:not([disabled])').filter({ hasText: /^\d{1,3}$/ });
    this.bookedSeats = page.locator('button[disabled]').filter({ hasText: /^X$/ });

    this.bookTicketBtn = page.getByRole('button', { name: /đặt vé/i });
    this.totalPriceText = page.getByText(/VND/i).first();

    this.swalPopup = page.locator('.swal2-popup');
    this.swalTitle = page.locator('#swal2-title, .swal2-title');
    this.swalContent = page.locator('#swal2-content, .swal2-html-container');
    this.swalConfirmBtn = page.locator('.swal2-confirm');
  }

  async waitForSeatMapLoaded() {
    await this.allSeatButtons.first().waitFor({ state: 'visible' });
  }

  async countAvailableSeats() {
    return this.availableSeats.count();
  }

  getSelectedSeatHeading(seatNum) {
    return this.page.getByRole('heading', { name: new RegExp(`Ghế\\s*${seatNum}\\b`, 'i') });
  }

  async selectAvailableSeatByIndex(index = 0) {
    const seat = this.availableSeats.nth(index);
    const seatNum = (await seat.innerText()).trim();
    await this.clickElement(seat, `Ghế trống số ${seatNum}`);
    return seatNum;
  }

  async selectSeats(count) {
    const available = await this.availableSeats.count();
    if (available < count) {
      throw new Error(`Suất chiếu chỉ còn ${available} ghế trống, không đủ để chọn ${count} ghế.`);
    }
    for (let i = 0; i < count; i++) {
      const seat = this.availableSeats.nth(i);
      const seatNum = (await seat.innerText()).trim();
      await this.clickElement(seat, `Ghế trống số ${seatNum} (ghế thứ ${i + 1}/${count})`);
    }
  }

  async clickBookTicket() {
    await this.clickElement(this.bookTicketBtn, 'Nút "ĐẶT VÉ"');
  }
}

module.exports = BookingPage;
