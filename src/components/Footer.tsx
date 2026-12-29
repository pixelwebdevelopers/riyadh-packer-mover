"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUp, MapPin, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const Footer: React.FC = () => {
  const { lang, t, localePath } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#001424] text-slate-200 pt-16 pb-28 lg:pb-14 border-t-4 border-[#F5A623] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 pb-14 border-b border-blue-900/40">
          
          {/* Column 1: Brand & Logo (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={localePath("/")} className="inline-block">
              <div className="w-[240px] sm:w-[260px] h-[58px] sm:h-[64px] relative bg-white p-2.5 rounded-2xl shadow-lg border border-slate-200">
                <Image
                  src="/images/logo.png"
                  alt="Riyadh Packers Movers"
                  fill
                  sizes="260px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal pt-1">
              {t.footer.aboutText}
            </p>

            {/* Quick Action Pills */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-[#002B49] text-white transition-all border border-slate-700 hover:border-[#F5A623] text-sm font-bold"
                aria-label="Call Riyadh Movers"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span dir="ltr">0530328860</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-white transition-all border border-[#25D366]/40 hover:border-[#25D366] text-sm font-bold"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
              <span>{t.footer.quickLinks}</span>
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              <li>
                <Link href={localePath("/")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {lang === "ar" ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/house-shifting-riyadh")} className="text-[#F5A623] hover:underline transition-colors font-bold">
                  {lang === "ar" ? "نقل عفش منازل بالرياض" : "House Shifting Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/prices")} className="text-[#F5A623] hover:underline transition-colors font-bold">
                  {lang === "ar" ? "جدول الأسعار" : "Pricing Guide"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href={localePath("/fleet")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {t.nav.fleet}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {lang === "ar" ? "أحياء الرياض" : "Riyadh Districts"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/routes")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {lang === "ar" ? "النقل بين المدن" : "Intercity Routes"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/moving-checklist-riyadh")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {lang === "ar" ? "أوقات المنع ونصائح النقل" : "Moving Checklist & Truck Ban"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/about")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {lang === "ar" ? "من نحن" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/contact")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={localePath("/terms")} className="text-slate-300 hover:text-[#F5A623] transition-colors font-medium">
                  {lang === "ar" ? "الشروط والأحكام" : "Terms & Conditions"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
              <span>{t.footer.servicesTitle}</span>
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-300">
              <li>
                <Link href={localePath("/house-shifting-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش منازل بالرياض" : "House Shifting in Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/villa-moving-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش فلل بالرياض" : "Villa Moving in Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/compound-moving-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش للكمباوندات والأجانب" : "Compound & Expat Relocation"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/ikea-kitchen-assembly-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "فك وتركيب مطابخ ايكيا" : "IKEA & Kitchen Assembly"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/same-day-movers-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش فوري 24 ساعة" : "24/7 Same-Day Movers"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/moving-cost-calculator-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "حاسبة تكلفة النقل 2027" : "Moving Cost Calculator"}
                </Link>
              </li>
              {lang === "ar" && (
                <>
                  <li>
                    <Link href="/dyna-naql-afsh-riyadh" className="hover:text-[#F5A623] transition-colors font-medium block">
                      دينا نقل عفش بالرياض
                    </Link>
                  </li>
                  <li>
                    <Link href="/naql-athath-riyadh" className="hover:text-[#F5A623] transition-colors font-medium block">
                      شركة نقل اثاث بالرياض
                    </Link>
                  </li>
                  <li>
                    <Link href="/areas/north-riyadh" className="hover:text-[#F5A623] transition-colors font-medium block">
                      نقل عفش شمال الرياض
                    </Link>
                  </li>
                  <li>
                    <Link href="/areas/east-riyadh" className="hover:text-[#F5A623] transition-colors font-medium block">
                      نقل عفش شرق الرياض
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link href={localePath("/storage-riyadh")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "تخزين اثاث بالرياض" : "Furniture & Self Storage"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/residential-moving")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش شقق بالرياض" : "Apartment Moving in Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/furniture-assembly")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "فك وتركيب غرف نوم وايكيا ومطابخ" : "Furniture Assembly & Carpenters"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/packing-services")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "تغليف كرتوني وفقاعي أصلي" : "Heavy-Duty Multi-Layer Packaging"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/commercial-office-relocation")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل مكاتب وشركات ومؤسسات" : "Office & Corporate Relocation"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/ac-installation-removal")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "فك وتركيب مكيفات سبليت" : "Split AC Servicing & Installation"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/intercity-moving")} className="hover:text-[#F5A623] transition-colors font-medium block">
                  {lang === "ar" ? "نقل من الرياض إلى كافة المدن" : "Intercity Moving (Riyadh to KSA)"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Coverage (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
              <span>{t.footer.contactInfo}</span>
            </h3>
            
            <div className="space-y-3 text-sm sm:text-base text-slate-300">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  {lang === "ar" ? "الهاتف المباشر:" : "Direct Phone Desk:"}
                </p>
                <a
                  href={`tel:+${phoneRaw}`}
                  className="text-lg sm:text-xl font-black text-white hover:text-[#F5A623] transition-colors inline-flex items-center gap-2.5"
                >
                  <Phone className="w-5 h-5 text-[#F5A623] flex-shrink-0" />
                  <span dir="ltr">{phoneFormatted}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  {lang === "ar" ? "حجوزات الواتساب:" : "WhatsApp Booking:"}
                </p>
                <a
                  href={`https://wa.me/${phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-bold text-slate-200 hover:text-[#25D366] transition-colors inline-flex items-center gap-2.5"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366] flex-shrink-0" />
                  <span dir="ltr">{phoneFormatted}</span>
                </a>
              </div>

              <div className="pt-1 flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-snug">
                  {lang === "ar"
                    ? "الرياض، المملكة العربية السعودية (تغطية شاملة لكافة الأحياء والمحافظات)"
                    : "Riyadh, Saudi Arabia (Full City-Wide & Governorate Coverage)"}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs sm:text-sm text-emerald-300 font-bold">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{lang === "ar" ? "متاحون على مدار 24 ساعة طوال أيام الأسبوع" : "Operating 24/7 Round the Clock"}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Legal Links & Developer Credit */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5 text-sm text-slate-300">
          <div className="text-center md:text-start space-y-2">
            <p className="font-medium">{t.footer.allRightsReserved}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs text-slate-400">
              <Link href={localePath("/terms")} className="hover:text-[#F5A623] transition-colors">
                {lang === "ar" ? "الشروط والأحكام" : "Terms & Conditions"}
              </Link>
              <span>•</span>
              <Link href={localePath("/privacy")} className="hover:text-[#F5A623] transition-colors">
                {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
              <span>•</span>
              <Link href={localePath("/refund-policy")} className="hover:text-[#F5A623] transition-colors">
                {lang === "ar" ? "سياسة الاسترداد" : "Refund Policy"}
              </Link>
              <span>•</span>
              <Link href={localePath("/cookie-policy")} className="hover:text-[#F5A623] transition-colors">
                {lang === "ar" ? "سياسة الكوكيز" : "Cookie Policy"}
              </Link>
            </div>
          </div>

          {/* Crunchbase Profile & Developer Credit */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.crunchbase.com/organization/riyadh-mover-packer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={lang === "ar" ? "ملف الشركة على Crunchbase" : "Crunchbase Organization Profile"}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/70 hover:bg-[#0288D1]/20 border border-slate-700/80 hover:border-[#0288D1] text-slate-200 hover:text-white transition-all text-xs font-bold"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              >
                <rect width="24" height="24" rx="5" fill="#0288D1" />
                <text
                  x="12"
                  y="16.2"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11.5"
                  fontWeight="900"
                  fontFamily="Arial, sans-serif"
                >
                  cb
                </text>
              </svg>
              <span>Crunchbase</span>
            </a>

            <div className="flex items-center gap-2 text-sm text-slate-300 text-center font-medium bg-slate-900/60 px-4 py-2 rounded-xl border border-slate-800">
              <span>{lang === "ar" ? "تصميم وتطوير بواسطة:" : "Developed by"}</span>
              <a
                href="https://pixelwebdevelopers.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5A623] hover:text-[#ffbe4d] font-black text-sm transition-colors underline-offset-4 hover:underline"
              >
                Pixel Web Developers
              </a>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white transition-colors border border-slate-700/80 text-sm font-bold"
          >
            <span>{lang === "ar" ? "العودة للأعلى" : "Back to Top"}</span>
            <ArrowUp className="w-4 h-4 text-[#F5A623]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
