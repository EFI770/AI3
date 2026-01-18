import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language, Style } from '../types';

type SettingsContextValue = {
  lang: Language;
  style: Style;
  setLang: (l: Language) => void;
  setStyle: (s: Style) => void;
  loading: boolean;
};

const KEY = 'ai5_settings_v1';

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('he');
  const [style, setStyleState] = useState<Style>('normal');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const obj = JSON.parse(raw);
          if (obj.lang) setLangState(obj.lang);
          if (obj.style) setStyleState(obj.style);
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = async (next: { lang: Language; style: Style }) => {
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const setLang = (l: Language) => {
    setLangState(l);
    persist({ lang: l, style });
  };

  const setStyle = (s: Style) => {
    setStyleState(s);
    persist({ lang, style: s });
  };

  const value = useMemo<SettingsContextValue>(
    () => ({ lang, style, setLang, setStyle, loading }),
    [lang, style, loading]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
};
