import fs from 'fs';
import path from 'path';
import { test as base, expect, request } from '@playwright/test';
import { NotesApiClient } from '../../src/domain/notesApi/notes.api';
import { AutoHealContext } from '../../utils/autoHeal';
import { loadEnv } from '../../utils/loadEnv';
import { readSharedNotesUser, SharedNotesUser } from '../../utils/sharedNotesUser';

loadEnv();

type PortfolioFixtures = {
  notesApi: NotesApiClient;
  sharedNotesUser: SharedNotesUser;
};

export const test = base.extend<PortfolioFixtures>({
  page: async ({ page }, use, testInfo) => {
    const context: AutoHealContext = {
      testTitle: testInfo.title,
      projectName: testInfo.project.name,
      outputDir: testInfo.outputDir,
    };

    globalThis.__autohealContext = context;
    try {
      await use(page);
    } finally {
      if (testInfo.status !== testInfo.expectedStatus) {
        const htmlPath = path.join(testInfo.outputDir, 'failure-page.html');
        const urlPath = path.join(testInfo.outputDir, 'failure-url.txt');
        try {
          fs.mkdirSync(testInfo.outputDir, { recursive: true });
          fs.writeFileSync(htmlPath, await page.content(), 'utf8');
          fs.writeFileSync(urlPath, `${page.url()}\n`, 'utf8');
          testInfo.attachments.push({
            name: 'failure-page-source',
            path: htmlPath,
            contentType: 'text/html',
          });
          testInfo.attachments.push({
            name: 'failure-page-url',
            path: urlPath,
            contentType: 'text/plain',
          });
        } catch {
          // Ignore attachment capture failures so the original test result is preserved.
        }
      }
      delete globalThis.__autohealContext;
    }
  },
  notesApi: async ({ playwright }, use) => {
    const context = await request.newContext();
    const client = new NotesApiClient(
      context,
      process.env.NOTES_API_BASE_URL || 'https://practice.expandtesting.com/notes/api',
    );
    await use(client);
    await context.dispose();
  },
  sharedNotesUser: async ({}, use) => {
    await use(readSharedNotesUser());
  },
});

export { expect };
