"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
  Package,
  Wrench,
  Building2,
  Wind,
  Navigation,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { lang, dir } = useLanguage();
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  if (!isOpen) return null;

  const SubIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const subServices = [
    {
      href: "/services/residential-moving",
      icon: Home,
      title: { en: "Villa & Apartment Moving", ar: "نقل عفش الشقق والفلل" },
    },
    {
      href: "/services/furniture-assembly",
      icon: Wrench,
      title: { en: "Furniture Dismantle & Assembly", ar: "فك وتركيب أثاث ومطابخ" },
    },
    {
      href: "/services/packing-services",
      icon: Package,
      title: { en: "Protective Packing & Boxes", ar: "التغليف الاحترافي والكراتين" },
    },
    {
      href: "/services/commercial-office-relocation",
      icon: Building2,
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
          <Link href="/" onClick={onClose} className="w-[170px] h-[46px] relative block">
            <Image
              src="/images/logo.png"
              alt="Riyadh Packers Movers"
              fill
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
            href="/"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 font-bold text-sm text-slate-900 border border-transparent hover:border-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Home className="w-4 h-4 text-[#002B49]" />
              <span>{lang === "ar" ? "الرئيسية" : "Home"}</span>
            </span>
            <SubIcon className="w-4 h-4 text-slate-400" />
          </Link>

          {/* 2. Services with Accordion Submenu */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/50 overflow-hidden">
            <div className="flex items-center justify-between p-3 font-bold text-sm text-slate-900">
              <Link
                href="/services"
                onClick={onClose}
                className="flex items-center gap-2.5 flex-1 hover:text-[#002B49]"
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
                  return (
                    <Link
                      key={sIdx}
                      href={sub.href}
                      onClick={onClose}
                      className="flex items-center gap-2.5 p-2 rounded-lg text-xs font-bold text-slate-700 hover:text-[#002B49] hover:bg-slate-50 transition-colors"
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
            href="/fleet"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 font-bold text-sm text-slate-900 border border-transparent hover:border-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#002B49]" />
              <span>{lang === "ar" ? "أسطول النقل والدينا" : "Moving Fleet"}</span>
            </span>
            <SubIcon className="w-4 h-4 text-slate-400" />
          </Link>

          {/* 4. Riyadh Districts */}
          <Link
            href="/riyadh-districts"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 font-bold text-sm text-slate-900 border border-transparent hover:border-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#002B49]" />
              <span>{lang === "ar" ? "أحياء الرياض المشمولة" : "Riyadh Districts"}</span>
            </span>
            <SubIcon className="w-4 h-4 text-slate-400" />
          </Link>

          {/* 5. Process / How it works */}
          <Link
            href="/process"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 font-bold text-sm text-slate-900 border border-transparent hover:border-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <ClipboardList className="w-4 h-4 text-[#002B49]" />
              <span>{lang === "ar" ? "طريقة العمل" : "How It Works"}</span>
            </span>
            <SubIcon className="w-4 h-4 text-slate-400" />
          </Link>

          {/* 6. About Us */}
          <Link
            href="/about"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 font-bold text-sm text-slate-900 border border-transparent hover:border-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Info className="w-4 h-4 text-[#002B49]" />
              <span>{lang === "ar" ? "من نحن" : "About Us"}</span>
            </span>
            <SubIcon className="w-4 h-4 text-slate-400" />
          </Link>

          {/* 7. Contact Us */}
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 font-bold text-sm text-slate-900 border border-transparent hover:border-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#002B49]" />
              <span>{lang === "ar" ? "اتصل بنا" : "Contact Us"}</span>
            </span>
            <SubIcon className="w-4 h-4 text-slate-400" />
          </Link>

        </nav>

        {/* Clean Bottom Call Desk Card (No Duplicate WhatsApp or Lang Button) */}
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
