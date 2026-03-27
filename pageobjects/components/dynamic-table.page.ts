import { Locator, Page } from '@playwright/test';

export class DynamicTablePage {
  readonly table: Locator;
  readonly summaryText: Locator;

  constructor(private readonly page: Page) {
    this.table = page.locator('table');
    this.summaryText = page.getByText(/CPU|Chrome|Firefox|Network/i).first();
  }

  async goto() {
    await this.page.goto('/dynamic-table');
  }
}
