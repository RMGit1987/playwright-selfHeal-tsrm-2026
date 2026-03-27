import { LoginPage } from '../../../pageobjects/auth/login.page';
import { test, expect } from '../../fixtures/base.fixture';

const username = process.env.VALID_LOGIN_USERNAME || 'practice';
const password = process.env.VALID_LOGIN_PASSWORD || 'SuperSecretPassword!';

test('Business workflow: login, access secure area, then logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  await loginPage.expectSuccessfulLogin();

  await expect(page.locator('h1').filter({ hasText: /secure area/i })).toBeVisible();
  await loginPage.logoutButton.click();
  await expect(page.getByText(/logged out/i).first()).toBeVisible();
});
