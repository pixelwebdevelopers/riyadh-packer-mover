"use client";

import React, { useState } from "react";
import { MapPin, Navigation, Clock, ShieldCheck, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const RiyadhDistricts: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<number>(0);
  const phoneRaw = "966530328860";

  return (
    <section id="districts" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-accent bg-slate-800 px-3.5 py-1.5 rounded-full border border-slate-700">
            {t.districts.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            {t.districts.title}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            {t.districts.subtitle}
          </p>
        </div>

        {/* Zone Selector Buttons (North, East, Central, West, South) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {t.districts.zones.map((zone, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedZone(idx)}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 ${
                selectedZone === idx
                  ? "bg-brand-accent text-slate-900 shadow-lg shadow-amber-500/20 scale-105"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{zone.region}</span>
            </button>
          ))}
        </div>

        {/* Selected Zone Content Card */}
        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700 p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-700/80 gap-3">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-accent" />
                <span>{t.districts.zones[selectedZone].region}</span>
              </h3>
              <p className="text-emerald-400 text-xs sm:text-sm font-semibold mt-1 flex items-center gap-1.5">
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
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-action-whatsapp hover:bg-action-whatsapp-hover text-white text-xs font-bold transition-all shadow"
            >
              <span>{lang === "ar" ? "طلب دينا في هذا القطاع" : "Dispatch Truck Here"}</span>
            </a>
          </div>

          {/* Neighborhood Badges Grid (Hyper-local SEO signals) */}
          <div className="pt-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              {lang === "ar" ? "الأحياء والمخططات المشمولة بالخدمة المباشرة:" : "Covered Districts & Neighborhoods:"}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.districts.zones[selectedZone].neighborhoods.map((nh, nIdx) => (
                <div
                  key={nIdx}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-slate-200 text-xs font-medium hover:border-brand-accent transition-colors"
                >
                  <Check className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
                  <span>{nh}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage Guarantee Note */}
          <div className="mt-8 pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-brand-accent flex-shrink-0" />
            <span>{t.districts.coverageNote}</span>
          </div>
        </div>

      </div>
    </section>
  );
};
