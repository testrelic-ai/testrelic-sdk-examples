import { test, expect } from '@testrelic/playwright-analytics/fixture';

const BASE_URL = 'https://demo.mage-os.org';

test.describe('Magento Demo Store Add to Cart', { tag: ['@e2e'] }, () => {
  test('adding a configurable product updates the mini-cart', async ({ page }) => {
    await page.goto(`${BASE_URL}/layla-tee.html`);
    await page.waitForLoadState('domcontentloaded');

    await expect(
      page.getByRole('heading', { name: 'Layla Tee', level: 1 }),
    ).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText('$29.00').first()).toBeVisible();

    // Layla Tee is configurable: pick a size and a color before adding.
    // The product form renders one <select> per configurable attribute
    // (Size first, then Color in the Luma sample data).
    const selects = page.locator('form#product_form select');
    await selects.nth(0).selectOption({ label: 'M' });
    await selects.nth(1).selectOption({ label: 'Blue' });

    await page
      .locator('#product-addtocart-button, button:has-text("Add to Cart")')
      .first()
      .click();

    // Mini-cart success message
    await expect(
      page.locator('[data-role="minicart"] .message.success').first(),
    ).toContainText(/to your shopping cart/i, { timeout: 20_000 });

    // Header cart count badge is no longer zero
    await expect(
      page.locator('a.tocart .counter .value').first(),
    ).not.toHaveText(/0/, { timeout: 10_000 });
  });
});
