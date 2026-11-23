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

      {/* 4. Bottom CTA */}
      <section className="bg-[#002B49] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black">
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
