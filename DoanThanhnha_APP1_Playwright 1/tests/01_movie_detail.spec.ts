import { test, expect } from '../fixtures/baseTest';

test.describe('Movie detail', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('DTL-001: Verify that the Movie detail page is displayed with the correct movie when clicking on a movie @smoke @happy', async ({
    page,
    homePage,
    movieDetailPage,
  }) => {
    const movieName = await homePage.openFirstMovie();

    await expect(page).toHaveURL(/\/detail\/\d+/);
    await expect(movieDetailPage.movieName).toHaveText(movieName);
    await expect(movieDetailPage.showtimeLinks.first()).toBeVisible();
  });

  test('DTL-002: Verify that the selected showtime is displayed correctly on the Purchase page @happy', async ({
    page,
    homePage,
    movieDetailPage,
    purchasePage,
  }) => {
    const movieName = await homePage.openFirstMovie();
    const { date, time } = await movieDetailPage.selectFirstShowtime();

    await expect(page).toHaveURL(/\/purchase\/\d+/);
    await expect(purchasePage.movieName).toHaveText(movieName);
    await expect(purchasePage.showtime).toContainText(date);
    await expect(purchasePage.showtime, 'Giờ chiếu phải giống giờ đã chọn ở trang chi tiết').toContainText(time);
  });
});
