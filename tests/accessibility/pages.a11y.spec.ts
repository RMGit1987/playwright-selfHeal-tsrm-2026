import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures/base.fixture';

for (const route of ['/login', '/register', '/dynamic-table']) {
  test(`Accessibility: ${route} has no critical axe violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    const criticalViolations = results.violations.filter((violation) => violation.impact === 'critical');
    expect(criticalViolations).toEqual([]);
  });
}
