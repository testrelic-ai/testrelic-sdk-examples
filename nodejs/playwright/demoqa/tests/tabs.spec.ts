import { test, expect } from '@testrelic/playwright-analytics/fixture';
import type { Page } from '@playwright/test';

// DemoQA serves constantly-refreshing AdSense iframes that overlay the page
// and make elements unactionable, so block the ad hosts before navigating.
async function blockAdHosts(page: Page) {
  await page.route('https://googleadservices.com/**', (route) => route.abort());
  await page.route('https://googlesyndication.com/**', (route) => route.abort());
  await page.route('https://googletagservices.com/**', (route) => route.abort());
}

test.describe('DemoQA Tabs', { tag: ['@e2e'] }, () => {
  test('switches tab panels and keeps "More" disabled', async ({ page }) => {
    await blockAdHosts(page);
    await page.goto('https://demoqa.com/tabs');

    // Default state: the "What" tab panel shows the Lorem Ipsum text.
    await expect(page.getByRole('tab', { name: 'What' })).toBeVisible();
    await expect(page.getByText('Details about Lorem Ipsum')).toBeVisible();
    await expect(
      page.getByText('dummy text of the printing and typesetting industry'),
    ).toBeVisible();

    // The "More" tab exists but is disabled.
    await expect(page.getByRole('tab', { name: 'More' })).toBeDisabled();

    // Switching to "Origin" hides the "What" panel content.
    await page.getByRole('tab', { name: 'Origin' }).click();
    await expect(page.getByRole('tab', { name: 'Origin' })).toBeVisible();
    await expect(
      page.getByText('dummy text of the printing and typesetting industry'),
    ).toBeHidden();
  });
});
