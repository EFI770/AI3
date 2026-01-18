import { Router } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { getHistory } from '../services/history';
import { logger } from '../utils/logger';

export const historyRouter = Router();

historyRouter.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const uid = req.user!.uid;
    const limit = parseInt(req.query.limit as string) || 20;
    const history = await getHistory(uid, limit);
    res.json(history);
  } catch (err) {
    logger.error('Error in /history', err);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});
