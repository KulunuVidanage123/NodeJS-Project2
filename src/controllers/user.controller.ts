import { Request, Response } from 'express';

export const getProfile = (req: Request, res: Response): void => {
  res.json({ message: 'Get profile endpoint' });
};

export const updateProfile = (req: Request, res: Response): void => {
  res.json({ message: 'Update profile endpoint' });
};