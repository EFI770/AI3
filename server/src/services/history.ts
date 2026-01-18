import { db } from '../config/firebase';
import { HistoryItem, Language, Style } from '../types';

export const saveToHistory = async (
  uid: string,
  question: string,
  answer: string,
  lang: Language,
  style: Style
): Promise<string> => {
  const historyRef = db.collection('users').doc(uid).collection('history');

  const doc = await historyRef.add({
    question,
    answer,
    lang,
    style,
    createdAt: new Date().toISOString(),
  });

  return doc.id;
};

export const getHistory = async (uid: string, limit: number = 20): Promise<HistoryItem[]> => {
  const historyRef = db
    .collection('users')
    .doc(uid)
    .collection('history')
    .orderBy('createdAt', 'desc')
    .limit(limit);

  const snapshot = await historyRef.get();

  return snapshot.docs.map((doc) => {
    const data: any = doc.data();
    return {
      id: doc.id,
      question: data.question,
      answer: data.answer,
      createdAt: data.createdAt,
    };
  });
};
