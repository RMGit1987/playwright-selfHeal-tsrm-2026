import { APIRequestContext, expect } from '@playwright/test';
import { buildPublicPostPayload } from '../../../utils/testData';
import { jsonPlaceholderPostSchema } from './jsonPlaceholder.schemas';

export class JsonPlaceholderApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  async createPost(overrides?: Partial<{ userId: number; title: string; body: string }>) {
    const payload = {
      ...buildPublicPostPayload(),
      ...overrides,
    };

    const response = await this.request.post(`${this.baseUrl}/posts`, {
      data: payload,
      headers: { 'content-type': 'application/json; charset=UTF-8' },
    });

    expect(response.status()).toBe(201);
    return {
      payload,
      body: jsonPlaceholderPostSchema.parse(await response.json()),
    };
  }
}
