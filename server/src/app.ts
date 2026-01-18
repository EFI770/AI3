import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { askRouter } from './routes/ask';
import { historyRouter } from './routes/history';
import { errorHandler } from './middleware/errorHandler';
import { logger } from './utils/logger';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));

app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/ask', askRouter);
app.use('/history', historyRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);
