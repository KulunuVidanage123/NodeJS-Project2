// src/routes/auth.route.ts
import { Router } from 'express';
import * as authController from '../controllers/auth.controller';import { validateRequest } from '../middlewares/validation.middleware';
import { registerValidation, loginValidation } from '../validations/auth.validation';

const authRouter = Router();

authRouter.post(
  '/register',
  validateRequest(registerValidation),
  authController.register
);

authRouter.post(
  '/login',
  validateRequest(loginValidation),
  authController.login
);

export default authRouter;