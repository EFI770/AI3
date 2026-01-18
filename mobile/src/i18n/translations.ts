import { Language, Style } from '../types';

export const t = (lang: Language) => {
  const he = {
    askPlaceholder: 'כתוב שאלה...',
    send: 'שלח',
    history: 'היסטוריה',
    settings: 'הגדרות',
    newQuestion: 'שאלה חדשה',
    remaining: (n: number) => `נשארו היום: ${n}`,
    style: 'סגנון',
    language: 'שפה',
    short: 'קצר',
    normal: 'רגיל',
    detailed: 'מפורט',
    hebrew: 'עברית',
    english: 'English',
    loading: 'טוען...',
    error: 'שגיאה',
  };

  const en = {
    askPlaceholder: 'Type a question...',
    send: 'Send',
    history: 'History',
    settings: 'Settings',
    newQuestion: 'New question',
    remaining: (n: number) => `Remaining today: ${n}`,
    style: 'Style',
    language: 'Language',
    short: 'Short',
    normal: 'Normal',
    detailed: 'Detailed',
    hebrew: 'Hebrew',
    english: 'English',
    loading: 'Loading...',
    error: 'Error',
  };

  return lang === 'he' ? he : en;
};

export const styleLabel = (lang: Language, style: Style) => {
  const dict = t(lang);
  return dict[style];
};
