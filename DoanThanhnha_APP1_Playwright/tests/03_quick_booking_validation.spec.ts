import { test, expect } from '../fixtures/baseTest';
import { QuickBookingField } from '../pages/HomePage';
import { readJson } from '../utils/dataReader';

interface QuickBookingCase {
  id: string;
  title: string;
  select: QuickBookingField[];
  expectedTitle: string;
  expectedText: string;
}

const cases = readJson<QuickBookingCase[]>('quickBooking.json');

test.describe('Quick booking', () => {
  test('QBV-001: Verify the UI and default values of the quick booking section @smoke @ui', async ({ homePage }) => {
    await homePage.open();

    await expect(homePage.selectedOption('film')).toHaveText('Phim');
    await expect(homePage.selectedOption('cinema')).toHaveText('Rạp');
    await expect(homePage.selectedOption('date')).toHaveText('Ngày giờ chiếu');
    await expect(homePage.buyNowButton).toBeEnabled();
  });

  for (const data of cases) {
    test(`${data.id}: ${data.title} @validation`, async ({ page, homePage }) => {
      await homePage.open();
      for (const field of data.select) {
        await homePage.selectFirstOption(field);
      }
      await homePage.clickBuyNow();

      await expect(homePage.popupTitle).toHaveText(data.expectedTitle);
      await expect(homePage.popupContent).toHaveText(data.expectedText);
      await expect(page).not.toHaveURL(/\/purchase\//);
    });
  }
});
