"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Navigation,
  Phone,
  Truck,
  ShieldCheck,
  Clock,
  HelpCircle,
  ChevronDown,
  DollarSign,
  Repeat,
  FileCheck2,
  ThermometerSnowflake,
  Scale,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { MovingCostCalculatorWidget } from "@/components/MovingCostCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import { RouteDetail } from "@/data/routesData";
import { SITE_CONFIG } from "@/config/site";

interface Props {
  route: RouteDetail;
}

export const RouteDetailContent: React.FC<Props> = ({ route }) => {
  const { lang } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const routeUrl =
    lang === "en"
      ? `${SITE_CONFIG.baseUrl}/en/routes/${route.slug}`
      : `${SITE_CONFIG.baseUrl}/routes/${route.slug}`;

  const routeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: route.name[lang],
        description: route.heroSubtitle[lang],
        url: routeUrl,
        image: `${SITE_CONFIG.baseUrl}/images/service-intercity.jpg`,
        provider: {
          "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`,
        },
        areaServed: [
          { "@type": "City", name: route.origin[lang] },
          { "@type": "Place", name: route.destination[lang] },
        ],
        offers: {
          "@type": "Offer",
          priceCurrency: "SAR",
          description: `${route.priceRange} (${route.distance}, ${route.transitTime})`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: route.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q[lang],
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a[lang],
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routeSchema) }}
      />
      {/* 1. Route Hero */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              {
                name: { en: "Intercity Routes", ar: "النقل بين المدن" },
                href: "/routes",
              },
              { name: route.name },
            ]}
          />

          <div className="max-w-4xl mx-auto text-center mt-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
              <Navigation className="w-3.5 h-3.5" />
              <span>
                {lang === "ar"
                  ? `رحلات نقل سريعة ومباشرة (${route.distance} - ${route.transitTime.split("(")[0]})`
                  : `Express Direct Highway Route (${route.distance} - ${route.transitTime})`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {lang === "ar" ? (
                <>
                  {route.name.ar} <br />
                  <span className="text-[#F5A623]">
                    دينا مقفلة وسريعة مع الفك والتركيب والضمان
                  </span>
                </>
              ) : (
                <>
                  {route.name.en} <br />
                  <span className="text-[#F5A623]">
                    Express Enclosed Truck Relocation
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
              {route.heroSubtitle[lang]}
            </p>

            {/* Quick Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? `السلام عليكم، أرغب بطلب دينا لنقل العفش (${route.name.ar}) بسعر ${route.priceRange}.`
                    : `Hello, I would like to book a moving truck for (${route.name.en}) with estimated price ${route.priceRange}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>
                  {lang === "ar"
                    ? `حجز رحلة ${route.destination.ar}`
                    : `Book ${route.destination.en} Move`}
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

      {/* 2. Route Metrics Dashboard */}
      <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Navigation className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "مسافة الطريق السريع" : "Highway Distance"}</span>
            </div>
            <p className="text-lg sm:text-xl font-black text-[#002B49]">
              {route.distance}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Clock className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "زمن الوصول والعبور" : "Transit Duration"}</span>
            </div>
            <p className="text-sm sm:text-base font-black text-[#002B49]">
              {route.transitTime.split("(")[0]}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <DollarSign className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "متوسط السعر بالريال" : "Price Range"}</span>
            </div>
            <p className="text-lg sm:text-xl font-black text-[#002B49]">
              {route.priceRange}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "مستوى الأمان" : "Safety Protection"}</span>
            </div>
            <p className="text-xs sm:text-sm font-black text-emerald-700">
              {lang === "ar" ? "ضمان شامل 100%" : "100% Insured Transit"}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Detailed Route Breakdown */}
      <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Overview & Fleet Details */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
              <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-slate-100 shadow-xs">
                <Image
                  src="/images/service-intercity.jpg"
                  alt={
                    lang === "ar"
                      ? `شاحنة دينا مقفلة لنقل العفش ${route.name.ar} (${route.distance})`
                      : `Enclosed Dyna moving truck for ${route.name.en} (${route.distance})`
                  }
                  title={route.name[lang]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white text-xs font-bold">
                    {lang === "ar"
                      ? `رحلات نقل سريعة ومباشرة بشاحنات دينا مقفلة على مسار (${route.distance})`
                      : `Direct express intercity moving across (${route.distance}) with enclosed Dyna`}
                  </span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
                {lang === "ar"
                  ? `تفاصيل خدمة ${route.name.ar}`
                  : `Route Overview: ${route.name.en}`}
              </h2>

              <div className="space-y-3">
                {route.overview[lang].map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-xs sm:text-sm text-slate-600 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 leading-relaxed">
                  <strong className="text-slate-800">
                    {lang === "ar" ? "مواصفات الشاحنات المستخدمة لخط السفر: " : "Fleet Specifications: "}
                  </strong>
                  {route.fleetUsed[lang]}
                </p>
              </div>

              {/* Mobile Route Benchmark Cards */}
              <div className="md:hidden pt-4 border-t border-slate-100 grid grid-cols-1 gap-2.5">
                {[
                  { k: lang === "ar" ? "المسافة الإجمالية" : "Highway Distance", v: route.distance },
                  { k: lang === "ar" ? "زمن الوصول" : "Estimated Transit", v: route.transitTime },
                  { k: lang === "ar" ? "نطاق السعر" : "2027 Price Range", v: route.priceRange, highlight: true },
                  { k: lang === "ar" ? "الطريق السريع" : "Primary Highway", v: route.highwaySpecs.highwayName[lang] },
                  { k: lang === "ar" ? "رحلة العودة" : "Return Trip", v: route.reverseRoute.name[lang] },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                    <span className="block text-[11px] font-bold text-slate-500">{item.k}</span>
                    <span className={`block text-xs font-black ${item.highlight ? "text-emerald-700" : "text-[#002B49]"}`}>
                      {item.v}
                    </span>
                  </div>
                ))}
              </div>

              {/* Structured Route Benchmark Table (Desktop) */}
              <div className="hidden md:block pt-4 border-t border-slate-100 overflow-x-auto">
                <table className="w-full text-start border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#002B49] text-white">
                      <th className="py-2.5 px-3 text-start font-bold rounded-ss-lg">{lang === "ar" ? "البند" : "Route Metric"}</th>
                      <th className="py-2.5 px-3 text-start font-bold rounded-se-lg">{lang === "ar" ? "التفاصيل" : "Specification"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#002B49]">{lang === "ar" ? "المسافة الإجمالية" : "Highway Distance"}</td>
                      <td className="py-2.5 px-3 text-slate-700">{route.distance}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#002B49]">{lang === "ar" ? "زمن الوصول" : "Estimated Transit"}</td>
                      <td className="py-2.5 px-3 text-slate-700">{route.transitTime}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#002B49]">{lang === "ar" ? "نطاق السعر" : "2027 Price Range"}</td>
                      <td className="py-2.5 px-3 font-black text-emerald-700">{route.priceRange}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#002B49]">{lang === "ar" ? "الطريق السريع" : "Primary Highway"}</td>
                      <td className="py-2.5 px-3 text-slate-700">{route.highwaySpecs.highwayName[lang]}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-[#002B49]">{lang === "ar" ? "رحلة العودة" : "Return Trip"}</td>
                      <td className="py-2.5 px-3 text-slate-700">{route.reverseRoute.name[lang]}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Highway Logistics & Regulatory Compliance */}
              {route.highwaySpecs && (
                <div className="pt-5 border-t border-slate-100 space-y-3">
                  <h3 className="text-sm font-black text-[#002B49] flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#F5A623]" />
                    <span>
                      {lang === "ar"
                        ? "المعايير اللوجستية والأنظمة المعتمدة على هذا المسار"
                        : "Highway Logistics & Regulatory Standards"}
                    </span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="font-bold text-[#002B49] block">
                        {lang === "ar" ? "الطريق ونقاط التفتيش الرئيسية:" : "Highway & Security Checkpoints:"}
                      </span>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        {route.highwaySpecs.checkpoints[lang]}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="font-bold text-[#002B49] block flex items-center gap-1">
                        <ThermometerSnowflake className="w-3.5 h-3.5 text-blue-500" />
                        <span>{lang === "ar" ? "الحماية المناخية والتغليف:" : "Climate & Thermal Protection:"}</span>
                      </span>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        {route.highwaySpecs.climateProtection[lang]}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 sm:col-span-2">
                      <span className="font-bold text-[#002B49] block flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5 text-amber-500" />
                        <span>{lang === "ar" ? "منصة بيان وموازين هيئة النقل:" : "Bayan Electronic Manifest & Axle Scales:"}</span>
                      </span>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        {route.highwaySpecs.weighStationCompliance[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Highway Packing & Protection Visual */}
                  <div className="relative w-full h-48 sm:h-60 rounded-2xl overflow-hidden border border-slate-100 shadow-xs mt-4">
                    <Image
                      src="/images/service-packing.jpg"
                      alt={
                        lang === "ar"
                          ? `تغليف الأثاث 3 طبقات لحمايته أثناء ${route.name.ar}`
                          : `3-layer highway furniture packing and strapping for ${route.name.en}`
                      }
                      title={
                        lang === "ar"
                          ? `تغليف السفر الطويل - ${route.name.ar}`
                          : `Long-haul protective packing - ${route.name.en}`
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-4">
                      <span className="text-white text-xs font-bold">
                        {lang === "ar"
                          ? `تغليف ثلاثي بالفقاعات والشرنك وتثبيت محكم لرحلة ${route.destination.ar}`
                          : `Triple-layer bubble & stretch wrapping secured for ${route.destination.en}`}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Route Features */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-sm font-black text-[#002B49]">
                  {lang === "ar" ? "مزايا خدمة النقل على هذا الخط:" : "Route Highlights:"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {route.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1"
                    >
                      <h4 className="text-xs font-black text-[#002B49]">
                        {feat.title[lang]}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {feat.desc[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reverse Route & Backhaul Discount Card */}
            {route.reverseRoute && (
              <div className="bg-gradient-to-br from-amber-50 via-white to-orange-50 border-2 border-amber-300/80 p-6 sm:p-8 rounded-3xl shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-900 text-xs font-black">
                    <Repeat className="w-3.5 h-3.5 text-amber-600" />
                    <span>{route.reverseRoute.name[lang]}</span>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                    {route.reverseRoute.discountNotice[lang]}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-[#002B49]">
                    {route.reverseRoute.headline[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {route.reverseRoute.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-amber-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="text-slate-600">
                    <strong className="text-slate-900">{lang === "ar" ? "جدول الرحلات: " : "Schedule: "}</strong>
                    <span>{route.reverseRoute.departureSchedule[lang]}</span>
                  </div>

                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? `السلام عليكم، أرغب بحجز رحلة عودة (${route.reverseRoute.name.ar}) بسعر مخفض.`
                        : `Hello, I want to book a discounted return route (${route.reverseRoute.name.en}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-colors shadow-xs"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                    <span>{lang === "ar" ? "حجز رحلة العودة" : "Book Return Leg"}</span>
                  </a>
                </div>
              </div>
            )}

            {/* 4-Stage Protocol */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-black text-[#002B49]">
                {lang === "ar" ? "مراحل تنفيذ الرحلة خطوة بخطوة" : "Execution Workflow"}
              </h3>
              <div className="space-y-3">
                {route.process.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center font-black text-xs flex-shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#002B49]">
                        {step.title[lang]}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {step.desc[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Booking Card (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#002B49] text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-5 border border-slate-700 sticky top-24">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
                <Truck className="w-3.5 h-3.5" />
                <span>{lang === "ar" ? "دينا مخصصة لخط السفر" : "Dedicated Highway Dyna"}</span>
              </div>

              <div>
                <span className="text-[11px] uppercase text-slate-400 font-bold block">
                  {lang === "ar" ? "التكلفة التقديرية:" : "Estimated Price:"}
                </span>
                <span className="text-2xl font-black text-[#F5A623]">
                  {route.priceRange}
                </span>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {lang === "ar"
                    ? "السعر يشمل الفك بالرياض، التغليف المزدوج، شحن الدينا المقفلة، والتسليم مع التركيب."
                    : "Includes dismantling, reinforced highway packaging, transport, and reassembly at destination."}
                </p>
              </div>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? `السلام عليكم، أحتاج حجز دينا لنقل أثاث (${route.name.ar}).`
                    : `Hello, I need to book furniture moving for (${route.name.en}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{lang === "ar" ? "حجز الرحلة بالواتساب" : "Book Route via WhatsApp"}</span>
              </a>

              <a
                href={`tel:+${phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-xs shadow-md transition-all"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{lang === "ar" ? "اتصال هاتفي مباشر" : "Direct Phone Call"}</span>
              </a>

              {/* Safety Badges */}
              <div className="pt-4 border-t border-slate-700/60 space-y-2 text-[11px] text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0" />
                  <span>{lang === "ar" ? "وثيقة نقل إلكترونية معتمدة عبر منصة بيان" : "Bayan Electronic Transport Manifest"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0" />
                  <span>{lang === "ar" ? "تأمين شامل ضد أضرار وحوادث الطرق السريعة" : "100% Comprehensive Road Safety Transit"}</span>
                </div>
              </div>
            </div>

            {/* Price Guide Link Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "جدول أسعار النقل الكامل 2027" : "Full 2027 Price Guide"}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {lang === "ar" ? "اطلع على أسعار الشقق والفلل" : "Check pricing for all apartment & villa sizes"}
                </p>
              </div>
              <Link
                href="/prices"
                className="px-3.5 py-2 bg-[#002B49] text-white hover:bg-[#F5A623] hover:text-[#002B49] rounded-xl text-xs font-bold transition-colors flex-shrink-0"
              >
                {lang === "ar" ? "الأسعار" : "Prices"}
              </Link>
            </div>

            {/* Fleet Guide Link Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "مواعيد منع الشاحنات وأسطولنا" : "Fleet & Truck Ban Hours"}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {lang === "ar" ? "ساعات حركة الدينا في الرياض" : "Dyna movement hours & permit guide"}
                </p>
              </div>
              <Link
                href="/fleet"
                className="px-3.5 py-2 bg-[#002B49] text-white hover:bg-[#F5A623] hover:text-[#002B49] rounded-xl text-xs font-bold transition-colors flex-shrink-0"
              >
                {lang === "ar" ? "الأسطول" : "Fleet"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Interactive Route Cost Calculator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <MovingCostCalculatorWidget
          defaultScope="intercity"
          defaultCitySlug={route.slug}
          defaultProperty="2br"
          heading={{
            ar: `حاسبة تكلفة ${route.name.ar} (2027)`,
            en: `${route.name.en} — Instant Cost Calculator`,
          }}
          subheading={{
            ar: `احسب التكلفة التقديرية للنقل من الرياض إلى ${route.destination.ar} حسب حجم السكن والتغليف والمكيفات مع خيار خصم رحلات العودة 25%.`,
            en: `Estimate your SAR moving range from Riyadh to ${route.destination.en} with optional 25% return-trip backhaul savings.`,
          }}
        />
      </div>

      {/* 4. Route FAQs */}
      <PackingVideosSection
        badgeText={{
          en: `Intercity Packing: ${route.name.en}`,
          ar: `تغليف السفر الطويل: ${route.name.ar}`,
        }}
        titleText={{
          en: `Long-Distance Furniture Wrapping for ${route.name.en}`,
          ar: `تغليف الأثاث للمسافات الطويلة: ${route.name.ar}`,
        }}
        subtitleText={{
          en: `Before departing on the ${route.distance} highway journey, our crew applies heavy-duty bubble wrap, stretch film, and thermal padding.`,
          ar: `قبل الانطلاق لمسافة ${route.distance}، يطبق فريقنا تغليفاً مضاعفاً بالفقاعات والاسترتش لحماية الأثاث على الطريق السريع.`,
        }}
      />

      <section className="py-12 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
            {lang === "ar"
              ? `أسئلة شائعة حول ${route.name.ar}`
              : `Route FAQs: ${route.name.en}`}
          </h2>
        </div>

        <div className="space-y-3">
          {route.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  id={`route-faq-q-${idx}`}
                  aria-controls={`route-faq-a-${idx}`}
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
                  id={`route-faq-a-${idx}`}
                  role="region"
                  aria-labelledby={`route-faq-q-${idx}`}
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
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {lang === "ar"
              ? `احجز دينا لنقل عفشك إلى ${route.destination.ar} الآن`
              : `Book Your Direct Route to ${route.destination.en} Now`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {lang === "ar"
              ? "فريق عمل متخصص وتجهيز شاحنات الدينا بأحزمة الأمان لضمان وصول منقولاتك سليمة 100%."
              : "Specialized highway relocation crews and heavy-duty enclosed Dyna trucks for guaranteed safe transit."}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? `السلام عليكم، أحتاج حجز دينا نقل عفش (${route.name.ar}).`
                  : `Hello, I need to book a move (${route.name.en}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>{lang === "ar" ? "تواصل واتساب مباشر" : "WhatsApp Booking"}</span>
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
