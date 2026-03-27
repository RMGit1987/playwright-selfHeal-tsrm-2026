import { test, expect } from '../../fixtures/base.fixture';

test.describe('UI components: radio buttons', () => {
  test('supports a single selected color at a time', async ({ page }) => {
    await page.goto('/radio-buttons');
    const blue = page.getByLabel('Blue');
    const red = page.getByLabel('Red');

    await blue.check();
    await expect(blue).toBeChecked();

    await red.check();
    await expect(red).toBeChecked();
    await expect(blue).not.toBeChecked();
  });

  test.fixme('disabled radio option cannot be selected', async () => {
    // The public demo currently exposes selectable options only, but the scenario is kept here for portfolio completeness.
  });
});
