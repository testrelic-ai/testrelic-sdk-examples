import { test, expect } from '@playwright/test';

const BASE_URL = 'https://quotes.toscrape.com/';

test.describe('Quotes to Scrape — Homepage grid', { tag: ['@e2e'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('loads the quotes page', { tag: ['@smoke'] }, async ({ page }) => {
    await expect(page).toHaveTitle('Quotes to Scrape');
    await expect(page.getByRole('heading', { name: 'Quotes to Scrape' })).toBeVisible({ timeout: 10_000 });
  });

  test('renders a non-empty quote grid', async ({ page }) => {
    const quotes = page.locator('.quote');
    await expect(quotes.first()).toBeVisible({ timeout: 10_000 });
    const count = await quotes.count();
    expect(count, 'the first page should show a grid of quotes').toBeGreaterThanOrEqual(10);
  });

  test('each quote has text, an author and at least one tag', async ({ page }) => {
    const quotes = page.locator('.quote');
    const count = await quotes.count();
    for (let i = 0; i < count; i++) {
      const quote = quotes.nth(i);
      await expect(quote.locator('.text')).not.toHaveText('');
      await expect(quote.locator('.author')).not.toHaveText('');
      const tagCount = await quote.locator('.tags a').count();
      expect(tagCount, `quote ${i + 1} should have at least one tag`).toBeGreaterThan(0);
    }
  });
});
