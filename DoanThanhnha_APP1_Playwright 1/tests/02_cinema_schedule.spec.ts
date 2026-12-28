import { test, expect } from '../fixtures/baseTest';
import { readJson } from '../utils/dataReader';

const cinemas = readJson<{ logo: string; branchPrefix: string }[]>('cinemas.json');

test.describe('Cinema schedule', () => {
  test('CIN-001: Verify that only branches of the selected cinema system are displayed when switching cinema systems @smoke @happy', async ({
    homePage,
  }) => {
    await homePage.open();

    for (const { logo, branchPrefix } of cinemas) {
      await homePage.selectCinema(logo);

      await expect(homePage.cinemaTab(logo)).toHaveAttribute('aria-selected', 'true');
      await expect(homePage.branchNames.first()).toHaveText(new RegExp(`^${branchPrefix}`, 'i'));
      for (const branch of await homePage.branchNames.allInnerTexts()) {
        expect(branch.toLowerCase()).toContain(branchPrefix.toLowerCase());
      }
    }
  });
});
