import { test, expect } from '@playwright/test';

test.describe('Books to Scrape — homepage', () => {
  test('lists a grid of 20 book cards with title, price and stock', { tag: ['@e2e'] }, async ({ page }) => {
    await page.goto('https://books.toscrape.com/');

    await expect(page).toHaveTitle(/Books to Scrape/);
    await expect(page.locator('h1')).toHaveText('All products');
    await expect(page.getByText(/1000 results/).first()).toBeVisible();

    const cards = page.locator('article.product_pod');
    await expect(cards).toHaveCount(20);

    const first = cards.first();
    await expect(first).toBeVisible();
    await expect(first.locator('a[href*="catalogue"]').first()).toBeVisible();
    await expect(first.locator('.price_color')).toHaveText(/£\d+\.\d{2}/);
    await expect(first.getByText(/In stock/)).toBeVisible();
    await expect(first.getByRole('button', { name: 'Add to basket' })).toBeVisible();
  });
});
