import { test, expect } from '../fixtures/baseTest';

test.describe('Seat booking', () => {
  let showtimeId: string;
  let seatA: { tenGhe: string; giaVe: number };
  let seatB: { tenGhe: string; giaVe: number };

  test.beforeEach(async ({ homePage, movieApi }) => {
    await homePage.open();
    const showtime = await movieApi.findShowtime(await homePage.getShowtimeIds(), 2);
    showtimeId = showtime.id;
    [seatA, seatB] = showtime.freeSeats;
  });

  test('SEAT-001: Verify that the total price is updated correctly when selecting and deselecting seats @smoke @happy', async ({ purchasePage }) => {
    await purchasePage.open(showtimeId);
    await expect(purchasePage.totalPrice).toHaveText('0VND');

    await purchasePage.toggleSeat(seatA.tenGhe);
    await purchasePage.toggleSeat(seatB.tenGhe);
    await expect(purchasePage.totalPrice).toHaveText(`${seatA.giaVe + seatB.giaVe}VND`);
    await expect(purchasePage.selectedSeats).toContainText(`Ghế ${seatA.tenGhe}`);
    await expect(purchasePage.selectedSeats).toContainText(`Ghế ${seatB.tenGhe}`);

    await purchasePage.toggleSeat(seatA.tenGhe);
    await expect(purchasePage.totalPrice).toHaveText(`${seatB.giaVe}VND`);
    await expect(purchasePage.selectedSeats).not.toContainText(`Ghế ${seatA.tenGhe}`);
  });

  test('SEAT-002: Verify that a guest is asked to log in when booking a ticket @validation', async ({
    page,
    purchasePage,
  }) => {
    await purchasePage.open(showtimeId);
    await purchasePage.toggleSeat(seatA.tenGhe);
    await purchasePage.clickBook();

    await expect(purchasePage.popupTitle).toHaveText('Bạn chưa đăng nhập');
    await purchasePage.confirmPopup();
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test('SEAT-003: Verify that an error message is displayed when booking without selecting any seat @validation', async ({
    movieApi,
    loginPage,
    purchasePage,
  }) => {
    await loginPage.loginAs(await movieApi.createUser());
    await purchasePage.open(showtimeId);
    await purchasePage.clickBook();

    await expect(purchasePage.popupTitle).toHaveText('Bạn chưa chọn ghế');
  });
});
