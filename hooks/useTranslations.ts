
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { Language } from '../types';

export const useTranslations = () => {
  const { language } = useLanguage();
  return (key: string) => {
    return translations[language][key] || key;
  };
};
