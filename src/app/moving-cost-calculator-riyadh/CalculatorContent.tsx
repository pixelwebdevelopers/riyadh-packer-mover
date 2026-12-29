"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calculator } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { MovingCostCalculatorWidget } from "@/components/MovingCostCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import { CALCULATOR_FAQS_AR, CALCULATOR_FAQS_EN } from "@/data/calculatorData";

export const CalculatorContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const faqs = isAr ? CALCULATOR_FAQS_AR : CALCULATOR_FAQS_EN;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Pricing Guide", ar: "جدول الأسعار" }, href: "/prices" },
              {
                name: {
                  en: "Moving Cost Calculator",
                  ar: "حاسبة تكلفة نقل العفش بالرياض",
                },
              },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Calculator className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "أداة تفاعلية محدثة لعام 2027 • تقدير فوري بالريال"
                    : "Interactive 2027 Tool • Instant SAR Estimate"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    حاسبة تكلفة نقل العفش بالرياض 2027 –{" "}
                    <span className="text-[#F5A623]">احسب سعر نقلك فوراً</span>
                  </>
                ) : (
                  <>
                    Riyadh Moving Cost Calculator (2027) —{" "}
                    <span className="text-[#F5A623]">Instant SAR Price Estimate</span>
                  </>
                )}
              </h1>

              <p className="calc-summary text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isAr
                  ? "كم يكلف نقل العفش في الرياض؟ استخدم حاسبة أسعار نقل الأثاث التفاعلية لتقدير تكلفة نقل شقتك أو فيلتك داخل الرياض أو بين مدن المملكة خلال ثوانٍ حسب نوع السكن والتغليف والأدوار والمكيفات."
                  : "Wondering how much moving house costs in Riyadh? Use our 2027 interactive cost estimator to calculate your exact SAR range by property size, packing level, stairs/elevator access, Split ACs, and intercity distance."}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[220px] sm:h-[260px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/moving-cost-calculator-riyadh.webp"
                  alt={
                    isAr
                      ? "حاسبة تكلفة نقل العفش والأسعار بالرياض 2027"
                      : "Riyadh 2027 interactive moving cost calculator"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* 2. Interactive Calculator Widget */}
        <MovingCostCalculatorWidget showFullPageLink={false} />

        {/* 3. Visual Packing & Cost Factors Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-[230px] sm:h-[280px] rounded-2xl overflow-hidden border border-slate-200">
            <Image
              src="/images/calculator-packing-estimate.webp"
              alt={
                isAr
                  ? "تقدير تكلفة التغليف ونقل الأثاث في الرياض"
                  : "Moving crew estimating packing boxes and Dyna truck size in Riyadh"
              }
              fill
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "العوامل التي تحدد تكلفة نقل العفش في الرياض بدقة"
                : "What Determines Your Final Moving Cost in Riyadh?"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? "على عكس التسعيرات العشوائية، تعتمد تسعيرتنا على 4 عناصر واضحة: حجم الشاحنة المطلوبة (ونيت 2 طن، دينا 4.5م، أو جامبو 6م)، كمية خامات التغليف، أعمال النجارة للمطابخ وغرف ايكيا، وعدد مكيفات السبليت."
                : "Rather than guessing, we price moves transparently around four concrete variables: closed truck capacity (2-ton Wanait, 4.5m Dyna, or 6m Jumbo), packing layers, IKEA/kitchen carpentry scope, and Split AC count."}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href={localePath("/prices")} className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs font-black">
                {isAr ? "جدول الأسعار الرسمي 2027" : "Full 2027 Price Guide"}
              </Link>
              <Link href={localePath("/villa-moving-riyadh")} className="px-4 py-2.5 rounded-xl bg-slate-100 text-[#002B49] text-xs font-black">
                {isAr ? "أسعار نقل الفلل" : "Villa Moving Guide"}
              </Link>
              <Link href={localePath("/ikea-kitchen-assembly-riyadh")} className="px-4 py-2.5 rounded-xl bg-slate-100 text-[#002B49] text-xs font-black">
                {isAr ? "أسعار تركيب مطابخ ايكيا" : "IKEA Kitchen Rates"}
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Packing Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Real Value Included",
            ar: "جودة التغليف المشمولة بالتسعيرة",
          }}
          titleText={{
            en: "See the Packing Quality Included in Every Riyadh Moving Estimate",
            ar: "شاهد جودة تغليف الأثاث المشمولة في تقديرات حاسبتنا",
          }}
          subtitleText={{
            en: "Multi-layer bubble wrap, stretch film, and trained movers—never hidden material markups.",
            ar: "تغليف احترافي بالفقاعات والاسترتش وحماية الزوايا دون أي رسوم مفاجئة يوم التنفيذ.",
          }}
        />

        {/* 5. FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "الأسئلة الشائعة حول حاسبة تكلفة نقل العفش بالرياض"
              : "Riyadh Moving Cost Calculator — Frequently Asked Questions"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-50 p-5 border border-slate-200 space-y-2">
                <h3 className="text-base font-black text-[#002B49]">{faq.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
