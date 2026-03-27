import { test, expect } from '../fixtures/base.fixture';

test.describe('API: notes authentication', () => {
  test('@regression registers and logs in a new notes user', async ({ notesApi }) => {
    const registration = await notesApi.registerUser();
    const login = await notesApi.login(registration.payload.email, registration.payload.password);

    expect(login.success).toBeTruthy();
    expect(login.data.email).toBe(registration.payload.email);
    expect(login.data.token.length).toBeGreaterThan(10);
  });

  test('@smoke rejects invalid login credentials', async ({ playwright }) => {
    const context = await playwright.request.newContext();
    const response = await context.post(`${process.env.NOTES_API_BASE_URL}/users/login`, {
      form: { email: 'missing@example.com', password: 'bad-password' },
    });
    expect(response.status()).toBe(401);
    await context.dispose();
  });
});
