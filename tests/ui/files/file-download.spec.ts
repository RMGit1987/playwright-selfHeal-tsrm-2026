import { test, expect } from '../../fixtures/base.fixture';

test('File handling: downloads a known text file', async ({ page }) => {
  await page.goto('/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: /some-file\.txt/i }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toMatch(/some-file\.txt/i);
});
