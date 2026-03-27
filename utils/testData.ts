import { faker } from '@faker-js/faker';

export function buildUniqueEmail(prefix = 'portfolio') {
  const stamp = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  return `${prefix}.${stamp}@example.com`;
}

export function buildUniqueUsername(prefix = 'portfolioUser') {
  const stamp = `${Date.now()}`.slice(-8);
  return `${prefix}${stamp}`;
}

export function buildUniqueNoteTitle(prefix = 'Portfolio note') {
  return `${prefix} ${Date.now()}`;
}

export function buildPublicPostPayload() {
  return {
    userId: faker.number.int({ min: 1, max: 10 }),
    title: faker.lorem.sentence({ min: 4, max: 8 }),
    body: faker.lorem.paragraphs({ min: 1, max: 2 }),
  };
}
