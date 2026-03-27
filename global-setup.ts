import fs from 'fs';
import path from 'path';
import type { FullConfig } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { loadEnv } from './utils/loadEnv';
import { ensureRuntimeDirs, getSharedNotesUserPath, writeSharedNotesUser } from './utils/sharedNotesUser';
import { logInfo } from './utils/logger';

loadEnv();

async function createSharedNotesUserIfMissing(): Promise<void> {
  ensureRuntimeDirs();
  const filePath = getSharedNotesUserPath();
  if (fs.existsSync(filePath)) {
    logInfo(`Shared notes user already exists at ${filePath}`);
    return;
  }

  const baseUrl = process.env.NOTES_API_BASE_URL || 'https://practice.expandtesting.com/notes/api';
  const payload = {
    name: faker.person.firstName(),
    email: faker.internet.email({ provider: 'example.com' }).toLowerCase(),
    password: 'PortfolioPass123!',
  };

  const response = await fetch(`${baseUrl}/users/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(payload).toString(),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`global setup failed to create shared notes user: ${response.status} ${body}`);
  }

  writeSharedNotesUser(payload);
  logInfo(`Shared notes user seeded once for this run at ${filePath}`);
}

export default async function globalSetup(_config: FullConfig) {
  await createSharedNotesUserIfMissing();
  const marker = path.join(process.cwd(), 'playwright', '.seed', 'global-setup.log');
  fs.writeFileSync(marker, `Global setup completed at ${new Date().toISOString()}\n`, 'utf8');
}
