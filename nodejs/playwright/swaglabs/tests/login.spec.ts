import { test, expect } from '@testrelic/playwright-analytics/fixture';

// Env-overridable with the published defaults — never hardcoded elsewhere.
const user = process.env.SAASDEMO_USER ?? 'standard_user';
const password = process.env.SAASDEMO_PASSWORD ?? 'secret_sauce';

test.describe('Swag Labs login (SaaS auth flow)', { tag: ['@e2e'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  test('a valid login lands on the inventory page', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill(user);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  });

  test('locked_out_user is rejected with the locked-out error', async ({ page }) => {
    // locked_out_user is part of Sauce Labs' published, pre-provisioned demo-user matrix.
    await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

    // The error banner appears and we stay on the login page.
    // Live site text (verified against https://www.saucedemo.com):
    // "Epic sadface: Sorry, this user has been locked out."
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
    await expect(page).toHaveURL(/login/);
  });
});
