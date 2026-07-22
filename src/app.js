import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import { config } from './config.js';
import { accountRouter } from './routes/accounts.js';
import { adminRouter } from './routes/admin.js';
import { healthRouter } from './routes/health.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  app.use(express.json({ limit: '128kb' }));
  app.use(morgan('combined'));

  app.use(healthRouter);
  app.use(accountRouter);
  app.use(adminRouter);

  app.use((req, res) => {
    res.status(404).json({ error: `No route for ${req.method} ${req.path}` });
  });

  app.use((error, _req, res, _next) => {
    const status = error.status || 500;
    res.status(status).json({ error: error.message || 'Request could not be completed.' });
  });

  return app;
}
