"use client";

import React from "react";
import Image from "next/image";
import {
  Truck,
  Gauge,
  Box,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export const FleetPageContent: React.FC = () => {
  const { lang } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const vehicles = [
    {
      name: {
        en: "Jumbo Enclosed & Padded Dyna (Large 6.0m)",
        ar: "دينا جامبو مقفلة ومبطنة (كبيرة 6 متر)",
      },
      capacity: {
        en: "Payload up to 5 Tons / 6.0m Box Length",
        ar: "حمولة حتى 5 أطنان / طول الصندوق 6 أمتار",
      },
      idealFor: {
        en: "Complete villas, multi-bedroom penthouses, large corporate offices",
        ar: "الفلل الكاملة، الشقق الكبيرة، والشركات والمؤسسات",
      },
      image: "/images/fleet-dyna-large.jpg",
      tag: { en: "Heavy Duty", ar: "حمولة ثقيلة" },
      specs: {
        en: [
          "Insulated thermal roof eliminates Riyadh summer heat transfer",
          "Padded fabric internal side-lining prevents wood friction & scratches",
          "Heavy steel ratchet tie-down rails along full box length",
          "Accompanied by a 4 to 6 member crew of carpenters and loaders",
        ],
        ar: [
          "سقف معزول حرارياً يمنع وصول حرارة الصيف القاسية للأثاث",
          "جدران داخلية مبطنة بالأقمشة والمطاط لمنع أي احتكاك أثناء النقل",
          "قضبان وأحزمة شد هيدروليكية لتثبيت العفش والكراتين بإحكام",
          "يأتي مع الشاحنة طاقم متكامل من 4 إلى 6 فنيين ونجارين وعمال",
        ],
      },
    },
    {
      name: {
        en: "Standard Covered Dyna Truck (Medium 4.5m)",
        ar: "دينا متوسطة مقفلة (ستاندرد 4.5 متر)",
      },
      capacity: {
        en: "Payload up to 3 Tons / 4.5m Box Length",
        ar: "حمولة حتى 3 أطنان / طول الصندوق 4.5 متر",
      },
      idealFor: {
        en: "2 to 4 bedroom apartments, standard household contents",
        ar: "شقق 2 إلى 4 غرف نوم، والأثاث المنزلي المعتاد",
      },
      image: "/images/fleet-dyna-medium.jpg",
      tag: { en: "Most Popular", ar: "الأكثر طلباً" },
      specs: {
        en: [
          "Optimal maneuverability in tight Riyadh residential streets and gates",
          "Full enclosure protects from sudden Riyadh dust storms and rain",
          "Smooth non-slip wooden deck flooring with anchor tie-points",
          "Accompanied by certified carpenter and 2 to 3 trained loaders",
        ],
        ar: [
          "مرونة عالية وسهولة في دخول شوارع وأزقة أحياء الرياض السكنية",
          "صندوق مغلق بالكامل يوفر عزلاً تاماً ضد الأتربة وموجات الغبار",
          "أرضية خشبية ملساء ومثبتات أرضية متينة لتأمين القطع الثقيلة",
          "تشمل نجار فك وتركيب محترف و 2 إلى 3 عمال تحميل وتنزيل",
        ],
      },
    },
    {
      name: {
        en: "Express Wanait Pickup Truck",
        ar: "ونيت نقل عفش سريع ومجهز",
      },
      capacity: {
        en: "Payload up to 1.5 Tons",
        ar: "حمولة تصل إلى 1.5 طن",
      },
      idealFor: {
        en: "Studio apartments, single room shifting, urgent appliance delivery",
        ar: "الاستوديوهات، نقل غرف فردية، وتوصيل الأجهزة العاجلة",
      },
      image: "/images/fleet-wanait.jpg",
      tag: { en: "Express Dispatch", ar: "توصيل سريع" },
      specs: {
        en: [
          "Rapid 15–20 minute on-demand arrival across central and northern Riyadh",
          "Equipped with heavy-duty waterproof tarpaulins and tie straps",
          "Highly economical price point for quick single-item transit",
          "Includes driver and helper to assist with loading and setup",
        ],
        ar: [
          "سرعة وصول فورية خلال 15 إلى 20 دقيقة في شمال ووسط الرياض",
          "مجهز بشراع متين عازل للماء ومقاوم للرياح وأحزمة تثبيت قوية",
          "سعر اقتصادي جداً ومناسب لنقل قطع الأثاث الفردية والأجهزة",
          "يشمل سائق ومساعد محترف للمساعدة في التحميل والتنزيل الفوري",
        ],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Breadcrumb
        items={[
          {
            name: { en: "Our Moving Fleet", ar: "أسطول سيارات دينا النقل" },
          },
        ]}
      />

      <PageHero
        badge={{
          en: "Modern Closed & Insulated Relocation Vehicles",
          ar: "أسطول حديث ومجهز بالكامل لنقل العفش بأمان",
        }}
        title={{
          en: "Dyna Moving Trucks & Vehicles in Riyadh",
          ar: "أسطول سيارات وشاحنات دينا نقل العفش بالرياض",
        }}
        subtitle={{
          en: "Clean, weatherproof, and padded Dyna box trucks engineered to protect your furnishings from Riyadh's harsh desert environment and road conditions.",
          ar: "نمتلك أسطولاً متطوراً من سيارات الدينا المقفلة والمجهزة خصيصاً لحماية الأثاث من حرارة شمس الرياض والغبار ومطبات الطريق؛ متوفرة على مدار 24 ساعة.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        
        {/* Vehicles Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {vehicles.map((v, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:border-[#F5A623]"
            >
              <div>
                <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                  <Image
                    src={v.image}
                    alt={v.name[lang]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/70 via-transparent to-transparent" />
                  <span className="absolute top-4 end-4 px-3 py-1 rounded-full text-xs font-black bg-[#F5A623] text-[#002B49] shadow-md">
                    {v.tag[lang]}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h2 className="text-xl font-black text-slate-900 group-hover:text-[#002B49] transition-colors">
                    {v.name[lang]}
                  </h2>

                  <div className="space-y-2 text-xs font-bold text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <p className="flex items-center gap-2 text-[#002B49]">
                      <Gauge className="w-4 h-4 text-[#F5A623]" />
                      <span>{v.capacity[lang]}</span>
                    </p>
                    <p className="flex items-center gap-2 text-slate-600">
                      <Box className="w-4 h-4 text-emerald-600" />
                      <span>{v.idealFor[lang]}</span>
                    </p>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2.5">
                      {lang === "ar" ? "المواصفات والتجهيزات:" : "Key Specifications:"}
                    </p>
                    <ul className="space-y-2">
                      {v.specs[lang].map((spec, sIdx) => (
                        <li key={sIdx} className="text-xs text-slate-600 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white text-xs font-black transition-all shadow-sm"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 text-[#F5A623]" />
                  <span>{lang === "ar" ? "حجز هذه الشاحنة بالاتصال" : "Book Truck By Phone"}</span>
                </a>

                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    lang === "ar"
                      ? `السلام عليكم، أرغب بحجز شاحنة: ${v.name.ar}`
                      : `Hello, I want to book the: ${v.name.en}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{lang === "ar" ? "طلب عرض سعر واتساب" : "Inquire on WhatsApp"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Why Closed Box Trucks Are Critical in Riyadh */}
        <div className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#F5A623] text-[#002B49]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "أمان بنسبة 100%" : "Complete Transit Security"}</span>
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white">
              {lang === "ar"
                ? "لماذا نستخدم سيارات دينا مقفلة فقط لنقل أثاثك؟"
                : "Why We Operate Exclusively Closed Padded Trucks in Riyadh"}
            </h3>
            <p className="text-slate-200 text-xs sm:text-base leading-relaxed">
              {lang === "ar"
                ? "إن استخدام الشاحنات المفتوحة في الرياض يعرض المفروشات والمراتب للغبار وأشعة الشمس الحارقة وعوادم السيارات على الطرق الدائرية. شاحناتنا المقفلة والمبطنة توفر حماية فائقة تمنع أي ضرر بيئي أو صدمات طوال الرحلة."
                : "Open trucks expose your mattresses, leather sofas, and electronics to Riyadh's fierce summer sun and dust storms. Our enclosed, insulated, and carpet-lined Dyna boxes shield your belongings completely."}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{lang === "ar" ? `طلب دينا الآن: ${phoneFormatted}` : `Dispatch Dyna: ${phoneFormatted}`}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أحتاج دينا نقل عفش مقفلة في الرياض."
                    : "Hello, I need an enclosed moving Dyna truck in Riyadh."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>{lang === "ar" ? "حجز فوري عبر واتساب" : "Instant WhatsApp Dispatch"}</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
