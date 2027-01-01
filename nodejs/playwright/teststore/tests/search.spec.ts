import { test, expect } from '@playwright/test';

const BASE_URL = 'https://teststore.azurewebsites.net';

test.describe('TestStore — product search', { tag: ['@e2e'] }, () => {
  test('searching for "samsung" shows the results page with the Samsung product', async ({
    page,
  }) => {
    await page.goto(`${BASE_URL}/?s=samsung`, { waitUntil: 'domcontentloaded' });

    // Results page title
    await expect(page).toHaveTitle(/search results/i);

    // Results heading
    await expect(
      page.getByRole('heading', { name: /search results for/i }).first(),
    ).toBeVisible();

    // The Samsung product appears as a search result: its title link…
    await expect(
      page.getByRole('link', { name: /samsung galaxy grand prime plus/i }).first(),
    ).toBeVisible();

    // …and its product description in the result body
    await expect(page.getByText(/brand warranty/i).first()).toBeVisible();
  });
});
