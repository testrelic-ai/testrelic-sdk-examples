import { test, expect } from '@playwright/test';

const BASE_URL = 'https://quotes.toscrape.com/';

test.describe('Quotes to Scrape — Author pages', { tag: ['@e2e'] }, () => {
  test('a quote links to its author page', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('.quote').first().getByRole('link', { name: '(about)' }).click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url(), 'the (about) link should navigate to an author page').toContain('/author/');
  });
});
