"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface BreadcrumbItem {
  name: { en: string; ar: string };
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  const { lang, dir, localePath } = useLanguage();

  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 sm:px-6 bg-slate-900/60 border-b border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto flex items-center flex-wrap gap-2 text-slate-300">
        <Link
          href={localePath("/")}
          className="flex items-center gap-1.5 hover:text-[#F5A623] transition-colors font-semibold"
        >
          <Home className="w-3.5 h-3.5 text-[#F5A623]" />
          <span>{lang === "ar" ? "الرئيسية" : "Home"}</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const Separator = dir === "rtl" ? ChevronLeft : ChevronRight;

          return (
            <React.Fragment key={index}>
              <Separator className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
              {isLast || !item.href ? (
                <span className="font-bold text-[#F5A623] truncate max-w-[200px] sm:max-w-none">
                  {item.name[lang]}
                </span>
              ) : (
                <Link
                  href={localePath(item.href)}
                  className="hover:text-[#F5A623] transition-colors font-medium truncate max-w-[150px] sm:max-w-none"
                >
                  {item.name[lang]}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
