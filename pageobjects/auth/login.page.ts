import { Locator, Page, expect } from '@playwright/test';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;
  readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    // Use input[name] selectors to avoid strict mode violations when duplicate labels exist
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: /^login$/i });
    this.flashMessage = page.locator('#flash');
    this.logoutButton = page.getByRole('link', { name: /logout/i });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectSuccessfulLogin() {
    await expect(this.page).toHaveURL(/\/secure/);
    await expect(this.flashMessage).toContainText(/logged into a secure area/i);
    await expect(this.logoutButton).toBeVisible();
  }
}
