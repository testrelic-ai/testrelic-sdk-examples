import { test, expect } from '@playwright/test';

const BASE_URL = 'https://blazedemo.com';
// Blazedemo pages never fire the browser `load` event (a hanging resource),
// so navigate with `domcontentloaded` and never wait for a page-load state.
const GOTO = { waitUntil: 'domcontentloaded' as const };

test.describe('Blazedemo Flight Booking', { tag: ['@e2e'] }, () => {
  test('renders the flight booking form', async ({ page }) => {
    await page.goto(BASE_URL, GOTO);
    await expect(page).toHaveTitle(/BlazeDemo/);
    await expect(
      page.getByRole('heading', { name: 'Welcome to the Simple Travel Agency!' }),
    ).toBeVisible();

    const from = page.getByRole('combobox').first();
    const to = page.getByRole('combobox').last();
    await expect(from).toBeVisible();
    await expect(to).toBeVisible();
    // Default selections when the form loads fresh.
    await expect(from).toHaveValue('Paris');
    await expect(to).toHaveValue('Buenos Aires');
    await expect(page.getByRole('button', { name: 'Find Flights' })).toBeVisible();
  });
});
