"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  Phone,
  Navigation,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import {
  DISTRICT_REGISTRY,
  DistrictSummary,
  RIYADH_ZONES,
  RiyadhZoneKey,
} from "@/data/districtRegistry";

const ZONE_ORDER: RiyadhZoneKey[] = ["central", "north", "east", "west", "south"];

interface AreasHubContentProps {
  districtsList?: DistrictSummary[];
}

export const AreasHubContent: React.FC<AreasHubContentProps> = ({
  districtsList = [],
}) => {
  const { lang, dir, localePath } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<RiyadhZoneKey>("north");
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const publishedSlugs = new Set(districtsList.map((d) => d.slug));
  const activeZoneMeta = RIYADH_ZONES[selectedZone];
  const activeZoneItems = DISTRICT_REGISTRY.filter(
    (item) => item.zoneKey === selectedZone
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. Hero */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              {
                name: {
                  en: "Riyadh District Hub",
                  ar: "أحياء الرياض المشمولة",
                },
              },
            ]}
          />

          <div className="max-w-4xl mx-auto text-center mt-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {lang === "ar"
                  ? "تغطية كاملة وشاملة لكافة بلديات وأحياء العاصمة (97 حياً)"
                  : "Comprehensive 24/7 Coverage Across 97 Riyadh Districts"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              {lang === "ar" ? (
                <>
                  أحياء الرياض المشمولة بنقل العفش <br />
                  <span className="text-[#F5A623]">
                    دينا متمركزة ووصول خلال 20 دقيقة
                  </span>
                </>
              ) : (
                <>
                  Riyadh Moving Coverage Areas <br />
                  <span className="text-[#F5A623]">
                    Fast 20-Min Dyna Dispatch
                  </span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {lang === "ar"
                ? "نغطي جميع مناطق الرياض الخمس (الوسط، الشمال، الشرق، الغرب، والجنوب) عبر سيارات دينا مقفلة ونجارين محترفين لفك وتركيب وتغليف الأثاث."
                : "Serving all 5 zones of Riyadh (Central, North, East, West, and South) with stationed enclosed Dyna trucks and master carpentry teams."}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Published District Detail Guides */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {lang === "ar"
              ? "أبرز أحياء الرياض المخدومة (أدلة تفصيلية)"
              : "Featured Riyadh District Relocation Guides"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {lang === "ar"
              ? "تفاصيل مخصصة، أسعار تقديرية، وأمثلة على عمليات نقل حقيقية قمنا بتنفيذها في كل حي"
              : "Detailed logistics notes, local road access, price estimates, and verified completed jobs by neighborhood"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {districtsList.map((district) => (
            <div
              key={district.slug}
              className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-200 hover:-translate-y-1 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F5A623] bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    {district.zone[lang]}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    <span>20-25m</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black text-[#002B49] group-hover:text-[#F5A623] transition-colors">
                    {district.name[lang]}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {district.heroSubtitle[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs space-y-2 text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">
                      {lang === "ar" ? "متوسط السعر:" : "Price Range:"}
                    </span>
                    <span className="font-black text-[#002B49]">
                      {district.startingPrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-medium">
                      {lang === "ar" ? "الشاحنة:" : "Truck Type:"}
                    </span>
                    <span className="font-bold text-slate-800">
                      {lang === "ar" ? "دينا مقفلة 4.5م" : "4.5m Closed Dyna"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  href={localePath(`/areas/${district.slug}`)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#002B49] hover:bg-[#F5A623] hover:text-[#002B49] text-white font-bold text-xs transition-colors"
                >
                  <span>
                    {lang === "ar"
                      ? `خدمات نقل ${district.name.ar}`
                      : `View ${district.name.en}`}
                  </span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Comprehensive 5-Zone Regional Directory (All 97 Neighborhoods) */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto border-t border-slate-200">
        {/* City-Wide Dispatch Visual Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 mb-12">
          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px]">
            <Image
              src="/images/riyadh-skyline.jpg"
              alt={
                lang === "ar"
                  ? "تغطية دينا نقل عفش في كافة أحياء الرياض"
                  : "City-wide moving services across Riyadh skyline"
              }
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
              <span className="text-white text-xs font-bold">
                {lang === "ar"
                  ? "تغطية ميدانية مباشرة لكافة بلديات وأحياء العاصمة الرياض"
                  : "Comprehensive field operations across all Riyadh municipal zones"}
              </span>
            </div>
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002B49]/10 text-[#002B49] text-xs font-bold w-fit">
              <MapPin className="w-4 h-4 text-[#F5A623]" />
              <span>
                {lang === "ar"
                  ? "تمركز استراتيجي لشاحنات الدينا"
                  : "Strategic Dyna Fleet Distribution"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
              {lang === "ar"
                ? "وصول قياسي خلال 20 إلى 30 دقيقة لأي حي في الرياض"
                : "Average 20-30 Minute Arrival Time Across Any Riyadh District"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === "ar"
                ? "بفضل توزيع شاحناتنا المقفلة بالقرب من المحاور الحيوية (طريق الملك فهد، طريق الملك سلمان، خريص، والدائري الشمالي والشرقي والغربي والجنوبي)، نضمن وصول الفريق مع كامل معدات النجارة والتغليف دون أي تأخير."
                : "Stationed near major arterial expressways (King Fahd Road, King Salman Road, Northern/Eastern/Western/Southern Ring Roads), our crews reach your villa or apartment swiftly with full carpentry tools and packing supplies."}
            </p>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#002B49] text-xs font-bold border border-blue-200">
            <Navigation className="w-3.5 h-3.5 text-[#F5A623]" />
            <span>
              {lang === "ar"
                ? `دليل أحياء الرياض الكامل (${DISTRICT_REGISTRY.length} حياً)`
                : `All ${DISTRICT_REGISTRY.length} Riyadh Neighborhoods Directory`}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {lang === "ar"
              ? "تغطية قطاعات الرياض الخمسة"
              : "Riyadh 5-Zone Municipal Coverage"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {lang === "ar"
              ? "اختر القطاع لاستعراض كافة الأحياء المخدومة يومياً؛ الأحياء المزودة بأدلة تفصيلية متاحة للفتح المباشر"
              : "Select a sector to view all covered districts. Neighborhoods with full local guides are linked directly"}
          </p>
        </div>

        {/* Zone Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {ZONE_ORDER.map((zKey) => {
            const z = RIYADH_ZONES[zKey];
            const isSelected = selectedZone === zKey;
            return (
              <button
                key={zKey}
                type="button"
                onClick={() => setSelectedZone(zKey)}
                className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-black transition-all ${
                  isSelected
                    ? "bg-[#002B49] text-[#F5A623] shadow-lg scale-105"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {z.label[lang]} ({z.subtitle[lang]})
              </button>
            );
          })}
        </div>

        {/* Active Zone Detail Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#002B49]">
                {activeZoneMeta.label[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
                {activeZoneMeta.desc[lang]}
              </p>
            </div>
            <div className="flex-shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{activeZoneMeta.highlight[lang]}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              {lang === "ar"
                ? "الأحياء المشمولة ضمن هذا القطاع:"
                : "Neighborhoods Covered in this Sector:"}
            </h4>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {activeZoneItems.map((item) => {
                if (publishedSlugs.has(item.slug)) {
                  return (
                    <Link
                      key={item.slug}
                      href={localePath(`/areas/${item.slug}`)}
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-amber-50/70 hover:bg-amber-100 border border-amber-200 transition-all text-xs font-black text-[#002B49] group"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="truncate">{item.name[lang]}</span>
                      </span>
                      <ArrowIcon className="w-3.5 h-3.5 text-[#F5A623] group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.slug}
                    className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-bold text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0" />
                    <span className="truncate">{item.name[lang]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA */}
      <PackingVideosSection
        badgeText={{
          en: "All 97 Riyadh Districts",
          ar: "تغطية شاملة لـ 97 حياً بالرياض",
        }}
        titleText={{
          en: "Our Packing & Moving Teams Working Across Riyadh Neighborhoods",
          ar: "فريقنا أثناء تغليف ونقل العفش في أحياء شمال وشرق وغرب وجنوب الرياض",
        }}
        subtitleText={{
          en: "Consistent 5-layer furniture wrapping and careful room setup delivered to every Riyadh district in 20–30 minutes.",
          ar: "نفس معايير التغليف الخماسي والترتيب الدقيق نقدمها في كل حي من أحياء الرياض خلال 20–30 دقيقة.",
        }}
      />

      <section className="bg-[#002B49] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {lang === "ar"
              ? "هل تبحث عن دينا نقل عفش في حي آخر بالرياض؟"
              : "Looking for Moving Service in Another Riyadh Neighborhood?"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {lang === "ar"
              ? "نغطي كافة أحياء العاصمة بلا استثناء. تواصل معنا بالواتساب وحدد موقعك لنرسل أقرب دينا متواجدة في منطقتك فوراً."
              : "We service every single district across Riyadh. Contact us via WhatsApp to dispatch the nearest truck to your exact location."}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أحتاج دينا نقل عفش في أحد أحياء الرياض."
                  : "Hello, I need a moving truck in Riyadh."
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
