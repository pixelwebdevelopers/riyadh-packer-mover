"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Clock,
  MapPin,
  Globe,
  Menu,
  ChevronDown,
  Home,
  Crown,
  UtensilsCrossed,
  Zap,
  ClipboardCheck,
  Building,
  Hammer,
  Package,
  Briefcase,
  Wind,
  Navigation,
  ShieldCheck,
  Calculator,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { lang, switchLanguageUrl, localePath } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname() || "";

  const isActive = (href: string) => {
    const clean = pathname.replace(/^\/en/, "") || "/";
    if (href === "/") {
      return clean === "/";
    }
    return clean === href || clean.startsWith(`${href}/`);
  };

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
      {/* Top Information Strip (Desktop Only to Match Mobile Mockup) */}
      <div className="hidden md:block bg-[#002B49] text-white border-b border-blue-900/40 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-7">
            <a
              href={`tel:+${phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-[#F5A623] transition-colors font-bold text-white tracking-wide"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{phoneFormatted}</span>
            </a>

            <div className="flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "متاحون 24/7 على مدار الساعة" : "Operating 24/7 - Round the Clock Service"}</span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "الرياض، المملكة العربية السعودية (تغطية لكافة الأحياء)" : "Riyadh, Saudi Arabia (Full City-Wide Coverage)"}</span>
            </div>
          </div>

          {/* Language Switcher Pill - Crawlable Link Preserving Page URL */}
          <div className="flex items-center gap-3">
            <Link
              href={switchLanguageUrl}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 hover:bg-slate-800 text-white font-bold transition-all border border-slate-700/80 text-xs"
              aria-label="Switch language"
              title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Exact Match to Mobile & Desktop Mockups) */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "glass-header shadow-custom-md py-2 sm:py-2.5"
            : "bg-white border-b border-slate-200 py-2.5 sm:py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between">
          
          {/* Logo with Optional Vertical Divider on Mobile */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={localePath("/")} className="flex items-center" aria-label="Riyadh Packers Movers">
              <div className="w-[160px] xs:w-[185px] sm:w-[240px] md:w-[260px] h-[46px] sm:h-[58px] relative">
                <Image
                  src="/images/logo.png"
                  alt="Riyadh Packers Movers"
                  fill
                  priority
                  sizes="(max-width: 639px) 185px, 260px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            {/* Divider visible on tablet matching mockup */}
            <div className="hidden md:block xl:hidden h-8 w-[1.5px] bg-slate-200 ms-1" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-bold text-slate-800">
            <Link
              href={localePath("/")}
              className={`transition-colors ${
                isActive("/") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "الرئيسية" : "Home"}
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <Link
                href={localePath("/services")}
                className={`transition-colors flex items-center gap-1 py-2 ${
                  isActive("/services") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
                }`}
              >
                <span>{lang === "ar" ? "خدماتنا" : "Services"}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform" />
              </Link>

              {/* Mega Dropdown Menu */}
              <div className="absolute top-full start-0 w-[620px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="grid grid-cols-2 gap-1.5">
                  <Link
                    href={localePath("/house-shifting-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#002B49] text-[#F5A623] flex items-center justify-center flex-shrink-0 transition-colors">
                      <Home className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل عفش منازل بالرياض" : "House Shifting in Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "دليل وأسعار نقل المنازل 2027" : "Complete Home & Villa Guide"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/villa-moving-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#002B49] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <Crown className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل عفش فلل وقصور بالرياض" : "Villa Moving in Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "شاحنات جامبو وحماية الرخام والمجالس" : "Luxury Villa & Compound Relocation"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/compound-moving-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل عفش الكمباوندات والأجانب" : "Compound & Expat Relocation"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "تصاريح دخول ومشرف ثنائي اللغة" : "DQ, KAFD & Gate-Pass Ready"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/ikea-kitchen-assembly-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#002B49] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <UtensilsCrossed className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "فك وتركيب مطابخ ايكيا" : "IKEA & Kitchen Assembly"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "قص الرخام وتركيب PAX بالليزر" : "METOD, PAX & Marble Cut"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/same-day-movers-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل عفش فوري 24 ساعة" : "24/7 Urgent & Same-Day"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "وصول خلال 20–35 دقيقة" : "30-Min Standby Dispatch"}
                      </p>
                    </div>
                  </Link>
                  <Link
                    href={localePath("/moving-cost-calculator-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <Calculator className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "حاسبة تكلفة النقل 2027" : "Moving Cost Calculator"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "احسب السعر بالريال فوراً" : "Instant SAR Price Estimate"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/moving-checklist-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#002B49] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <ClipboardCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "أوقات منع الشاحنات وقائمة الفحص" : "Truck-Ban Hours & Checklist"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "دليل 2027 وتصاريح الدخول" : "2027 Schedule & Permit Guide"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/residential-moving")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#002B49] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#002B49] group-hover/item:text-[#F5A623] transition-colors">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل عفش الشقق بالرياض" : "Apartment Moving in Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "نقل الشقق والمنازل مع الفك والتركيب" : "Apartment Relocation & Carpentry"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/furniture-assembly")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#F5A623] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#F5A623] group-hover/item:text-[#002B49] transition-colors">
                      <Hammer className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "فك وتركيب الأثاث والمطابخ" : "Furniture Assembly & Carpenters"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "نجارون متخصصون في ايكيا" : "IKEA, Italian sets & handymen"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/packing-services")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover/item:bg-emerald-600 group-hover/item:text-white transition-colors">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "التغليف الاحترافي والكراتين" : "Protective Packing & Boxes"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "تغليف كرتوني وفقاعي أصلي" : "3-layer bubble & box packing"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/commercial-office-relocation")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 group-hover/item:bg-purple-600 group-hover/item:text-white transition-colors">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل الشركات والمكاتب" : "Corporate Office Relocation"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "نقل مقرات وسيرفرات وأرشيف" : "Workstations & IT infrastructure"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/ac-installation-removal")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center flex-shrink-0 group-hover/item:bg-cyan-600 group-hover/item:text-white transition-colors">
                      <Wind className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "فك وتركيب مكيفات سبليت" : "Split AC Installation & Removal"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "فني تكييف وحبس فريون" : "HVAC technicians & gas top-up"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/intercity-moving")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-blue-700 group-hover/item:text-white transition-colors">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 group-hover/item:text-[#002B49]">
                        {lang === "ar" ? "نقل عفش بين مدن المملكة" : "Intercity Relocation (KSA)"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "رحلات يومية إلى جدة والدمام" : "Riyadh to Jeddah, Dammam & more"}
                      </p>
                    </div>
                  </Link>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-100 text-center">
                  <Link
                    href={localePath("/services")}
                    className="text-xs font-black text-[#002B49] hover:text-[#F5A623] transition-colors"
                  >
                    {lang === "ar" ? "عرض كافة الخدمات بالتفصيل ←" : "View All Services Catalog →"}
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href={localePath("/prices")}
              className={`transition-colors ${
                isActive("/prices") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "الأسعار" : "Pricing"}
            </Link>
            <Link
              href={localePath("/fleet")}
              className={`transition-colors ${
                isActive("/fleet") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "أسطول النقل" : "Fleet"}
            </Link>
            <Link
              href={localePath("/areas")}
              className={`transition-colors ${
                isActive("/areas") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "أحياء الرياض" : "Riyadh Districts"}
            </Link>
            <Link
              href={localePath("/routes")}
              className={`transition-colors ${
                isActive("/routes") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "بين المدن" : "Routes"}
            </Link>
            <Link
              href={localePath("/about")}
              className={`transition-colors ${
                isActive("/about") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "من نحن" : "About Us"}
            </Link>
            <Link
              href={localePath("/contact")}
              className={`transition-colors ${
                isActive("/contact") ? "text-[#F5A623]" : "hover:text-[#F5A623]"
              }`}
            >
              {lang === "ar" ? "اتصل بنا" : "Contact Us"}
            </Link>
          </nav>

          {/* Right Header Controls (Exact Match to Mobile Mockup) */}
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3">
            {/* Quick Language Toggle Pill on Mobile/Tablet - Direct Crawlable Link */}
            <Link
              href={switchLanguageUrl}
              className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#002B49] font-black text-xs transition-all shadow-xs"
              aria-label="Toggle language"
              title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "en" ? "عربي" : "EN"}</span>
            </Link>

            {/* Green WhatsApp Pill Button (Desktop/Tablet only; hidden on mobile since fixed bottom bar handles mobile WhatsApp) */}
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أرغب بالحصول على تسعيرة لنقل العفش في الرياض."
                  : "Hello, I would like to get a moving quote in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 sm:gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>WhatsApp</span>
            </a>

            {/* Desktop Navy Phone Pill */}
            <a
              href={`tel:+${phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 bg-[#002B49] hover:bg-[#001D33] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5"
              dir="ltr"
            >
              <Phone className="w-4 h-4 text-[#F5A623]" />
              <span>{phoneFormatted}</span>
            </a>

            {/* Mobile Hamburger Menu Icon */}
            <button
              onClick={onOpenMobileMenu}
              className="xl:hidden p-1.5 rounded-xl text-[#002B49] hover:bg-slate-100 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-7 h-7 stroke-[2.2]" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
