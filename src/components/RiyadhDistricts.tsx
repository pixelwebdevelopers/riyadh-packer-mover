"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, ShieldCheck, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

interface RiyadhDistrictsProps {
  publishedDistricts?: Array<{ slug: string; name: { en: string; ar: string } }>;
}

export const RiyadhDistricts: React.FC<RiyadhDistrictsProps> = ({
  publishedDistricts = [],
}) => {
  const { lang, dir, t, localePath } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<number>(0);
  const phoneRaw = "966530328860";
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section id="districts" className="py-20 bg-[#002B49] text-white relative overflow-hidden">
      {/* Real Riyadh Skyline Background with Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/riyadh-skyline.jpg"
          alt="Riyadh Saudi Arabia City Skyline"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#002B49] via-[#002B49]/95 to-[#002B49]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#F5A623] bg-slate-900/80 px-4 py-1.5 rounded-full border border-[#F5A623]/40 backdrop-blur-sm">
            {t.districts.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            {lang === "ar" ? (
              <>
                أحياء الرياض المشمولة بـ <span className="text-[#F5A623]">خدمة النقل 24/7</span>
              </>
            ) : (
              <>
                Riyadh Districts We Service <span className="text-[#F5A623]">24/7</span>
              </>
            )}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            {t.districts.subtitle}
          </p>
        </div>

        {/* Zone Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {t.districts.zones.map((zone, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedZone(idx)}
              className={`px-5 sm:px-7 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center gap-2.5 ${
                selectedZone === idx
                  ? "bg-[#F5A623] text-[#002B49] shadow-xl shadow-amber-500/20 scale-105"
                  : "bg-slate-900/80 text-slate-200 hover:bg-slate-800 border border-slate-700/80"
              }`}
            >
              <Navigation className="w-4 h-4" />
              <span>{zone.region}</span>
            </button>
          ))}
        </div>

        {/* Selected Zone Card */}
        <div className="bg-[#001D33]/90 backdrop-blur-md rounded-3xl border border-slate-700/80 p-6 sm:p-10 max-w-4xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-700/80 gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                <MapPin className="w-6 h-6 text-[#F5A623]" />
                <span>{t.districts.zones[selectedZone].region}</span>
              </h3>
              <p className="text-emerald-400 text-xs sm:text-sm font-bold mt-1.5 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{t.districts.zones[selectedZone].highlight}</span>
              </p>
            </div>

            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? `السلام عليكم، أحتاج دينا نقل عفش في: ${t.districts.zones[selectedZone].region}`
                  : `Hello, I need a moving Dyna truck in: ${t.districts.zones[selectedZone].region}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-black transition-all shadow-md"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{lang === "ar" ? "طلب دينا في هذا القطاع" : "Dispatch Truck To This District"}</span>
            </a>
          </div>

          {/* Neighborhood Badges Grid */}
          <div className="pt-6">
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4">
              {lang === "ar" ? "الأحياء والمخططات المشمولة بالخدمة المباشرة:" : "Covered Districts & Neighborhoods:"}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.districts.zones[selectedZone].neighborhoods.map((nh, nIdx) => (
                <div
                  key={nIdx}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-200 text-xs font-bold hover:border-[#F5A623] transition-colors"
                >
                  <Check className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{nh}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Published District Pages Quick Links */}
          <div className="mt-8 pt-6 border-t border-slate-700/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#F5A623] uppercase tracking-wider">
                {lang === "ar" ? "أدلة نقل العفش التفصيلية حسب الحي:" : "Explore Dedicated District Guides:"}
              </p>
              <Link
                href={localePath("/areas")}
                className="text-xs font-bold text-slate-300 hover:text-[#F5A623] inline-flex items-center gap-1"
              >
                <span>{lang === "ar" ? "كافة الأحياء (97 حياً)" : "All 97 Districts"}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {publishedDistricts.map((d) => (
                <Link
                  key={d.slug}
                  href={localePath(`/areas/${d.slug}`)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-[#F5A623] text-slate-200 hover:text-[#002B49] border border-slate-700 hover:border-[#F5A623] text-[11px] font-bold transition-colors"
                >
                  {d.name[lang]}
                </Link>
              ))}
            </div>
          </div>

          {/* Intercity Routes from Riyadh Quick Links */}
          <div className="mt-6 pt-5 border-t border-slate-700/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#F5A623] uppercase tracking-wider">
                {lang === "ar" ? "خطوط النقل بين المدن من الرياض:" : "Intercity Moving Routes from Riyadh:"}
              </p>
              <Link
                href={localePath("/routes")}
                className="text-xs font-bold text-slate-300 hover:text-[#F5A623] inline-flex items-center gap-1"
              >
                <span>{lang === "ar" ? "جميع خطوط المدن" : "All Intercity Routes"}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { slug: "riyadh-to-jeddah", en: "Riyadh → Jeddah", ar: "الرياض ← جدة" },
                { slug: "riyadh-to-dammam", en: "Riyadh → Dammam & Khobar", ar: "الرياض ← الدمام والخبر" },
                { slug: "riyadh-to-qassim", en: "Riyadh → Qassim", ar: "الرياض ← القصيم" },
                { slug: "riyadh-to-abha", en: "Riyadh → Abha", ar: "الرياض ← أبها" },
                { slug: "riyadh-to-al-kharj", en: "Riyadh → Al Kharj", ar: "الرياض ← الخرج" },
              ].map((route) => (
                <Link
                  key={route.slug}
                  href={localePath(`/routes/${route.slug}`)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-[#F5A623] text-slate-200 hover:text-[#002B49] border border-slate-700 hover:border-[#F5A623] text-[11px] font-bold transition-colors"
                >
                  {lang === "ar" ? route.ar : route.en}
                </Link>
              ))}
            </div>
          </div>

          {/* Coverage Guarantee Note */}
          <div className="mt-6 pt-5 border-t border-slate-700/60 flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
            <span>{t.districts.coverageNote}</span>
          </div>
        </div>

      </div>
    </section>
  );
};
