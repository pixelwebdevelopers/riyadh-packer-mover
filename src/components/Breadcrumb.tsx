"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ChevronLeft, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export interface BreadcrumbItem {
  name: { en: string; ar: string };
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  const { lang, dir, localePath } = useLanguage();
  const pathname = usePathname() || "/";

  const homeUrl = lang === "en" ? `${SITE_CONFIG.baseUrl}/en` : SITE_CONFIG.baseUrl;
  const currentUrl = `${SITE_CONFIG.baseUrl}${pathname === "/" ? "" : pathname}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "ar" ? "الرئيسية" : "Home",
        item: homeUrl,
      },
      ...items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        const itemHref = item.href ? localePath(item.href) : "";
        const itemUrl =
          isLast || !item.href
            ? currentUrl
            : `${SITE_CONFIG.baseUrl}${itemHref === "/" ? "" : itemHref}`;
        return {
          "@type": "ListItem",
          position: idx + 2,
          name: item.name[lang],
          item: itemUrl,
        };
      }),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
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
    </>
  );
};
