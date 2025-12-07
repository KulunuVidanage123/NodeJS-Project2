// src/utils/helper.ts
import { Response } from 'express';

export const SUCCESS = (
  res: Response,
  meta: { code: number; message: string },
  data: any = null
) => {
  res.status(meta.code).json({
    success: true,
    message: meta.message,
    data,
  });
};

export const ERROR = (
  res: Response,
  err: { statusCode: number; message: string }
) => {
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};