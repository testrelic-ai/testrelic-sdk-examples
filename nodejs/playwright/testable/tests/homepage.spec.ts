import { test, expect } from '@playwright/test';

test.describe('Testable Marketing Homepage', { tag: ['@e2e'] }, () => {
  test('loads the homepage with hero heading and CTAs', async ({ page }) => {
    await page.goto('https://testable.io/');
    const accept = page.getByRole('button', { name: 'Accept All' });
    if (await accept.isVisible()) {
      await accept.click();
    }
    await expect(page).toHaveTitle(/Testable/);
    await expect(page.getByRole('heading', { name: /Know your apps work before and after users arrive/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Schedule a demo' }).first()).toHaveAttribute('href', /calendly\.com/);
    await expect(page.getByRole('link', { name: 'Start free' }).first()).toHaveAttribute('href', /a\.testable\.io\/register/);
  });
});
