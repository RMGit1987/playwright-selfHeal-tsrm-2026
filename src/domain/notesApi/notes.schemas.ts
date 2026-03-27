import { z } from 'zod';

export const notesLoginSchema = z.object({
  success: z.boolean(),
  status: z.number(),
  message: z.string(),
  data: z.object({
    id: z.string(),
    email: z.string().email(),
    name: z.string(),
    token: z.string().min(1),
  }),
});

export const noteSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  completed: z.boolean(),
});

export const notesListSchema = z.object({
  success: z.boolean(),
  status: z.number(),
  message: z.string(),
  data: z.array(noteSchema),
});

export type NotesLoginResponse = z.infer<typeof notesLoginSchema>;
export type NotesListResponse = z.infer<typeof notesListSchema>;
