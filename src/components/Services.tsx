"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Services: React.FC = () => {
  const { lang, t, dir } = useLanguage();
  const phoneRaw = "966530328860";

  const serviceImages: Record<string, string> = {
    residential: "/images/service-residential.jpg",
    assembly: "/images/service-assembly.jpg",
    packaging: "/images/service-packing.jpg",
    commercial: "/images/service-commercial.jpg",
    "ac-services": "/images/service-ac.jpg",
    intercity: "/images/service-intercity.jpg",
  };

  return (
    <section id="services" className="py-20 bg-surface-alt relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-4 py-1.5 rounded-full border border-brand-primary/20">
            {t.services.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-textUi-main">
            {t.services.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid with Real Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-custom-md hover:shadow-2xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
            >
              {/* Real Photo Thumbnail */}
              <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                <Image
                  src={serviceImages[item.id] || "/images/service-residential.jpg"}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />
                
                {/* Category Badge */}
                <span className="absolute top-4 end-4 px-3.5 py-1.5 rounded-full text-xs font-black bg-brand-accent text-brand-primary shadow-lg">
                  {item.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-black text-textUi-main mb-2.5 group-hover:text-brand-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-textUi-body text-sm leading-relaxed mb-5">
                    {item.desc}
                  </p>

                  {/* Feature Checkpoints */}
                  <ul className="space-y-2.5 mb-6">
                    {item.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-medium text-textUi-body">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Card Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? `السلام عليكم، أرغب بحجز خدمة: ${item.title}`
                        : `Hello, I would like to book: ${item.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-action-whatsapp hover:text-action-whatsapp-hover transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{lang === "ar" ? "طلب الخدمة عبر واتساب" : "Book On WhatsApp"}</span>
                    {dir === "rtl" ? (
                      <ArrowLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </a>

                  <a
                    href="#calculator"
                    className="text-xs font-bold text-brand-primary hover:text-brand-accent transition-colors"
                  >
                    {lang === "ar" ? "حساب التكلفة" : "Calculate"}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
