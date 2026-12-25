"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, Clock, ShieldCheck, CreditCard, Phone, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const RefundPageContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";

  const sections = [
    {
      icon: CreditCard,
      title: {
        en: "1. Pay-Upon-Completion Policy (No Upfront Risk)",
        ar: "1. الدفع بعد إتمام الخدمة والمعاينة",
      },
      body: {
        en: "For standard Riyadh apartment and villa moves, no upfront payment is required—you pay only after unloading and reassembly are completed to your satisfaction. For multi-truck estates, long-haul intercity reservations, or monthly storage contracts where a booking deposit applies, all refund rules below protect your deposit 100%.",
        ar: "في عمليات نقل الشقق والفلل الاعتيادية داخل الرياض، يتم السداد بعد إتمام النقل والتركيب والمعاينة. وفي حال دفع عربون لحجز رحلات بين المدن أو عقود التخزين الشهري أو أسطول القصور، تنطبق سياسة الاسترداد الواضحة أدناه لحماية حقك بالكامل.",
      },
    },
    {
      icon: Clock,
      title: {
        en: "2. Free Cancellation & Rescheduling (12+ Hours Notice)",
        ar: "2. الإلغاء المجاني وإعادة الجدولة (قبل 12 ساعة)",
      },
      body: {
        en: "You may cancel or reschedule any moving booking free of charge at least 12 hours before your scheduled arrival window. Any prepaid booking deposit is refunded 100% within 2–5 business days via bank transfer or Mada, or credited toward a new date of your choice.",
        ar: "يمكنك إلغاء الحجز أو تعديل الموعد مجاناً قبل وقت التحميل بـ 12 ساعة على الأقل. وفي حال وجود عربون مدفوع مسبقاً، يُسترد بنسبة 100% خلال 2 إلى 5 أيام عمل عبر التحويل البنكي أو مدى، أو يُرحّل لموعد جديد حسب رغبتك.",
      },
    },
    {
      icon: RotateCcw,
      title: {
        en: "3. Late Cancellations & Dispatched Trucks",
        ar: "3. الإلغاء المتأخر أو بعد تحرك الدينا",
      },
      body: {
        en: "If a cancellation occurs less than 4 hours before dispatch or after the Dyna truck and carpentry crew have already arrived at your Riyadh pickup address, a minimal mobilization fee (100–200 SAR depending on truck size) may apply to cover fuel and crew standby, with any remaining deposit refunded immediately.",
        ar: "إذا تم الإلغاء قبل الموعد بأقل من 4 ساعات أو بعد وصول سيارة الدينا وفريق النجارين لموقع التحميل، قد يُحتسب فقط بدل تحرك رمزي (100–200 ريال حسب مقاس الشاحنة) لتغطية الوقود والانتظار، ويُعاد باقي العربون فوراً.",
      },
    },
    {
      icon: ShieldCheck,
      title: {
        en: "4. Damage Compensation & Service Guarantee SLA",
        ar: "4. ضمان التعويض والإصلاح السريع (24–48 ساعة)",
      },
      body: {
        en: "If any item packed and handled by our team sustains transit damage and is noted during the delivery walkthrough, Riyadh Packers Movers commits to resolving the claim within 24–48 hours through specialist repair, part replacement, or agreed financial compensation.",
        ar: "في حال حدوث أي خدش أو تلف غير مقصود لأي قطعة قام فريقنا بتغليفها ونقلها وتم إثبات ذلك وقت المعاينة عند التسليم، نلتزم بمعالجة الطلب خلال 24 إلى 48 ساعة عبر الإصلاح المتخصص أو الاستبدال أو التعويض المالي المتفق عليه.",
      },
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          { name: { en: "Refund & Cancellation Policy", ar: "سياسة الاسترداد والإلغاء" } },
        ]}
        badge={{ en: "100% Customer Protection", ar: "حماية حقوق العملاء" }}
        title={{ en: "Refund & Cancellation Policy", ar: "سياسة الاسترداد والإلغاء والضمان" }}
        subtitle={{
          en: "Clear, fair rules for booking deposits, free 12-hour rescheduling, storage cancellations, and our 48-hour damage guarantee SLA.",
          ar: "قواعد واضحة وعادلة لاسترداد العربون، الإلغاء المجاني قبل 12 ساعة، وتغطية ضمان السلامة.",
        }}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200/80 space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "شفافية كاملة في الإلغاء واسترداد المبالغ"
                : "Transparent Cancellation, Deposit & Guarantee Rules"}
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
              {isAr
                ? "نؤمن بأن ثقة العميل تبدأ بوضوح شروط الإلغاء والاسترداد قبل بدء التحميل."
                : "We believe trust starts with crystal-clear cancellation and compensation terms before moving day."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-[#002B49]">
                    {sec.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {sec.body[lang]}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 space-y-2">
            <h3 className="text-base font-black text-[#002B49] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>
                {isAr
                  ? "استرداد عقود التخزين الشهري"
                  : "Monthly Furniture Storage Pro-Rata Policy"}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {isAr
                ? "إذا انتهت حاجتك للتخزين مبكراً في عقود التخزين طويل الأمد المدفوعة مقدماً (3+ أشهر)، يتم احتساب الشهور المستخدمة فقط وإعادة المبلغ المتبقي للأشهر غير المستخدمة بالكامل."
                : "For prepaid multi-month storage plans (3+ months) vacated early with 7 days' notice, unused full months are refunded promptly."}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link href={localePath("/terms")} className="text-[#002B49] hover:underline">
                {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/privacy")} className="text-[#002B49] hover:underline">
                {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/cookie-policy")} className="text-[#002B49] hover:underline">
                {isAr ? "سياسة ملفات تعريف الارتباط" : "Cookie Policy"}
              </Link>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#002B49] text-white text-xs font-black"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span>0530328860</span>
              </a>
              <a
                href={`https://wa.me/${phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-black"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{isAr ? "واتساب" : "WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
