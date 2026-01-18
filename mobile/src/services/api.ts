import { API_BASE_URL } from './firebase';
import { AskResponse, HistoryItem, Language, Style } from '../types';

type AskBody = { question: string; lang: Language; style: Style };

export const ask = async (idToken: string, body: AskBody): Promise<AskResponse> => {
  const res = await fetch(`${API_BASE_URL}/ask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }

  return (await res.json()) as AskResponse;
};

export const getHistory = async (idToken: string, limit: number = 20): Promise<HistoryItem[]> => {
  const res = await fetch(`${API_BASE_URL}/history?limit=${limit}`, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }

  return (await res.json()) as HistoryItem[];
};
