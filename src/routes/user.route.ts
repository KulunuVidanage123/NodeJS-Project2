// src/routes/user.route.ts
import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authenticateToken } from '../middlewares/auth.middleware'; // ← import

const userRouter = Router();

userRouter.use(authenticateToken); // ← protect all routes

userRouter.get('/profile', userController.getProfile);
userRouter.put('/profile', userController.updateProfile);

export default userRouter;