"use client";

import React from "react";
import Image from "next/image";
import { Phone, MessageCircle, ShieldCheck, CheckCircle2, Calculator, Star, Award, Truck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Hero: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "+966 53 032 8860";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-8 pb-16 lg:py-20">
      {/* Background Subtle Grid & Riyadh Night Glow */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-primary/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Main Hero Content (Left in LTR, Right in RTL) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Top Verified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-brand-accent text-xs sm:text-sm font-semibold shadow-inner">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main SEO Optimized Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight">
              <span className="block text-white">{t.hero.titleLine1}</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-amber-400 to-amber-200 mt-1">
                {t.hero.titleLine2}
              </span>
            </h1>

            {/* Subtitle / Value Proposition */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            {/* 4 Feature Badges (Pills) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{t.hero.badges.b1}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{t.hero.badges.b2}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{t.hero.badges.b3}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{t.hero.badges.b4}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-action-call hover:bg-action-call-hover text-white font-extrabold px-7 py-4 rounded-xl text-base shadow-lg shadow-sky-600/30 transition-all transform hover:-translate-y-0.5"
                dir="ltr"
              >
                <Phone className="w-5 h-5 text-white" />
                <span>{t.hero.callNowBtn}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أرغب بحجز دينا نقل عفش في الرياض والحصول على عرض سعر."
                    : "Hello, I want to book a moving Dyna in Riyadh and get a quote."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-action-whatsapp hover:bg-action-whatsapp-hover text-white font-extrabold px-7 py-4 rounded-xl text-base shadow-lg shadow-emerald-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.hero.whatsappBtn}</span>
              </a>

              <a
                href="#calculator"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800/90 hover:bg-slate-700 text-slate-100 font-semibold px-5 py-4 rounded-xl text-sm border border-slate-700 transition-all"
              >
                <Calculator className="w-4 h-4 text-brand-accent" />
                <span>{t.hero.calculateBtn}</span>
              </a>
            </div>

            {/* Quick Customer Rating Note */}
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-2 text-xs text-slate-400">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-slate-200">4.9 / 5</span>
              <span>•</span>
              <span>{lang === "ar" ? "أكثر من 850 تقييم معتمد من عملاء الرياض" : "Over 850 verified reviews across Riyadh"}</span>
            </div>

          </div>

          {/* Hero Visual / Realistic Moving Dyna Illustration (Right) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden bg-slate-800/40 p-4 border border-slate-700/60 shadow-custom-lg">
              <div className="relative w-full h-[320px] sm:h-[380px]">
                <Image
                  src="/images/hero-truck.svg"
                  alt="دينا نقل عفش بالرياض مقفلة ومجهزة"
                  fill
                  priority
                  className="object-contain drop-shadow-xl"
                />
              </div>

              {/* Floating Quick Trust Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === "ar" ? "الاستجابة والوصول" : "Response Time"}
                    </p>
                    <p className="text-sm font-bold text-white">
                      {lang === "ar" ? "خلال 30 دقيقة في كل الرياض" : "Within 30 mins in Riyadh"}
                    </p>
                  </div>
                </div>

                <div className="text-end">
                  <span className="inline-block px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 font-bold text-xs">
                    {lang === "ar" ? "متاح الآن 24/7" : "Available 24/7"}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Live Counters / Stats Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/40">
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-accent">
              {t.hero.stats.moves}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              {t.hero.stats.movesLabel}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/40">
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">
              {t.hero.stats.satisfaction}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              {t.hero.stats.satisfactionLabel}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/40">
            <p className="text-3xl sm:text-4xl font-extrabold text-sky-400">
              {t.hero.stats.coverage}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              {t.hero.stats.coverageLabel}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/40">
            <p className="text-3xl sm:text-4xl font-extrabold text-amber-300">
              {t.hero.stats.crew}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              {t.hero.stats.crewLabel}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
