import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const askSchema = z.object({
  question: z.string().min(1, 'Question cannot be empty').max(500, 'Question too long (max 500 characters)'),
  lang: z.enum(['he', 'en']),
  style: z.enum(['short', 'normal', 'detailed']),
});

export const validateAskRequest = (req: Request, res: Response, next: NextFunction) => {
  try {
    askSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    next(error as any);
  }
};
