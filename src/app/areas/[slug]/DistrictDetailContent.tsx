"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Truck,
  ShieldCheck,
  Clock,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  Navigation,
  Building,
  Home,
  Layers,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useLanguage } from "@/context/LanguageContext";
import { DistrictDetail } from "@/data/districtsData";

interface Props {
  district: DistrictDetail;
}

export const DistrictDetailContent: React.FC<Props> = ({ district }) => {
  const { lang, dir } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. District Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              {
                name: { en: "Riyadh Districts", ar: "أحياء الرياض" },
                href: "/areas",
              },
              { name: district.name },
            ]}
          />

          <div className="max-w-4xl mx-auto text-center mt-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {lang === "ar"
                  ? `خدمة نقل عفش معتمدة في ${district.name.ar} (${district.zone.ar})`
                  : `Certified Moving Services in ${district.name.en} (${district.zone.en})`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {lang === "ar" ? (
                <>
                  شركة نقل عفش في {district.name.ar} <br />
                  <span className="text-[#F5A623]">
                    دينا مجهزة مع الفك والتركيب والتغليف
                  </span>
                </>
              ) : (
                <>
                  Movers &amp; Packers in {district.name.en} <br />
                  <span className="text-[#F5A623]">
                    Closed Dyna Trucks &amp; Master Carpenters
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
              {district.heroSubtitle[lang]}
            </p>

            {/* Quick Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? `السلام عليكم، أرغب بطلب دينا نقل عفش في ${district.name.ar}.`
                    : `Hello, I would like to book a moving truck in ${district.name.en}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>
                  {lang === "ar"
                    ? `حجز دينا في ${district.arabicName}`
                    : `Book Dyna in ${district.name.en}`}
                </span>
              </a>

              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-md transition-all"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{phoneFormatted}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Logistics Specs at a Glance */}
      <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Clock className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "سرعة الوصول للحي" : "Arrival Speed"}</span>
            </div>
            <p className="text-sm sm:text-base font-black text-[#002B49]">
              {lang === "ar" ? "15 - 25 دقيقة فقط" : "15 - 25 Mins Average"}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Truck className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "نوع الشاحنات المتمركزة" : "Stationed Trucks"}</span>
            </div>
            <p className="text-sm sm:text-base font-black text-[#002B49]">
              {lang === "ar" ? "دينا مقفلة مجهزة 4.5م" : "4.5m Closed Dyna"}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Home className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "متوسط الأسعار بالحي" : "Price Range"}</span>
            </div>
            <p className="text-sm sm:text-base font-black text-[#002B49]">
              {district.startingPrice}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "ضمان الأمان" : "Safety Guarantee"}</span>
            </div>
            <p className="text-sm sm:text-base font-black text-emerald-700">
              {lang === "ar" ? "ضمان 100% ضد الخدش" : "100% Zero-Damage"}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Detailed Local Overview & Housing Logistics */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Context (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden border border-slate-100 shadow-xs">
                <Image
                  src="/images/fleet-dyna-medium.jpg"
                  alt={lang === "ar" ? `دينا نقل عفش مجهزة في ${district.name.ar}` : `Enclosed Dyna moving truck serving ${district.name.en}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white text-xs font-bold">
                    {lang === "ar"
                      ? `خدمة نقل وتوصيل فورية في ${district.name.ar} مع الفك والتركيب والتغليف`
                      : `Fast local dispatch and turnkey furniture moving in ${district.name.en}`}
                  </span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
                {lang === "ar"
                  ? `تفاصيل نقل العفش والأثاث في ${district.name.ar}`
                  : `Relocation Expertise in ${district.name.en}`}
              </h2>
              {district.overview[lang].map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-xs sm:text-sm text-slate-600 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-sm font-black text-[#002B49]">
                  {lang === "ar"
                    ? `أهم الشوارع والمحاور الرئيسية في ${district.name.ar}:`
                    : `Key Arteries & Roads in ${district.name.en}:`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {district.keyRoads.map((road, rIdx) => (
                    <div
                      key={rIdx}
                      className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#002B49] flex-shrink-0" />
                      <span>{road}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 leading-relaxed">
                  <strong className="text-slate-800">
                    {lang === "ar" ? "طبيعة المباني والمداخل: " : "Building & Parking Logistics: "}
                  </strong>
                  {district.logisticsNotes[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Real Local Job Case Study Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-[#002B49] to-[#001D33] text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-5 border border-slate-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{lang === "ar" ? "نموذج عملية نقل حقيقية بالحي" : "Real Local Move Example"}</span>
              </div>

              <div>
                <h3 className="text-lg font-black text-white">
                  {district.sampleJob.title[lang]}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  {district.sampleJob.details[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase text-slate-400 font-bold block">
                    {lang === "ar" ? "التكلفة الإجمالية:" : "Total Price:"}
                  </span>
                  <span className="text-xl font-black text-[#F5A623]">
                    {district.sampleJob.price}
                  </span>
                </div>
                <div className="text-end">
                  <span className="text-[11px] uppercase text-slate-400 font-bold block">
                    {lang === "ar" ? "الوقت المستغرق:" : "Duration:"}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {district.typicalDuration}
                  </span>
                </div>
              </div>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? `السلام عليكم، أرغب بحجز خدمة نقل مماثلة في ${district.name.ar}.`
                    : `Hello, I want to book a similar move in ${district.name.en}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-xs shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#002B49]" />
                <span>{lang === "ar" ? "طلب تسعيرة مماثلة بالواتساب" : "Request Similar Quote"}</span>
              </a>
            </div>

            {/* Price Guide Card Link */}
            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black text-amber-900">
                  {lang === "ar" ? "هل تريد معرفة الأسعار لكافة الأحجام؟" : "Want to see full pricing for all home sizes?"}
                </p>
                <p className="text-[11px] text-amber-700 mt-0.5">
                  {lang === "ar" ? "اطلع على جدول الأسعار الرسمي لعام 2026" : "Check our official 2026 price guide table"}
                </p>
              </div>
              <Link
                href="/prices"
                className="px-3.5 py-2 bg-[#002B49] text-white hover:bg-[#F5A623] hover:text-[#002B49] rounded-xl text-xs font-bold transition-colors flex-shrink-0"
              >
                {lang === "ar" ? "جدول الأسعار" : "Price Guide"}
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Local FAQs */}
      <section className="py-12 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
            {lang === "ar"
              ? `أسئلة شائعة حول نقل العفش في ${district.name.ar}`
              : `Moving FAQs in ${district.name.en}`}
          </h2>
        </div>

        <div className="space-y-3">
          {district.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  id={`dist-faq-q-${idx}`}
                  aria-controls={`dist-faq-a-${idx}`}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 text-start font-bold text-sm text-[#002B49] flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                    <span>{faq.q[lang]}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-[#002B49]" : ""
                    }`}
                  />
                </button>

                <div
                  id={`dist-faq-a-${idx}`}
                  role="region"
                  aria-labelledby={`dist-faq-q-${idx}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "max-h-[500px] opacity-100 px-5 pb-5 pt-2 border-t border-slate-100 bg-white"
                      : "max-h-0 opacity-0 px-5"
                  }`}
                >
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Bottom Direct Dispatch Strip */}
      <section className="bg-[#002B49] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black">
            {lang === "ar"
              ? `احجز دينا نقل عفش في ${district.name.ar} الآن`
              : `Book Your Moving Truck in ${district.name.en} Now`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {lang === "ar"
              ? "سياراتنا متواجدة وجاهزة للتحرك السريع مع طاقم النجارين وعمال التحميل والتغليف."
              : "Our trucks and crew are stationed nearby ready for immediate dispatch across this district."}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? `السلام عليكم، أحتاج دينا نقل عفش في ${district.name.ar}.`
                  : `Hello, I need a moving Dyna in ${district.name.en}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>{lang === "ar" ? "تواصل واتساب مباشر" : "WhatsApp Dispatch"}</span>
            </a>
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-md transition-all"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{phoneFormatted}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
