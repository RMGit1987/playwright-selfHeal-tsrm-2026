import { test, expect } from '../fixtures/base.fixture';

const pages = [
  ['/login', 'login-page.png'],
  ['/register', 'register-page.png'],
  ['/dynamic-table', 'dynamic-table-page.png'],
] as const;

test.describe('Visual regression snapshots', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'Visual baselines are limited to Chromium for now.');

  for (const [route, snapshotName] of pages) {
    test(`Visual regression: ${route}`, async ({ page }) => {
      await page.goto(route);
      // Basic load wait
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(500); // Small delay for render stabilization
      await expect(page).toHaveScreenshot(snapshotName, { 
        fullPage: true,
        maxDiffPixelRatio: 0.20, // Allow up to 20% pixel difference for dynamic content
        animations: 'disabled'
      });
    });
  }
});
