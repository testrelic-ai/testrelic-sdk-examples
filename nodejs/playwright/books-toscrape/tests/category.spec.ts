import { test, expect } from '@playwright/test';

test.describe('Books to Scrape — category navigation', () => {
  test('clicking a category in the sidebar shows its filtered book grid', { tag: ['@e2e'] }, async ({ page }) => {
    await page.goto('https://books.toscrape.com/');

    await page.getByRole('link', { name: 'Poetry', exact: true }).first().click();

    await expect(page).toHaveURL(/catalogue\/category\/books\/poetry_23/);
    await expect(page.locator('h1')).toHaveText('Poetry');
    await expect(page.getByText('19 results')).toBeVisible();

    const first = page.locator('article.product_pod').first();
    await expect(first).toBeVisible();
    await expect(first.locator('.price_color')).toHaveText(/£/);
  });
});
