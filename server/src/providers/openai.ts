import OpenAI from 'openai';
import { LLMProvider, GenerateOptions } from './base';
import { config } from '../config/env';

export class OpenAIProvider implements LLMProvider {
  name = 'OpenAI';
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({ apiKey: config.llm.openai });
  }

  async generate(prompt: string, options: GenerateOptions): Promise<string> {
    if (!config.llm.openai) {
      throw new Error('OPENAI_API_KEY is not set');
    }

    const system = options.lang === 'he'
      ? 'אתה עוזר מועיל ומדויק.'
      : 'You are a helpful, accurate assistant.';

    const res = await this.client.chat.completions.create({
      model: config.llm.openaiModel,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: prompt },
      ],
      temperature: options.style === 'detailed' ? 0.4 : 0.2,
    });

    return res.choices[0]?.message?.content?.trim() || '';
  }
}
