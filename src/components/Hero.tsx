"use client";

import React from "react";
import Image from "next/image";
import { Phone, MessageCircle, ShieldCheck, Calculator, Star, Truck, Users, Package } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Hero: React.FC = () => {
  const { lang, t, dir } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  return (
    <section className="relative overflow-hidden w-full bg-[#002B49] text-white min-h-[640px] lg:min-h-[670px] flex items-center">
      {/* 1. Full Realistic Photo in the Background (Positioned on the Right) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-movers.jpg"
          alt="Riyadh Packers Movers - Loading Moving Truck in Riyadh"
          fill
          priority
          className="object-cover object-[78%_center] lg:object-[82%_center]"
        />
        {/* Subtle dark gradient on mobile for text legibility */}
        <div className="absolute inset-0 bg-[#002B49]/90 lg:hidden" />
      </div>

      {/* 2. Desktop SVG Wave Split with Golden Accent Ribbon (Exactly like Mockup) */}
      <div
        className={`hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10 ${
          dir === "rtl" ? "scale-x-[-1]" : ""
        }`}
      >
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          {/* Deep Navy Curved Backdrop */}
          <path
            d="M 0,0 L 790,0 C 740,180 670,330 730,480 C 775,600 730,710 640,800 L 0,800 Z"
            fill="#002B49"
          />
          {/* Vibrant Golden Swoop Ribbon Accent (Matches Logo) */}
          <path
            d="M 790,0 C 740,180 670,330 730,480 C 775,600 730,710 640,800 L 658,800 C 748,710 795,600 748,480 C 690,330 760,180 818,0 Z"
            fill="#F5A623"
          />
        </svg>
      </div>

      {/* 3. Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-12 lg:py-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column (Content over Navy Background) */}
          <div className="lg:col-span-7 xl:col-span-6 space-y-6 text-start">
            
            {/* Top Verified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F5A623] text-[#F5A623] text-xs font-semibold bg-[#002B49]/40 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
              <span>
                {lang === "ar"
                  ? "الخيار الأول والموثوق لنقل العفش في الرياض"
                  : "Riyadh's #1 Rated Moving & Relocation Specialists"}
              </span>
            </div>

            {/* Main SEO Headline (Exact Match to Mockup) */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[54px] font-black text-white tracking-tight leading-[1.12]">
              {lang === "ar" ? (
                <>
                  شركة نقل عفش <br />
                  <span className="text-[#F5A623]">بالرياض مع الفك والتركيب</span>
                </>
              ) : (
                <>
                  Professional Movers &amp;<br />
                  Packers <span className="text-[#F5A623]">in Riyadh</span>
                </>
              )}
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              {lang === "ar"
                ? "نقدم لك أفضل تجربة نقل أثاث آمنة وسريعة في مدينة الرياض مع نجارين متخصصين، تغليف حراري وفقاعي عالي الجودة، وضمان شامل ضد الخدش والكسر."
                : "Experience seamless, stress-free house and office relocation across Riyadh. Skilled carpenters, premium 3-layer bubble packaging, and 100% damage-free safety guarantee."}
            </p>

            {/* 4 Feature Columns with Vertical Separator Lines */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-slate-700/60 max-w-xl">
              {/* Feature 1 */}
              <div className="flex flex-col items-start gap-1.5 pe-2">
                <Users className="w-5 h-5 text-[#F5A623]" />
                <p className="text-xs font-bold text-white leading-tight">
                  {lang === "ar" ? "نجارون وفنيون محترفون" : <>Certified<br />Carpenters &amp; Crew</>}
                </p>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-start gap-1.5 px-2 border-s border-slate-700/60">
                <Package className="w-5 h-5 text-[#F5A623]" />
                <p className="text-xs font-bold text-white leading-tight">
                  {lang === "ar" ? "تغليف كرتوني وفقاعي أصلي" : <>Heavy-Duty<br />Bubble &amp; Box Packing</>}
                </p>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-start gap-1.5 px-2 border-s border-slate-700/60">
                <Truck className="w-5 h-5 text-[#F5A623]" />
                <p className="text-xs font-bold text-white leading-tight">
                  {lang === "ar" ? "دينا نقل مجهزة ومغلقة" : <>Weatherproof<br />Closed Dyna Trucks</>}
                </p>
              </div>

              {/* Feature 4 */}
              <div className="flex flex-col items-start gap-1.5 ps-2 border-s border-slate-700/60">
                <ShieldCheck className="w-5 h-5 text-[#F5A623]" />
                <p className="text-xs font-bold text-white leading-tight">
                  {lang === "ar" ? "ضمان سلامة الأثاث 100%" : <>100% Zero-Damage<br />Guarantee</>}
                </p>
              </div>
            </div>

            {/* 3 Action Buttons (Exact Match to Mockup) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Gold Call Button */}
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>
                  {lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call Now: ${phoneFormatted}`}
                </span>
              </a>

              {/* Green WhatsApp Button */}
              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أرغب بحجز دينا نقل عفش في الرياض والحصول على عرض سعر."
                    : "Hello, I want to book a moving Dyna in Riyadh and get a quote."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{lang === "ar" ? "محادثة واتساب فورية" : "Chat on WhatsApp"}</span>
              </a>

              {/* Dark Outlined Calculate Cost Button */}
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 bg-[#001D33]/80 hover:bg-[#001D33] text-white font-semibold px-4 sm:px-5 py-3.5 rounded-xl text-xs sm:text-sm border border-slate-700 transition-all"
              >
                <Calculator className="w-4 h-4 text-[#F5A623]" />
                <span>{lang === "ar" ? "احسب تكلفة النقل" : "Calculate Moving Cost"}</span>
              </a>
            </div>

            {/* Social Proof Rating */}
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-300">
              <div className="flex text-[#F5A623]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F5A623]" />
                ))}
              </div>
              <span className="font-extrabold text-white text-sm">4.9 / 5</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-300 font-medium">
                {lang === "ar" ? "أكثر من 850 تقييم معتمد من عملاء الرياض" : "Over 850 verified reviews across Riyadh"}
              </span>
            </div>

          </div>

          {/* Right Column Spacer for Desktop */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 h-full min-h-[300px]" />

        </div>
      </div>

      {/* 4. Floating Badge over the Truck Image (Bottom-Right, Exactly like Mockup) */}
      <div className="hidden lg:flex absolute bottom-8 end-8 z-20 bg-[#001D33]/90 backdrop-blur-md border border-slate-700/80 rounded-2xl px-5 py-3.5 items-center gap-4 shadow-2xl">
        <div className="w-10 h-10 rounded-xl bg-[#F5A623]/20 flex items-center justify-center flex-shrink-0">
          <Truck className="w-5 h-5 text-[#F5A623]" />
        </div>
        <div className="text-start">
          <p className="text-[11px] text-slate-400 font-medium">
            {lang === "ar" ? "سرعة الوصول" : "Arrival Time"}
          </p>
          <p className="text-xs sm:text-sm font-black text-white">
            {lang === "ar" ? "خلال 25 - 30 دقيقة بالرياض" : "Within 25–30 Mins in Riyadh"}
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-[#22C55E] text-white font-black text-xs shadow-sm">
          24/7 Active
        </span>
      </div>
    </section>
  );
};
