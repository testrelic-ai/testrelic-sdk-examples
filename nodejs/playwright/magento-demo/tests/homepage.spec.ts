import { test, expect } from '@testrelic/playwright-analytics/fixture';

const BASE_URL = 'https://demo.mage-os.org';

test.describe('Magento Demo Store Homepage', { tag: ['@e2e'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('domcontentloaded');
  });

  test('homepage loads with the demo store notice and featured products', async ({ page }) => {
    await expect(page).toHaveTitle('Home Page', { timeout: 15_000 });

    // Demo-store notice shown on every page
    await expect(
      page.getByText('This is a demo store. No orders will be fulfilled.'),
    ).toBeVisible();

    // Luma search bar in the header
    await expect(
      page.locator('form.searchform input[name="q"], input#search').first(),
    ).toBeVisible({ timeout: 15_000 });

    // "My Cart" entry point in the header
    await expect(page.getByRole('link', { name: /My Cart/i })).toBeVisible();

    // Featured product from the "Hot Sellers" carousel
    await expect(
      page.getByRole('link', { name: 'Radiant Tee' }).first(),
    ).toBeVisible({ timeout: 15_000 });
  });
});
