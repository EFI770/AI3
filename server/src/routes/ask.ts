import { Router } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { rateLimiter, consumeQuota } from '../middleware/rateLimiter';
import { validateAskRequest } from '../middleware/validator';
import { orchestrate } from '../services/orchestrator';
import { aggregate } from '../services/aggregator';
import { saveToHistory } from '../services/history';
import { AskRequest } from '../types';
import { logger } from '../utils/logger';

export const askRouter = Router();

askRouter.post('/', authenticate, rateLimiter, validateAskRequest, async (req: AuthRequest, res) => {
  try {
    const { question, lang, style } = req.body as AskRequest;
    const uid = req.user!.uid;

    logger.info(`Processing question for ${uid}`);

    const llmResponses = await orchestrate(question, lang, style);
    const finalAnswer = await aggregate({ question, lang, style, answers: llmResponses });

    const requestId = await saveToHistory(uid, question, finalAnswer, lang, style);
    await consumeQuota(req);

    const remainingAfter = (res.locals.remainingBeforeRequest as number) - 1;

    res.json({
      answer: finalAnswer,
      requestId,
      remainingToday: Math.max(0, remainingAfter),
    });
  } catch (err) {
    logger.error('Error in /ask', err);
    res.status(500).json({ error: 'Failed to process your question. Please try again.' });
  }
});
