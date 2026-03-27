import { OtpLoginPage } from '../../../pageobjects/auth/otp-login.page';
import { test, expect } from '../../fixtures/base.fixture';

const otpEmail = process.env.OTP_EMAIL || 'practice@expandtesting.com';

test.describe('Authentication: OTP login', () => {
  test('shows the OTP entry workflow after a valid email is submitted', async ({ page }) => {
    const otpLoginPage = new OtpLoginPage(page);
    await otpLoginPage.goto();
    await otpLoginPage.emailInput.fill(otpEmail);
    await otpLoginPage.sendCodeButton.click();
    await expect(page.getByText(/otp|one time password|verification code/i).first()).toBeVisible();
  });

  test('invalid email format is rejected by the form', async ({ page }) => {
    const otpLoginPage = new OtpLoginPage(page);
    await otpLoginPage.goto();
    await otpLoginPage.emailInput.fill('bad-email');
    await otpLoginPage.sendCodeButton.click();
    expect(await otpLoginPage.emailInput.evaluate((input) => !(input as HTMLInputElement).validity.valid)).toBeTruthy();
  });

  test.fixme('invalid or expired OTP shows an error message', async () => {
    // Keep this as a documented portfolio scenario until a stable OTP-negative path is agreed for the target product.
  });
});
