import { test, expect } from '../../fixtures/base.fixture';

test.describe('UI components: drag and drop', () => {
  test('moves element A into position B', async ({ page }) => {
    await page.goto('/drag-and-drop');
    const source = page.locator('#column-a');
    const target = page.locator('#column-b');

    await source.dragTo(target);
    await expect(target).toContainText(/a/i);
  });

  test.fixme('supports circle drag and drop interactions', async () => {
    // Leave this as a sample extension once the portfolio target needs advanced drag gestures.
  });
});
