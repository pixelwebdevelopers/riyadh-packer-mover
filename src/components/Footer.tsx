"use client";

import React from "react";
import Image from "next/image";
import { Phone, MessageCircle, ArrowUp, MapPin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-primary text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-brand-primary-light/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-brand-primary-light/20">
          
          {/* Column 1: Brand & Official Logo (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="w-[230px] h-[55px] relative bg-white p-2 rounded-xl shadow-md">
              <Image
                src="/images/logo.png"
                alt="Riyadh Packers Movers"
                fill
                className="object-contain object-left"
              />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2">
              {t.footer.aboutText}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="p-3 rounded-xl bg-slate-900/60 hover:bg-action-call text-white transition-colors border border-slate-700/60"
                aria-label="Call"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-brand-accent" />
              </a>
              <a
                href={`https://wa.me/${phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/60 hover:bg-action-whatsapp text-white transition-colors border border-slate-700/60"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-brand-accent">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-brand-accent transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-brand-accent transition-colors">
                  {t.nav.fleet}
                </a>
              </li>
              <li>
                <a href="#districts" className="hover:text-brand-accent transition-colors">
                  {t.nav.districts}
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-brand-accent transition-colors">
                  {t.nav.calculator}
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-brand-accent transition-colors">
                  {t.nav.process}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-brand-accent transition-colors">
                  {t.nav.faq}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-accent transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-brand-accent">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>{lang === "ar" ? "نقل عفش فلل وشقق بالرياض" : "Villa & Apartment Relocation"}</li>
              <li>{lang === "ar" ? "فك وتركيب غرف نوم وايكيا ومطابخ" : "Furniture Assembly & Carpenters"}</li>
              <li>{lang === "ar" ? "تغليف كرتوني وفقاعي أصلي متعدد الطبقات" : "Heavy-Duty Multi-Layer Packaging"}</li>
              <li>{lang === "ar" ? "فك وتركيب مكيفات سبليت" : "Split AC Servicing & Installation"}</li>
              <li>{lang === "ar" ? "دينا نقل عفش مقفلة ومجهزة بالكامل" : "Closed Moving Dyna Trucks"}</li>
              <li>{lang === "ar" ? "نقل من الرياض إلى جدة والدمام وكافة المدن" : "Intercity Moving (Riyadh to KSA)"}</li>
            </ul>
          </div>

          {/* Column 4: Contact & Coverage (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-brand-accent">
              {t.footer.contactInfo}
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <a href={`tel:+${phoneRaw}`} dir="ltr" className="hover:text-white font-bold">
                  {phoneFormatted}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>WhatsApp: {phoneFormatted}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-accent flex-shrink-0" />
                <span>{t.footer.ksaNote}</span>
              </p>
            </div>

            <div className="pt-2">
              <span className="inline-block px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-[11px] text-emerald-300 font-semibold">
                {lang === "ar" ? "خدمة مدار 24 ساعة طوال أيام الأسبوع" : "24/7 Round the Clock Service"}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.allRightsReserved}</p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-700/60"
          >
            <span>{lang === "ar" ? "العودة للأعلى" : "Back to Top"}</span>
            <ArrowUp className="w-3.5 h-3.5 text-brand-accent" />
          </button>
        </div>

      </div>
    </footer>
  );
};
