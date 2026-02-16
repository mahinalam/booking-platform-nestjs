import { Role } from '@prisma/client';
import z from 'zod';

export const signupScema = z
  .object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(Role).optional(),
  })
  .required();
