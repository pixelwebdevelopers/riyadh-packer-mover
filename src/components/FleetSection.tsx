"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Truck, Box, Gauge, Phone, ArrowRight, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export const FleetSection: React.FC = () => {
  const { lang, dir, t, localePath } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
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
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#002B49] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
            {t.fleet.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
            {lang === "ar" ? (
              <>
                أسطول سيارات وشاحنات <span className="text-[#F5A623]">دينا نقل العفش</span>
              </>
            ) : (
              <>
                Our Modern <span className="text-[#F5A623]">Dyna Moving Fleet</span> in Riyadh
              </>
            )}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {t.fleet.subtitle}
          </p>
        </div>

        {/* Vehicles Grid with Real Truck Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.fleet.vehicles.map((v, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-custom-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:border-[#F5A623]"
            >
              <div>
                {/* Real Truck Photo */}
                <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                  <Image
                    src={fleetImages[idx] || "/images/fleet-dyna-large.jpg"}
                    alt={v.name}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-3 start-3 bg-[#002B49]/95 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>{lang === "ar" ? "أسطول النقل بالرياض" : "Riyadh Moving Fleet"}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black text-slate-900 mb-3">
                    {v.name}
                  </h3>

                  <div className="space-y-2 mb-5 text-xs font-bold">
                    <p className="text-[#002B49] flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-[#F5A623]" />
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
                        <li key={fIdx} className="text-xs text-slate-600 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] mt-1.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex flex-col gap-2">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white text-center text-xs font-black transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 text-[#F5A623]" />
                  <span>{lang === "ar" ? "حجز هذه الشاحنة بالاتصال" : "Book This Truck By Phone"}</span>
                </a>

                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    lang === "ar"
                      ? `السلام عليكم، أرغب بحجز شاحنة: ${v.name}`
                      : `Hello, I would like to book the: ${v.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-center text-xs font-black transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{lang === "ar" ? "حجز عبر واتساب" : "Book via WhatsApp"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={localePath("/fleet")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white text-xs sm:text-sm font-black shadow-md transition-all"
          >
            <span>
              {lang === "ar"
                ? "مقارنة مواصفات أسطول الدينا وأوقات المنع"
                : "Compare Full Dyna Fleet Specs & Truck-Ban Schedule"}
            </span>
            <ArrowIcon className="w-4 h-4 text-[#F5A623]" />
          </Link>
        </div>

      </div>
    </section>
  );
};
