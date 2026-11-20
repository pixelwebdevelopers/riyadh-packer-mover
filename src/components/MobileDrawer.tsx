"use client";

import React from "react";
import Image from "next/image";
import { X, Phone, MessageCircle, Globe, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { lang, toggleLang, t, dir } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 bottom-0 ${
          dir === "rtl" ? "right-0" : "left-0"
        } w-5/6 max-w-sm bg-white shadow-2xl flex flex-col justify-between z-10 transition-transform duration-300`}
      >
        {/* Top Header */}
        <div className="p-4 border-b border-borderUi-subtle flex items-center justify-between">
          <div className="w-[180px] h-[40px] relative">
            <Image
              src="/images/logo.svg"
              alt="نقل عفش بالرياض"
              fill
              className="object-contain"
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links Navigation */}
        <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1">
          <a
            href="#services"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.services}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>
          <a
            href="#fleet"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.fleet}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>
          <a
            href="#districts"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.districts}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>
          <a
            href="#calculator"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.calculator}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>
          <a
            href="#process"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.process}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>
          <a
            href="#faq"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.faq}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>
          <a
            href="#contact"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 font-semibold text-textUi-main border-b border-slate-100"
          >
            <span>{t.nav.contact}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </a>

          {/* Language Switcher inside Drawer */}
          <div className="pt-4">
            <button
              onClick={() => {
                toggleLang();
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
            >
              <Globe className="w-4 h-4 text-brand-primary" />
              <span>{t.topBar.langName}</span>
            </button>
          </div>
        </div>

        {/* Drawer Bottom Actions */}
        <div className="p-4 border-t border-borderUi-subtle bg-slate-50 space-y-2">
          <p className="text-xs text-textUi-muted text-center">
            {lang === "ar" ? "خدمة العملاء والحجز الفوري بالرياض:" : "Direct Riyadh Dispatch Service:"}
          </p>
          <a
            href={`tel:+${phoneRaw}`}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-action-call text-white font-bold text-sm shadow transition-colors"
            dir="ltr"
          >
            <Phone className="w-4 h-4" />
            <span>{phoneFormatted}</span>
          </a>
          <a
            href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
              lang === "ar"
                ? "السلام عليكم، أرغب بحجز دينا نقل عفش في الرياض."
                : "Hello, I want to book a moving Dyna truck in Riyadh."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-action-whatsapp text-white font-bold text-sm shadow transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.mobileBar.whatsapp}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
