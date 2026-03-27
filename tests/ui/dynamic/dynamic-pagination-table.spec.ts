import { test, expect } from '../../fixtures/base.fixture';

test.describe('Dynamic content: paginated table', () => {
  test('supports changing page size and pagination', async ({ page }) => {
    await page.goto('/dynamic-pagination-table');
    await page.getByLabel(/show/i).selectOption('5');
    await expect(page.locator('table tbody tr')).toHaveCount(5);
    await page.getByRole('link', { name: /^2$/ }).click();
    await expect(page.getByText(/showing 6 to 10 of 10 entries/i)).toBeVisible();
  });

  test('filters rows through search', async ({ page }) => {
    await page.goto('/dynamic-pagination-table');
    await page.getByRole('searchbox').fill('Alice');
    await expect(page.locator('table tbody tr')).toHaveCount(1);
    await expect(page.locator('table')).toContainText(/alice johnson/i);
  });
});
