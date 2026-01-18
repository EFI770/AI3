import Anthropic from '@anthropic-ai/sdk';
import { LLMProvider, GenerateOptions } from './base';
import { config } from '../config/env';

export class AnthropicProvider implements LLMProvider {
  name = 'Anthropic';
  private client: Anthropic;

  constructor() {
    this.client = new Anthropic({ apiKey: config.llm.anthropic });
  }

  async generate(prompt: string, options: GenerateOptions): Promise<string> {
    if (!config.llm.anthropic) {
      throw new Error('ANTHROPIC_API_KEY is not set');
    }

    const system = options.lang === 'he'
      ? 'אתה עוזר מועיל ומדויק.'
      : 'You are a helpful, accurate assistant.';

    const msg = await this.client.messages.create({
      model: config.llm.anthropicModel,
      max_tokens: options.style === 'detailed' ? 700 : 300,
      temperature: options.style === 'detailed' ? 0.4 : 0.2,
      system,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = msg.content
      .filter((c) => c.type === 'text')
      .map((c: any) => c.text)
      .join('\n');

    return text.trim();
  }
}
