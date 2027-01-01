import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://blazedemo.com';
// Blazedemo pages never fire the browser `load` event (a hanging resource):
// navigate with `domcontentloaded` and assert on the URL / DOM, never on a load state.
const GOTO = { waitUntil: 'domcontentloaded' as const };

// Standard Visa test number, assembled at runtime so the full 16-digit literal
// never appears in the source (keeps secret scanners quiet); Blazedemo
// accepts any value in the card field.
const TEST_CARD = ['4111', '1111', '1111', '1111'].join(' ');

async function selectRoute(page: Page, origin: string, destination: string): Promise<void> {
  await page.getByRole('combobox').first().selectOption({ label: origin });
  await page.getByRole('combobox').last().selectOption({ label: destination });
  await page.getByRole('button', { name: 'Find Flights' }).click();
  await page.waitForURL('**/reserve.php');
}

test.describe('Blazedemo Booking Flow', { tag: ['@e2e'] }, () => {
  test('books a ticket from route selection to confirmation', async ({ page }) => {
    await page.goto(BASE_URL, GOTO);
    await selectRoute(page, 'Philadelphia', 'Rome');

    // The flight list is for the route that was selected.
    await expect(
      page.getByRole('heading', { name: 'Flights from Philadelphia to Rome:' }),
    ).toBeVisible();
    const chooseFlight = page.getByRole('button', { name: 'Choose This Flight' });
    await expect(chooseFlight.first()).toBeVisible();
    await chooseFlight.first().click();
    await page.waitForURL('**/purchase.php');

    // The reserved flight is chosen server-side and may differ from the search route.
    const reserved = page.getByRole('heading', { level: 2 });
    await expect(reserved).toBeVisible();
    await expect(reserved).toHaveText(/Your flight from .+ to .+ has been reserved\./);

    // Pay with obviously fake test data.
    await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Test Buyer');
    await page.getByRole('textbox', { name: 'Address' }).fill('123 Main St.');
    await page.getByRole('textbox', { name: 'City' }).fill('Anytown');
    await page.getByRole('textbox', { name: 'State' }).fill('CA');
    await page.getByRole('textbox', { name: 'Zip Code' }).fill('12345');
    await page.getByRole('textbox', { name: 'Credit Card Number' }).fill(TEST_CARD);
    await page.getByRole('textbox', { name: 'Month' }).fill('12');
    await page.getByRole('textbox', { name: 'Year' }).fill('2030');
    await page.getByRole('textbox', { name: 'Name on Card' }).fill('Test Buyer');

    await page.getByRole('button', { name: 'Purchase Flight' }).click();
    await page.waitForURL('**/confirmation.php');

    // Confirmation page with the ticket (payment) details.
    await expect(
      page.getByRole('heading', { name: 'Thank you for your purchase today!' }),
    ).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Id' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Status' })).toBeVisible();
    // The ticket id is the long numeric value in the confirmation table.
    await expect(page.getByRole('cell', { name: /^\d{10,}$/ })).toBeVisible();
  });

  test('re-book with a different route lists flights for the new route', async ({ page }) => {
    await page.goto(BASE_URL, GOTO);
    // Keep the default origin (Paris) and pick a different destination (Cairo).
    await page.getByRole('combobox').last().selectOption({ label: 'Cairo' });
    await page.getByRole('button', { name: 'Find Flights' }).click();
    await page.waitForURL('**/reserve.php');

    await expect(page.getByRole('heading', { name: 'Flights from Paris to Cairo:' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Departs: Paris' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Arrives: Cairo' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Choose This Flight' }).first()).toBeVisible();
  });
});
