// This test uses a lightweight in-memory mock for Firestore calls used by quota.ts

process.env.DAILY_QUOTA_LIMIT = '2';
process.env.FIREBASE_PROJECT_ID = 'test';
process.env.FIREBASE_PRIVATE_KEY = 'x';
process.env.FIREBASE_CLIENT_EMAIL = 'x';

let store: Record<string, any> = {};

jest.mock('../src/config/firebase', () => {
  const collection = (path: string) => {
    return {
      doc: (id: string) => {
        const docPath = `${path}/${id}`;
        return {
          collection: (sub: string) => collection(`${docPath}/${sub}`),
          doc: (subId: string) => {
            const full = `${docPath}/${subId}`;
            return {
              get: async () => ({ exists: store[full] !== undefined, data: () => store[full] }),
              set: async (data: any) => {
                store[full] = { ...store[full], ...data };
              },
            };
          },
          get: async () => ({ exists: store[docPath] !== undefined, data: () => store[docPath] }),
        };
      },
    };
  };

  const db = {
    collection,
    runTransaction: async (fn: any) => {
      const transaction = {
        get: async (ref: any) => ref.get(),
        set: async (ref: any, data: any) => {
          await ref.set(data);
        },
      };
      await fn(transaction);
    },
  };

  return { db };
});

import { checkQuota, incrementQuota } from '../src/services/quota';

describe('quota', () => {
  beforeEach(() => {
    store = {};
  });

  test('allows when under limit', async () => {
    const r = await checkQuota('u1');
    expect(r.allowed).toBe(true);
    expect(r.remaining).toBe(2);
  });

  test('blocks when at limit', async () => {
    await incrementQuota('u1');
    await incrementQuota('u1');

    const r = await checkQuota('u1');
    expect(r.allowed).toBe(false);
    expect(r.remaining).toBe(0);
  });
});
