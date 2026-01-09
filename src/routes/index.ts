// src/routes/index.ts
import { Router } from 'express';
import productRouter from './product.route';
import authRouter from './auth.route';
import userRouter from './user.route';

const routes = Router();

routes.use('/products', productRouter);
routes.use('/auth', authRouter);      
routes.use('/user', userRouter);      

export default routes;