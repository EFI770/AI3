import { Language, Style } from '../types';

export interface GenerateOptions {
  lang: Language;
  style: Style;
}

export interface LLMProvider {
  name: string;
  generate(prompt: string, options: GenerateOptions): Promise<string>;
}
