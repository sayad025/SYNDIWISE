
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(Language.EN);

  useEffect(() => {
    const html = document.documentElement;
    if (language === Language.AR) {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
      document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', language);
      document.body.style.fontFamily = "'Inter', sans-serif";
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};