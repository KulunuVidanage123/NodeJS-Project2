// src/validations/auth.validation.ts
import { z } from 'zod';

export const registerValidation = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  age: z.number().int().positive().max(120),
  department: z.string().min(1),
  role: z.enum(['user', 'admin']).default('user').optional(), // ← new
});

export const loginValidation = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});