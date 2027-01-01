import { test, expect } from '@testrelic/playwright-analytics/fixture';
import type { Page } from '@playwright/test';

// DemoQA serves constantly-refreshing AdSense iframes that overlay the page
// and make elements unactionable, so block the ad hosts before navigating.
async function blockAdHosts(page: Page) {
  await page.route('https://googleadservices.com/**', (route) => route.abort());
  await page.route('https://googlesyndication.com/**', (route) => route.abort());
  await page.route('https://googletagservices.com/**', (route) => route.abort());
}

test.describe('DemoQA Login', { tag: ['@e2e'] }, () => {
  test('shows an error message for invalid credentials', async ({ page }) => {
    await blockAdHosts(page);
    await page.goto('https://demoqa.com/login');

    await page.getByRole('textbox', { name: 'UserName' }).fill('wronguser');
    await page.getByRole('textbox', { name: 'Password' }).fill('wrongpass123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(page.getByText('Invalid username or password!')).toBeVisible();
  });
});
