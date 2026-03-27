import React, { createContext, useContext, useState, useCallback } from 'react';

type Language = 'ka' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (en: string, ka: string) => string;
  format: (obj: any, key: string) => any;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'ka',
  setLanguage: () => {},
  t: (en) => en,
  format: () => '',
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ka');

  const t = useCallback((en: string, ka: string) => {
    return language === 'ka' ? ka : en;
  }, [language]);

  const format = useCallback((obj: any, key: string) => {
    if (!obj) return '';
    const localizedKey = `${key}_${language}`;
    return obj[localizedKey] || obj[key] || '';
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, format }}>
      {children}
    </LanguageContext.Provider>
  );
};
