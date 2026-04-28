"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "he" | "fr";

interface LanguageContextType {
  lang: Language;
  setLanguageAction: (newLang: Language) => void;
  t: (en: string, he: string, fr: string) => string;
  isAnimating: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [isAnimating, setIsAnimating] = useState(false);

  const setLanguageAction = (newLang: Language) => {
    if (newLang === lang) return;
    setIsAnimating(true);
    setTimeout(() => {
      setLang(newLang);
    }, 150);
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "he" ? "rtl" : "ltr");
  }, [lang]);

  const t = (en: string, he: string, fr: string) => {
    if (lang === "he") return he;
    if (lang === "fr") return fr;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguageAction, t, isAnimating }}>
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
