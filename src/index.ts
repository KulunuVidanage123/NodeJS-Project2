// src/index.ts
import express from 'express';
import dotenv from 'dotenv';
import { APPLICATION } from './config/app.config';
import { connectDb } from './config/db.config';
import routes from './routes';
import errorHandler from './utils/errorHandler';

dotenv.config();

const app = express();
app.use(express.json());

connectDb();

app.use('/api', routes);
app.use(errorHandler);

const server = app.listen(APPLICATION.PORT, () => {
  console.log(
    `🚀 Server running in ${APPLICATION.NODE_ENV} mode on http://localhost:${APPLICATION.PORT}`
  );
});

export default app;