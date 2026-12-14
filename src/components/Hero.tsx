"use client";

import React from "react";
import Image from "next/image";
import { Phone, ShieldCheck, Star, Truck, Users, Package } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const Hero: React.FC = () => {
  const { lang, dir } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  return (
    <section className="relative overflow-hidden w-full bg-[#002B49]">
      {/* =========================================================================
          A. MOBILE VIEW (Matches the User's Exact Mobile Mockup)
          ========================================================================= */}
      <div className="block lg:hidden w-full">
        {/* Upper Navy Text Content */}
        <div className="px-4 pt-6 pb-2 text-center text-white">
          
          {/* Top Verified Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#F5A623] text-[#F5A623] text-[11px] font-semibold bg-transparent mb-3.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0" />
            <span>
              {lang === "ar"
                ? "الخيار الأول والموثوق لنقل العفش في الرياض"
                : "Riyadh's #1 Rated Moving & Relocation Specialists"}
            </span>
          </div>

          {/* Main Headline (Visible H1 on Mobile-First Indexing) */}
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-[1.18] mb-2.5">
            {lang === "ar" ? (
              <>
                شركة نقل عفش{" "}
                <br />
                <span className="text-[#F5A623]">بالرياض مع الفك والتركيب</span>
              </>
            ) : (
              <>
                Professional Movers &amp;{" "}
                <br />
                Packers <span className="text-[#F5A623]">in Riyadh</span>
              </>
            )}
          </h1>

          {/* Paragraph */}
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-4 max-w-md mx-auto">
            {lang === "ar"
              ? "نقدم لك أفضل تجربة نقل أثاث آمنة وسريعة في مدينة الرياض مع نجارين متخصصين، تغليف حراري وفقاعي عالي الجودة، وضمان شامل ضد الخدش والكسر."
              : "Experience seamless, stress-free house and office relocation across Riyadh. Skilled carpenters, premium 3-layer bubble packaging, and 100% damage-free safety guarantee."}
          </p>

          {/* Dual Buttons (50% / 50% Grid) */}
          <div className="grid grid-cols-2 gap-2.5 mb-4 max-w-md mx-auto">
            {/* Gold Call Button */}
            <a
              href={`tel:+${phoneRaw}`}
              className="flex items-center justify-center gap-1.5 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black py-3 px-2 rounded-xl text-xs shadow-md transition-all active:scale-95"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 fill-[#002B49]" />
              <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call Now: ${phoneFormatted}`}</span>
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
              className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black py-3 px-2 rounded-xl text-xs shadow-md transition-all active:scale-95"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
              <span>{lang === "ar" ? "محادثة واتساب" : "Chat on WhatsApp"}</span>
            </a>
          </div>

          {/* 4 Feature Columns Strip with Vertical Dividers */}
          <div className="grid grid-cols-4 gap-1 py-2.5 border-y border-slate-700/60 mb-3 max-w-md mx-auto">
            {/* Col 1 */}
            <div className="flex flex-col items-center text-center gap-1 px-1">
              <Users className="w-4 h-4 text-[#F5A623]" />
              <p className="text-[10px] font-bold text-white leading-tight">
                {lang === "ar" ? <>نجارون<br />محترفون</> : <>Certified<br />Carpenters &amp; Crew</>}
              </p>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col items-center text-center gap-1 px-1 border-s border-slate-700/60">
              <Package className="w-4 h-4 text-[#F5A623]" />
              <p className="text-[10px] font-bold text-white leading-tight">
                {lang === "ar" ? <>تغليف<br />فقاعي أصلي</> : <>Heavy-Duty<br />Bubble &amp; Box Packing</>}
              </p>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col items-center text-center gap-1 px-1 border-s border-slate-700/60">
              <Truck className="w-4 h-4 text-[#F5A623]" />
              <p className="text-[10px] font-bold text-white leading-tight">
                {lang === "ar" ? <>دينا نقل<br />مقفلة ومجهزة</> : <>Weatherproof<br />Closed Dyna Trucks</>}
              </p>
            </div>

            {/* Col 4 */}
            <div className="flex flex-col items-center text-center gap-1 px-1 border-s border-slate-700/60">
              <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
              <p className="text-[10px] font-bold text-white leading-tight">
                {lang === "ar" ? <>ضمان سلامة<br />الأثاث 100%</> : <>100% Zero-Damage<br />Guarantee</>}
              </p>
            </div>
          </div>

          {/* Rating Line */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-300 pb-3">
            <div className="flex text-[#F5A623]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#F5A623]" />
              ))}
            </div>
            <span className="font-extrabold text-white">4.9 / 5</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300 font-medium">
              {lang === "ar" ? "أكثر من 850 تقييم معتمد بالرياض" : "Over 850 verified reviews across Riyadh"}
            </span>
          </div>

        </div>

        {/* Mobile SVG Wave Transition with Golden Ribbon */}
        <div
          className={`relative w-full overflow-hidden leading-none z-10 -mb-[1px] ${
            dir === "rtl" ? "scale-x-[-1]" : ""
          }`}
        >
          <svg viewBox="0 0 500 70" preserveAspectRatio="none" className="w-full h-12 sm:h-16">
            {/* Navy upper body curve */}
            <path d="M 0,0 L 500,0 L 500,10 C 350,60 140,20 0,55 Z" fill="#002B49" />
            {/* Golden Swoop Ribbon Accent */}
            <path d="M 0,55 C 140,20 350,60 500,10 L 500,18 C 350,68 140,28 0,63 Z" fill="#F5A623" />
          </svg>
        </div>

        {/* Lower Real Photo Container on Mobile */}
        <div className="relative w-full h-[320px] sm:h-[380px] bg-slate-900">
          <Image
            src="/images/hero-movers.jpg"
            alt="Riyadh Movers Loading Moving Truck"
            fill
            priority
            className="object-cover object-[78%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

          {/* Floating Pill Badge at Bottom of Mobile Photo */}
          <div className="absolute bottom-4 left-4 right-4 z-20 bg-[#001D33]/90 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3 flex items-center justify-between shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5A623]/20 flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-[#F5A623]" />
              </div>
              <div className="text-start">
                <p className="text-[10px] text-slate-400 font-medium">
                  {lang === "ar" ? "سرعة الوصول" : "Arrival Time"}
                </p>
                <p className="text-xs sm:text-sm font-black text-white">
                  {lang === "ar" ? "خلال 25 - 30 دقيقة بالرياض" : "Within 25–30 Mins in Riyadh"}
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-[#22C55E] text-white font-black text-[11px] sm:text-xs shadow-sm flex-shrink-0">
              {lang === "ar" ? "متاح 24/7" : "24/7 Active"}
            </span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          B. DESKTOP VIEW (Preserves the Approved Horizontal Split & Wave Ribbon)
          ========================================================================= */}
      <div className="hidden lg:flex relative w-full min-h-[640px] xl:min-h-[670px] items-center">
        {/* Full Realistic Photo in Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-movers.jpg"
            alt="Riyadh Packers Movers - Loading Moving Truck in Riyadh"
            fill
            priority
            className="object-cover object-[82%_center]"
          />
        </div>

        {/* Desktop SVG Wave Split with Golden Accent Ribbon */}
        <div
          className={`absolute inset-0 w-full h-full pointer-events-none z-10 ${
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

        {/* Desktop Content Container */}
        <div className="max-w-7xl mx-auto px-6 w-full py-16 relative z-20">
          <div className="grid grid-cols-12 gap-8 items-center">
            
            {/* Left Column (Content over Navy Background) */}
            <div className="col-span-7 xl:col-span-6 space-y-6 text-start">
              
              {/* Top Verified Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F5A623] text-[#F5A623] text-xs font-semibold bg-[#002B49]/40 backdrop-blur-sm">
                <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>
                  {lang === "ar"
                    ? "الخيار الأول والموثوق لنقل العفش في الرياض"
                    : "Riyadh's #1 Rated Moving & Relocation Specialists"}
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-[44px] xl:text-[52px] font-black text-white tracking-tight leading-[1.12]">
                {lang === "ar" ? (
                  <>
                    شركة نقل عفش{" "}
                    <br />
                    <span className="text-[#F5A623]">بالرياض مع الفك والتركيب</span>
                  </>
                ) : (
                  <>
                    Professional Movers &amp;{" "}
                    <br />
                    Packers <span className="text-[#F5A623]">in Riyadh</span>
                  </>
                )}
              </h2>

              {/* Subtitle */}
              <p className="text-slate-200 text-base leading-relaxed max-w-xl font-normal">
                {lang === "ar"
                  ? "نقدم لك أفضل تجربة نقل أثاث آمنة وسريعة في مدينة الرياض مع نجارين متخصصين، تغليف حراري وفقاعي عالي الجودة، وضمان شامل ضد الخدش والكسر."
                  : "Experience seamless, stress-free house and office relocation across Riyadh. Skilled carpenters, premium 3-layer bubble packaging, and 100% damage-free safety guarantee."}
              </p>

              {/* 4 Feature Columns with Vertical Dividers */}
              <div className="grid grid-cols-4 gap-3 py-3 border-y border-slate-700/60 max-w-xl">
                <div className="flex flex-col items-start gap-1.5 pe-2">
                  <Users className="w-5 h-5 text-[#F5A623]" />
                  <p className="text-xs font-bold text-white leading-tight">
                    {lang === "ar" ? "نجارون وفنيون محترفون" : <>Certified<br />Carpenters &amp; Crew</>}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 px-2 border-s border-slate-700/60">
                  <Package className="w-5 h-5 text-[#F5A623]" />
                  <p className="text-xs font-bold text-white leading-tight">
                    {lang === "ar" ? "تغليف كرتوني وفقاعي أصلي" : <>Heavy-Duty<br />Bubble &amp; Box Packing</>}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 px-2 border-s border-slate-700/60">
                  <Truck className="w-5 h-5 text-[#F5A623]" />
                  <p className="text-xs font-bold text-white leading-tight">
                    {lang === "ar" ? "دينا نقل مجهزة ومغلقة" : <>Weatherproof<br />Closed Dyna Trucks</>}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 ps-2 border-s border-slate-700/60">
                  <ShieldCheck className="w-5 h-5 text-[#F5A623]" />
                  <p className="text-xs font-bold text-white leading-tight">
                    {lang === "ar" ? "ضمان سلامة الأثاث 100%" : <>100% Zero-Damage<br />Guarantee</>}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3.5 pt-1">
                {/* Gold Call Button */}
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-sm shadow-md transition-all transform hover:-translate-y-0.5"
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
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-xl text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{lang === "ar" ? "محادثة واتساب فورية" : "Chat on WhatsApp"}</span>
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

            {/* Right Spacer */}
            <div className="col-span-5 xl:col-span-6 h-full min-h-[300px]" />

          </div>
        </div>

        {/* Floating Badge (Bottom Right on Desktop) */}
        <div className="absolute bottom-8 end-8 z-20 bg-[#001D33]/90 backdrop-blur-md border border-slate-700/80 rounded-2xl px-5 py-3.5 flex items-center gap-4 shadow-2xl">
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
            {lang === "ar" ? "متاح 24/7" : "24/7 Active"}
          </span>
        </div>
      </div>
    </section>
  );
};
