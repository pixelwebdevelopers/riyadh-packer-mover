"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Services: React.FC = () => {
  const { lang, t, dir } = useLanguage();
  const phoneRaw = "966530328860";

  const serviceImages: Record<string, string> = {
    residential: "/images/service-residential.svg",
    assembly: "/images/service-assembly.svg",
    packaging: "/images/service-packaging.svg",
    commercial: "/images/service-commercial.svg",
    "ac-services": "/images/service-ac.svg",
    intercity: "/images/service-intercity.svg",
  };

  return (
    <section id="services" className="py-20 bg-surface-alt relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-3.5 py-1.5 rounded-full border border-blue-100">
            {t.services.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textUi-main">
            {t.services.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-borderUi-subtle shadow-custom-sm hover:shadow-custom-md transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              {/* Service Visual Illustration */}
              <div className="relative w-full h-52 bg-slate-50 overflow-hidden border-b border-borderUi-subtle">
                <Image
                  src={serviceImages[item.id] || "/images/service-residential.svg"}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 end-3 px-3 py-1 rounded-full text-xs font-bold bg-brand-primary text-white shadow">
                  {item.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-textUi-main mb-2">
                    {item.title}
                  </h3>
                  <p className="text-textUi-body text-sm leading-relaxed mb-4">
                    {item.desc}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="space-y-2 mb-6">
                    {item.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-textUi-body">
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
                    className="inline-flex items-center gap-2 text-xs font-bold text-action-whatsapp hover:text-action-whatsapp-hover transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{lang === "ar" ? "طلب الخدمة فوراً" : "Request This Service"}</span>
                    {dir === "rtl" ? (
                      <ArrowLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </a>

                  <a
                    href="#calculator"
                    className="text-xs font-semibold text-brand-primary hover:underline"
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
