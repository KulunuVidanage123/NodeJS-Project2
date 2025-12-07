// src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { SUCCESS, ERROR } from '../utils/helper';

// POST /api/auth/register
export const register = async (req: Request, res: Response) => {
  try {
    const user = await authService.registerUser(req.body);
    SUCCESS(res, { code: 201, message: 'User registered successfully' }, user);
  } catch (err: any) {
    if (err.message === 'User already registered') {
      ERROR(res, { statusCode: 409, message: err.message });
    } else {
      ERROR(res, { statusCode: 400, message: err.message });
    }
  }
};

// POST /api/auth/login
export const login = async (req: Request, res: Response) => {
  try {
    const { user, token } = await authService.loginUser(req.body);
    SUCCESS(res, { code: 200, message: 'Login successful' }, { user, token });
  } catch (err: any) {
    if (err.message === 'Invalid email or password') {
      ERROR(res, { statusCode: 401, message: err.message });
    } else {
      ERROR(res, { statusCode: 400, message: err.message });
    }
  }
};