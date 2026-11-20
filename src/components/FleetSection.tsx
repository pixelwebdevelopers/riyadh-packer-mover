"use client";

import React from "react";
import Image from "next/image";
import { Truck, ShieldCheck, Box, Gauge, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const FleetSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";

  const fleetImages = [
    "/images/fleet-dyna-large.jpg",
    "/images/fleet-dyna-medium.jpg",
    "/images/fleet-wanait.jpg",
  ];

  return (
    <section id="fleet" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-4 py-1.5 rounded-full border border-brand-primary/20">
            {t.fleet.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-textUi-main">
            {t.fleet.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg leading-relaxed">
            {t.fleet.subtitle}
          </p>
        </div>

        {/* Vehicles Grid with Real Truck Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.fleet.vehicles.map((v, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-custom-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Real Truck Photo */}
                <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                  <Image
                    src={fleetImages[idx] || "/images/fleet-dyna-large.jpg"}
                    alt={v.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-3 start-3 bg-brand-primary/90 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-brand-accent" />
                    <span>Riyadh Fleet</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black text-textUi-main mb-3">
                    {v.name}
                  </h3>

                  <div className="space-y-2 mb-5 text-xs font-bold">
                    <p className="text-brand-primary flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-brand-accent" />
                      <span>{v.capacity}</span>
                    </p>
                    <p className="text-slate-600 flex items-center gap-2">
                      <Box className="w-4 h-4 text-emerald-600" />
                      <span>{v.idealFor}</span>
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4 mb-2">
                    <p className="text-xs font-extrabold text-slate-800 mb-2.5">
                      {lang === "ar" ? "المواصفات والتجهيزات:" : "Key Specifications & Equipment:"}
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
              </div>

              <div className="p-6 pt-0">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-center text-xs font-extrabold transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 text-brand-accent" />
                  <span>{lang === "ar" ? "حجز هذه الشاحنة الآن" : "Book This Truck Now"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
