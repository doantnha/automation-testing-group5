const { test, expect } = require('../fixtures/baseTest');
const { createRegisteredUser } = require('../fixtures/userSetup');
const { logAssert } = require('../utils/logger');

const MAX_TICKETS_PER_BOOKING = 10;

test.describe('04. Sơ đồ ghế & Đặt vé (Seat Map & Ticket Booking)', () => {
  let bookingUser;

  test.beforeAll(async ({ browser }) => {
    bookingUser = await createRegisteredUser(browser, 'cybbook');
  });

  test.beforeEach(async ({ loginPage, headerPage }) => {
    await loginPage.open();
    await loginPage.login(bookingUser.taiKhoan, bookingUser.matKhau);
    await loginPage.dismissSuccessModalIfPresent();
    await headerPage.openHomePage();
  });

  test('BKG-01: Kiểm tra luồng chọn ghế trống, cập nhật thông tin vé và Đặt vé thành công khi đã đăng nhập @smoke @happy', async ({
    cinemaClusterPage,
    bookingPage,
  }) => {
    // Chọn suất chiếu còn tối thiểu 2 ghế trống thay vì phụ thuộc cứng vào suất chiếu đầu tiên
    await cinemaClusterPage.openShowtimeWithMinSeats(bookingPage, 2);

    const seatNum = await bookingPage.selectAvailableSeatByIndex(0);
    logAssert(`Kiểm tra mã ghế ${seatNum} vừa chọn hiển thị trong bảng Thông tin vé bên phải`);
    await expect(bookingPage.getSelectedSeatHeading(seatNum)).toBeVisible();

    await bookingPage.clickBookTicket();
    logAssert('Kiểm tra hộp thoại thông báo "Đặt vé thành công" hiển thị');
    await expect(bookingPage.swalPopup).toBeVisible();
    await expect(bookingPage.swalTitle).toContainText(/thành công|đặt vé/i);
  });

  test('BKG-02: Kiểm tra hệ thống chặn chọn quá số lượng vé tối đa cho phép (11 ghế liên tiếp) [Jira: CYB-5] @validation', async ({
    cinemaClusterPage,
    bookingPage,
  }) => {
    const seatsToSelect = MAX_TICKETS_PER_BOOKING + 1;

    // Bắt buộc mở suất chiếu còn >= 12 ghế để chắc chắn chọn được đúng 11 ghế (vượt biên tối đa 10)
    await cinemaClusterPage.openShowtimeWithMinSeats(bookingPage, seatsToSelect + 1);
    await bookingPage.selectSeats(seatsToSelect);

    logAssert(`Kiểm tra hệ thống hiển thị cảnh báo giới hạn tối đa ${MAX_TICKETS_PER_BOOKING} vé khi chọn ghế thứ ${seatsToSelect}`);
    await expect(bookingPage.swalPopup).toBeVisible({ timeout: 4000 });
  });
});
