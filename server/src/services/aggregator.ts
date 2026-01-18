import { z } from 'zod';
import { AggregatorInput } from '../types';
import { OpenAIProvider } from '../providers/openai';
import { logger } from '../utils/logger';

const inputSchema = z.object({
  question: z.string().min(1).max(5000),
  lang: z.enum(['he', 'en']),
  style: z.enum(['short', 'normal', 'detailed']),
  answers: z
    .array(
      z.object({
        provider: z.string(),
        text: z.string(),
        error: z.string().optional(),
      })
    )
    .min(1),
});

export const validateAggregatorInput = (input: AggregatorInput) => {
  inputSchema.parse(input);
};

const judge = new OpenAIProvider();

const styleLine = (lang: 'he' | 'en', style: 'short' | 'normal' | 'detailed') => {
  if (lang === 'he') {
    if (style === 'short') return 'תשובה קצרה (1-2 משפטים).';
    if (style === 'normal') return 'תשובה באורך רגיל (פסקה אחת).';
    return 'תשובה מפורטת (מספר פסקאות עם נקודות חשובות).';
  }
  if (style === 'short') return 'Short answer (1-2 sentences).';
  if (style === 'normal') return 'Normal-length answer (one paragraph).';
  return 'Detailed answer (multiple paragraphs with key points).';
};

const buildPrompt = (input: AggregatorInput): string => {
  const { question, lang, style, answers } = input;

  const packed = answers
    .map((a, i) => `Answer ${i + 1} (from ${a.provider}):\n${a.text}`)
    .join('\n\n-----\n\n');

  if (lang === 'he') {
    return `אתה מסכם ושופט בין מספר תשובות לשאלה אחת.

כללים:
- תן תשובה אחת סופית בלבד.
- אם יש סתירות: הכריע לפי עקביות פנימית, היגיון, ונימוקים.
- אל תמציא עובדות שלא מופיעות באף תשובה.
- אם אין מספיק מידע: אמור זאת בבירור והצע מה חסר (במשפט אחד).
- אל תזכיר שמות מודלים/מקורות.
- ${styleLine(lang, style)}

שאלה:
${question}

תשובות:
${packed}

תשובה סופית:`;
  }

  return `You are an expert judge that merges multiple answers into one final answer.

Rules:
- Output only ONE final answer.
- If answers contradict, decide based on internal consistency, logic, and reasoning.
- Do not invent facts not present in any answer.
- If information is insufficient, say so explicitly and mention what is missing (one sentence).
- Do not mention model or provider names.
- ${styleLine(lang, style)}

Question:
${question}

Answers:
${packed}

Final answer:`;
};

export const aggregate = async (input: AggregatorInput): Promise<string> => {
  validateAggregatorInput(input);

  // If we have fewer than 2 answers, just return it.
  const nonEmpty = input.answers.filter((a) => (a.text || '').trim().length > 0);
  if (nonEmpty.length === 1) return nonEmpty[0].text.trim();

  try {
    logger.info('Aggregating answers with judge...');
    const prompt = buildPrompt({ ...input, answers: nonEmpty });
    const out = await judge.generate(prompt, { lang: input.lang, style: input.style });
    return (out || '').trim();
  } catch (err) {
    logger.error('Judge aggregation failed, falling back:', err);
    const fallback = nonEmpty.sort((a, b) => b.text.length - a.text.length)[0];
    return fallback?.text?.trim() || (input.lang === 'he' ? 'לא הצלחתי לייצר תשובה. נסה שוב.' : 'Unable to generate an answer. Please try again.');
  }
};
