"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Navigation, Clock, ShieldCheck, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const RiyadhDistricts: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<number>(0);
  const phoneRaw = "966530328860";

  return (
    <section id="districts" className="py-20 bg-brand-primary text-white relative overflow-hidden">
      {/* Real Riyadh Skyline Photography Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/riyadh-skyline.jpg"
          alt="Riyadh Saudi Arabia City Skyline"
          fill
          className="object-cover object-center opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary via-brand-primary/95 to-brand-primary" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-accent bg-slate-900/80 px-4 py-1.5 rounded-full border border-brand-accent/30 backdrop-blur-sm">
            {t.districts.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            {t.districts.title}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            {t.districts.subtitle}
          </p>
        </div>

        {/* Zone Selector Buttons (North, East, Central, West, South) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {t.districts.zones.map((zone, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedZone(idx)}
              className={`px-5 sm:px-7 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center gap-2.5 ${
                selectedZone === idx
                  ? "bg-brand-accent text-brand-primary shadow-xl shadow-amber-500/20 scale-105"
                  : "bg-slate-900/80 text-slate-200 hover:bg-slate-800 border border-slate-700/80"
              }`}
            >
              <Navigation className="w-4 h-4" />
              <span>{zone.region}</span>
            </button>
          ))}
        </div>

        {/* Selected Zone Content Card */}
        <div className="bg-slate-900/85 backdrop-blur-md rounded-3xl border border-slate-700/80 p-6 sm:p-10 max-w-4xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-700/80 gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                <MapPin className="w-6 h-6 text-brand-accent" />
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
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-action-whatsapp hover:bg-action-whatsapp-hover text-white text-xs font-black transition-all shadow-md"
            >
              <span>{lang === "ar" ? "طلب دينا في هذا القطاع" : "Dispatch Truck To This District"}</span>
            </a>
          </div>

          {/* Neighborhood Badges Grid (Hyper-local SEO signals) */}
          <div className="pt-6">
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4">
              {lang === "ar" ? "الأحياء والمخططات المشمولة بالخدمة المباشرة:" : "Covered Districts & Neighborhoods:"}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.districts.zones[selectedZone].neighborhoods.map((nh, nIdx) => (
                <div
                  key={nIdx}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-200 text-xs font-bold hover:border-brand-accent transition-colors"
                >
                  <Check className="w-4 h-4 text-brand-accent flex-shrink-0" />
                  <span>{nh}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage Guarantee Note */}
          <div className="mt-8 pt-5 border-t border-slate-700/60 flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-brand-accent flex-shrink-0" />
            <span>{t.districts.coverageNote}</span>
          </div>
        </div>

      </div>
    </section>
  );
};
