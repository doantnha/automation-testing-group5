const BasePage = require('./BasePage');

class MoviePage extends BasePage {
  constructor(page) {
    super(page);
    this.movieDetailLinks = page.locator('a[href^="/detail/"]');
    this.c18Badges = page.locator('span', { hasText: 'C18' });
    this.trailerModalIframe = page.locator('iframe[src*="youtube"], .modal-video iframe');
    this.trailerCloseBtn = page.locator(
      '.modal-video-close-btn, [aria-label="Close"], .MuiDialog-root button'
    );
    this.showtimeLinks = page.locator('a[href^="/purchase/"]');
  }

  async scrollToMovieList() {
    await this.scrollToElement(this.movieDetailLinks.first(), 'Danh sách Phim');
  }

  async openFirstMovieDetail() {
    await this.scrollToMovieList();
    await this.clickElement(this.movieDetailLinks.first(), 'Nút Mua vé / Chi tiết phim đầu tiên');
  }
}

module.exports = MoviePage;
