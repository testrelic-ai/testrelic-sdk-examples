import { test, expect } from '@testrelic/playwright-analytics/fixture';

const BASE_URL = 'https://demo.mage-os.org';

test.describe('Magento Demo Store Search', { tag: ['@e2e'] }, () => {
  test('searching for tee shows product results', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('domcontentloaded');

    const searchInput = page.locator(
      'form.searchform input[name="q"], input#search',
    ).first();
    await expect(searchInput).toBeVisible({ timeout: 15_000 });
    await searchInput.fill('tee');
    await searchInput.press('Enter');
    await page.waitForLoadState('domcontentloaded');

    expect(page.url()).toContain('/catalogsearch/result/');

    await expect(
      page.getByRole('heading', { name: /Search results for/i }),
    ).toBeVisible();

    // Results toolbar reports the item count
    await expect(page.getByText(/Items \d+-\d+ of \d+/).first()).toBeVisible({
      timeout: 15_000,
    });

    // A known product from the verified catalog
    await expect(
      page.getByRole('link', { name: 'Layla Tee' }).first(),
    ).toBeVisible();
  });
});
