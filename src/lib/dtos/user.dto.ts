import { z } from 'zod';

export const userDtoSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().nullable(),
  role: z.enum(['user', 'admin']),
  image: z.string().url().nullable().optional(),
});

export type UserDto = z.infer<typeof userDtoSchema>;
