const BasePage = require('./BasePage');
const EnvConfig = require('../config/env.config');
const { logStep } = require('../utils/logger');

class CinemaClusterPage extends BasePage {
  constructor(page) {
    super(page);
    this.cinemaSystemTabs = page.getByRole('tab', {
      name: /bhd|cgv|cinestar|galaxy|lotte|megags/i,
    });
    this.showtimeLinks = page.locator('a[href^="/purchase/"]');
    this.detailBranchLinks = page.getByText('[chi tiết]', { exact: false });
  }

  async scrollToCinemaCluster() {
    await this.scrollToElement(this.cinemaSystemTabs.first(), 'Khu vực Hệ thống Cụm Rạp');
  }

  async selectCinemaSystemByIndex(index = 1) {
    await this.scrollToCinemaCluster();
    await this.clickElement(
      this.cinemaSystemTabs.nth(index),
      `Logo hệ thống rạp vị trí #${index + 1}`
    );
  }

  async clickFirstShowtime() {
    await this.scrollToElement(this.showtimeLinks.first(), 'Khung giờ chiếu đầu tiên');
    await this.clickElement(this.showtimeLinks.first(), 'Khung giờ chiếu đầu tiên');
  }

  /**
   * Tìm và mở suất chiếu còn ĐỦ số ghế trống tối thiểu.
   * Tránh phụ thuộc cứng vào suất chiếu đầu tiên (mỗi lần đặt vé thành công sẽ khóa vĩnh viễn ghế),
   * giúp kịch bản kiểm thử ổn định qua nhiều lần chạy và giữ đúng bản chất kiểm thử giá trị biên.
   * @param {import('./BookingPage')} bookingPage
   * @param {number} minSeats Số ghế trống tối thiểu cần có
   * @param {number} maxShowtimesToCheck Số suất chiếu tối đa sẽ kiểm tra
   * @returns {Promise<string>} Đường dẫn suất chiếu đã mở
   */
  async openShowtimeWithMinSeats(bookingPage, minSeats, maxShowtimesToCheck = 10) {
    // Lịch chiếu được tải từ API nên có thể chậm: Explicit Wait theo NAVIGATION_TIMEOUT trong .env
    await this.showtimeLinks.first().waitFor({ state: 'attached', timeout: EnvConfig.timeouts.navigation });
    await this.scrollToElement(this.showtimeLinks.first(), 'Khu vực Lịch chiếu Cụm Rạp');

    // Thu thập toàn bộ đường dẫn suất chiếu TRƯỚC khi rời Trang chủ
    const hrefs = await this.showtimeLinks.evaluateAll((links) =>
      links.map((a) => a.getAttribute('href')).filter(Boolean)
    );
    const candidates = [...new Set(hrefs)].slice(0, maxShowtimesToCheck);

    for (const href of candidates) {
      await this.navigateTo(href);
      await bookingPage.waitForSeatMapLoaded();
      const available = await bookingPage.countAvailableSeats();
      logStep(`Suất chiếu ${href} còn ${available} ghế trống (yêu cầu tối thiểu ${minSeats})`);
      if (available >= minSeats) {
        return href;
      }
    }

    throw new Error(
      `Không tìm thấy suất chiếu nào còn đủ ${minSeats} ghế trống trong ${candidates.length} suất đã kiểm tra.`
    );
  }
}

module.exports = CinemaClusterPage;
