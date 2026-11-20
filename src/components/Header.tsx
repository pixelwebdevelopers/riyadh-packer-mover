"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, MessageCircle, Clock, MapPin, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { lang, toggleLang, t, dir } = useLanguage();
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
      {/* Top Information Strip (Asphalt Arabia Style) */}
      <div className="bg-surface-dark text-slate-200 border-b border-slate-800 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={`tel:+${phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-brand-accent transition-colors font-medium text-slate-100"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 text-brand-accent" />
              <span>{phoneFormatted}</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-brand-accent" />
              <span>{t.topBar.hoursText}</span>
            </div>

            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-brand-accent" />
              <span>{t.topBar.locationText}</span>
            </div>
          </div>

          {/* Language Switcher Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all border border-slate-700 hover:border-brand-accent"
              aria-label="Toggle language"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-accent" />
              <span>{t.topBar.langName}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "glass-header shadow-custom-md py-3"
            : "bg-white border-b border-borderUi-subtle py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2" aria-label="Riyadh Movers Packers">
            <div className="w-[200px] sm:w-[240px] h-[50px] relative">
              <Image
                src="/images/logo.svg"
                alt="شركة نقل عفش بالرياض - Riyadh Movers & Packers"
                fill
                priority
                className="object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-textUi-main">
            <a href="#services" className="hover:text-brand-primary transition-colors">
              {t.nav.services}
            </a>
            <a href="#fleet" className="hover:text-brand-primary transition-colors">
              {t.nav.fleet}
            </a>
            <a href="#districts" className="hover:text-brand-primary transition-colors">
              {t.nav.districts}
            </a>
            <a href="#calculator" className="hover:text-brand-primary transition-colors">
              {t.nav.calculator}
            </a>
            <a href="#process" className="hover:text-brand-primary transition-colors">
              {t.nav.process}
            </a>
            <a href="#faq" className="hover:text-brand-primary transition-colors">
              {t.nav.faq}
            </a>
            <a href="#contact" className="hover:text-brand-primary transition-colors">
              {t.nav.contact}
            </a>
          </nav>

          {/* Right Header CTAs & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أرغب بالحصول على تسعيرة لنقل العفش في الرياض."
                  : "Hello, I would like to get a moving quote in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-action-whatsapp hover:bg-action-whatsapp-hover text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.mobileBar.whatsapp}</span>
            </a>

            <a
              href="#calculator"
              className="hidden md:inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <span>{t.nav.quoteBtn}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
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
