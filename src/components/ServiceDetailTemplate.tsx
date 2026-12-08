"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Truck,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";
import { ServiceDetail } from "@/data/pagesContent";
import { SITE_CONFIG } from "@/config/site";

interface ServiceDetailTemplateProps {
  service: ServiceDetail;
}

export const ServiceDetailTemplate: React.FC<ServiceDetailTemplateProps> = ({
  service,
}) => {
  const { lang, dir, localePath } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const breadcrumbItems = [
    { name: { en: "Services", ar: "خدماتنا" }, href: "/services" },
    { name: service.heroTitle },
  ];

  const serviceUrl =
    lang === "ar"
      ? `${SITE_CONFIG.baseUrl}/ar/services/${service.slug}`
      : `${SITE_CONFIG.baseUrl}/services/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.heroTitle[lang],
        description: service.heroSubtitle[lang],
        url: serviceUrl,
        image: `${SITE_CONFIG.baseUrl}${service.image}`,
        provider: {
          "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`,
        },
        areaServed: {
          "@type": "City",
          name: "Riyadh",
          sameAs: "https://www.wikidata.org/wiki/Q3692",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q[lang],
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a[lang],
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "ar" ? "الرئيسية" : "Home",
            item: lang === "ar" ? `${SITE_CONFIG.baseUrl}/ar` : SITE_CONFIG.baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "ar" ? "خدماتنا" : "Services",
            item:
              lang === "ar"
                ? `${SITE_CONFIG.baseUrl}/ar/services`
                : `${SITE_CONFIG.baseUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.heroTitle[lang],
            item: serviceUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Hero Section */}
      <PageHero
        badge={service.heroBadge}
        title={service.heroTitle}
        subtitle={service.heroSubtitle}
      />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main 8-Column Content */}
          <main className="lg:col-span-8 space-y-12">
            
            {/* Real Photo & Overview Card */}
            <article className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm p-6 sm:p-9 space-y-6">
              <div className="relative w-full h-[280px] sm:h-[380px] rounded-2xl overflow-hidden shadow-inner bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.heroTitle[lang]}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 bg-[#001D33]/90 backdrop-blur-md text-white px-4 py-2 rounded-xl border border-slate-700/80 text-xs font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
                  <span>{lang === "ar" ? "خدمة معتمدة بالرياض" : "Certified in Riyadh"}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {service.overviewHeading[lang]}
                </h2>
                {service.overviewText[lang].map((p, pIdx) => (
                  <p key={pIdx} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </article>

            {/* Core Features Grid */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {service.featuresHeading[lang]}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.features.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#F5A623] hover:bg-amber-50/20 transition-all space-y-2 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#002B49] text-[#F5A623] flex items-center justify-center font-bold text-xs">
                      {fIdx + 1}
                    </div>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-[#002B49] transition-colors">
                      {feat.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {feat.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4-Step Protocol Timeline */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {service.workflowHeading[lang]}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.workflow.map((st, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 relative"
                  >
                    <span className="text-3xl font-black text-[#F5A623]/80">
                      {st.step}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 mt-2 mb-1.5">
                      {st.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {st.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Advantages / Benefits */}
            <section className="bg-[#002B49] text-white rounded-3xl p-6 sm:p-9 shadow-lg space-y-6">
              <div className="flex items-center gap-2 text-[#F5A623] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>{lang === "ar" ? "معايير الجودة والضمان" : "Quality & Safety Commitments"}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {service.benefitsHeading[lang]}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {service.benefits[lang].map((ben, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs Accordion */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {service.faqsHeading[lang]}
              </h2>

              <div className="space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-slate-50/60"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full p-4 sm:p-5 text-start font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <HelpCircle className="w-4 h-4 text-[#002B49] flex-shrink-0" />
                          <span>{faq.q[lang]}</span>
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                            isOpen ? "rotate-180 text-[#002B49]" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-3 bg-white">
                          {faq.a[lang]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Direct Booking CTA Card */}
            <section className="bg-gradient-to-r from-[#002B49] to-[#001D33] text-white rounded-3xl p-6 sm:p-9 shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[#F5A623] text-[#002B49]">
                  {lang === "ar" ? "حجز فوري ومباشر" : "Instant Direct Booking"}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  {lang === "ar"
                    ? `احصل على تسعيرة فورية لـ ${service.heroTitle.ar}`
                    : `Book Your ${service.heroTitle.en} Today`}
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm max-w-xl">
                  {service.pricingNote[lang]}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                      lang === "ar"
                        ? `السلام عليكم، أرغب بطلب خدمة: ${service.heroTitle.ar}`
                        : `Hello, I would like to book: ${service.heroTitle.en}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-black shadow-md transition-all active:scale-95"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                    <span>{lang === "ar" ? "تأكيد الحجز عبر واتساب" : "Confirm On WhatsApp"}</span>
                  </a>

                  <a
                    href={`tel:+${phoneRaw}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#002B49] text-xs sm:text-sm font-black shadow-md transition-all active:scale-95"
                    dir="ltr"
                  >
                    <Phone className="w-4 h-4 text-[#F5A623]" />
                    <span>{phoneFormatted}</span>
                  </a>
                </div>
              </div>
            </section>

          </main>

          {/* 4-Column Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Quick Contact Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="font-black text-lg text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#F5A623]" />
                <span>{lang === "ar" ? "حجز دينا نقل عفش" : "Book A Moving Dyna"}</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "سياراتنا متمركزة في كافة أحياء الرياض للوصول الفوري خلال 25 إلى 30 دقيقة."
                  : "Trucks stationed across all Riyadh municipal sectors for fast 25–30 min response."}
              </p>

              <div className="space-y-2.5 pt-1">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white font-bold text-xs shadow transition-all"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 text-[#F5A623]" />
                  <span>{phoneFormatted}</span>
                </a>

                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    lang === "ar"
                      ? `السلام عليكم، أحتاج استفسار وحجز: ${service.heroTitle.ar}`
                      : `Hello, I want to book: ${service.heroTitle.en}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs shadow transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{lang === "ar" ? "مراسلة واتساب فورية" : "Instant WhatsApp"}</span>
                </a>
              </div>
            </div>

            {/* Other Services Navigation Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h3 className="font-black text-sm text-slate-900 uppercase tracking-wider text-[#002B49]">
                {lang === "ar" ? "خدمات النقل الأخرى" : "Other Relocation Services"}
              </h3>
              <ul className="space-y-2 text-xs">
                {[
                  {
                    slug: "residential-moving",
                    title: { en: "Villa & Apartment Moving", ar: "نقل عفش الشقق والفلل" },
                  },
                  {
                    slug: "furniture-assembly",
                    title: { en: "Furniture Dismantling & Assembly", ar: "فك وتركيب أثاث ومطابخ" },
                  },
                  {
                    slug: "packing-services",
                    title: { en: "Protective Packaging & Boxes", ar: "تغليف كرتوني وفقاعي" },
                  },
                  {
                    slug: "commercial-office-relocation",
                    title: { en: "Office & Corporate Relocation", ar: "نقل مكاتب وشركات" },
                  },
                  {
                    slug: "ac-installation-removal",
                    title: { en: "Split AC Servicing & Installation", ar: "فك وتركيب مكيفات سبليت" },
                  },
                  {
                    slug: "intercity-moving",
                    title: { en: "Intercity Moving (Riyadh to KSA)", ar: "نقل عفش بين المدن" },
                  },
                ]
                  .filter((item) => item.slug !== service.slug)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-[#002B49] font-bold transition-all border border-transparent hover:border-slate-200"
                      >
                        <span>{item.title[lang]}</span>
                        {dir === "rtl" ? (
                          <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Coverage Areas Quick Badge Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h3 className="font-black text-sm text-slate-900">
                {lang === "ar" ? "تغطية سريعة بالرياض:" : "Fast Riyadh Coverage:"}
              </h3>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["الملقا", "الصحافة", "الياسمين", "النرجس", "حطين", "الروضة", "العليا", "ضاحية لبن", "الشفا"].map(
                  (zone, zIdx) => (
                    <span
                      key={zIdx}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold"
                    >
                      {zone}
                    </span>
                  )
                )}
              </div>
              <Link
                href="/riyadh-districts"
                className="inline-block pt-2 text-xs font-black text-[#002B49] hover:text-[#F5A623] transition-colors"
              >
                {lang === "ar" ? "عرض كافة أحياء الرياض ←" : "View All Riyadh Districts →"}
              </Link>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
};
