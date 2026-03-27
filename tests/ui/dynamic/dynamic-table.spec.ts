import { test, expect } from '../../fixtures/base.fixture';

test.describe('Dynamic content: dynamic table', () => {
  test('shows rows and a summary containing browser usage data', async ({ page }) => {
    await page.goto('/dynamic-table');
    await expect(page.locator('table tbody tr')).toHaveCount(4);
    await expect(page.getByText(/chrome|cpu|network/i).first()).toBeVisible();
  });

  test('table data changes after reload for at least one tracked value', async ({ page }) => {
    await page.goto('/dynamic-table');
    const firstSnapshot = await page.locator('table').innerText();
    await page.reload();
    const secondSnapshot = await page.locator('table').innerText();
    expect(firstSnapshot).not.toBe(secondSnapshot);
  });
});
