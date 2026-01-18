export type Language = 'he' | 'en';
export type Style = 'short' | 'normal' | 'detailed';

export type AskResponse = {
  answer: string;
  requestId: string;
  remainingToday: number;
};

export type HistoryItem = {
  id: string;
  question: string;
  answer: string;
  createdAt: string;
};
