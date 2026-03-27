const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const { faker } = require('@faker-js/faker');

function loadEnv() {
  const candidates = [
    '.env',
    `.env.${process.env.NODE_ENV || 'staging'}`,
    `.env.${process.env.NODE_ENV || 'staging'}.local`,
  ];

  for (const relativePath of candidates) {
    const filePath = path.join(process.cwd(), relativePath);
    if (fs.existsSync(filePath)) {
      dotenv.config({ path: filePath, override: false });
    }
  }
}

async function main() {
  loadEnv();
  const seedDir = path.join(process.cwd(), 'playwright', '.seed');
  const filePath = path.join(seedDir, 'notes-user.json');
  fs.mkdirSync(seedDir, { recursive: true });

  if (fs.existsSync(filePath)) {
    console.log(`Shared notes user already exists at ${filePath}`);
    return;
  }

  const payload = {
    name: faker.person.firstName(),
    email: faker.internet.email({ provider: 'example.com' }).toLowerCase(),
    password: 'PortfolioPass123!',
  };
  const baseUrl = process.env.NOTES_API_BASE_URL || 'https://practice.expandtesting.com/notes/api';
  const response = await fetch(`${baseUrl}/users/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(payload).toString(),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`prepare-shared-auth failed: ${response.status} ${body}`);
  }

  fs.writeFileSync(filePath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Shared notes user prepared at ${filePath}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
