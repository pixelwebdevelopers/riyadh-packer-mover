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
  HelpCircle,
  ChevronDown,
  Navigation,
  Building,
  Home,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Wind,
  Lock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { MovingCostCalculatorWidget } from "@/components/MovingCostCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import type { DistrictDetail } from "@/data/districtsData";
import type { DistrictLayoutVariant, DistrictSummary } from "@/data/districtRegistry";
import { SITE_CONFIG } from "@/config/site";

interface Props {
  district: DistrictDetail;
  variant: DistrictLayoutVariant;
  nearbyDistricts: DistrictSummary[];
}

const VARIANT_IMAGES: Record<DistrictLayoutVariant, string> = {
  "villa-residential": "/images/service-residential.jpg",
  "commercial-tower": "/images/service-commercial.jpg",
  "compact-urban": "/images/fleet-wanait.jpg",
  "diplomatic-compound": "/images/service-packing.jpg",
  "family-suburban": "/images/fleet-dyna-medium.jpg",
};

const VARIANT_H1_SUBTITLE: Record<DistrictLayoutVariant, { en: string; ar: string }> = {
  "villa-residential": {
    en: "Villa & Duplex Relocation with Jumbo Dyna Fleet",
    ar: "نقل الفلل والدبلكسات بدينا جامبو وحماية شاملة",
  },
  "commercial-tower": {
    en: "Corporate Tower, Office & Luxury Apartment Movers",
    ar: "نقل المكاتب والأبراج والشقق الفاخرة بتصاريح معتمدة",
  },
  "compact-urban": {
    en: "Compact Wanait, Narrow-Street & Stair-Carry Movers",
    ar: "ونيت ودينا صغيرة للشوارع الضيقة والأدوار العليا",
  },
  "diplomatic-compound": {
    en: "White-Glove Compound & Gate-Cleared Relocation",
    ar: "نقل عفش راقٍ بتصاريح دخول المجمعات والفلل المحمية",
  },
  "family-suburban": {
    en: "Closed Dyna Trucks, Carpentry & Split AC Setup",
    ar: "دينا مجهزة مع فك وتركيب الغرف والمكيفات والضمان",
  },
};

