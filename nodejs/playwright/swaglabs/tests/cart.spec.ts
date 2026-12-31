import { test, expect } from '@testrelic/playwright-analytics/fixture';

// This spec runs under the `logged-in` project, whose storageState
// (saved by tests/auth.setup.ts) is already authenticated — no login here.
test.describe('Swag Labs cart with a persisted session', { tag: ['@e2e'] }, () => {
  test('an item can be added to the cart', async ({ page }) => {
    // If the session were missing, saucedemo would redirect to /login;
    // landing on the inventory page proves the stored session is valid.
    await page.goto('/inventory.html');
    await expect(page).not.toHaveURL(/login/);
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();

    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    // The cart badge in the header shows the number of items added.
    await expect(page.locator('#shopping-cart-badge')).toHaveText('1');
  });
});
