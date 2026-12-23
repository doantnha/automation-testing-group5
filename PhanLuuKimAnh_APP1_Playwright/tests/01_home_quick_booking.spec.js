const { test, expect } = require('../fixtures/baseTest');
const EnvConfig = require('../config/env.config');
const { logAssert } = require('../utils/logger');

test.describe('01. Trang chủ, Danh sách Phim & Đặt vé nhanh (Smoke & Quick Booking)', () => {
  test.beforeEach(async ({ headerPage }) => {
    await headerPage.openHomePage();
  });

  test('HDR-01: Kiểm tra giao diện Trang chủ, thanh Header, Danh sách Phim và Cụm Rạp hiển thị đầy đủ @smoke @ui', async ({
    headerPage,
    moviePage,
    cinemaClusterPage,
  }) => {
    logAssert('Kiểm tra thanh Header (Logo, 4 mục Menu, Đăng Nhập/Đăng Ký), Danh sách Phim và Cụm Rạp hiển thị');
    await expect(headerPage.headerContainer).toBeVisible();
    await expect(headerPage.logoImg).toBeVisible();
    await expect(headerPage.menuLichChieu).toBeVisible();
    await expect(headerPage.menuCumRap).toBeVisible();
    await expect(headerPage.menuTinTuc).toBeVisible();
    await expect(headerPage.menuUngDung).toBeVisible();
    await expect(headerPage.loginLink).toBeVisible();
    await expect(headerPage.registerLink).toBeVisible();

    await moviePage.scrollToMovieList();
    await expect(moviePage.movieDetailLinks.first()).toBeVisible();

    await cinemaClusterPage.scrollToCinemaCluster();
    await expect(cinemaClusterPage.cinemaSystemTabs.first()).toBeVisible();
  });

  test('QBK-01: Kiểm tra luồng Đặt vé nhanh khi chọn đủ Phim, Rạp, Ngày giờ chiếu và nhấn MUA VÉ NGAY @smoke @happy', async ({
    quickBookingPage,
    page,
  }) => {
    await expect(async () => {
      expect(await quickBookingPage.filmOptions.count()).toBeGreaterThan(1);
    }).toPass({ timeout: EnvConfig.timeouts.expect });
    await quickBookingPage.selectMovieByIndex(1);

    await expect(async () => {
      expect(await quickBookingPage.cinemaOptions.count()).toBeGreaterThan(1);
    }).toPass({ timeout: EnvConfig.timeouts.expect });
    await quickBookingPage.selectCinemaByIndex(1);

    await expect(async () => {
      expect(await quickBookingPage.dateOptions.count()).toBeGreaterThan(1);
    }).toPass({ timeout: EnvConfig.timeouts.expect });
    await quickBookingPage.selectShowtimeByIndex(1);

    await quickBookingPage.clickBuyTicketNow();
    logAssert('Kiểm tra hệ thống điều hướng sang trang Sơ đồ ghế (/purchase/:id)');
    await expect(page).toHaveURL(/\/purchase\/\d+/);
  });
});