export const DistrictDetailContent: React.FC<Props> = ({
  district,
  variant,
  nearbyDistricts,
}) => {
  const { lang, dir, localePath } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const featureImage = district.heroImage || VARIANT_IMAGES[variant];
  const pageUrl =
    lang === "ar"
      ? `${SITE_CONFIG.baseUrl}/ar/areas/${district.slug}`
      : `${SITE_CONFIG.baseUrl}/areas/${district.slug}`;

  const districtSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name:
          lang === "ar"
            ? `نقل عفش في ${district.name.ar}`
            : `Movers & Packers in ${district.name.en}`,
        serviceType: "Furniture Moving and Packing",
        provider: {
          "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`,
        },
        areaServed: {
          "@type": "Place",
          name: `${district.name.en}, ${district.zone.en}, Riyadh, Saudi Arabia`,
          alternateName: `${district.name.ar}، ${district.zone.ar}، الرياض`,
        },
        url: pageUrl,
        offers: {
          "@type": "Offer",
          priceCurrency: "SAR",
          price: district.startingPrice.replace(/[^\d]/g, "") || "350",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: district.faqs.map((f) => ({
          "@type": "Question",
          name: f.q[lang],
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a[lang],
          },
        })),
      },
    ],
  };

  const renderVariantBanner = () => {
    if (variant === "commercial-tower") {
      return (
        <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <Building className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "تنسيق مصاعد الخدمة والأبراج" : "Service Elevator Coordination"}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "تجهيز تصاريح الدخول ومواعيد التحميل المسائية للأبراج والمكاتب."
                    : "Pre-booked loading dock windows and protective padding for tower elevators."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "حماية الأجهزة والمكاتب" : "IT & Workstation Crating"}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "صناديق مبطنة للشاشات والأجهزة المكتبية مع ترقيم كامل للمكاتب."
                    : "Anti-static bubble wrapping and numbered crates for corporate equipment."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <Clock className="w-5 h-5 text-[#002B49] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? `تغطية تبدأ من ${district.startingPrice}` : `Rates from ${district.startingPrice}`}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? `متوسط مدة التنفيذ: ${district.typicalDuration}`
                    : `Typical completion: ${district.typicalDuration}`}
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (variant === "compact-urban") {
      return (
        <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-6">
          <div className="bg-white rounded-3xl border border-amber-200/80 shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-amber-50/60">
              <Truck className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "سيارات مناسبة للشوارع الضيقة" : "Narrow-Street Fleet Access"}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "ونيت 2 طن ودينا 4.2م للدخول السهل إلى الممرات والمداخل المزدحمة."
                    : "Agile 2-ton Wanait & 4.2m Dyna trucks built for tight urban streets."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "طاقم متخصص للأدوار بدون مصعد" : "Stair-Carry Specialists"}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "أحزمة حمل احترافية لإنزال الأثاث بأمان من الأدوار العليا والسلالم."
                    : "Trained 4–6 mover stair teams with lifting straps for walk-up apartments."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <Clock className="w-5 h-5 text-[#002B49] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? `أسعار اقتصادية من ${district.startingPrice}` : `Economy Moves from ${district.startingPrice}`}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? `نقل سريع في نفس اليوم (${district.typicalDuration})`
                    : `Fast same-day turnaround (${district.typicalDuration})`}
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (variant === "diplomatic-compound") {
      return (
        <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <Lock className="w-5 h-5 text-[#002B49] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "تصاريح المجمعات والهوية المعتمدة" : "Gate Pass & Security Clearance"}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "تجهيز بيانات السائقين والمركبات مسبقاً لدخول المجمعات المغلقة بسلاسة."
                    : "Pre-registered driver IDs & vehicle docs for gated compound approvals."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <ShieldCheck className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? "تغليف شامل للتحف والأثاث الفاخر" : "White-Glove Full-Pack Service"}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {lang === "ar"
                    ? "تغليف ثلاثي الطبقات للرخام، الكريستال، واللوحات الفنية والملابس."
                    : "Wardrobe cartons, custom art crating, and full marble/parquet floor runners."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50">
              <Home className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-black text-[#002B49]">
                  {lang === "ar" ? `تبدأ من ${district.startingPrice}` : `Packages from ${district.startingPrice}`}
                </h2>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {district.housingType[lang]}
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    }

    // Default metrics dashboard ("villa-residential" & "family-suburban")
    return (
      <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto -mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Clock className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "الأسعار تبدأ من" : "Starting Price"}</span>
            </div>
            <p className="text-lg sm:text-xl font-black text-[#002B49]">
              {district.startingPrice}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Truck className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "مدة التنفيذ المعتادة" : "Typical Duration"}</span>
            </div>
            <p className="text-lg sm:text-xl font-black text-[#002B49]">
              {district.typicalDuration}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              {variant === "family-suburban" ? (
                <Wind className="w-4 h-4 text-[#F5A623]" />
              ) : (
                <Home className="w-4 h-4 text-[#F5A623]" />
              )}
              <span>
                {lang === "ar" ? "طبيعة السكن بالحي" : "Housing Profile"}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-700 leading-snug">
              {district.housingType[lang]}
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
    );
  };

  const flipColumns = variant === "compact-urban" || variant === "diplomatic-compound";

  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(districtSchema) }}
      />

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
                    {VARIANT_H1_SUBTITLE[variant].ar}
                  </span>
                </>
              ) : (
                <>
                  Movers &amp; Packers in {district.name.en} <br />
                  <span className="text-[#F5A623]">
                    {VARIANT_H1_SUBTITLE[variant].en}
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
                    ? `السلام عليكم، أحتاج حجز دينا نقل عفش في ${district.name.ar}.`
                    : `Hello, I need a moving truck in ${district.name.en}, Riyadh.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>
                  {lang === "ar"
                    ? `حجز دينا في ${district.arabicName}`
                    : `Book ${district.name.en} Crew`}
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

      {/* 2. Variant-Specific Highlights / Metrics Dashboard */}
      {renderVariantBanner()}

      {/* 3. Detailed Local Overview & Housing Logistics */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Context (7 Cols) */}
          <div className={`lg:col-span-7 space-y-6 ${flipColumns ? "lg:order-2" : ""}`}>
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden border border-slate-100 shadow-xs">
                <Image
                  src={featureImage}
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  alt={
                    lang === "ar"
                      ? `دينا نقل عفش مجهزة في ${district.name.ar}`
                      : `Enclosed Dyna moving truck serving ${district.name.en}`
                  }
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

              {/* Optional Custom Service Highlights */}
              {district.serviceHighlights && district.serviceHighlights.length > 0 && (
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {district.serviceHighlights.map((sh, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1"
                    >
                      <h3 className="text-xs font-black text-[#002B49]">{sh.title[lang]}</h3>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {sh.desc[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              )}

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
          <div className={`lg:col-span-5 space-y-6 ${flipColumns ? "lg:order-1" : ""}`}>
            <div className="bg-gradient-to-br from-[#002B49] to-[#001D33] text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-5 border border-slate-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {lang === "ar" ? "نموذج عملية نقل حقيقية بالحي" : "Real Local Move Example"}
                </span>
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
                <span>
                  {lang === "ar" ? "طلب تسعيرة مماثلة بالواتساب" : "Request Similar Quote"}
                </span>
              </a>
            </div>

            {/* Optional Local Moving Tips */}
            {district.accessTips && district.accessTips[lang].length > 0 && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-3 shadow-xs">
                <h3 className="text-sm font-black text-[#002B49]">
                  {lang === "ar"
                    ? `نصائح النقل في ${district.name.ar}`
                    : `Local Moving Tips for ${district.name.en}`}
                </h3>
                <ul className="space-y-2">
                  {district.accessTips[lang].map((tip, tIdx) => (
                    <li
                      key={tIdx}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Price Guide Card Link */}
            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black text-amber-900">
                  {lang === "ar"
                    ? "هل تريد معرفة الأسعار لكافة الأحجام؟"
                    : "Want to see full pricing for all home sizes?"}
                </p>
                <p className="text-[11px] text-amber-700 mt-0.5">
                  {lang === "ar"
                    ? "اطلع على جدول الأسعار الرسمي لعام 2027"
                    : "Check our official 2027 price guide table"}
                </p>
              </div>
              <Link
                href={localePath("/prices")}
                className="px-3.5 py-2 bg-[#002B49] text-white hover:bg-[#F5A623] hover:text-[#002B49] rounded-xl text-xs font-bold transition-colors flex-shrink-0"
              >
                {lang === "ar" ? "جدول الأسعار" : "Price Guide"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Structured Moving Cost, Fleet & Duration Table (SEO + AI Extraction) */}
      <section className="py-8 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
              {lang === "ar"
                ? `جدول أسعار ومواصفات نقل العفش في ${district.name.ar} (2027)`
                : `2027 Moving Cost, Truck & Crew Guide for ${district.name.en}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {lang === "ar"
                ? `تقديرات شاملة لسيارة الدينا المقفلة والعمالة والفك والتركيب داخل ${district.name.ar} (${district.zone.ar}).`
                : `Transparent SAR benchmarks including closed Dyna truck, loading crew, and carpentry in ${district.name.en}, ${district.zone.en}.`}
            </p>
          </div>
          {/* Mobile Rate Cards */}
          <div className="md:hidden space-y-3">
            {[
              {
                size: lang === "ar" ? "استوديو / غرفة واحدة" : "Studio / Single Room",
                vehicle: lang === "ar" ? "ونيت مقفل / دينا 4.2م" : "Closed Wanait / 4.2m Dyna",
                crew: lang === "ar" ? "2–3 عمال (2–3 ساعات)" : "2–3 Movers (2–3 hrs)",
                rate: `${district.startingPrice} – 450 SAR`,
              },
              {
                size: lang === "ar" ? "شقة غرفتين وصالة" : "2-Bedroom Apartment",
                vehicle: lang === "ar" ? "دينا مقفلة 4.5 متر" : "4.5m Closed Box Dyna",
                crew: lang === "ar" ? "3–4 عمال + نجار (3–4 ساعات)" : "3–4 Movers + Carpenter (3–4 hrs)",
                rate: "450 – 650 SAR",
              },
              {
                size: lang === "ar" ? "شقة 3 غرف وصالة" : "3-Bedroom Apartment",
                vehicle: lang === "ar" ? "دينا جامبو 6 متر" : "6m Jumbo Closed Dyna",
                crew: lang === "ar" ? `4–5 عمال + نجار (${district.typicalDuration})` : `4–5 Movers + Carpenter (${district.typicalDuration})`,
                rate: "650 – 950 SAR",
              },
              {
                size: lang === "ar" ? "فيلا / دبلكس عائلي" : "Family Villa / Duplex",
                vehicle: lang === "ar" ? "2 دينا مقفلة 6 متر" : "2× 6m Jumbo Closed Dynas",
                crew: lang === "ar" ? "6+ عمال + نجارين + فني تكييف" : "6+ Movers + Carpenters + AC Tech",
                rate: "1,350 – 2,800+ SAR",
              },
              {
                size: lang === "ar" ? "فك وتركيب مكيف سبليت" : "Split AC Removal & Setup",
                vehicle: lang === "ar" ? "فني تكييف معتمد" : "Certified HVAC Technician",
                crew: lang === "ar" ? "مع حبس الفريون وفحص المواسير" : "Freon Lock + Copper Line Check",
                rate: `120 – 180 SAR / ${lang === "ar" ? "وحدة" : "unit"}`,
              },
            ].map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#002B49]">{row.size}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.rate}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-1 pt-2 border-t border-slate-200 text-xs text-slate-600">
                  <p><strong className="text-slate-800">{lang === "ar" ? "السيارة: " : "Vehicle: "}</strong>{row.vehicle}</p>
                  <p><strong className="text-slate-800">{lang === "ar" ? "الطاقم والمدة: " : "Crew & Time: "}</strong>{row.crew}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3 px-4 text-start font-bold rounded-ss-xl">
                    {lang === "ar" ? "حجم المنزل / الخدمة" : "Home Size / Service"}
                  </th>
                  <th className="py-3 px-4 text-start font-bold">
                    {lang === "ar" ? "نوع السيارة" : "Vehicle Size"}
                  </th>
                  <th className="py-3 px-4 text-start font-bold">
                    {lang === "ar" ? "العمالة والمدة" : "Crew & Duration"}
                  </th>
                  <th className="py-3 px-4 text-start font-bold rounded-se-xl">
                    {lang === "ar" ? "السعر التقديري (ريال)" : "Estimated Rate (SAR)"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-[#002B49]">
                    {lang === "ar" ? "استوديو / غرفة واحدة" : "Studio / Single Room"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "ونيت مقفل / دينا 4.2م" : "Closed Wanait / 4.2m Dyna"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "2–3 عمال (2–3 ساعات)" : "2–3 Movers (2–3 hrs)"}
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-700">
                    {district.startingPrice} – 450 SAR
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-[#002B49]">
                    {lang === "ar" ? "شقة غرفتين وصالة" : "2-Bedroom Apartment"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "دينا مقفلة 4.5 متر" : "4.5m Closed Box Dyna"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "3–4 عمال + نجار (3–4 ساعات)" : "3–4 Movers + Carpenter (3–4 hrs)"}
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-700">
                    450 – 650 SAR
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-[#002B49]">
                    {lang === "ar" ? "شقة 3 غرف وصالة" : "3-Bedroom Apartment"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "دينا جامبو 6 متر" : "6m Jumbo Closed Dyna"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? `4–5 عمال + نجار (${district.typicalDuration})` : `4–5 Movers + Carpenter (${district.typicalDuration})`}
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-700">
                    650 – 950 SAR
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-[#002B49]">
                    {lang === "ar" ? "فيلا / دبلكس عائلي" : "Family Villa / Duplex"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "2 دينا مقفلة 6 متر" : "2× 6m Jumbo Closed Dynas"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "6+ عمال + نجارين + فني تكييف" : "6+ Movers + Carpenters + AC Tech"}
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-700">
                    1,350 – 2,800+ SAR
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-[#002B49]">
                    {lang === "ar" ? "فك وتركيب مكيف سبليت" : "Split AC Removal & Setup"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "فني تكييف معتمد" : "Certified HVAC Technician"}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {lang === "ar" ? "مع حبس الفريون وفحص المواسير" : "Freon Lock + Copper Line Check"}
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-700">
                    120 – 180 SAR / {lang === "ar" ? "وحدة" : "unit"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3.8 Interactive District Moving Cost Calculator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <MovingCostCalculatorWidget
          defaultScope="riyadh"
          defaultProperty="2br"
          contextLocation={district.name}
          heading={{
            ar: `حاسبة تكلفة نقل العفش في ${district.name.ar}`,
            en: `Moving Cost Calculator for ${district.name.en}, Riyadh`,
          }}
          subheading={{
            ar: `احسب سعر نقل شقتك أو فيلتك في ${district.name.ar} بالريال فوراً حسب عدد الغرف والتغليف والأدوار والمكيفات.`,
            en: `Get an instant SAR estimate for shifting your apartment or villa in ${district.name.en} with packing, carpentry & Split AC options.`,
          }}
        />
      </div>

      {/* 4. Local FAQs */}
      <PackingVideosSection
        badgeText={{
          en: `Packing Crew in ${district.name.en}`,
          ar: `فريق التغليف في ${district.name.ar}`,
        }}
        titleText={{
          en: `Our Team Packing & Moving Furniture in ${district.name.en}, Riyadh`,
          ar: `فريقنا أثناء تغليف ونقل العفش في ${district.name.ar} بالرياض`,
        }}
        subtitleText={{
          en: `Watch how our ${district.name.en} moving crew wraps villas, apartments, and household furniture with 5-layer bubble wrap before loading.`,
          ar: `شاهد كيف يقوم فريق نقل العفش في ${district.name.ar} بتغليف أثاث الفلل والشقق بطبقات الفقاعات والاسترتش قبل التحميل في الدينا.`,
        }}
      />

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

      {/* 5. Nearby Covered Districts */}
      {nearbyDistricts.length > 0 && (
        <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h2 className="text-lg sm:text-xl font-black text-[#002B49]">
              {lang === "ar"
                ? `أحياء قريبة مخدومة في الرياض`
                : `Nearby Riyadh Districts We Serve`}
            </h2>
            <Link
              href={localePath("/areas")}
              className="text-xs font-bold text-[#002B49] hover:text-[#F5A623] inline-flex items-center gap-1"
            >
              <span>{lang === "ar" ? "عرض كافة الأحياء" : "View All Districts"}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearbyDistricts.map((nd) => (
              <Link
                key={nd.slug}
                href={localePath(`/areas/${nd.slug}`)}
                className="bg-white border border-slate-200 hover:border-[#F5A623] rounded-2xl p-4 flex items-center justify-between gap-3 shadow-xs transition-all group"
              >
                <div>
                  <p className="text-xs font-black text-[#002B49] group-hover:text-[#F5A623] transition-colors">
                    {nd.name[lang]}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {nd.zone[lang]} • {nd.startingPrice}
                  </p>
                </div>
                <ArrowIcon className="w-4 h-4 text-slate-400 group-hover:text-[#F5A623] flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 6. Bottom Direct Dispatch Strip */}
      <section className="bg-[#002B49] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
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
