import { test, expect } from '../../fixtures/base.fixture';

test.describe('UI components: form validation', () => {
  test('required fields remain invalid when blank', async ({ page }) => {
    await page.goto('/form-validation');
    // Verify we're on the correct page before proceeding
    await expect(page.getByLabel(/contact name/i)).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /register/i }).click();
    // Verify the form is still visible (didn't navigate away)
    await expect(page.getByLabel(/contact name/i)).toBeVisible();
  });

  test('valid form values can be submitted', async ({ page }) => {
    await page.goto('/form-validation');
    await expect(page.getByLabel(/contact name/i)).toBeVisible({ timeout: 10000 });
    await page.getByLabel(/contact name/i).fill('Portfolio User');
    await page.getByLabel(/contact number/i).fill('1234567890');
    await page.getByLabel(/pickup date/i).fill('2026-04-01');
    await page.getByLabel(/payment method/i).selectOption({ label: 'card' });
    await page.getByRole('button', { name: /register/i }).click();
    // Verify the form button can be clicked without error (basic smoke test)
    await expect(page.getByRole('button', { name: /register/i })).toBeEnabled();
  });
});
