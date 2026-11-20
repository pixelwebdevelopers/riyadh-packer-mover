"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Award, Clock, Users, Wrench, CheckCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const TrustSection: React.FC = () => {
  const { lang } = useLanguage();
  const phoneRaw = "966530328860";

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Real Image Card (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100">
              <div className="relative w-full h-[400px] sm:h-[460px]">
                <Image
                  src="/images/crew-team.jpg"
                  alt="Professional Moving Crew in Riyadh"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent" />
              </div>

              {/* Trust Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center flex-shrink-0">
                    <Award className="w-7 h-7 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-textUi-main">
                      {lang === "ar" ? "خبرة تفوق 15 عاماً في الرياض" : "15+ Years Relocation Experience"}
                    </h4>
                    <p className="text-xs text-textUi-muted mt-0.5">
                      {lang === "ar" ? "عمالة نظامية ومدربة على أعلى المستويات" : "Fully Certified & Trained Moving Specialists"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content & 4 Guarantees (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-4 py-1.5 rounded-full border border-brand-primary/20">
                {lang === "ar" ? "لماذا يثق بنا أهل الرياض؟" : "Why Riyadh Residents Choose Us"}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-textUi-main leading-tight">
                {lang === "ar"
                  ? "أمان كامل، سرعة فائقة، وأسعار عادلة بدون مفاجآت"
                  : "Absolute Safety, Punctual Arrival & Fair Transparent Pricing"}
              </h2>
              <p className="text-textUi-body text-base leading-relaxed pt-1">
                {lang === "ar"
                  ? "نحن ندرك أن أثاثك يحمل ذكريات وقيمة غالية. لذلك صممنا خدماتنا لتوفر لك أعلى معايير الحماية والراحة مع طاقم نجارين وعمالة محترفة وسيارات دينا مقفلة."
                  : "We understand your furniture carries both financial and sentimental value. Our entire operation is built around rigorous protection protocols, master carpenters, and dust-tight enclosed trucks."}
              </p>
            </div>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-brand-primary flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5 text-brand-primary" />
                </div>
                <h3 className="font-bold text-sm text-textUi-main mb-1">
                  {lang === "ar" ? "ضمان سلامة 100% مكتوب" : "100% Written Safety Guarantee"}
                </h3>
                <p className="text-xs text-textUi-muted leading-relaxed">
                  {lang === "ar"
                    ? "نضمن وصول كافة قطع الأثاث والأجهزة دون أي خدش أو كسر."
                    : "Zero scratch or damage policy backed by high-grade multi-layer packaging."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-brand-accent flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-brand-accent-text" />
                </div>
                <h3 className="font-bold text-sm text-textUi-main mb-1">
                  {lang === "ar" ? "انضباط وسرعة وصول قياسية" : "Punctual 30-Min Arrival"}
                </h3>
                <p className="text-xs text-textUi-muted leading-relaxed">
                  {lang === "ar"
                    ? "سياراتنا متمركزة في شمال وشرق وغرب الرياض للوصول الفوري بموعدك."
                    : "Trucks stationed across Riyadh districts for rapid same-day response."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                  <Wrench className="w-5 h-5 text-emerald-700" />
                </div>
                <h3 className="font-bold text-sm text-textUi-main mb-1">
                  {lang === "ar" ? "نجارون متخصصون في ايكيا والمطابخ" : "Certified Master Carpenters"}
                </h3>
                <p className="text-xs text-textUi-muted leading-relaxed">
                  {lang === "ar"
                    ? "فك وإعادة تركيب دقيقة للمطابخ وغرف النوم والشاشات والمكيفات."
                    : "Specialized in IKEA, Italian bedrooms, modular kitchens, and split ACs."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                  <CheckCircle className="w-5 h-5 text-purple-700" />
                </div>
                <h3 className="font-bold text-sm text-textUi-main mb-1">
                  {lang === "ar" ? "أسعار واضحة ومنافسة بالريال" : "Transparent Pricing in SAR"}
                </h3>
                <p className="text-xs text-textUi-muted leading-relaxed">
                  {lang === "ar"
                    ? "عقد واضح بدون أي تكاليف خفية أو رسوم إضافية غير متفق عليها."
                    : "Fixed upfront quotes with no hidden surcharges or surprise fees."}
                </p>
              </div>
            </div>

            {/* Direct Call to Action */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`tel:+${phoneRaw}`}
                className="px-6 py-3.5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white font-extrabold text-sm shadow-md transition-all"
                dir="ltr"
              >
                {lang === "ar" ? "احجز موعدك الآن: 0530328860" : "Book Your Move: +966 53 032 8860"}
              </a>
              <a
                href="#calculator"
                className="text-sm font-bold text-brand-primary hover:text-brand-accent transition-colors"
              >
                {lang === "ar" ? "احسب تكلفة النقل الآن &larr;" : "Calculate Moving Cost &rarr;"}
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
