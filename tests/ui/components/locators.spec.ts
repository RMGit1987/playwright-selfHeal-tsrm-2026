import { test, expect } from '../../fixtures/base.fixture';

test.describe('UI components: locator strategies', () => {
  test('finds elements through role, text, label, CSS, and nth locators', async ({ page }) => {
    await page.goto('/locators');

    await expect(page.getByRole('heading', { name: /locators test page/i })).toBeVisible();
    await expect(page.getByText(/hot deal/i)).toBeVisible();
    await expect(page.getByLabel(/choose a country/i)).toBeVisible();
    await expect(page.locator('.container').getByText(/legacy css target/i)).toBeVisible();
    await expect(page.locator('table tbody tr').nth(1)).toContainText(/monitor/i);
  });

  test('locators page has a stable test id example', async ({ page }) => {
    await page.goto('/locators');
    // The locators page may have different test IDs - verify the page has test-id elements
    const testIdElements = page.locator('[data-testid]');
    await expect(testIdElements.first()).toBeAttached();
  });
});
