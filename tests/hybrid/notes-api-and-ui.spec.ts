import { test, expect } from '../fixtures/base.fixture';

test('@regression @critical hybrid workflow seeds a note via API and verifies it in the Notes UI', async ({ page, notesApi }) => {
  const registration = await notesApi.registerUser();
  const login = await notesApi.login(registration.payload.email, registration.payload.password);
  const title = `UI-visible note ${Date.now()}`;

  await notesApi.createNote(login.data.token, {
    title,
    description: 'Created through API, verified through UI',
    category: 'Personal',
  });

  await page.goto('https://practice.expandtesting.com/notes/app/login');
  await page.getByLabel(/email address/i).fill(registration.payload.email);
  await page.getByLabel(/password/i).fill(registration.payload.password);
  await page.getByRole('button', { name: /^login$/i }).click();

  await expect(page).toHaveURL(/\/notes\/app/);
  await expect(page.getByText(title)).toBeVisible();
});
