import path from 'path';
import { test, expect } from '../../fixtures/base.fixture';

test.describe('File handling: upload', () => {
  test('uploads a small text file successfully', async ({ page }) => {
    await page.goto('/upload');
    await page.locator('input[type="file"]').setInputFiles(path.join(process.cwd(), 'assets/files/sample-upload.txt'));
    await page.getByRole('button', { name: /upload/i }).click();
    await expect(page.getByText(/files uploaded successfully|sample-upload/i).first()).toBeVisible();
  });

  test.fixme('unsupported formats are rejected', async () => {
    // Add project-specific file policy once the portfolio target picks exact MIME restrictions.
  });
});
