import { test, expect } from '../fixtures/base.fixture';

test('API: create and list notes for an authenticated user', async ({ notesApi }) => {
  const registration = await notesApi.registerUser();
  const login = await notesApi.login(registration.payload.email, registration.payload.password);

  const title = `Portfolio note ${Date.now()}`;
  await notesApi.createNote(login.data.token, {
    title,
    description: 'Seeded from Playwright API test',
    category: 'Work',
  });

  const notes = await notesApi.listNotes(login.data.token);
  expect(notes.data.some((note) => note.title === title)).toBeTruthy();
});
