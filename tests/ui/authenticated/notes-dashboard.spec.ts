import { test, expect } from '../../fixtures/base.fixture';
import { buildUniqueNoteTitle } from '../../../utils/testData';

test('@smoke @critical authenticated notes app opens without repeating login and shows API-seeded data', async ({
  page,
  notesApi,
  sharedNotesUser,
}) => {
  const login = await notesApi.login(sharedNotesUser.email, sharedNotesUser.password);
  const title = buildUniqueNoteTitle('Auth state note');

  await notesApi.createNote(login.data.token, {
    title,
    description: 'Seeded by API and verified through storage-state-backed UI access.',
    category: 'Work',
  });

  await page.goto('/notes/app');

  await expect(page).toHaveURL(/\/notes\/app/);
  await expect(page.getByRole('button', { name: /add note/i })).toBeVisible();
  await expect(page.getByText(title)).toBeVisible();
});
