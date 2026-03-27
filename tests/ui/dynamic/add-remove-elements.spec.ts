import { test, expect } from '../../fixtures/base.fixture';

test('Dynamic content: add and remove elements', async ({ page }) => {
  await page.goto('/add-remove-elements');
  const addButton = page.getByRole('button', { name: /add element/i });

  await addButton.click();
  await addButton.click();
  await expect(page.getByRole('button', { name: /delete/i })).toHaveCount(2);

  await page.getByRole('button', { name: /delete/i }).first().click();
  await expect(page.getByRole('button', { name: /delete/i })).toHaveCount(1);
});
