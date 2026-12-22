"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Award, Clock, Wrench, CheckCircle, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const TrustSection: React.FC = () => {
  const { lang } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Real Image Card (5 Cols) with Golden Accent Ribbon */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 group">
              <div className="relative w-full h-[420px] sm:h-[480px]">
                <Image
                  src="/images/crew-team.jpg"
                  alt="Professional Moving Crew in Riyadh"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/85 via-transparent to-transparent" />
              </div>

              {/* Trust Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#001D33]/90 backdrop-blur-md shadow-2xl border border-slate-700/80 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F5A623]/20 flex items-center justify-center flex-shrink-0">
                    <Award className="w-7 h-7 text-[#F5A623]" />
                  </div>
                  <div>
                    <p className="font-black text-sm text-white">
                      {lang === "ar" ? "خبرة تفوق 15 عاماً في الرياض" : "15+ Years Relocation Experience"}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {lang === "ar" ? "عمالة نظامية ومدربة على أعلى المستويات" : "Fully Certified & Trained Moving Specialists"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content & 4 Guarantees (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#002B49] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
                {lang === "ar" ? "لماذا يثق بنا أهل الرياض؟" : "Why Riyadh Residents Choose Us"}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                {lang === "ar" ? (
                  <>
                    أمان كامل، سرعة فائقة، <br />
                    <span className="text-[#F5A623]">وأسعار عادلة بدون مفاجآت</span>
                  </>
                ) : (
                  <>
                    Absolute Safety, Punctual Arrival &amp; <br />
                    <span className="text-[#F5A623]">Transparent Fixed Pricing</span>
                  </>
                )}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed pt-1">
                {lang === "ar"
                  ? "نحن ندرك أن أثاثك يحمل ذكريات وقيمة غالية. لذلك صممنا خدماتنا لتوفر لك أعلى معايير الحماية والراحة مع طاقم نجارين وعمالة محترفة وسيارات دينا مقفلة."
                  : "We understand your furniture carries both financial and sentimental value. Our entire operation is built around rigorous protection protocols, master carpenters, and dust-tight enclosed trucks."}
              </p>
            </div>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-[#F5A623] hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#002B49] flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#002B49]" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  {lang === "ar" ? "ضمان سلامة 100% مكتوب" : "100% Written Safety Guarantee"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lang === "ar"
                    ? "نضمن وصول كافة قطع الأثاث والأجهزة دون أي خدش أو كسر."
                    : "Zero scratch or damage policy backed by high-grade multi-layer packaging."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-[#F5A623] hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#F5A623] flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-[#8C5300]" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  {lang === "ar" ? "انضباط وسرعة وصول قياسية" : "Punctual 25–30 Min Arrival"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lang === "ar"
                    ? "سياراتنا متمركزة في شمال وشرق وغرب الرياض للوصول الفوري بموعدك."
                    : "Trucks stationed across Riyadh districts for rapid same-day response."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-[#F5A623] hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                  <Wrench className="w-5 h-5 text-emerald-700" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  {lang === "ar" ? "نجارون متخصصون في ايكيا والمطابخ" : "Certified Master Carpenters"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lang === "ar"
                    ? "فك وإعادة تركيب دقيقة للمطابخ وغرف النوم والشاشات والمكيفات."
                    : "Specialized in IKEA, Italian bedrooms, modular kitchens, and split ACs."}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-[#F5A623] hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                  <CheckCircle className="w-5 h-5 text-purple-700" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  {lang === "ar" ? "أسعار واضحة ومنافسة بالريال" : "Transparent Fixed SAR Pricing"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lang === "ar"
                    ? "عقد واضح بدون أي تكاليف خفية أو رسوم إضافية غير متفق عليها."
                    : "Fixed upfront quotes with no hidden surcharges or surprise fees."}
                </p>
              </div>
            </div>

            {/* Direct Call & WhatsApp Actions */}
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white font-black text-sm shadow-md transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call Dispatch: ${phoneFormatted}`}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أرغب بحجز موعد لنقل العفش في الرياض."
                    : "Hello, I want to book a moving appointment in Riyadh."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{lang === "ar" ? "تأكيد الموعد عبر واتساب" : "Confirm Schedule on WhatsApp"}</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
