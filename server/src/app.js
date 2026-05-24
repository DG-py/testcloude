import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import generateRoutes from './routes/generate.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

export const createApp = () => {
  const app = express();

  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api', generateRoutes);

  app.use(errorHandler);
  return app;
};
