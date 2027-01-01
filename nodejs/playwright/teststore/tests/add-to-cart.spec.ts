import { test, expect } from '@playwright/test';

const BASE_URL = 'https://teststore.azurewebsites.net';
const SAMSUNG_PRODUCT_URL = `${BASE_URL}/product/samsung-galaxy-grand-prime-plus-5-0-1-5gb-ram-8gb-rom-dual-sim-golden/`;

test.describe('TestStore — add to cart', { tag: ['@e2e'] }, () => {
  test('a product can be added to the cart from its product page', async ({ page }) => {
    await page.goto(SAMSUNG_PRODUCT_URL, { waitUntil: 'domcontentloaded' });

    // Product page: title and sale price
    await expect(
      page.getByRole('heading', { name: /samsung galaxy grand prime plus/i }).first(),
    ).toBeVisible();
    await expect(page.getByText(/₨14,399.00/).first()).toBeVisible();

    // Add to cart
    await page.getByRole('button', { name: /add to cart/i }).first().click();

    // The cart now contains exactly this product
    await page.goto(`${BASE_URL}/cart/`, { waitUntil: 'domcontentloaded' });
    await expect(
      page.locator('.shop_table', { hasText: /samsung galaxy grand prime plus/i }).first(),
    ).toBeVisible();
    await expect(page.getByText(/₨14,399.00/).first()).toBeVisible();
    await expect(page.getByText(/1 item/i).first()).toBeVisible();
  });
});
