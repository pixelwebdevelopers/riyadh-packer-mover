"use client";

import React from "react";
import Link from "next/link";
import { Cookie, Settings, BarChart3, ShieldCheck, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const CookiePageContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";

  const cookieTable = isAr
    ? [
        {
          name: "تفضيل اللغة (ar / en)",
          purpose: "تذكر اختيارك للغة العربية أو الإنجليزية عند التنقل بين الصفحات.",
          duration: "الجلسة / التفضيل",
          type: "أساسي",
        },
        {
          name: "عداد جلسة التواصل",
          purpose: "منع احتساب نقرات الواتساب والاتصال المتكررة لنفس الزائر خلال 24 ساعة.",
          duration: "24 ساعة",
          type: "تشغيلي",
        },
        {
          name: "Google Analytics (_ga, _ga_*)",
          purpose: "قياس أداء الصفحات وأكثر أحياء الرياض طلباً لتحسين جودة الخدمة.",
          duration: "حتى 24 شهراً",
          type: "تحليلي",
        },
      ]
    : [
        {
          name: "Language Routing (ar / en)",
          purpose: "Remembers your Arabic or English preference across site navigation.",
          duration: "Session",
          type: "Essential",
        },
        {
          name: "Contact Session Token",
          purpose: "Deduplicates repeated phone/WhatsApp clicks within a single 24-hour visit.",
          duration: "24 Hours",
          type: "Functional",
        },
        {
          name: "Google Analytics (_ga, _ga_*)",
          purpose: "Measures aggregate traffic, page speed, and Riyadh district demand.",
          duration: "Up to 24 Months",
          type: "Analytics",
        },
      ];

  return (
    <main className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          { name: { en: "Cookie Policy", ar: "سياسة ملفات تعريف الارتباط" } },
        ]}
        badge={{ en: "Browser & Cookie Transparency", ar: "شفافية ملفات تعريف الارتباط" }}
        title={{ en: "Cookie Policy", ar: "سياسة ملفات تعريف الارتباط (Cookies)" }}
        subtitle={{
          en: "Details on essential functional cookies, Google Analytics 4 measurement, and how to manage browser cookie settings.",
          ar: "شرح واضح لملفات تعريف الارتباط الأساسية والتحليلية وكيفية التحكم بها من متصفحك.",
        }}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200/80 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Cookie,
                title: isAr ? "ما هي ملفات الارتباط؟" : "What Are Cookies?",
                desc: isAr
                  ? "ملفات نصية صغيرة يحفظها المتصفح لتذكر تفضيلات اللغة وتحسين سرعة التصفح."
                  : "Small text files stored by your browser to remember language choices and improve site performance.",
              },
              {
                icon: BarChart3,
                title: isAr ? "لا إعلانات مزعجة" : "No Third-Party Ad Selling",
                desc: isAr
                  ? "نستخدم التحليلات فقط لتحسين خدمات النقل ولا نبيع بيانات التصفح لشبكات الإعلانات."
                  : "We use analytics strictly to improve moving pages—never to sell browsing profiles.",
              },
              {
                icon: Settings,
                title: isAr ? "التحكم الكامل من المتصفح" : "Full Browser Control",
                desc: isAr
                  ? "يمكنك مسح أو حظر ملفات الارتباط في أي وقت من إعدادات Chrome أو Safari أو Edge."
                  : "You can clear or block cookies anytime via Chrome, Safari, Firefox, or Edge settings.",
              },
            ].map((card, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                  <card.icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-black text-[#002B49]">{card.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
              {isAr ? "جدول ملفات الارتباط المستخدمة في الموقع" : "Cookies Used on This Website"}
            </h2>
            {/* Mobile Cookie Cards */}
            <div className="md:hidden space-y-3">
              {cookieTable.map((row, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-black text-[#002B49]">{row.name}</h3>
                    <span className="shrink-0 text-[11px] font-bold text-emerald-700">{row.type}</span>
                  </div>
                  <p className="text-xs text-slate-700">{row.purpose}</p>
                  <p className="text-[11px] text-slate-500 font-semibold">{row.duration}</p>
                </div>
              ))}
            </div>

            <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-start border-collapse text-sm">
                <thead>
                  <tr className="bg-[#002B49] text-white">
                    <th className="py-3 px-4 text-start font-black">{isAr ? "الاسم" : "Cookie / Storage"}</th>
                    <th className="py-3 px-4 text-start font-black">{isAr ? "الغرض" : "Purpose"}</th>
                    <th className="py-3 px-4 text-start font-black">{isAr ? "المدة" : "Duration"}</th>
                    <th className="py-3 px-4 text-start font-black">{isAr ? "النوع" : "Category"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {cookieTable.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="py-3 px-4 font-bold text-[#002B49]">{row.name}</td>
                      <td className="py-3 px-4 text-slate-700">{row.purpose}</td>
                      <td className="py-3 px-4 text-slate-600">{row.duration}</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700">{row.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link href={localePath("/privacy")} className="text-[#002B49] hover:underline">
                {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/terms")} className="text-[#002B49] hover:underline">
                {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/refund-policy")} className="text-[#002B49] hover:underline">
                {isAr ? "سياسة الاسترداد" : "Refund Policy"}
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
