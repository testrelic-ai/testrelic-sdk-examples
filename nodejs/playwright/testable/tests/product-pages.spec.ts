import { test, expect } from '@playwright/test';

test.describe('Testable Product Pages', { tag: ['@e2e'] }, () => {
  test('Explore Testing link navigates to the testing page', async ({ page }) => {
    await page.goto('https://testable.io/');
    const accept = page.getByRole('button', { name: 'Accept All' });
    if (await accept.isVisible()) {
      await accept.click();
    }
    await page.getByRole('link', { name: 'Explore Testing' }).first().click();
    await expect(page).toHaveURL(/\/testing/);
    await expect(page).toHaveTitle(/Testable Testing/);
    await expect(page.getByRole('heading', { name: /Prove critical workflows work/ })).toBeVisible();
  });

  test('monitoring page loads with free-tier messaging', async ({ page }) => {
    await page.goto('https://testable.io/monitoring');
    const accept = page.getByRole('button', { name: 'Accept All' });
    if (await accept.isVisible()) {
      await accept.click();
    }
    await expect(page).toHaveTitle(/Testable/);
    await expect(page.getByRole('heading', { name: /Website and API monitoring that catches broken customer journeys/ })).toBeVisible();
  });
});
