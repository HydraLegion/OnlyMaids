import { createContext, useContext, useState, useCallback } from "react";
import translations from "../data/translations";

const LanguageContext = createContext();

const LANGUAGE_OPTIONS = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "hi", label: "हिंदी", flag: "🇮🇳" },
  { code: "cg", label: "छत्तीसगढ़ी", flag: "🏠" },
];

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  const t = useCallback(
    (key) => {
      return translations[language]?.[key] || translations.en?.[key] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, LANGUAGE_OPTIONS }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
