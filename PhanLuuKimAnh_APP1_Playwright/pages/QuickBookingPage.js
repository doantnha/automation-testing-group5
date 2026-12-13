const BasePage = require('./BasePage');

class QuickBookingPage extends BasePage {
  constructor(page) {
    super(page);
    this.filmSelect = page.locator('select[name="film"], select').nth(0);
    this.cinemaSelect = page.locator('select[name="cinema"], select').nth(1);
    this.dateSelect = page.locator('select[name="date"], select').nth(2);
    this.filmOptions = this.filmSelect.locator('option');
    this.cinemaOptions = this.cinemaSelect.locator('option');
    this.dateOptions = this.dateSelect.locator('option');
    this.buyTicketNowBtn = page.getByRole('button', { name: /mua vé ngay/i });
    this.swalPopup = page.locator('.swal2-popup');
    this.swalTitle = page.locator('#swal2-title, .swal2-title');
  }

  async selectMovieByIndex(index = 1) {
    await this.selectDropdown(this.filmSelect, { index }, 'Dropdown Phim (Đặt vé nhanh)');
  }

  async selectCinemaByIndex(index = 1) {
    await this.selectDropdown(this.cinemaSelect, { index }, 'Dropdown Rạp (Đặt vé nhanh)');
  }

  async selectShowtimeByIndex(index = 1) {
    await this.selectDropdown(this.dateSelect, { index }, 'Dropdown Ngày giờ chiếu (Đặt vé nhanh)');
  }

  async clickBuyTicketNow() {
    await this.clickElement(this.buyTicketNowBtn, 'Nút "MUA VÉ NGAY"');
  }
}

module.exports = QuickBookingPage;
