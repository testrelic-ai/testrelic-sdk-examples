import { test, expect } from '@playwright/test';

const BASE_URL = 'https://teststore.azurewebsites.net';

test.describe('TestStore — homepage', { tag: ['@e2e'] }, () => {
  test('homepage shows the site title, shop by category, featured products and account links', async ({
    page,
  }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    // Site title
    await expect(page).toHaveTitle(/teststore/i);

    // Shop hero section
    await expect(page.getByText(/shop by category/i).first()).toBeVisible();

    // A featured product from the shop loop
    await expect(page.getByText(/samsung galaxy grand prime plus/i).first()).toBeVisible();

    // Header entry points: search, account, cart
    await expect(page.getByRole('searchbox').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /my account/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /cart/i }).first()).toBeVisible();
  });
});
