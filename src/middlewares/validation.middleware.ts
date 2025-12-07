// src/middlewares/validation.middleware.ts
import { NextFunction, Request, Response } from 'express';
import { ZodObject, ZodError } from 'zod';
import { ERROR } from '../utils/helper';

export const validateRequest =
  (schema: ZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate body, query, or params based on schema
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMsg = error.issues.map((err) => `${err.path.join('.')}: ${err.message}`).join('; ');
        ERROR(res, { statusCode: 400, message: `Validation error: ${errorMsg}` });
      } else {
        ERROR(res, { statusCode: 500, message: 'Internal server error' });
      }
    }
  };