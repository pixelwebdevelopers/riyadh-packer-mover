"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { translations, TranslationContent } from "@/translations/content";

type Language = "en" | "ar";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  setLang: (l: Language) => void;
  t: TranslationContent;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default language is English as explicitly requested by user
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    // Check URL query parameters first (?lang=ar or ?lang=en)
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang") as Language | null;
      if (urlLang && (urlLang === "ar" || urlLang === "en")) {
        setLangState(urlLang);
        localStorage.setItem("riyadh_movers_lang", urlLang);
        document.documentElement.lang = urlLang;
        document.documentElement.dir = urlLang === "ar" ? "rtl" : "ltr";
        return;
      }
    }

    const saved = localStorage.getItem("riyadh_movers_lang") as Language | null;
    if (saved && (saved === "ar" || saved === "en")) {
      setLangState(saved);
      document.documentElement.lang = saved;
      document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
    } else {
      // Default English
      setLangState("en");
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("riyadh_movers_lang", newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "ar" : "en");
  };

  const dir = lang === "ar" ? "rtl" : "ltr";
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
