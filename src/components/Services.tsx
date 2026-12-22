"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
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

  const serviceLinks: Record<string, string> = {
    residential: "/services/residential-moving",
    assembly: "/services/furniture-assembly",
    packaging: "/services/packing-services",
    commercial: "/services/commercial-office-relocation",
    "ac-services": "/services/ac-installation-removal",
    intercity: "/services/intercity-moving",
  };

  return (
    <section id="services" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#002B49] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200">
            {t.services.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900">
            {lang === "ar" ? (
              <>
                خدمات نقل الأثاث في <span className="text-[#F5A623]">الرياض والمملكة</span>
              </>
            ) : (
              <>
                Our Moving &amp; Packing <span className="text-[#F5A623]">Services in Riyadh</span>
              </>
            )}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid with Real Photography & Consistent Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-custom-md hover:shadow-2xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5 hover:border-[#F5A623]/80"
            >
              {/* Real Photo Thumbnail */}
              <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                <Image
                  src={serviceImages[item.id] || "/images/service-residential.jpg"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/70 via-transparent to-transparent opacity-85" />
                
                {/* Category Ribbon Badge */}
                <span className="absolute top-4 end-4 px-3.5 py-1.5 rounded-full text-xs font-black bg-[#F5A623] text-[#002B49] shadow-lg">
                  {item.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-black text-slate-900 mb-2.5 group-hover:text-[#002B49] transition-colors">
                    <Link href={serviceLinks[item.id] || "/services"}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {item.desc}
                  </p>

                  {/* Feature Checkpoints */}
                  <ul className="space-y-2.5 mb-6">
                    {item.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Card Action with Real WhatsApp Icon */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? `السلام عليكم، أرغب بحجز خدمة: ${item.title}`
                        : `Hello, I would like to book: ${item.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      lang === "ar"
                        ? `طلب ${item.title} عبر واتساب`
                        : `Book ${item.title} on WhatsApp`
                    }
                    className="inline-flex items-center gap-2 text-xs font-black text-[#25D366] hover:text-[#1EBE5D] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>{lang === "ar" ? "طلب عبر واتساب" : "WhatsApp"}</span>
                  </a>

                  <Link
                    href={serviceLinks[item.id] || "/services"}
                    className="inline-flex items-center gap-1 text-xs font-black text-[#002B49] hover:text-[#F5A623] transition-colors"
                  >
                    <span>{lang === "ar" ? "تفاصيل الخدمة" : "Read Details"}</span>
                    {dir === "rtl" ? (
                      <ArrowLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services Catalog Button */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#002B49] hover:bg-[#001D33] text-white font-black text-sm shadow-md transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>{lang === "ar" ? "استعراض كافة خدمات النقل والتغليف بالتفصيل" : "Explore All Relocation Services & Packages"}</span>
            {dir === "rtl" ? <ArrowLeft className="w-4 h-4 text-[#F5A623]" /> : <ArrowRight className="w-4 h-4 text-[#F5A623]" />}
          </Link>
        </div>

      </div>
    </section>
  );
};
