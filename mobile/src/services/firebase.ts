import Constants from 'expo-constants';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

type Extra = {
  apiBaseUrl?: string;
  firebase?: {
    apiKey?: string;
    authDomain?: string;
    projectId?: string;
    storageBucket?: string;
    messagingSenderId?: string;
    appId?: string;
  };
};

const extra = (Constants.expoConfig?.extra || {}) as Extra;

const fb = extra.firebase || {};

if (!fb.apiKey || !fb.projectId || !fb.appId) {
  console.warn('Firebase config is missing. Fill expo.extra.firebase in mobile/app.json');
}

const firebaseConfig = {
  apiKey: fb.apiKey,
  authDomain: fb.authDomain,
  projectId: fb.projectId,
  storageBucket: fb.storageBucket,
  messagingSenderId: fb.messagingSenderId,
  appId: fb.appId,
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);

export const API_BASE_URL = extra.apiBaseUrl || 'http://localhost:3000';
