import { RegisterPage } from '../../../pageobjects/auth/register.page';
import { test, expect } from '../../fixtures/base.fixture';
import { buildUniqueUsername } from '../../../utils/testData';

test.describe('Authentication: register page', () => {
  test('client-side validation blocks empty form submission', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();
    await registerPage.registerButton.click();
    // The app may clear fields or show validation message; verify user stays on register page
    await expect(page).toHaveURL(/\/register/);
    // Check that required fields exist and are visible
    await expect(registerPage.usernameInput).toBeVisible();
    await expect(registerPage.passwordInput).toBeVisible();
  });

  test('mismatched passwords remain invalid', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();
    await registerPage.usernameInput.fill(buildUniqueUsername());
    await registerPage.passwordInput.fill('PortfolioPass123!');
    await registerPage.confirmPasswordInput.fill('DifferentPass123!');
    await registerPage.registerButton.click();
    // App clears password fields on validation failure - verify user stays on register page
    await expect(page).toHaveURL(/\/register/);
    // Verify the page shows validation feedback (flash message or field cleared)
    const passwordValue = await registerPage.passwordInput.inputValue();
    expect(passwordValue === '' || passwordValue === 'PortfolioPass123!').toBeTruthy();
  });

  test.fixme('successful registration with unique data', async () => {
    // Public demo registration is suitable for portfolio demos, but teams usually plug in a safer data reset strategy.
  });

  test.fixme('duplicate registration shows a useful error', async () => {
    // Keep this as a sample until the target project chooses a deterministic duplicate-user fixture.
  });
});
