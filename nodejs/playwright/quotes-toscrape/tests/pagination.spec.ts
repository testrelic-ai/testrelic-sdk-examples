import { test, expect } from '@playwright/test';

const BASE_URL = 'https://quotes.toscrape.com/';

test.describe('Quotes to Scrape — Pagination', { tag: ['@e2e'] }, () => {
  test('the Next link advances to page 2 with different quotes', async ({ page }) => {
    await page.goto(BASE_URL);
    const firstQuotePage1 = (await page.locator('.quote .text').first().innerText()).trim();
    expect(firstQuotePage1).not.toBe('');

    await page.getByRole('link', { name: /Next/ }).click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url(), 'clicking Next should navigate to page 2').toContain('/page/2/');

    const firstQuotePage2 = (await page.locator('.quote .text').first().innerText()).trim();
    expect(firstQuotePage2).not.toBe('');
    expect(
      firstQuotePage2,
      'page 2 should show different quotes than page 1',
    ).not.toBe(firstQuotePage1);

    const count = await page.locator('.quote').count();
    expect(count, 'page 2 should show a full grid of quotes').toBeGreaterThanOrEqual(10);
  });
});
