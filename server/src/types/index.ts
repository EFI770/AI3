export type Language = 'he' | 'en';
export type Style = 'short' | 'normal' | 'detailed';

export interface AskRequest {
  question: string;
  lang: Language;
  style: Style;
}

export interface AskResponse {
  answer: string;
  requestId: string;
  remainingToday: number;
}

export interface HistoryItem {
  id: string;
  question: string;
  answer: string;
  createdAt: string;
}

export interface LLMResponse {
  provider: string;
  text: string;
  error?: string;
}

export interface AggregatorInput {
  question: string;
  lang: Language;
  style: Style;
  answers: LLMResponse[];
}
