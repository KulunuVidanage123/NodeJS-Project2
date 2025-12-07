// src/validations/product.validation.ts
import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.number().positive('Price must be a positive number'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

export const updateProductSchema = createProductSchema.partial(); // All fields optional for update

export const getProductSchema = z.object({
  id: z.string().min(1, 'ID is required'),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
});