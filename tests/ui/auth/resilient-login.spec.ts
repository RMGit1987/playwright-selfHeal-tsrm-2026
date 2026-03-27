import { test, expect } from '../../fixtures/base.fixture';
import {
  autoHealClick,
  autoHealFill,
  autoHealWaitVisible,
  recordAutoHealObservation,
} from '../../../utils/autoHeal';

const username = process.env.VALID_LOGIN_USERNAME || 'practice';
const password = process.env.VALID_LOGIN_PASSWORD || 'SuperSecretPassword!';

test.describe('Authentication: resilient selectors', () => {
  test('@regression @critical resilient auth succeeds even when the primary selectors drift', async ({ page }) => {
    await page.goto('/login');

    await autoHealWaitVisible(
      page,
      [
        { label: 'drifted username test id', locator: page.getByTestId('username-field') },
        { label: 'username label', locator: page.getByLabel('Username') },
        { label: 'username input name', locator: page.locator('input[name="username"]') },
      ],
      10_000,
      'Wait for the username field using bounded fallback candidates.',
    );

    await autoHealFill(
      page,
      [
        { label: 'legacy username placeholder', locator: page.getByPlaceholder('Enter your username') },
        { label: 'username label', locator: page.getByLabel('Username') },
        { label: 'username input name', locator: page.locator('input[name="username"]') },
      ],
      username,
      10_000,
      'Fill username with a fallback path when the primary selector has drifted.',
    );

    await autoHealFill(
      page,
      [
        { label: 'drifted password test id', locator: page.getByTestId('password-field') },
        { label: 'password label', locator: page.getByLabel('Password') },
        { label: 'password input type', locator: page.locator('input[type="password"]') },
      ],
      password,
      10_000,
      'Fill password with resilient candidates.',
    );

    await autoHealClick(
      page,
      [
        { label: 'legacy sign in button text', locator: page.getByRole('button', { name: /^sign in$/i }) },
        { label: 'login button role', locator: page.getByRole('button', { name: /^login$/i }) },
        { label: 'form submit button', locator: page.locator('button[type="submit"]') },
      ],
      10_000,
      'Submit the login form with fallback click candidates.',
    );
    await page.waitForURL(/\/secure/, { timeout: 10_000 });

    const successAlert = await autoHealWaitVisible(
      page,
      [
        { label: 'drifted secure toast test id', locator: page.getByTestId('secure-toast') },
        { label: 'flash alert id', locator: page.locator('#flash') },
        { label: 'alert role', locator: page.getByRole('alert') },
      ],
      10_000,
      'Confirm secure page access after the resilient login flow.',
    );

    recordAutoHealObservation(page, {
      action: 'assert',
      primaryLabel: 'secure-area landing assertion',
      usedLabel: 'flash alert id',
      usedLocator: successAlert.toString(),
      note: 'The demo reached the secure area and validated the post-login success banner.',
    });

    await expect(page).toHaveURL(/\/secure/);
    await expect(successAlert).toContainText(/logged into a secure area/i);
    await expect(page.getByRole('link', { name: /logout/i })).toBeVisible();
  });
});
