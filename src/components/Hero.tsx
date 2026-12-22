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
      {/* Desktop Background Photo & SVG Wave Split */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <Image
          src="/images/hero-movers.jpg"
          alt="Movers and Packers in Riyadh - Loading Enclosed Moving Truck"
          fill
          priority
          sizes="(min-width: 1024px) 100vw, 1px"
          className="object-cover object-[82%_center]"
        />
      </div>

      <div
        className={`hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10 ${
          dir === "rtl" ? "scale-x-[-1]" : ""
        }`}
      >
        <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M 0,0 L 790,0 C 740,180 670,330 730,480 C 775,600 730,710 640,800 L 0,800 Z"
            fill="#002B49"
          />
          <path
            d="M 790,0 C 740,180 670,330 730,480 C 775,600 730,710 640,800 L 658,800 C 748,710 795,600 748,480 C 690,330 760,180 818,0 Z"
            fill="#F5A623"
          />
        </svg>
      </div>

      {/* Unified Responsive Hero Content (Single H1 for Mobile-First & Desktop Parity) */}
      <div className="relative z-20 lg:min-h-[640px] xl:min-h-[670px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full pt-6 pb-2 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 xl:col-span-6 space-y-4 lg:space-y-6 text-center lg:text-start text-white">
              {/* Top Verified Badge */}
              <div className="inline-flex items-center gap-1.5 lg:gap-2 px-3 lg:px-3.5 py-1 lg:py-1.5 rounded-full border border-[#F5A623] text-[#F5A623] text-[11px] lg:text-xs font-semibold bg-[#002B49]/40 backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#F5A623] flex-shrink-0" />
                <span>
                  {lang === "ar"
                    ? "الخيار الأول والموثوق لنقل العفش في الرياض"
                    : "Riyadh's #1 Rated Moving Company & Relocation Specialists"}
                </span>
              </div>

              {/* Single Visible H1 Across Mobile & Desktop */}
              <h1 className="text-2xl sm:text-3xl lg:text-[42px] xl:text-[48px] font-black text-white tracking-tight leading-[1.18] lg:leading-[1.14]">
                {lang === "ar" ? (
                  <>
                    شركة نقل عفش بالرياض –{" "}
                    <span className="text-[#F5A623]">نقل اثاث مع فك وتركيب وتغليف</span>
                  </>
                ) : (
                  <>
                    Trusted Movers and{" "}
                    <br />
                    Packers <span className="text-[#F5A623]">in Riyadh</span>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed max-w-md lg:max-w-xl mx-auto lg:mx-0 font-normal">
                {lang === "ar"
                  ? "نقل عفش بالرياض مع أفضل شركة نقل عفش بالرياض على مدار 24 ساعة. نوفر عمالة مدربة ونجارين محترفين لفك وتركيب غرف النوم والمطابخ والمكيفات وتغليف آمن مع ضمان شامل ضد الخدش والكسر."
                  : "Your full-service moving company in Riyadh for villa moving, apartment moving, furniture moving, and office relocation. Skilled carpenters, 5-layer bubble packing, and 100% zero-damage guarantee."}
              </p>

              {/* Action Buttons (Above features on mobile, below on desktop via order) */}
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 lg:flex lg:items-center gap-2.5 lg:gap-3.5 max-w-md lg:max-w-none mx-auto lg:mx-0 lg:order-2 pt-1">
                  <a
                    href={`tel:+${phoneRaw}`}
                    className="flex lg:inline-flex items-center justify-center gap-1.5 lg:gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black py-3 lg:py-3.5 px-2 lg:px-6 rounded-xl text-xs lg:text-sm shadow-md transition-all active:scale-95 lg:hover:-translate-y-0.5"
                    dir="ltr"
                  >
                    <Phone className="w-3.5 h-3.5 lg:w-4 lg:h-4 fill-[#002B49]" />
                    <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call Now: ${phoneFormatted}`}</span>
                  </a>

                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? "السلام عليكم، أرغب بحجز دينا نقل عفش في الرياض والحصول على عرض سعر."
                        : "Hello, I want to book movers in Riyadh and get a quote."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex lg:inline-flex items-center justify-center gap-1.5 lg:gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black lg:font-bold py-3 lg:py-3.5 px-2 lg:px-6 rounded-xl text-xs lg:text-sm shadow-md transition-all active:scale-95 lg:hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
                    <span>
                      {lang === "ar" ? "محادثة واتساب فورية" : "Chat on WhatsApp"}
                    </span>
                  </a>
                </div>

                {/* 4 Feature Columns */}
                <div className="grid grid-cols-4 gap-1 lg:gap-3 py-2.5 lg:py-3 border-y border-slate-700/60 max-w-md lg:max-w-xl mx-auto lg:mx-0 lg:order-1">
                  <div className="flex flex-col items-center lg:items-start text-center lg:text-start gap-1 lg:gap-1.5 px-1 lg:px-0 lg:pe-2">
                    <Users className="w-4 h-4 lg:w-5 lg:h-5 text-[#F5A623]" />
                    <p className="text-[10px] lg:text-xs font-bold text-white leading-tight">
                      {lang === "ar" ? <>نجارون<br />محترفون</> : <>Certified<br />Carpenters &amp; Crew</>}
                    </p>
                  </div>

                  <div className="flex flex-col items-center lg:items-start text-center lg:text-start gap-1 lg:gap-1.5 px-1 lg:px-2 border-s border-slate-700/60">
                    <Package className="w-4 h-4 lg:w-5 lg:h-5 text-[#F5A623]" />
                    <p className="text-[10px] lg:text-xs font-bold text-white leading-tight">
                      {lang === "ar" ? <>تغليف<br />فقاعي أصلي</> : <>Heavy-Duty<br />Bubble &amp; Box Packing</>}
                    </p>
                  </div>

                  <div className="flex flex-col items-center lg:items-start text-center lg:text-start gap-1 lg:gap-1.5 px-1 lg:px-2 border-s border-slate-700/60">
                    <Truck className="w-4 h-4 lg:w-5 lg:h-5 text-[#F5A623]" />
                    <p className="text-[10px] lg:text-xs font-bold text-white leading-tight">
                      {lang === "ar" ? <>دينا نقل<br />مقفلة ومجهزة</> : <>Weatherproof<br />Closed Dyna Trucks</>}
                    </p>
                  </div>

                  <div className="flex flex-col items-center lg:items-start text-center lg:text-start gap-1 lg:gap-1.5 px-1 lg:ps-2 border-s border-slate-700/60">
                    <ShieldCheck className="w-4 h-4 lg:w-5 lg:h-5 text-[#F5A623]" />
                    <p className="text-[10px] lg:text-xs font-bold text-white leading-tight">
                      {lang === "ar" ? <>ضمان سلامة<br />الأثاث 100%</> : <>100% Zero-Damage<br />Guarantee</>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Proof Rating */}
              <div className="flex items-center justify-center lg:justify-start gap-1.5 lg:gap-2 pb-3 lg:pb-0 pt-0 lg:pt-1 text-[11px] lg:text-xs text-slate-300">
                <div className="flex text-[#F5A623]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 lg:w-4 lg:h-4 fill-[#F5A623]" />
                  ))}
                </div>
                <span className="font-extrabold text-white lg:text-sm">4.9 / 5</span>
                <span className="text-slate-500">|</span>
                <span className="text-slate-300 font-medium">
                  {lang === "ar" ? "أكثر من 850 تقييم معتمد بالرياض" : "Over 850 verified reviews across Riyadh"}
                </span>
              </div>
            </div>

            <div className="hidden lg:block col-span-5 xl:col-span-6 h-full min-h-[300px]" />
          </div>
        </div>
      </div>

      {/* Mobile SVG Wave Transition & Lower Photo */}
      <div className="block lg:hidden w-full">
        <div
          className={`relative w-full overflow-hidden leading-none z-10 -mb-[1px] ${
            dir === "rtl" ? "scale-x-[-1]" : ""
          }`}
        >
          <svg viewBox="0 0 500 70" preserveAspectRatio="none" className="w-full h-12 sm:h-16">
            <path d="M 0,0 L 500,0 L 500,10 C 350,60 140,20 0,55 Z" fill="#002B49" />
            <path d="M 0,55 C 140,20 350,60 500,10 L 500,18 C 350,68 140,28 0,63 Z" fill="#F5A623" />
          </svg>
        </div>

        <div className="relative w-full h-[320px] sm:h-[380px] bg-slate-900">
          <Image
            src="/images/hero-movers.jpg"
            alt="Movers in Riyadh Loading Moving Truck"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-[78%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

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

      {/* Floating Badge (Bottom Right on Desktop) */}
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
          {lang === "ar" ? "متاح 24/7" : "24/7 Active"}
        </span>
      </div>
    </section>
  );
};
