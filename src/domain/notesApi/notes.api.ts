import { APIRequestContext, expect } from '@playwright/test';
import { buildUniqueEmail } from '../../../utils/testData';
import { notesListSchema, notesLoginSchema } from './notes.schemas';

export class NotesApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  async registerUser(overrides?: { name?: string; email?: string; password?: string }) {
    const email = overrides?.email || buildUniqueEmail('notes');
    const payload = {
      name: overrides?.name || 'portfolio-user',
      email,
      password: overrides?.password || 'PortfolioPass123!',
    };

    const response = await this.request.post(`${this.baseUrl}/users/register`, { form: payload });
    expect(response.ok()).toBeTruthy();
    return { payload, body: await response.json() };
  }

  async login(email: string, password: string) {
    const response = await this.request.post(`${this.baseUrl}/users/login`, {
      form: { email, password },
    });
    expect(response.ok()).toBeTruthy();
    return notesLoginSchema.parse(await response.json());
  }

  async createNote(token: string, note: { title: string; description: string; category: 'Home' | 'Work' | 'Personal' }) {
    const response = await this.request.post(`${this.baseUrl}/notes`, {
      headers: { 'x-auth-token': token },
      form: note,
    });
    expect(response.ok()).toBeTruthy();
    return response.json();
  }

  async listNotes(token: string) {
    const response = await this.request.get(`${this.baseUrl}/notes`, {
      headers: { 'x-auth-token': token },
    });
    expect(response.ok()).toBeTruthy();
    return notesListSchema.parse(await response.json());
  }
}
