"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Navigation,
  Clock,
  ShieldCheck,
  Check,
  Phone,
  Truck,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageHero } from "@/components/PageHero";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";

export const DistrictsPageContent: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<number>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const zones = [
    {
      region: { en: "North Riyadh", ar: "شمال الرياض" },
      highlight: {
        en: "Fast arrival within 20–25 minutes",
        ar: "وصول قياسي خلال 20 إلى 25 دقيقة",
      },
      desc: {
        en: "Our primary moving hub with multiple closed Dyna trucks stationed along King Salman Road, Northern Ring Road, and Anas Ibn Malik Street.",
        ar: "مركز انطلاق رئيسي مع تمركز دائم لشاحنات الدينا على طريق الملك سلمان، الدائري الشمالي، وطريق أنس بن مالك لخدمة المخططات الحديثة والفلل.",
      },
      neighborhoods: [
        "Al Malqa (الملقا)",
        "Al Sahafa (الصحافة)",
        "Al Yasmin (الياسمين)",
        "Al Narjis (النرجس)",
        "Hittin (حطين)",
        "Al Arid (العارض)",
        "Al Rabie (الربيع)",
        "Al Wadi (الوادي)",
        "Al Ghadir (الغدير)",
        "Al Nafl (النفل)",
        "Al Qairawan (القيروان)",
        "Al Aqiq (العقيق)",
      ],
    },
    {
      region: { en: "East Riyadh", ar: "شرق الرياض" },
      highlight: {
        en: "High-capacity Dyna fleet on standby",
        ar: "أسطول سيارات دينا متأهب دائماً",
      },
      desc: {
        en: "Continuous moving operations across Dammam Road, Khurais Road, and the Eastern Ring for residential villas, townhouses, and family homes.",
        ar: "عمليات نقل مستمرة على طريق الدمام وطريق خريص والدائري الشرقي لخدمة الفلل والدبلكسات والشقق السكنية العائلية.",
      },
      neighborhoods: [
        "Al Rawdah (الروضة)",
        "Al Hamra (الحمراء)",
        "Al Yarmuk (اليرموك)",
        "Al Munsiyah (المونسية)",
        "Ishbiliya (إشبيلية)",
        "Al Qadisiyyah (القادسية)",
        "Al Rimal (الرمال)",
        "Qurtubah (قرطبة)",
        "Al Nahdah (النهضة)",
        "Al Khaleej (الخليج)",
        "Al Janadriyah (الجنادرية)",
      ],
    },
    {
      region: { en: "Central Riyadh & Diplomatic Quarter", ar: "وسط الرياض وحي السفارات" },
      highlight: {
        en: "VIP & Corporate Relocation Protocols",
        ar: "بروتوكولات خاصة بالشركات والدبلوماسيين",
      },
      desc: {
        en: "Specialized in corporate headquarters, embassies, luxury high-rises along King Fahd Road, and residential towers in Al Olaya and DQ.",
        ar: "خدمات احترافية لمقرات الشركات والأبراج التجارية على طريق الملك فهد، وحي السفارات، وشقق العليا والسليمانية الفاخرة.",
      },
      neighborhoods: [
        "Al Olaya (العليا)",
        "Al Sulaimaniyah (السليمانية)",
        "Al Wurud (الورود)",
        "Al Malaz (الملز)",
        "Al Murabba (المربع)",
        "Diplomatic Quarter / DQ (حي السفارات)",
        "Al Mathar (المعذر)",
        "Al Namuthajiyah (النموذجية)",
        "King Abdullah Financial District (KAFD)",
      ],
    },
    {
      region: { en: "West Riyadh & Diriyah", ar: "غرب الرياض والدرعية" },
      highlight: {
        en: "Permanent residential moving teams",
        ar: "طواقم نقل ونجارة متواجدة باستمرار",
      },
      desc: {
        en: "Serving the growing residential communities along Makkah Road and Western Ring, with full coverage of Diriyah heritage and residential zones.",
        ar: "خدمة المجتمعات السكنية على طريق مكة والدائري الغربي مع تغطية شاملة لمنطقة الدرعية ومخططات غرب العاصمة.",
      },
      neighborhoods: [
        "Dhahiat Laban (ضاحية لبن)",
        "Tuwaiq (طويق)",
        "Al Suwaidi (السويدي)",
        "Al Uraija (العريجاء)",
        "Diriyah (الدرعية)",
        "Al Badi'ah (البديعة)",
        "Shubra (شبرا)",
        "Zahrat Laban (ظهرة لبن)",
      ],
    },
    {
      region: { en: "South Riyadh", ar: "جنوب الرياض" },
      highlight: {
        en: "Budget-friendly family moving packages",
        ar: "عروض وباقات اقتصادية عائلية",
      },
      desc: {
        en: "Dependable and affordable relocation services for apartments, warehouses, and commercial showrooms throughout Southern Riyadh.",
        ar: "خدمات نقل أثاث موثوقة واقتصادية للشقق والمستودعات والمعارض التجارية في كافة أحياء ومخططات جنوب العاصمة.",
      },
      neighborhoods: [
        "Al Shifa (الشفا)",
        "Al Aziziyah (العزيزية)",
        "Badr (بدر)",
        "Al Dar Al Baida (الدار البيضاء)",
        "Al Hazm (الحزم)",
        "Al Marwah (المروة)",
        "Al Mansurah (المنصورة)",
        "Al Fawwaz (الفواز)",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          {
            name: { en: "Riyadh Districts Coverage", ar: "تغطية أحياء الرياض" },
          },
        ]}
        badge={{
          en: "Capital-Wide 24/7 Relocation Coverage",
          ar: "تغطية شاملة لكل قطاعات العاصمة على مدار 24 ساعة",
        }}
        title={{
          en: "Riyadh Districts Moving Coverage 24/7",
          ar: "أحياء ومخططات الرياض المشمولة بخدمات النقل",
        }}
        subtitle={{
          en: "Our trucks and moving crews are strategically stationed across North, East, West, Central, and South Riyadh for rapid 25–30 minute arrival times.",
          ar: "شاحناتنا وفنيونا متمركزون بالقرب منك في كافة قطاعات ومحاور مدينة الرياض لضمان الوصول إليك في غضون 25 إلى 30 دقيقة فقط أينما كنت.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        
        {/* Zone Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {zones.map((zone, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedZone(idx)}
              className={`px-5 sm:px-7 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center gap-2.5 ${
                selectedZone === idx
                  ? "bg-[#002B49] text-white shadow-xl scale-105 border border-[#F5A623]"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-xs"
              }`}
            >
              <Navigation className="w-4 h-4 text-[#F5A623]" />
              <span>{zone.region[lang]}</span>
            </button>
          ))}
        </div>

        {/* Selected Zone Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 max-w-4xl mx-auto shadow-md mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
                <MapPin className="w-6 h-6 text-[#F5A623]" />
                <span>{zones[selectedZone].region[lang]}</span>
              </h2>
              <p className="text-emerald-600 text-xs sm:text-sm font-bold mt-1.5 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{zones[selectedZone].highlight[lang]}</span>
              </p>
            </div>

            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? `السلام عليكم، أحتاج دينا نقل عفش في: ${zones[selectedZone].region.ar}`
                  : `Hello, I need a moving Dyna truck in: ${zones[selectedZone].region.en}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-black transition-all shadow-md active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{lang === "ar" ? "طلب دينا في هذا القطاع" : "Dispatch Truck Here"}</span>
            </a>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed my-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            {zones[selectedZone].desc[lang]}
          </p>

          <div>
            <p className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-4">
              {lang === "ar" ? "الأحياء المشمولة بالخدمة المباشرة:" : "Covered Neighborhoods:"}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {zones[selectedZone].neighborhoods.map((nh, nIdx) => (
                <div
                  key={nIdx}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-xs font-bold hover:border-[#F5A623] transition-colors"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="truncate">{nh}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
            <span>
              {lang === "ar"
                ? "نغطي كافة أحياء الرياض بلا استثناء بالإضافة للمحافظات المجاورة: الدرعية، الخرج، المزاحمية، ورماح."
                : "Serving every municipal sector in Riyadh, plus surrounding governorates: Diriyah, Al Kharj, Muzahimiyah, and Rumah."}
            </span>
          </div>
        </div>

        {/* Call to Action Banner */}
        <PackingVideosSection
          variant="embedded"
          className="mb-12"
          badgeText={{
            en: "District Dispatch & Packing",
            ar: "تغليف ونقل داخل أحياء الرياض",
          }}
          titleText={{
            en: "Watch Our Neighborhood Moving Crew Wrap & Prepare Furniture",
            ar: "شاهد طاقمنا الميداني أثناء تغليف الأثاث داخل أحياء الرياض",
          }}
          subtitleText={{
            en: "Trained local crews equipped with bubble wrap, stretch film, and heavy-duty cartons for fast neighborhood relocations.",
            ar: "طواقم ميدانية مزودة بكافة خامات التغليف والكراتين لتنفيذ نقل العفش داخل أحياء الرياض بأسرع وقت.",
          }}
        />

        <div className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-black mb-3 text-white">
            {lang === "ar"
              ? "هل تحتاج دينا نقل عفش في حيك الآن؟"
              : "Need a Moving Truck In Your Riyadh District Right Now?"}
          </h3>
          <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            {lang === "ar"
              ? "فريقنا متواجد على مدار 24 ساعة للرد على استفسارك وإرسال أقرب شاحنة لموقعك فوراً."
              : "Our dispatch team operates 24/7 to send the nearest available enclosed Dyna truck directly to your coordinates."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call: ${phoneFormatted}`}</span>
            </a>

            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أحتاج دينا نقل عفش بأسرع وقت بالرياض."
                  : "Hello, I need an urgent moving truck in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{lang === "ar" ? "محادثة فورية عبر واتساب" : "WhatsApp Fast Dispatch"}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
