import { Locator, Page } from '@playwright/test';

export class RegisterPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel(/^Password$/);
    this.confirmPasswordInput = page.getByLabel(/Confirm Password/i);
    this.registerButton = page.getByRole('button', { name: /register/i });
  }

  async goto() {
    await this.page.goto('/register');
  }
}
