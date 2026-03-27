import { test, expect } from './fixtures/base.fixture';
import { ensureRuntimeDirs, getNotesStorageStatePath } from '../utils/sharedNotesUser';

test('authenticate shared notes user and save storage state', async ({ page, sharedNotesUser }) => {
  ensureRuntimeDirs();

  await page.goto('/notes/app/login');
  await page.getByLabel(/email address/i).fill(sharedNotesUser.email);
  await page.getByLabel(/password/i).fill(sharedNotesUser.password);
  await page.getByRole('button', { name: /^login$/i }).click();

  await expect(page).toHaveURL(/\/notes\/app/);
  await expect(page.getByRole('button', { name: /add note/i })).toBeVisible();

  await page.context().storageState({ path: getNotesStorageStatePath() });
});
