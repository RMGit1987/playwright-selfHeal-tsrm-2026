import { ForgotPasswordPage } from '../../../pageobjects/auth/forgot-password.page';
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Authentication: forgot password', () => {
  test('shows browser validation for malformed email', async ({ page }) => {
    const forgotPasswordPage = new ForgotPasswordPage(page);
    await forgotPasswordPage.goto();
    await forgotPasswordPage.emailInput.fill('not-an-email');
    await forgotPasswordPage.submitButton.click();
    expect(await forgotPasswordPage.emailInput.evaluate((input) => !(input as HTMLInputElement).validity.valid)).toBeTruthy();
  });

  test('submits a valid email and shows a confirmation state', async ({ page }) => {
    const forgotPasswordPage = new ForgotPasswordPage(page);
    await forgotPasswordPage.goto();
    await forgotPasswordPage.emailInput.fill('practice@expandtesting.com');
    await forgotPasswordPage.submitButton.click();
    await expect(page.getByText(/reset instructions|password retrieved|email/i).first()).toBeVisible();
  });
});
