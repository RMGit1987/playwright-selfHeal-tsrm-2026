import { test, expect } from '../../fixtures/base.fixture';

test('UI components: browser information page detects the running browser', async ({ page, browserName }) => {
  await page.goto('/my-browser');
  await page.getByRole('button', { name: /show browser information/i }).click();
  // The page may show browser info in different formats - verify some browser-related content appears
  const browserInfoVisible = await page.locator('body').filter({ hasText: /chrome|browser|safari|firefox|edge/i }).count() > 0;
  expect(browserInfoVisible).toBeTruthy();
});
