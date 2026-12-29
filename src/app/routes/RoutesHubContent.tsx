"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Navigation,
  Clock,
  Truck,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Phone,
  Repeat,
  FileCheck2,
  Box,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { ROUTES_DATA } from "@/data/routesData";

export const RoutesHubContent: React.FC = () => {
  const { lang, dir } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const routesList = Object.values(ROUTES_DATA);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. Hero */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              {
                name: {
                  en: "Intercity Routes",
                  ar: "النقل بين المدن",
                },
              },
            ]}
          />

          <div className="max-w-4xl mx-auto text-center mt-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
              <Navigation className="w-3.5 h-3.5" />
              <span>
                {lang === "ar"
                  ? "رحلات نقل عفش يومية وسريعة لكافة مدن ومحافظات المملكة"
                  : "Daily Long-Haul Relocation Across All Saudi Provinces"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {lang === "ar" ? (
                <>
                  نقل عفش من الرياض إلى كافة المدن <br />
                  <span className="text-[#F5A623]">
                    دينا مقفلة وسريعة مع الفك والتركيب وضمان 100%
                  </span>
                </>
              ) : (
                <>
                  Intercity Moving from Riyadh <br />
                  <span className="text-[#F5A623]">
                    Express Enclosed Dyna Logistics & Return Trips
                  </span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {lang === "ar"
                ? "شاحنات دينا مجهزة خصيصاً للسفر بين مدن المملكة مع فنيين لفك الأثاث في الرياض وتغليفه تغليفاً مضاعفاً وإعادة تركيبه في مدينتك الجديدة، مع رحلات عودة منتظمة بخصومات تصل إلى 25%."
                : "Reinforced long-haul enclosed Dyna trucks with double-cushioned packaging, cargo tie-down strapping, full turnkey reassembly, and scheduled return trips across the Kingdom."}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Routes Cards Grid */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto">
        {/* Highway Fleet Visual Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 mb-10">
          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px]">
            <Image
              src="/images/service-intercity.jpg"
              alt={lang === "ar" ? "دينا نقل عفش بين المدن بالمملكة" : "Enclosed highway Dyna truck for intercity relocation"}
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002B49]/10 text-[#002B49] text-xs font-bold w-fit">
              <Truck className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "أسطول دينا مقفل مجهز لخط السفر" : "Enclosed Highway Dyna Fleet"}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
              {lang === "ar"
                ? "رحلات نقل يومية مباشرة مع رحلات عودة بخصم 25%"
                : "Direct Daily Intercity Routes with 25% Backhaul Savings"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === "ar"
                ? "شاحنات دينا مجهزة بأحزمة ربط قوية وعزل حراري لحماية الأثاث من حرارة الأسفلت ومطبات السفر الطويل، مع فنيين لفك الأثاث في الرياض وتركيبه في وجهتك الجديدة."
                : "Heavy-duty cargo tie-down tracks, climate-sealed aluminum bodies, and certified drivers ensuring pristine delivery across 400 to 1,000 km journeys."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routesList.map((route, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-200 hover:-translate-y-1 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F5A623] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    {route.distance}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                    <Clock className="w-3 h-3 text-[#002B49]" />
                    <span>{route.transitTime.split("(")[0]}</span>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-black text-[#002B49] group-hover:text-[#F5A623] transition-colors">
                    {route.name[lang]}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {route.heroSubtitle[lang]}
                  </p>
                </div>

                {/* Return Route Badge */}
                <div className="p-2.5 bg-amber-50/70 border border-amber-200/80 rounded-xl flex items-center gap-2 text-[11px] font-bold text-amber-900">
                  <Repeat className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                  <span className="truncate">{route.reverseRoute.name[lang]}</span>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs space-y-2 text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">
                      {lang === "ar" ? "متوسط السعر:" : "Price Range:"}
                    </span>
                    <span className="text-base font-black text-[#002B49]">
                      {route.priceRange}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">
                      {lang === "ar" ? "الوجهة:" : "Destination:"}
                    </span>
                    <span className="font-bold text-slate-800 text-end truncate max-w-[180px]">
                      {route.destination[lang]}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  href={`/routes/${route.slug}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#002B49] hover:bg-[#F5A623] hover:text-[#002B49] text-white font-bold text-xs transition-colors"
                >
                  <span>
                    {lang === "ar"
                      ? `تفاصيل رحلة ${route.destination.ar}`
                      : `View ${route.name.en}`}
                  </span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Intercity Standards Authority Section */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002B49]/10 text-[#002B49] text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
              <span>{lang === "ar" ? "معايير النقل البري المعتمدة بالمملكة" : "Saudi Intercity Logistics Standards"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar"
                ? "كيف نضمن سلامة أثاثك على الطرق السريعة بين المدن؟"
                : "How We Ensure Zero-Damage on Saudi Highway Routes"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === "ar"
                ? "قطع مسافات طويلة تمتد من 400 كم إلى 1,000 كم في أجواء المملكة الصحراوية والجبلية يتطلب الالتزام بأنظمة السلامة واللوائح المعتمدة لحماية الأثاث والممتلكات الثمينة."
                : "Traversing 400 to 1,000 km across Saudi desert highways and mountain elevations requires strict safety engineering and regulatory compliance."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center font-bold">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black text-[#002B49]">
                {lang === "ar" ? "دينا مقفلة ومعزولة حرارياً" : "Thermal-Insulated Closed Dyna"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "صناديق ألومنيوم معزولة تحمي غرف النوم والمجالس من حرارة الأسفلت المرتفعة والغبار والأمطار."
                  : "Sealed aluminum truck boxes protecting wooden furniture and fabrics against desert heat, dust, and rain."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center font-bold">
                <Box className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black text-[#002B49]">
                {lang === "ar" ? "تغليف خط السفر 3 طبقات" : "3-Layer Long-Haul Wrapping"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "بلاستيك فقاعي سميك، زوايا كرتونية مقواة، وشرنك حراري يمنع الاحتكاك وتخلخل الأثاث أثناء السفر."
                  : "Heavy bubble wrap, reinforced corner bumpers, and thermal stretch film preventing transit friction."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center font-bold">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black text-[#002B49]">
                {lang === "ar" ? "وثائق نقل منصة بيان" : "Bayan Electronic Manifests"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "إصدار وثيقة النقل الإلكترونية عبر منصة بيان التابعة لهيئة النقل لضمان عبور قانوني سريع بنقاط التفتيش."
                  : "Fully registered electronic cargo manifests via the Bayan platform for swift highway checkpoint clearance."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center font-bold">
                <Repeat className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-black text-[#002B49]">
                {lang === "ar" ? "رحلات عودة بخصم 25%" : "Return Backhaul Savings"}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "استفد من شاحناتنا العائدة يومياً من جدة والدمام والقصيم والجنوب إلى الرياض بأسعار مخفضة."
                  : "Save up to 25% by booking returning trucks from Jeddah, Dammam, Qassim, and Abha back to Riyadh."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Structured Intercity Comparison Table + FAQs (SEO & AI Extraction) */}
      <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-5 overflow-hidden">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar"
                ? "جدول مقارنة المسافات والأسعار للنقل بين المدن (2027)"
                : "2027 Saudi Intercity Moving Rates & Transit Table"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {lang === "ar"
                ? "رحلات مباشرة بدينا مقفلة ومعزولة مع نجارين فك وتركيب وخصومات لرحلات العودة."
                : "Dedicated enclosed Dyna trips with carpentry disassembly/reassembly and 25% return-trip savings."}
            </p>
          </div>
          {/* Mobile Intercity Route Cards */}
          <div className="md:hidden space-y-3">
            {routesList.map((r) => (
              <div key={r.slug} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/routes/${r.slug}`} className="text-sm font-black text-[#002B49] hover:text-[#F5A623]">
                    {r.name[lang]}
                  </Link>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {r.priceRange}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs">
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">{lang === "ar" ? "المسافة" : "Distance"}</span>
                    <span className="font-semibold text-slate-800">{r.distance}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">{lang === "ar" ? "رحلة العودة" : "Return Route"}</span>
                    <span className="font-semibold text-slate-800">{r.reverseRoute.name[lang]}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[11px] font-bold text-slate-500">{lang === "ar" ? "مدة الوصول" : "Transit Time"}</span>
                    <span className="text-slate-700">{r.transitTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3 px-4 text-start font-bold rounded-ss-xl">{lang === "ar" ? "المسار" : "Route"}</th>
                  <th className="py-3 px-4 text-start font-bold">{lang === "ar" ? "المسافة" : "Distance"}</th>
                  <th className="py-3 px-4 text-start font-bold">{lang === "ar" ? "مدة الوصول" : "Transit Time"}</th>
                  <th className="py-3 px-4 text-start font-bold">{lang === "ar" ? "السعر (ريال)" : "Price Range (SAR)"}</th>
                  <th className="py-3 px-4 text-start font-bold rounded-se-xl">{lang === "ar" ? "رحلة العودة" : "Return Route"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {routesList.map((r) => (
                  <tr key={r.slug} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-[#002B49]">
                      <Link href={`/routes/${r.slug}`} className="hover:text-[#F5A623] underline-offset-4 hover:underline">
                        {r.name[lang]}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{r.distance}</td>
                    <td className="py-3 px-4 text-slate-600">{r.transitTime}</td>
                    <td className="py-3 px-4 font-black text-emerald-700">{r.priceRange}</td>
                    <td className="py-3 px-4 text-slate-600">{r.reverseRoute.name[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-5">
          <h2 className="text-2xl font-black text-[#002B49]">
            {lang === "ar" ? "أسئلة شائعة حول نقل العفش بين المدن" : "Intercity Moving FAQs"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                q: { en: "Is my furniture shipped in a dedicated truck or shared?", ar: "هل الشاحنة خاصة بأثاثي أم مشتركة مع عملاء آخرين؟" },
                a: { en: "Every long-distance move uses a dedicated, private closed Dyna truck exclusively for your household with zero mixing.", ar: "جميع رحلاتنا بدينا مقفلة ومستقلة تماماً لأثاثك فقط دون خلط مع أي عميل آخر." },
              },
              {
                q: { en: "Do you offer return-trip backhaul discounts back to Riyadh?", ar: "هل تتوفر خصومات على رحلات العودة إلى الرياض؟" },
                a: { en: "Yes, our daily return trips from Jeddah, Dammam, Qassim, and Abha to Riyadh save up to 25%.", ar: "نعم، رحلات العودة اليومية من جدة والدمام والقصيم وأبها إلى الرياض توفر خصماً يصل إلى 25%." },
              },
              {
                q: { en: "How is furniture protected on 400–1,000 km desert highways?", ar: "كيف يُحمى الأثاث على الطرق السريعة لمسافات 400–1,000 كم؟" },
                a: { en: "We apply 5-layer thermal bubble wrap, felt blankets, double-wall cartons, and heavy ratchet straps inside insulated closed Dynas.", ar: "نطبق تغليفاً خماسياً بالفقاعات واللباد والكراتين المزدوجة مع أحزمة ربط داخل دينا معزولة ومقفلة." },
              },
              {
                q: { en: "Are disassembly and reassembly at the destination city included?", ar: "هل يشمل السعر فك الأثاث وتركيبه في المدينة الجديدة؟" },
                a: { en: "Yes, our carpenters dismantle bedrooms and kitchens before departure and reassemble everything upon arrival.", ar: "نعم، يتولى النجارون الفك قبل الانطلاق وإعادة التركيب الكامل عند الوصول للمنزل الجديد." },
              },
            ].map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <h3 className="font-black text-sm sm:text-base text-[#002B49]">{faq.q[lang]}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA */}
      <PackingVideosSection
        badgeText={{
          en: "Highway-Grade Protection",
          ar: "تغليف احترافي للنقل بين المدن",
        }}
        titleText={{
          en: "How We Wrap Furniture for Safe Intercity Moves Across Saudi Arabia",
          ar: "شاهد تغليف العفش المخصص للرحلات الطويلة بين مدن المملكة",
        }}
        subtitleText={{
          en: "Multi-layer bubble wrap and stretch sealing designed to protect furniture across hundreds of kilometers from Riyadh.",
          ar: "تغليف خماسي الطبقات بالفقاعات والاسترتش والكراتين المقواة لحماية أثاثك خلال السفر من الرياض إلى جدة والدمام وكافة المدن.",
        }}
      />

      <section className="bg-[#002B49] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {lang === "ar"
              ? "هل ترغب بالنقل إلى مدينة أخرى بالمملكة؟"
              : "Moving to Another City in Saudi Arabia?"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {lang === "ar"
              ? "نوفر دينا مخصصة لنقل الأثاث إلى كافة المحافظات والمناطق (المدينة المنورة، حائل، تبوك، ينبع، الطائف وغيرها) مع فنيين متخصصين."
              : "We run dedicated long-haul routes across the entire Kingdom including Medina, Hail, Tabuk, Yanbu, Taif, and more."}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أحتاج دينا نقل عفش بين المدن من الرياض."
                  : "Hello, I need an intercity moving quote from Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>{lang === "ar" ? "تواصل واتساب" : "WhatsApp Dispatch"}</span>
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
