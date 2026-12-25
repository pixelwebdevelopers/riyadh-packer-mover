"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileText, Clock, CreditCard, Phone, Truck, Scale } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const TermsPageContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const phoneRaw = "966530328860";

  const sections = [
    {
      icon: FileText,
      title: {
        en: "1. Service Scope & Fixed-Price Quotes",
        ar: "1. نطاق الخدمة والتسعيرة الثابتة",
      },
      body: {
        en: "All moving, packing, carpentry, and split AC quotes are confirmed upfront via phone or WhatsApp (+966 53 032 8860) based on room count, floor level, elevator availability, packing tier, and distance. Once agreed before loading begins, there are no hidden fees.",
        ar: "يتم تأكيد جميع أسعار النقل والتغليف والنجارة وفك وتركيب المكيفات مسبقاً عبر الهاتف أو الواتساب (0530328860) بناءً على عدد الغرف والدور وتوفر المصعد ومستوى التغليف والمسافة، دون أي رسوم خفية بعد الاتفاق.",
      },
    },
    {
      icon: ShieldCheck,
      title: {
        en: "2. Furniture Protection & Damage Guarantee",
        ar: "2. ضمان سلامة الأثاث والمسؤولية",
      },
      body: {
        en: "Riyadh Packers Movers takes full responsibility for items packed, dismantled, loaded, and reassembled by our crew. Any accidental damage caused during transit by our team is covered under our repair-or-compensation guarantee when reported during delivery inspection.",
        ar: "تتحمل شركة نقل عفش بالرياض المسؤولية الكاملة عن الأثاث الذي يتم تغليفه وفكه وتحميله وتركيبه بواسطة طاقمنا، مع الالتزام بالإصلاح أو التعويض العادل عن أي ضرر ناتج عن النقل عند المعاينة وقت التسليم.",
      },
    },
    {
      icon: Clock,
      title: {
        en: "3. Scheduling, Access & Rescheduling",
        ar: "3. المواعيد وتصاريح الدخول وإعادة الجدولة",
      },
      body: {
        en: "Customers are responsible for securing gated compound gate passes, commercial tower service-elevator bookings, and utility power for AC testing where required. Free rescheduling is available up to 12 hours before your scheduled pickup window.",
        ar: "يلتزم العميل باستخراج تصاريح دخول المجمعات السكنية (الكمباوند) أو حجز مصاعد الخدمة في الأبراج التجارية وتوفر الكهرباء لفحص المكيفات، ويمكن تعديل الموعد مجاناً قبل وقت التحميل بـ 12 ساعة.",
      },
    },
    {
      icon: CreditCard,
      title: {
        en: "4. Payment Terms & Valuables Policy",
        ar: "4. شروط الدفع وسياسة المقتنيات الشخصية",
      },
      body: {
        en: "Payment is due upon satisfactory completion of unloading and reassembly via Cash, Mada, Credit Card, Bank Transfer, or STC Pay. Personal jewelry, cash, passports, and confidential documents should remain in the customer's personal custody during relocation.",
        ar: "يتم سداد قيمة الخدمة بعد إتمام النقل والتركيب والمعاينة عبر الدفع النقدي، مدى، البطاقة الائتمانية، التحويل البنكي، أو STC Pay. يُنصح باحتفاظ العميل بالمجوهرات والنقود والأوراق الرسمية في عهدته الشخصية.",
      },
    },
    {
      icon: Truck,
      title: {
        en: "5. Intercity Bayan Manifest & Storage Rules",
        ar: "5. وثيقة النقل (بيان) وشروط التخزين",
      },
      body: {
        en: "All intercity household shipments from Riyadh operate under Transport General Authority (TGA) rules with Bayan electronic manifests. Hazardous, flammable, or prohibited items under Saudi law are not accepted for transport or storage.",
        ar: "تخضع جميع رحلات النقل بين المدن لأنظمة الهيئة العامة للنقل وإصدار وثيقة بيان الإلكترونية. ولا يُسمح بنقل أو تخزين أي مواد خطرة أو قابلة للاشتعال أو محظورة نظاماً.",
      },
    },
    {
      icon: Scale,
      title: {
        en: "6. Governing Law & Policy Links",
        ar: "6. النظام المعمول به والسياسات المرتبطة",
      },
      body: {
        en: "These terms are governed by the laws of the Kingdom of Saudi Arabia. Please also review our Privacy Policy, Refund & Cancellation Policy, and Cookie Policy for complete details on data protection and booking refunds.",
        ar: "تخضع هذه الشروط لأنظمة المملكة العربية السعودية. كما يُرجى مراجعة سياسة الخصوصية، سياسة الاسترداد والإلغاء، وسياسة ملفات تعريف الارتباط للاطلاع على تفاصيل حماية البيانات واسترداد العربون.",
      },
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          { name: { en: "Terms & Conditions", ar: "الشروط والأحكام" } },
        ]}
        badge={{ en: "Official Service Policy", ar: "سياسة الخدمة الرسمية" }}
        title={{ en: "Terms & Conditions", ar: "الشروط والأحكام وضمان الخدمة" }}
        subtitle={{
          en: "Booking policy, transparent pricing terms, furniture safety guarantee, and customer rights at Riyadh Packers Movers.",
          ar: "سياسة الحجز، التسعير الشفاف، ضمان سلامة الأثاث، وحقوق العملاء لدى شركة نقل عفش بالرياض.",
        }}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200/80 space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar"
                ? "شروط تقديم خدمات نقل العفش والتغليف"
                : "Service Terms & Relocation Guarantee"}
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
              {lang === "ar"
                ? "تنطبق هذه الشروط على جميع طلبات النقل السكني والتجاري والنقل بين المدن المقدمة عبر موقعنا أو أرقامنا الرسمية."
                : "These terms apply to all residential, corporate, packing, carpentry, AC, and intercity moving bookings arranged with Riyadh Packers Movers."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-[#002B49]">
                    {lang === "ar" ? item.title.ar : item.title.en}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === "ar" ? item.body.ar : item.body.en}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-600">
              <Link href={localePath("/privacy")} className="text-[#002B49] hover:underline">
                {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/refund-policy")} className="text-[#002B49] hover:underline">
                {lang === "ar" ? "سياسة الاسترداد" : "Refund Policy"}
              </Link>
              <span className="text-slate-300">|</span>
              <Link href={localePath("/cookie-policy")} className="text-[#002B49] hover:underline">
                {lang === "ar" ? "سياسة الكوكيز" : "Cookie Policy"}
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#002B49] text-white font-bold text-sm hover:bg-[#003b63] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span dir="ltr">0530328860</span>
              </a>
              <a
                href={`https://wa.me/${phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:bg-[#1ebe5d] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href={localePath("/contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-[#002B49] font-bold text-sm hover:bg-slate-100 transition-colors"
              >
                {lang === "ar" ? "تواصل معنا" : "Contact Us"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
