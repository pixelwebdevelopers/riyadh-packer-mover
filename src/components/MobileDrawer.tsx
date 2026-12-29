"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  Phone,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Home,
  Truck,
  MapPin,
  ClipboardList,
  Info,
  Mail,
  ShieldCheck,
  Clock,
  Package,
  Hammer,
  Building,
  Briefcase,
  Crown,
  UtensilsCrossed,
  Zap,
  ClipboardCheck,
  Wind,
  Navigation,
  Calculator,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { lang, dir, localePath } = useLanguage();
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const pathname = usePathname() || "";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const isActive = (href: string) => {
    const clean = pathname.replace(/^\/ar/, "") || "/";
    if (href === "/") {
      return clean === "/";
    }
    return clean === href || clean.startsWith(`${href}/`);
  };

  if (!isOpen) return null;

  const SubIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const subServices = [
    {
      href: "/services/residential-moving",
      icon: Building,
      title: { en: "Apartment Moving", ar: "نقل عفش الشقق بالرياض" },
    },
    {
      href: "/services/furniture-assembly",
      icon: Hammer,
      title: { en: "Furniture Dismantle & Assembly", ar: "فك وتركيب أثاث ومطابخ" },
    },
    {
      href: "/house-shifting-riyadh",
      icon: Home,
      title: { en: "House Shifting in Riyadh", ar: "نقل عفش منازل بالرياض" },
    },
    {
      href: "/villa-moving-riyadh",
      icon: Crown,
      title: { en: "Villa Moving in Riyadh", ar: "نقل عفش فلل وقصور بالرياض" },
    },
    {
      href: "/compound-moving-riyadh",
      icon: ShieldCheck,
      title: { en: "Compound & Expat Relocation", ar: "نقل عفش الكمباوندات والأجانب" },
    },
    {
      href: "/ikea-kitchen-assembly-riyadh",
      icon: UtensilsCrossed,
      title: { en: "IKEA & Kitchen Assembly", ar: "فك وتركيب مطابخ ايكيا" },
    },
    {
      href: "/same-day-movers-riyadh",
      icon: Zap,
      title: { en: "24/7 Urgent & Same-Day", ar: "نقل عفش فوري 24 ساعة" },
    },
    {
      href: "/moving-cost-calculator-riyadh",
      icon: Calculator,
      title: { en: "Moving Cost Calculator", ar: "حاسبة تكلفة النقل 2027" },
    },
    {
      href: "/moving-checklist-riyadh",
      icon: ClipboardCheck,
      title: { en: "Truck-Ban Hours & Checklist", ar: "أوقات منع الشاحنات وقائمة الفحص" },
    },
    {
      href: "/services/packing-services",
      icon: Package,
      title: { en: "Protective Packing & Boxes", ar: "التغليف الاحترافي والكراتين" },
    },
    {
      href: "/services/commercial-office-relocation",
      icon: Briefcase,
      title: { en: "Corporate Office Relocation", ar: "نقل الشركات والمكاتب" },
    },
    {
      href: "/services/ac-installation-removal",
      icon: Wind,
      title: { en: "Split AC Servicing & Installation", ar: "فك وتركيب مكيفات سبليت" },
    },
    {
      href: "/services/intercity-moving",
      icon: Navigation,
      title: { en: "Intercity Relocation (KSA)", ar: "نقل عفش بين مدن المملكة" },
    },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Blurred Backdrop */}
      <div
        className="fixed inset-0 bg-[#001D33]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 bottom-0 ${
          dir === "rtl" ? "right-0" : "left-0"
        } w-[85%] max-w-sm bg-white shadow-2xl flex flex-col justify-between z-10 transition-transform duration-300 overflow-hidden`}
      >
        {/* Top Header with Logo & Close Button */}
        <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
          <Link href={localePath("/")} onClick={onClose} className="w-[170px] h-[46px] relative block">
            <Image
              src="/images/logo.png"
              alt="Riyadh Packers Movers"
              fill
              sizes="180px"
              className="object-contain object-left"
            />
          </Link>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certified Badge Strip */}
        <div className="bg-[#002B49] text-white px-4 py-2 flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
          <span>
            {lang === "ar"
              ? "خدمة نقل عفش معتمدة بالرياض 24/7"
              : "Certified 24/7 Riyadh Relocation Service"}
          </span>
        </div>

        {/* Scrollable Navigation Body */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5 text-slate-800">
          
          {/* 1. Home */}
          <Link
            href={localePath("/")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Home className={`w-4 h-4 ${isActive("/") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "الرئيسية" : "Home"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* Pricing Guide Link */}
          <Link
            href={localePath("/prices")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/prices")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
                isActive("/prices") ? "bg-[#F5A623] text-[#002B49]" : "bg-slate-200 text-slate-700"
              }`}>
                $
              </span>
              <span>{lang === "ar" ? "جدول الأسعار الرسمي" : "Official Price Guide"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/prices") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* 2. Services with Accordion Submenu */}
          <div className={`rounded-xl border overflow-hidden ${
            isActive("/services")
              ? "border-amber-300 bg-amber-50/30"
              : "border-slate-100 bg-slate-50/50"
          }`}>
            <div className="flex items-center justify-between p-3 font-bold text-sm text-slate-900">
              <Link
                href={localePath("/services")}
                onClick={onClose}
                className={`flex items-center gap-2.5 flex-1 ${
                  isActive("/services") ? "text-[#002B49] font-black" : "hover:text-[#002B49]"
                }`}
              >
                <Package className="w-4 h-4 text-[#F5A623]" />
                <span>{lang === "ar" ? "خدماتنا" : "Services"}</span>
              </Link>
              <button
                type="button"
                onClick={() => setServicesExpanded(!servicesExpanded)}
                className="p-1 rounded-lg hover:bg-slate-200/70 text-slate-500 transition-colors"
                aria-label="Toggle sub-services"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesExpanded ? "rotate-180 text-[#002B49]" : ""
                  }`}
                />
              </button>
            </div>

            {servicesExpanded && (
              <div className="px-3 pb-2 pt-0.5 space-y-1 border-t border-slate-100 bg-white">
                {subServices.map((sub, sIdx) => {
                  const Icon = sub.icon;
                  const isSubActive = isActive(sub.href);
                  return (
                    <Link
                      key={sIdx}
                      href={localePath(sub.href)}
                      onClick={onClose}
                      className={`flex items-center gap-2.5 p-2 rounded-lg text-xs font-bold transition-colors ${
                        isSubActive
                          ? "bg-amber-50 text-[#002B49] font-black"
                          : "text-slate-700 hover:text-[#002B49] hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0" />
                      <span>{sub.title[lang]}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Fleet */}
          <Link
            href={localePath("/fleet")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/fleet")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Truck className={`w-4 h-4 ${isActive("/fleet") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "أسطول النقل والدينا" : "Moving Fleet"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/fleet") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* 4. Riyadh Districts Hub */}
          <Link
            href={localePath("/areas")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/areas")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <MapPin className={`w-4 h-4 ${isActive("/areas") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "أحياء الرياض المشمولة" : "Riyadh Districts"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/areas") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* Intercity Routes */}
          <Link
            href={localePath("/routes")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/routes")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Navigation className={`w-4 h-4 ${isActive("/routes") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "النقل بين مدن المملكة" : "Intercity Routes (KSA)"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/routes") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* 5. Process / How it works */}
          <Link
            href={localePath("/process")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/process")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <ClipboardList className={`w-4 h-4 ${isActive("/process") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "طريقة العمل" : "How It Works"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/process") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* 6. About Us */}
          <Link
            href={localePath("/about")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/about")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Info className={`w-4 h-4 ${isActive("/about") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "من نحن" : "About Us"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/about") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

          {/* 7. Contact Us */}
          <Link
            href={localePath("/contact")}
            onClick={onClose}
            className={`flex items-center justify-between p-3 rounded-xl font-bold text-sm transition-colors border ${
              isActive("/contact")
                ? "bg-amber-50/80 text-[#002B49] border-amber-300 font-black"
                : "hover:bg-slate-50 text-slate-900 border-transparent hover:border-slate-200"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Mail className={`w-4 h-4 ${isActive("/contact") ? "text-[#F5A623]" : "text-[#002B49]"}`} />
              <span>{lang === "ar" ? "اتصل بنا" : "Contact Us"}</span>
            </span>
            <SubIcon className={`w-4 h-4 ${isActive("/contact") ? "text-[#F5A623]" : "text-slate-400"}`} />
          </Link>

        </nav>

        {/* Clean Bottom Call Desk Card */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="bg-[#002B49] text-white p-3.5 rounded-2xl shadow-md text-center space-y-2">
            <p className="text-[11px] font-bold text-[#F5A623] uppercase tracking-wider">
              {lang === "ar" ? "طوارئ وحجوزات النقل المباشرة" : "24/7 Immediate Dispatch"}
            </p>
            <a
              href={`tel:+${phoneRaw}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow transition-all active:scale-95"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{phoneFormatted}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
