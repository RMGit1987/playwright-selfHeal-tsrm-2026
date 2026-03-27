import { test, expect } from '../fixtures/base.fixture';

for (const route of ['/dynamic-table', '/dynamic-pagination-table', '/upload']) {
  test(`Performance: ${route} loads within a lightweight threshold`, async ({ page }) => {
    const startedAt = Date.now();
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const elapsed = Date.now() - startedAt;
    expect(elapsed).toBeLessThan(8_000);
  });
}
