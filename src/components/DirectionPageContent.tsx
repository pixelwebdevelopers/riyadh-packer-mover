"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock, ShieldCheck, ArrowRight, ArrowLeft, CheckCircle2, Truck, Wrench, Package } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { DISTRICT_REGISTRY } from "@/data/districtRegistry";
import type { DirectionPageConfig } from "@/data/directionsData";

export const DirectionPageContent: React.FC<{ config: DirectionPageConfig }> = ({ config }) => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const zoneDistricts = DISTRICT_REGISTRY.filter((d) => d.zoneKey === config.zoneKey);

  const rateRows = isAr
    ? [
        { size: "استوديو / غرفة وصالة", truck: "دينا 4.5م أو ونيت", price: "300 – 450 ريال" },
        { size: "شقة غرفتين وصالة", truck: "دينا 4.5م + نجار + 4 عمال", price: "450 – 650 ريال" },
        { size: "شقة 3 غرف وصالة", truck: "دينا جامبو 6م + نجارين", price: "650 – 950 ريال" },
        { size: "فيلا كاملة / دوبلكس", truck: "2 دينا جامبو + فني تكييف", price: "1,500 – 2,800+ ريال" },
      ]
    : [
        { size: "Studio / 1-Bedroom Flat", truck: "4.5m Dyna or Wanait", price: "300 – 450 SAR" },
        { size: "2-Bedroom Apartment", truck: "4.5m Dyna + Carpenter + 4 Crew", price: "450 – 650 SAR" },
        { size: "3-Bedroom Apartment", truck: "6m Jumbo Dyna + 2 Carpenters", price: "650 – 950 SAR" },
        { size: "Full Family Villa / Duplex", truck: "2 Jumbo Dynas + AC Tech", price: "1,500 – 2,800+ SAR" },
      ];

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Riyadh Districts", ar: "أحياء الرياض" }, href: "/areas" },
              { name: config.h1 },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Clock className="w-4 h-4" />
                <span>
                  {isAr
                    ? `وصول خلال ${config.arrivalTime.ar} • متاح 24/7`
                    : `${config.arrivalTime.en} Dispatch • 24/7 Service`}
                </span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                {config.h1[lang]}
              </h1>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {config.subtitle[lang]}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? "اتصل الآن: 0530328860" : "Call Now: 0530328860"}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(config.h1[lang])}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "واتساب فوري" : "WhatsApp Quote"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border-2 border-[#F5A623]/40 shadow-2xl">
                <Image
                  src={config.heroImage}
                  alt={config.h1[lang]}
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* Overview */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {config.overviewHeading[lang]}
          </h2>
          {config.overview[lang].map((p, i) => (
            <p
              key={i}
              className="text-slate-700 text-sm sm:text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: p }}
            />
          ))}
          <div className="pt-2 flex flex-wrap gap-2">
            {config.keyRoads[lang].map((road, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200"
              >
                {road}
              </span>
            ))}
          </div>
        </section>

        {/* Service Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Truck,
              title: isAr ? "دينات مقفلة 4.5م و6م جامبو" : "Enclosed 4.5m & 6m Dyna Fleet",
              desc: isAr
                ? "شاحنات مبطنة باللباد ومجهزة بأحزمة تثبيت لحماية العفش من الغبار والحرارة."
                : "Felt-lined box trucks with ratchet tie-downs protect furniture from dust & heat.",
            },
            {
              icon: Wrench,
              title: isAr ? "نجارون وفنيو تكييف معتمدون" : "Master Carpenters & AC Techs",
              desc: isAr
                ? "فك وتركيب غرف نوم ايكيا والمطابخ والستائر ونقل المكيفات مع حبس الفريون."
                : "IKEA/European bedroom assembly and Freon-safe split AC transfer in one visit.",
            },
            {
              icon: Package,
              title: isAr ? "تغليف خماسي الطبقات" : "5-Layer Protective Packing",
              desc: isAr
                ? "فقاعات هوائية، استرتش 60 ميكرون، وكراتين مقواة للزجاج والشاشات."
                : "Bubble wrap, 60-micron stretch film, and double-wall cartons for fragile items.",
            },
          ].map((card, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                <card.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-[#002B49]">{card.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* Zone Rate Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr ? `أسعار ${config.h1.ar} لعام 2027` : `2027 ${config.h1.en} Rates`}
          </h2>
          {/* Mobile Direction Rate Cards */}
          <div className="md:hidden space-y-3">
            {rateRows.map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-black text-[#002B49]">{row.size}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{row.truck}</p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                  {row.price}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "حجم المنزل" : "Home Size"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "الشاحنة والفريق" : "Truck & Crew"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "السعر التقديري" : "2027 Rate"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rateRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{row.size}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.truck}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-[#002B49]">
            <Link href={localePath("/prices")} className="underline hover:text-[#F5A623]">
              {isAr ? "عرض جدول الأسعار الكامل 2027" : "View Full 2027 Pricing Guide"}
            </Link>
            {isAr && (
              <Link href="/dyna-naql-afsh-riyadh" className="underline hover:text-[#F5A623]">
                دينا نقل عفش بالرياض
              </Link>
            )}
          </div>
        </section>

        {/* All Districts in this Zone */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? `جميع الأحياء المشمولة (${zoneDistricts.length} حياً)`
                : `All Covered Neighborhoods (${zoneDistricts.length} Districts)`}
            </h2>
            <Link
              href={localePath("/areas")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#002B49] hover:text-[#F5A623]"
            >
              <span>{isAr ? "عرض كافة أحياء الرياض" : "All Riyadh Districts"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {zoneDistricts.map((d) => (
              <Link
                key={d.slug}
                href={localePath(`/areas/${d.slug}`)}
                className="p-3.5 rounded-2xl bg-slate-50 hover:bg-[#002B49] border border-slate-200 hover:border-[#002B49] transition-all group"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5A623]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{isAr ? "وصول سريع" : "Fast Dispatch"}</span>
                </div>
                <p className="text-sm font-black text-slate-900 group-hover:text-white mt-1">
                  {d.name[lang]}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: `${config.h1.en} Field Crew`,
            ar: `توثيق ميداني: ${config.h1.ar}`,
          }}
          titleText={{
            en: `Packing & Wrapping Standards for ${config.h1.en}`,
            ar: `شاهد فريق ${config.h1.ar} أثناء تغليف وتجهيز الأثاث`,
          }}
          subtitleText={{
            en: `Real clips showing how our dedicated sector teams wrap sofas, bedrooms, and household goods across ${config.h1.en}.`,
            ar: `مقاطع حقيقية توضح دقة طاقمنا في تغليف وتجهيز عفش المنازل والفلل لخدمة ${config.h1.ar} بأعلى درجات الأمان.`,
          }}
        />

        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr ? `الأسئلة الشائعة عن ${config.h1.ar}` : `${config.h1.en} FAQs`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {config.faqs.map((f, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="text-base font-black text-[#002B49]">{f.q[lang]}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.a[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-[#F5A623] text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>{isAr ? "ضمان سلامة 100% وسعر ثابت" : "100% Safety Guarantee • Fixed Quote"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {isAr ? `احجز ${config.h1.ar} الآن` : `Book ${config.h1.en} Now`}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] text-[#002B49] font-black text-sm"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>0530328860</span>
            </a>
            <a
              href={`https://wa.me/${phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-black text-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "واتساب" : "WhatsApp"}</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
