import { Language, Style, LLMResponse } from '../types';
import { providers } from '../providers';
import { logger } from '../utils/logger';

export const orchestrate = async (question: string, lang: Language, style: Style): Promise<LLMResponse[]> => {
  logger.info(`Orchestrating ${providers.length} providers`);

  const promises = providers.map(async (provider) => {
    try {
      const text = await provider.generate(question, { lang, style });
      return { provider: provider.name, text };
    } catch (err: any) {
      logger.error(`Provider ${provider.name} failed`, err);
      return {
        provider: provider.name,
        text: '',
        error: err?.message || 'Unknown error',
      };
    }
  });

  const results = await Promise.allSettled(promises);

  const responses: LLMResponse[] = results.map((r) => {
    if (r.status === 'fulfilled') return r.value;
    return { provider: 'unknown', text: '', error: String(r.reason) };
  });

  const valid = responses.filter((r) => (r.text || '').trim().length > 0);
  if (valid.length === 0) throw new Error('All LLM providers failed');

  logger.info(`Got ${valid.length}/${providers.length} valid responses`);
  return valid;
};
