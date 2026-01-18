import { LLMProvider } from './base';
import { OpenAIProvider } from './openai';
import { AnthropicProvider } from './anthropic';
import { GeminiProvider } from './gemini';
import { Provider4 } from './provider4';

export const providers: LLMProvider[] = [
  new OpenAIProvider(),
  new AnthropicProvider(),
  new GeminiProvider(),
  new Provider4(),
];
