import { LoginPage } from '../../../pageobjects/auth/login.page';
import { test, expect } from '../../fixtures/base.fixture';

const username = process.env.VALID_LOGIN_USERNAME || 'practice';
const password = process.env.VALID_LOGIN_PASSWORD || 'SuperSecretPassword!';

test.describe('Authentication: login page', () => {
  const invalidCredentialMessage = /invalid username|invalid password|your username is invalid|your password is invalid/i;

  test('@smoke @critical valid user can log in, refresh, and log out', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, password);
    await loginPage.expectSuccessfulLogin();

    await page.reload();
    await expect(page).toHaveURL(/\/secure/);
    await expect(loginPage.logoutButton).toBeVisible();

    await loginPage.logoutButton.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('shows invalid username validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrongUser', password);
    await expect(loginPage.flashMessage).toContainText(invalidCredentialMessage);
    await expect(page).toHaveURL(/\/login/);
  });

  test('shows invalid password validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, 'WrongPassword');
    await expect(loginPage.flashMessage).toContainText(invalidCredentialMessage);
    await expect(page).toHaveURL(/\/login/);
  });

  test('login button is enabled once both required fields are filled', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeEnabled();
    await loginPage.usernameInput.fill(username);
    await loginPage.passwordInput.fill(password);
    await expect(loginPage.loginButton).toBeEnabled();
  });
});
