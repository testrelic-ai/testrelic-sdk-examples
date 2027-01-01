import { test, expect } from '@playwright/test';

test.describe('Books to Scrape — book detail', () => {
  test('opens a book from the grid and shows its title, price and availability', { tag: ['@e2e'] }, async ({ page }) => {
    await page.goto('https://books.toscrape.com/');

    const card = page.locator('article.product_pod').first();
    const titleLink = card.locator('a[href*="catalogue"]').first();

    let cardTitle = (await titleLink.innerText()).trim();
    if (!cardTitle) {
      cardTitle = (await titleLink.locator('img').first().getAttribute('alt')) ?? '';
    }
    expect(cardTitle).not.toHaveLength(0);

    await titleLink.click();

    await expect(page).toHaveURL(/catalogue/);
    await expect(page.locator('h1')).toHaveText(cardTitle);
    await expect(page.locator('.price_color')).toHaveText(/£\d+\.\d{2}/);
    await expect(page.locator('.instock.availability')).toContainText(/In stock \(\d+ available\)/);
  });
});
