import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';
import { checkQuota, incrementQuota } from '../services/quota';

export const rateLimiter = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { allowed, remaining } = await checkQuota(req.user.uid);

    if (!allowed) {
      return res.status(429).json({
        error: 'Daily quota exceeded',
        remainingToday: 0,
        message: 'You have reached your daily limit. Try again tomorrow.',
      });
    }

    res.locals.remainingBeforeRequest = remaining;
    next();
  } catch {
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const consumeQuota = async (req: AuthRequest) => {
  if (!req.user) return;
  await incrementQuota(req.user.uid);
};
