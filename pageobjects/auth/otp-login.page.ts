import { Locator, Page } from '@playwright/test';

export class OtpLoginPage {
  readonly emailInput: Locator;
  readonly sendCodeButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByLabel(/your email address/i);
    this.sendCodeButton = page.getByRole('button', { name: /send otp code/i });
  }

  async goto() {
    await this.page.goto('/otp-login');
  }
}
