import { test as setup, expect } from '@testrelic/playwright-analytics/fixture';

// Default demo user; SAASDEMO_USER / SAASDEMO_PASSWORD override it.
// See the README for the full published Swag Labs demo-user matrix.
const user = process.env.SAASDEMO_USER ?? 'standard_user';
const password = process.env.SAASDEMO_PASSWORD ?? 'secret_sauce';

setup('authenticate as the default demo user and save the session', async ({ page, context }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(user);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  // A valid login lands on the inventory page.
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();

  // Persist cookies + localStorage so the `logged-in` project reuses this
  // session without logging in again. `.auth/` is gitignored.
  await context.storageState({ path: '.auth/swaglabs-state.json' });
});
