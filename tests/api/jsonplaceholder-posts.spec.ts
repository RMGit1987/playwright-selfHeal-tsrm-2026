import { request } from '@playwright/test';
import { test, expect } from '../fixtures/base.fixture';
import { JsonPlaceholderApiClient } from '../../src/domain/jsonPlaceholderApi/jsonPlaceholder.api';

test.describe('API: public POST workflows', () => {
  test('@regression @critical creates a public post with faker-generated data', async ({ playwright }) => {
    const context = await request.newContext();
    const client = new JsonPlaceholderApiClient(
      context,
      process.env.JSONPLACEHOLDER_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
    );

    const created = await client.createPost();

    expect(created.body.title).toBe(created.payload.title);
    expect(created.body.body).toBe(created.payload.body);
    expect(created.body.userId).toBe(created.payload.userId);
    expect(created.body.id).toBeGreaterThan(0);

    await context.dispose();
  });
});
