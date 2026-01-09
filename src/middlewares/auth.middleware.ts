// src/middlewares/auth.middleware.ts
import { NextFunction, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { APPLICATION } from '../config/app.config';
import { ERROR } from '../utils/helper';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: 'user' | 'admin'; 
      };
    }
  }
}

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.substring(7) 
    : null;

  if (!token) {
    return ERROR(res, {
      statusCode: 401,
      message: 'Access denied. No token provided.',
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      APPLICATION.JWT_SECRET || 'your_jwt_secret_key'
    ) as { id: string; email: string; role: 'user' | 'admin' }; 

    req.user = decoded;
    next();
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      return ERROR(res, {
        statusCode: 401,
        message: 'Token expired. Please log in again.',
      });
    }
    return ERROR(res, {
      statusCode: 403,
      message: 'Invalid token.',
    });
  }
};