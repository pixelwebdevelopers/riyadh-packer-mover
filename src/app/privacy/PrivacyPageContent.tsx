"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, Database, Phone, Trash2, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const PrivacyPageContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";

  const sections = [
    {
      icon: Database,
      title: {
        en: "1. Information We Collect",
        ar: "1. البيانات التي نجمعها",
      },
      body: {
        en: "When you request a moving quote via our website form, phone (+966 53 032 8860), or WhatsApp, we collect only the details needed to schedule your move: your name, phone number, pickup and destination Riyadh districts (or Saudi city), move size, and any home walkthrough photos/videos you voluntarily share.",
        ar: "عند طلب عرض سعر عبر نموذج الموقع أو الاتصال الهاتفي (0530328860) أو الواتساب، نجمع فقط البيانات اللازمة لتنفيذ خدمتك: الاسم، رقم الجوال، حي الانطلاق والوصول بالرياض أو المدينة، حجم الأثاث، والصور أو المقاطع التي تشاركها طوعاً لتقدير التكلفة.",
      },
    },
    {
      icon: Lock,
      title: {
        en: "2. How We Use Your Data (Saudi PDPL Alignment)",
        ar: "2. كيف نستخدم بياناتك (وفق نظام حماية البيانات الشخصية السعودي)",
      },
      body: {
        en: "In alignment with the Saudi Personal Data Protection Law (PDPL), your contact and address details are used strictly to dispatch moving trucks, prepare gated compound security permits (when requested by you), issue invoices, and provide post-move support. We never sell or rent customer data to third-party marketers.",
        ar: "التزاماً بنظام حماية البيانات الشخصية في المملكة العربية السعودية، نستخدم بياناتك حصرياً لإرسال سيارات الدينا، وتنسيق تصاريح دخول الكمباوندات بناءً على طلبك، وإصدار الفواتير، وخدمة ما بعد النقل. ولا نبيع أو نؤجر بيانات العملاء لأي جهات تسويقية.",
      },
    },
    {
      icon: Eye,
      title: {
        en: "3. Analytics & Session Measurements",
        ar: "3. التحليلات وقياس الجلسات",
      },
      body: {
        en: "Our website uses Google Analytics (GA4) to understand aggregate traffic patterns (such as popular Riyadh districts and page load speed) and an anonymous session counter to prevent duplicate lead counts. No sensitive personal identifiers are stored in analytics reports.",
        ar: "يستخدم موقعنا خدمة Google Analytics (GA4) لقياس حركة الزوار بشكل إجمالي وتحسين سرعة وجودة الصفحات، بالإضافة إلى عداد جلسات مجهول الهوية دون تخزين بيانات شخصية حساسة.",
      },
    },
    {
      icon: Trash2,
      title: {
        en: "4. Data Retention, Access & Deletion Rights",
        ar: "4. مدة الاحتفاظ بالبيانات وحقوق الوصول والحذف",
      },
      body: {
        en: "We retain booking records only as long as necessary for warranty follow-up and Saudi commercial/tax compliance. You may request access to, correction of, or deletion of your inquiry details at any time by calling +966 53 032 8860 or messaging us on WhatsApp.",
        ar: "نحتفظ بسجلات الحجوزات للمدة اللازمة لضمان الخدمة والالتزامات النظامية فقط. ويحق لك في أي وقت طلب الاطلاع على بياناتك أو تعديلها أو حذفها عبر الاتصال أو مراسلتنا على 0530328860.",
      },
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          { name: { en: "Privacy Policy", ar: "سياسة الخصوصية" } },
        ]}
        badge={{ en: "Data Protection & PDPL", ar: "حماية البيانات والخصوصية" }}
        title={{ en: "Privacy Policy", ar: "سياسة الخصوصية وحماية البيانات" }}
        subtitle={{
          en: "How Riyadh Packers Movers collects, protects, and handles your booking information in compliance with Saudi data protection standards.",
          ar: "كيف تجمع شركة نقل عفش بالرياض بيانات الحجز وتحميها وتلتزم بخصوصية العملاء وفق الأنظمة السعودية.",
        }}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200/80 space-y-8">
          <div className="border-b border-slate-100 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                {isAr
                  ? "التزامنا بحماية خصوصية عملائنا بالرياض"
                  : "Our Commitment to Customer Privacy"}
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
                {isAr
                  ? "آخر تحديث: ديسمبر 2026 — تنطبق هذه السياسة على جميع الزوار وطالبي خدمات نقل العفش والتخزين."
                  : "Last Updated: December 2026 — Applies to all visitors and relocation customers of Riyadh Packers Movers."}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
              <span>{isAr ? "لا نبيع بياناتك أبداً" : "Zero Data Selling"}</span>
            </span>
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

          <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-5 space-y-2">
            <h3 className="text-base font-black text-[#002B49] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>
                {isAr
                  ? "أمان الصور ومقاطع المعاينة عبر واتساب"
                  : "Security of WhatsApp Survey Photos & Videos"}
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {isAr
                ? "الصور ومقاطع الفيديو المرسلة لتقدير حجم الأثاث تُستخدم فقط من قِبل فريق التشغيل والنجارين لتحديد مقاس الدينا وخامات التغليف المطلوبة، ولا تُنشر أو تُشارك خارج نطاق العملية."
                : "Walkthrough photos and videos shared for moving quotes are reviewed solely by our operations supervisor to assign the right Dyna truck size and packing supplies, and are never published."}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link href={localePath("/terms")} className="text-[#002B49] hover:underline">
                {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/refund-policy")} className="text-[#002B49] hover:underline">
                {isAr ? "سياسة الاسترداد والإلغاء" : "Refund Policy"}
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
