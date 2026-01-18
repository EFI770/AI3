import { LLMProvider, GenerateOptions } from './base';

export class Provider4 implements LLMProvider {
  name = 'Provider4';

  async generate(_prompt: string, _options: GenerateOptions): Promise<string> {
    throw new Error(
      'Provider4 is a placeholder. Implement your 4th provider in src/providers/provider4.ts'
    );
  }
}
