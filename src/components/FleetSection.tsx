"use client";

import React from "react";
import { Truck, ShieldCheck, Box, Gauge, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const FleetSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";

  return (
    <section id="fleet" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-amber-700 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200">
            {t.fleet.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textUi-main">
            {t.fleet.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg">
            {t.fleet.subtitle}
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.fleet.vehicles.map((v, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-borderUi-subtle bg-slate-50 hover:bg-white p-6 shadow-custom-sm hover:shadow-custom-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-primary-subtle flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-brand-primary" />
                </div>

                <h3 className="text-lg font-bold text-textUi-main mb-2">
                  {v.name}
                </h3>

                <div className="space-y-1.5 mb-4 text-xs font-semibold">
                  <p className="text-brand-primary flex items-center gap-1.5">
                    <Gauge className="w-4 h-4 text-brand-accent" />
                    <span>{v.capacity}</span>
                  </p>
                  <p className="text-textUi-muted flex items-center gap-1.5">
                    <Box className="w-4 h-4 text-emerald-600" />
                    <span>{v.idealFor}</span>
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4 mb-6">
                  <p className="text-xs font-bold text-slate-700 mb-2">
                    {lang === "ar" ? "المواصفات والتجهيزات:" : "Key Specifications:"}
                  </p>
                  <ul className="space-y-2">
                    {v.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-textUi-body flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-1.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href={`tel:+${phoneRaw}`}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-brand-primary text-white text-center text-xs font-bold transition-colors flex items-center justify-center gap-2"
                dir="ltr"
              >
                <Phone className="w-3.5 h-3.5 text-brand-accent" />
                <span>{lang === "ar" ? "حجز هذه الشاحنة الآن" : "Book This Truck"}</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
