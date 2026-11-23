"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { translations, TranslationContent } from "@/translations/content";

type Language = "en" | "ar";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  setLang: (l: Language) => void;
  t: TranslationContent;
  dir: "ltr" | "rtl";
  switchLanguageUrl: string;
  localePath: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname() || "/";
  const router = useRouter();

  // Determine language purely from current URL pathname
  const isAr = pathname === "/ar" || pathname.startsWith("/ar/");
  const lang: Language = isAr ? "ar" : "en";
  const dir: "ltr" | "rtl" = isAr ? "rtl" : "ltr";

  // Calculate equivalent URL in the opposite language preserving path
  const switchLanguageUrl = useMemo(() => {
    if (isAr) {
      const stripped = pathname.replace(/^\/ar(\/|$)/, "/");
      return stripped === "" ? "/" : stripped;
    } else {
      const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
      return cleanPath === "/" ? "/ar" : `/ar${cleanPath}`;
    }
  }, [pathname, isAr]);

  // Synchronize document <html> lang and dir attributes whenever route changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  // Helper to keep internal links within the current active language prefix
  const localePath = (path: string): string => {
    if (!path) return isAr ? "/ar" : "/";
    if (
      path.startsWith("http") ||
      path.startsWith("tel:") ||
      path.startsWith("mailto:") ||
      path.startsWith("#")
    ) {
      return path;
    }

    const normalized = path.startsWith("/") ? path : `/${path}`;

    if (isAr) {
      if (normalized === "/") return "/ar";
      if (normalized === "/ar" || normalized.startsWith("/ar/")) return normalized;
      return `/ar${normalized}`;
    } else {
      if (normalized === "/ar") return "/";
      if (normalized.startsWith("/ar/")) return normalized.replace(/^\/ar/, "");
      return normalized;
    }
  };

  const toggleLang = () => {
    router.push(switchLanguageUrl);
  };

  const setLang = (newLang: Language) => {
    if (newLang === lang) return;
    router.push(switchLanguageUrl);
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider
      value={{
        lang,
        toggleLang,
        setLang,
        t,
        dir,
        switchLanguageUrl,
        localePath,
      }}
    >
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
