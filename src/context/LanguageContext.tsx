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

  // Determine language purely from current URL pathname (Arabic default at /, English under /en)
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const lang: Language = isEn ? "en" : "ar";
  const dir: "ltr" | "rtl" = isEn ? "ltr" : "rtl";

  // Calculate equivalent URL in the opposite language preserving path
  const switchLanguageUrl = useMemo(() => {
    if (isEn) {
      const stripped = pathname.replace(/^\/en(\/|$)/, "/");
      return stripped === "" ? "/" : stripped;
    } else {
      const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
      return cleanPath === "/" ? "/en" : `/en${cleanPath}`;
    }
  }, [pathname, isEn]);

  // Synchronize document <html> lang and dir attributes whenever route changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  // Helper to keep internal links within the current active language prefix
  const localePath = (path: string): string => {
    if (!path) return isEn ? "/en" : "/";
    if (
      path.startsWith("http") ||
      path.startsWith("tel:") ||
      path.startsWith("mailto:") ||
      path.startsWith("#")
    ) {
      return path;
    }

    const normalized = path.startsWith("/") ? path : `/${path}`;

    if (isEn) {
      if (normalized === "/") return "/en";
      if (normalized === "/en" || normalized.startsWith("/en/")) return normalized;
      if (normalized === "/ar") return "/en";
      if (normalized.startsWith("/ar/")) return `/en${normalized.replace(/^\/ar/, "")}`;
      return `/en${normalized}`;
    } else {
      if (normalized === "/en") return "/";
      if (normalized.startsWith("/en/")) return normalized.replace(/^\/en/, "");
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
