"use client";

import React, { useState } from "react";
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
  AlertTriangle,
  HelpCircle,
  Calendar,
  Layers,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageHero } from "@/components/PageHero";
import { PackingVideosSection } from "@/components/PackingVideosSection";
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
        en: "Payload up to 4.5 Tons / ~33.1 m³ Cargo Volume",
        ar: "حمولة حتى 4.5 أطنان / سعة 33 متر مكعب",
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
          "Accompanied by a 4 to 6 member crew of master carpenters and loaders",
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
        en: "Payload up to 3.0 Tons / ~20.8 m³ Cargo Volume",
        ar: "حمولة حتى 3 أطنان / سعة 21 متر مكعب",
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
          "Fast dispatch within 20 minutes across central & northern Riyadh",
          "Protective tarpaulin & heavy bungee tie-downs included",
          "Ideal for single bulky pieces like refrigerators, sofas, or washers",
          "Accompanied by driver and 1 helper for quick loading",
        ],
        ar: [
          "سرعة وصول استثنائية خلال 20 دقيقة بأحياء شمال ووسط الرياض",
          "تغطية بطرابيل متينة وأحزمة ربط قوية لحماية الأغراض المنقولة",
          "مثالي لنقل قطعة منفردة مثل ثلاجة، كنب مجلس، أو غسالة ملابس",
          "يشمل السائق مع عامل للمساعدة في التحميل والتنزيل الفوري",
        ],
      },
    },
  ];

  const sizingTable = [
    {
      homeSize: { en: "Studio / 1 Room", ar: "استوديو / غرفة واحدة" },
      items: { en: "Bed, wardrobe, small sofa, 5-8 boxes", ar: "سرير، دولاب، كنب صغير، 5-8 كراتين" },
      recommended: { en: "Express Wanait or 3.5m Dyna", ar: "ونيت نقل سريع أو دينا 3.5م" },
      crew: { en: "2 Laborers", ar: "2 عمال" },
    },
    {
      homeSize: { en: "2-Bedroom Apartment", ar: "شقة غرفتين وصالة" },
      items: { en: "2 Bedrooms, living room, fridge, washer, 15 boxes", ar: "غرفتي نوم، صالة، ثلاجة، غسالة، 15 كرتون" },
      recommended: { en: "Standard 4.5m Closed Dyna", ar: "دينا مقفلة 4.5 متر" },
      crew: { en: "1 Carpenter + 3 Laborers", ar: "نجار + 3 عمال" },
    },
    {
      homeSize: { en: "3-Bedroom Apartment", ar: "شقة 3 غرف وصالة" },
      items: { en: "3 Bedrooms, majlis, kitchen, appliances, 25+ boxes", ar: "3 غرف، مجلس، مطبخ، أجهزة، 25+ كرتون" },
      recommended: { en: "Jumbo 6.0m Dyna (or 2x 4.5m)", ar: "دينا جامبو 6 متر (أو سيارتين 4.5م)" },
      crew: { en: "1-2 Carpenters + 4 Laborers", ar: "1-2 نجارين + 4 عمال" },
    },
    {
      homeSize: { en: "4-Bedroom Villa / Duplex", ar: "فيلا 4 غرف / دبلكس" },
      items: { en: "Full villa contents, multi-majlis, kitchen, outdoor items", ar: "أثاث فيلا كامل، مجالس متعددة، مطبخ، غرف نوم" },
      recommended: { en: "2x Jumbo 6.0m Dynas (Convoy)", ar: "شاحنتين جامبو 6 متر (قافلة)" },
      crew: { en: "2 Carpenters + 6 Laborers", ar: "2 نجارين + 6 عمال" },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[{ name: { en: "Our Fleet", ar: "أسطول النقل" } }]}
        badge={{
          en: "All-Enclosed Padded Dyna Fleet",
          ar: "أسطول متكامل من شاحنات الدينا المقفلة والمجهزة",
        }}
        title={{
          en: "Riyadh Moving Trucks & Dyna Fleet",
          ar: "أسطول سيارات دينا نقل العفش بالرياض",
        }}
        subtitle={{
          en: "Modern, weatherproof box trucks engineered specifically for Saudi conditions. Thermal roof insulation, padded interior walls, and heavy tie-down security.",
          ar: "شاحنات حديثة ومقفلة مصممة خصيصاً لتحمل أجواء الرياض؛ مزودة بعزل حراري للأسطح، بطانات داخلية واقية، ومثبتات قوية لمنع أي اهتزاز للأثاث.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        
        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {vehicles.map((v, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={v.image}
                    alt={v.name[lang]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#002B49] text-[#F5A623] px-3 py-1 rounded-full text-xs font-black shadow-md">
                    {v.tag[lang]}
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <h2 className="text-xl font-black text-[#002B49] group-hover:text-[#F5A623] transition-colors">
                      {v.name[lang]}
                    </h2>
                    <p className="text-xs font-bold text-[#F5A623] mt-1">
                      {v.capacity[lang]}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                    <span className="font-bold text-[#002B49] block mb-1">
                      {lang === "ar" ? "الاستخدام الأنسب:" : "Recommended For:"}
                    </span>
                    {v.idealFor[lang]}
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      {lang === "ar" ? "المواصفات والتجهيزات:" : "Key Technical Features:"}
                    </span>
                    {v.specs[lang].map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-0">
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    lang === "ar"
                      ? `السلام عليكم، أرغب بحجز شاحنة: ${v.name.ar}`
                      : `Hello, I would like to book: ${v.name.en}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#002B49] hover:bg-[#F5A623] hover:text-[#002B49] text-white font-black text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white group-hover:text-[#002B49]" />
                  <span>{lang === "ar" ? "طلب حجز هذه الشاحنة" : "Book This Truck"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Section 2: Riyadh Truck Ban Hours (A Huge Organic Search Asset) */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-12 shadow-sm space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
              <AlertTriangle className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "دليل أنظمة المرور وأوقات المنع بالرياض" : "Riyadh Traffic & Truck Ban Hours Guide"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar"
                ? "أوقات منع دخول الشاحنات والدينا في الرياض وكيف نتفاداها؟"
                : "Riyadh Truck Ban Schedules & How We Navigate Them"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {lang === "ar"
                ? "تطبق الإدارة العامة للمرور بالرياض ساعات منع لحركة الشاحنات الكبيرة على المحاور الرئيسية لتخفيف الزحام. إليك جدول الأوقات وطريقتنا في ضمان وصول أثاثك بموعدك دون أي تأخير."
                : "The Riyadh Traffic Department enforces strict truck ban hours on major ring roads during peak commuting hours. Here is how our operations navigate around them smoothly."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-black text-[#002B49] bg-blue-100/60 px-2.5 py-1 rounded-lg inline-block">
                {lang === "ar" ? "الفترة الصباحية (أيام العمل)" : "Morning Peak Ban"}
              </span>
              <h3 className="font-black text-sm text-slate-900">
                06:30 AM – 09:00 AM
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === "ar"
                  ? "منع على الدائري الشمالي وطريق الملك فهد. نقوم ببدء عمليات الفك والتغليف داخل المنزل خلال هذه الفترة ليكون العفش جاهزاً للتحميل فور فتح المسارات."
                  : "Banned on Northern Ring & King Fahd. We begin in-home dismantling and packing during this window so trucks load right as lanes reopen."}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-black text-[#002B49] bg-blue-100/60 px-2.5 py-1 rounded-lg inline-block">
                {lang === "ar" ? "فترة الذروة المسائية" : "Evening Peak Ban"}
              </span>
              <h3 className="font-black text-sm text-slate-900">
                03:00 PM – 07:00 PM
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === "ar"
                  ? "ذروة عودة الموظفين. نجدول رحلات الانتقال لمسافات طويلة إما بعد الساعة 7:00 مساءً أو خلال الفترة الهادئة ما بين 09:30 صباحاً و 02:30 ظهراً."
                  : "Evening rush hour. Long-haul highway moves are scheduled either post-7:00 PM or during the calm midday window (09:30 AM to 02:30 PM)."}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
              <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg inline-block">
                {lang === "ar" ? "ورديات النقل الليلي والويكند" : "Night Shifts & Weekends"}
              </span>
              <h3 className="font-black text-sm text-emerald-900">
                {lang === "ar" ? "حركة سلسة 100%" : "Zero Traffic Restrictions"}
              </h3>
              <p className="text-xs text-emerald-800 leading-relaxed">
                {lang === "ar"
                  ? "أيام الجمعة والسبت والفترات الليلية تتيح لشاحناتنا التنقل بحرية تامة وسرعة قياسية بين كافة أحياء شمال وشرق وغرب العاصمة."
                  : "Fridays, weekends, and late evening shifts allow full uninterrupted transit across all Riyadh expressways without delays."}
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Truck Sizing Matrix */}
        <div className="bg-[#002B49] text-white rounded-3xl p-6 sm:p-12 shadow-xl border border-blue-900/40 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {lang === "ar" ? "جدول اختيار حجم الدينا المناسب لسكنك" : "Which Truck Size Do You Need?"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {lang === "ar"
                ? "دليل تقديري يساعدك على معرفة سعة الشاحنة وعدد العمال المناسب لنقل منزلك"
                : "A practical guide to matching your apartment or villa size with the right truck capacity"}
            </p>
          </div>

          {/* Mobile Fleet Sizing Cards */}
          <div className="md:hidden space-y-3">
            {sizingTable.map((row, rIdx) => (
              <div key={rIdx} className="rounded-2xl border border-blue-800 bg-blue-950/50 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-[#F5A623]">{row.homeSize[lang]}</h3>
                  <span className="shrink-0 text-xs font-black text-emerald-400">{row.crew[lang]}</span>
                </div>
                <p className="text-xs font-bold text-white">{row.recommended[lang]}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{row.items[lang]}</p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-blue-800 text-slate-300">
                  <th className="py-3 px-4 font-bold text-start">
                    {lang === "ar" ? "نوع السكن" : "Residence Size"}
                  </th>
                  <th className="py-3 px-4 font-bold text-start">
                    {lang === "ar" ? "المحتويات المعتادة" : "Typical Furniture"}
                  </th>
                  <th className="py-3 px-4 font-bold text-start">
                    {lang === "ar" ? "الشاحنة الموصى بها" : "Recommended Truck"}
                  </th>
                  <th className="py-3 px-4 font-bold text-start">
                    {lang === "ar" ? "الطاقم المطلوب" : "Crew Sizing"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-900/60">
                {sizingTable.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-blue-950/40 transition-colors">
                    <td className="py-4 px-4 font-black text-[#F5A623]">
                      {row.homeSize[lang]}
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      {row.items[lang]}
                    </td>
                    <td className="py-4 px-4 font-bold text-white">
                      {row.recommended[lang]}
                    </td>
                    <td className="py-4 px-4 text-emerald-400 font-bold">
                      {row.crew[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3.5: Riyadh Truck-Ban Hours & Fleet FAQs */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#002B49]">
              {lang === "ar"
                ? "أسئلة شائعة حول شاحنات دينا وأوقات المنع في الرياض"
                : "Riyadh Moving Fleet & Truck-Ban FAQs"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {lang === "ar"
                ? "إجابات دقيقة حول أوقات التحرك المسموحة، دخول الشوارع الضيقة، وحماية العفش من حرارة الشمس."
                : "Key details on Riyadh peak-hour permissions, narrow-street truck sizing, and heat insulation."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                q: { en: "Can 4.5m and 6m Dyna trucks enter Riyadh neighborhoods during daytime?", ar: "هل تدخل سيارات الدينا 4.5 و6 متر أحياء الرياض خلال النهار؟" },
                a: { en: "Yes, our light-to-medium enclosed Dyna box trucks and 2-ton Wanait pickups operate smoothly across residential Riyadh streets between 8:30 AM and 3:30 PM and after evening peak hours.", ar: "نعم، تعمل شاحناتنا المقفلة (4.5 و6 متر) والونيتات بسلاسة داخل أحياء الرياض خارج ذروة المنع الصباحية والمسائية." },
              },
              {
                q: { en: "Which truck fits narrow streets in Al Olaya, Al Malaz, or Al Suwaidi?", ar: "ما هو المقاس المناسب للشوارع الضيقة في العليا والملز والسويدي؟" },
                a: { en: "We deploy compact 4.2m/4.5m closed Dyna trucks or 2-ton enclosed Wanait pickups designed to park right at tight building entrances.", ar: "نخصص دينا مقفلة صغيرة 4.2/4.5 متر أو ونيت مقفل 2 طن للوصول المباشر أمام المداخل الضيقة." },
              },
              {
                q: { en: "How do your trucks protect furniture from 45°C+ Riyadh summer heat?", ar: "كيف تحمي شاحناتكم الأثاث من حرارة صيف الرياض والغبار؟" },
                a: { en: "Every box truck has thermally insulated roof panels, sealed dust-proof doors, felt wall lining, and ratchet tie-down straps.", ar: "جميع الصناديق مزودة بعزل حراري للسقف وأبواب محكمة ضد الغبار وبطانات داخلية وأحزمة تثبيت." },
              },
              {
                q: { en: "How many cubic meters does a 6m Jumbo Dyna hold?", ar: "كم تستوعب دينا جامبو 6 متر من الأثاث؟" },
                a: { en: "A 6m Jumbo Closed Dyna holds roughly 33 m³ (3.5–5 tons), fitting a full 3- to 4-bedroom apartment in a single trip.", ar: "تستوعب دينا جامبو 6 متر نحو 33 متراً مكعباً، ما يكفي لنقل شقة 3 إلى 4 غرف في رحلة واحدة." },
              },
            ].map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <h3 className="font-black text-sm sm:text-base text-[#002B49]">{faq.q[lang]}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a[lang]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Maintenance & Cleanliness Assurance */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Loaded With Care",
            ar: "تغليف قبل التحميل بالشاحنات",
          }}
          titleText={{
            en: "Furniture Wrapping Before Loading Into Our Enclosed Dyna Fleet",
            ar: "تجهيز وتغليف العفش قبل تحميله داخل أسطول سيارات الدينا",
          }}
          subtitleText={{
            en: "See how every piece is wrapped and cushioned before being secured inside our 4.5m and 6m felt-lined box trucks.",
            ar: "شاهد كيف نغلف الأثاث ونحميه قبل ترتيبه وتثبيته بالأحزمة داخل شاحنات الدينا المبطنة 4.5م و6م.",
          }}
        />

        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#F5A623] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 text-[#F5A623]" />
          </div>
          <h2 className="text-2xl font-black text-[#002B49]">
            {lang === "ar" ? "تعقيم ونظافة دورية لصناديق الشاحنات" : "Daily Fumigation & Interior Box Cleaning"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {lang === "ar"
              ? "نحرص على كنس وتعقيم صناديق شاحنات الدينا بالكامل بعد كل مشوار نقل، وتجديد البطانات القماشية لضمان عدم انتقال أي أتربة أو روائح إلى مفروشاتك ومراتبك الجديدة."
              : "Every truck interior undergoes vacuuming, sanitization, and carpet inspection after each job, ensuring your sofas, mattresses, and clothes remain pristine."}
          </p>
          <div className="pt-2">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white font-black text-sm shadow transition-all"
            >
              <Phone className="w-4 h-4 text-[#F5A623]" />
              <span dir="ltr">{phoneFormatted}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
