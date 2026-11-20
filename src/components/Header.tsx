"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, MessageCircle, Clock, MapPin, Globe, Menu, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { lang, toggleLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Information Strip (Matches Mockup Exactly) */}
      <div className="bg-[#002B49] text-white border-b border-blue-900/40 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-7">
            <a
              href={`tel:+${phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-brand-accent transition-colors font-bold text-white tracking-wide"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 text-brand-accent" />
              <span>{phoneFormatted}</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-brand-accent" />
              <span>{lang === "ar" ? "متاحون 24/7 على مدار الساعة" : "Operating 24/7 - Round the Clock Service"}</span>
            </div>

            <div className="hidden md:flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-brand-accent" />
              <span>{lang === "ar" ? "الرياض، المملكة العربية السعودية (تغطية لكافة الأحياء)" : "Riyadh, Saudi Arabia (Full City-Wide Coverage)"}</span>
            </div>
          </div>

          {/* Language Switcher Pill */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 hover:bg-slate-800 text-white font-bold transition-all border border-slate-700/80 text-xs"
              aria-label="Switch language"
              title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-brand-accent" />
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "glass-header shadow-custom-md py-2.5"
            : "bg-white border-b border-slate-200 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Official Logo */}
          <a href="#top" className="flex items-center" aria-label="Riyadh Packers Movers">
            <div className="w-[190px] sm:w-[240px] md:w-[260px] h-[52px] sm:h-[60px] relative">
              <Image
                src="/images/logo.png"
                alt="Riyadh Packers Movers"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </a>

          {/* Desktop Navigation Links (Exact Match to Mockup) */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-bold text-slate-800">
            <a href="#services" className="hover:text-brand-accent transition-colors flex items-center gap-1">
              <span>{lang === "ar" ? "خدماتنا" : "Services"}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a href="#fleet" className="hover:text-brand-accent transition-colors">
              {lang === "ar" ? "أسطول النقل" : "Fleet"}
            </a>
            <a href="#districts" className="hover:text-brand-accent transition-colors">
              {lang === "ar" ? "أحياء الرياض" : "Riyadh Districts"}
            </a>
            <a href="#calculator" className="hover:text-brand-accent transition-colors">
              {lang === "ar" ? "حاسبة التكلفة" : "Cost Estimator"}
            </a>
            <a href="#process" className="hover:text-brand-accent transition-colors">
              {lang === "ar" ? "طريقة العمل" : "How It Works"}
            </a>
            <a href="#faq" className="hover:text-brand-accent transition-colors">
              {lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}
            </a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">
              {lang === "ar" ? "اتصل بنا" : "Contact Us"}
            </a>
          </nav>

          {/* Right Header CTAs (WhatsApp Green Pill + Phone Navy Pill) */}
          <div className="flex items-center gap-3">
            {/* Green WhatsApp Pill */}
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أرغب بالحصول على تسعيرة لنقل العفش في الرياض."
                  : "Hello, I would like to get a moving quote in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>

            {/* Navy Phone Pill */}
            <a
              href={`tel:+${phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 bg-[#002B49] hover:bg-[#001D33] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5"
              dir="ltr"
            >
              <Phone className="w-4 h-4 text-brand-accent" />
              <span>{phoneFormatted}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={onOpenMobileMenu}
              className="xl:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-brand-primary transition-colors border border-slate-200"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
