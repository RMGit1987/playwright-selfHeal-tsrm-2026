import { Locator, Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly emailInput: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByLabel(/e-mail/i);
    this.submitButton = page.getByRole('button', { name: /retrieve password/i });
  }

  async goto() {
    await this.page.goto('/forgot-password');
  }
}
