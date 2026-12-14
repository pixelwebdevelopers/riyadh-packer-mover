"use client";

import React from "react";
import { Phone, ShieldCheck, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb, BreadcrumbItem } from "@/components/Breadcrumb";
import { useLanguage } from "@/context/LanguageContext";

interface PageHeroProps {
  badge: { en: string; ar: string };
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  highlightWord?: { en: string; ar: string };
  breadcrumbItems?: BreadcrumbItem[];
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  subtitle,
  breadcrumbItems,
}) => {
  const { lang, dir } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  return (
    <div className="relative bg-[#002B49] text-white overflow-hidden pt-8 pb-14 sm:pb-20 border-b border-blue-950">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {breadcrumbItems && breadcrumbItems.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 relative z-10">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#F5A623] text-[#F5A623] text-xs font-bold bg-[#001D33]/60 mb-5">
          <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
          <span>{badge[lang]}</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
          {title[lang]}
        </h1>

        {/* Subtitle */}
        <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8 font-normal">
          {subtitle[lang]}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
          {/* Call Button */}
          <a
            href={`tel:+${phoneRaw}`}
            className="flex-1 min-w-[160px] flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black py-3.5 px-5 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95"
            dir="ltr"
          >
            <Phone className="w-4 h-4 fill-[#002B49]" />
            <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call Now: ${phoneFormatted}`}</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
              lang === "ar"
                ? `السلام عليكم، أرغب بحجز خدمة: ${title.ar}`
                : `Hello, I want to book: ${title.en}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[160px] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black py-3.5 px-5 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>{lang === "ar" ? "محادثة واتساب فورية" : "Chat on WhatsApp"}</span>
          </a>
        </div>

        {/* Small Arrival / Response Note */}
        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#F5A623]" />
            {lang === "ar" ? "وصول خلال 25-30 دقيقة بالرياض" : "25–30 Min Arrival in Riyadh"}
          </span>
          <span className="text-slate-500">•</span>
          <span className="text-emerald-400 font-bold">
            {lang === "ar" ? "متاحون 24/7" : "Active 24/7"}
          </span>
        </div>
      </div>

      {/* Subtle Bottom Curved Wave Accent */}
      <div
        className={`absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-10 ${
          dir === "rtl" ? "scale-x-[-1]" : ""
        }`}
      >
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-4 sm:h-6">
          <path d="M 0,0 C 300,35 900,35 1200,0 L 1200,40 L 0,40 Z" fill="#F8FAFC" />
        </svg>
      </div>
    </div>
  );
};
