import { db } from '../config/firebase';
import { config } from '../config/env';

const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const checkQuota = async (uid: string): Promise<{ allowed: boolean; remaining: number }> => {
  const today = getTodayString();
  const usageRef = db.collection('users').doc(uid).collection('usage').doc(today);

  const doc = await usageRef.get();
  const current = doc.exists ? (doc.data()?.count || 0) : 0;

  const limit = config.quota.dailyLimit;
  const allowed = current < limit;
  const remaining = Math.max(0, limit - current);

  return { allowed, remaining };
};

export const incrementQuota = async (uid: string): Promise<void> => {
  const today = getTodayString();
  const usageRef = db.collection('users').doc(uid).collection('usage').doc(today);

  await db.runTransaction(async (tx) => {
    const doc = await tx.get(usageRef as any);
    const current = doc.exists ? (doc.data()?.count || 0) : 0;
    tx.set(
      usageRef as any,
      {
        count: current + 1,
        lastUpdated: new Date().toISOString(),
      },
      { merge: true } as any
    );
  });
};
