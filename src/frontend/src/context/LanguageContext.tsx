import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useCurrentUserProfile';
import { Language } from '../backend';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  getBilingualText: (english: string, urdu: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { data: userProfile } = useGetCallerUserProfile();
  const { mutate: saveProfile } = useSaveCallerUserProfile();
  const [language, setLanguageState] = useState<Language>(Language.english);

  useEffect(() => {
    if (userProfile?.preferredLanguage) {
      setLanguageState(userProfile.preferredLanguage);
    }
  }, [userProfile?.preferredLanguage]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (userProfile) {
      saveProfile({ ...userProfile, preferredLanguage: lang });
    }
  };

  const getBilingualText = (english: string, urdu: string) => {
    if (language === Language.urdu && urdu) return urdu;
    if (language === Language.english && english) return english;
    return english || urdu;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, getBilingualText }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
