import { GoogleGenerativeAI } from '@google/generative-ai';
import { LLMProvider, GenerateOptions } from './base';
import { config } from '../config/env';

export class GeminiProvider implements LLMProvider {
  name = 'Gemini';
  private client: GoogleGenerativeAI;

  constructor() {
    this.client = new GoogleGenerativeAI(config.llm.google);
  }

  async generate(prompt: string, options: GenerateOptions): Promise<string> {
    if (!config.llm.google) {
      throw new Error('GOOGLE_API_KEY is not set');
    }

    const model = this.client.getGenerativeModel({ model: config.llm.geminiModel });

    const system = options.lang === 'he'
      ? 'אתה עוזר מועיל ומדויק.'
      : 'You are a helpful, accurate assistant.';

    const fullPrompt = `${system}\n\n${prompt}`;

    const res = await model.generateContent(fullPrompt);
    const text = res.response.text();
    return (text || '').trim();
  }
}
