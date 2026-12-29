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
import { PageHero } from "@/components/PageHero";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { MovingCostCalculatorWidget } from "@/components/MovingCostCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import { ServiceDetail } from "@/data/pagesContent";
import { SITE_CONFIG } from "@/config/site";

interface ServiceDetailTemplateProps {
  service: ServiceDetail;
}

const SERVICE_PRICING_TABLES: Record<
  string,
  Array<{
    item: { en: string; ar: string };
    scope: { en: string; ar: string };
    duration: { en: string; ar: string };
    rate: string;
  }>
> = {
  "residential-moving": [
    { item: { en: "Studio / 1-Bedroom Flat", ar: "استوديو / غرفة وصالة" }, scope: { en: "Closed Wanait/4.2m Dyna + 2–3 crew", ar: "ونيت / دينا 4.2م + 2–3 عمال" }, duration: { en: "2–3 hrs", ar: "2–3 ساعات" }, rate: "300 – 450 SAR" },
    { item: { en: "2-Bedroom Apartment", ar: "شقة غرفتين وصالة" }, scope: { en: "4.5m Closed Dyna + 3–4 crew + carpenter", ar: "دينا 4.5م + 3–4 عمال + نجار" }, duration: { en: "3–4 hrs", ar: "3–4 ساعات" }, rate: "450 – 650 SAR" },
    { item: { en: "3-Bedroom Apartment", ar: "شقة 3 غرف وصالة" }, scope: { en: "6m Jumbo Dyna + 4–5 crew + carpentry", ar: "دينا جامبو 6م + 4–5 عمال + نجارة" }, duration: { en: "4–5.5 hrs", ar: "4–5.5 ساعات" }, rate: "650 – 950 SAR" },
    { item: { en: "Detached Villa (4–6 BR)", ar: "فيلا مستقلة (4–6 غرف)" }, scope: { en: "2× 6m Dynas + 6+ crew + full packing", ar: "دينتين 6م + 6+ عمال + تغليف شامل" }, duration: { en: "6–8 hrs", ar: "6–8 ساعات" }, rate: "1,500 – 2,800+ SAR" },
  ],
  "furniture-assembly": [
    { item: { en: "IKEA Bed & Wardrobe", ar: "سرير ودولاب ايكيا" }, scope: { en: "Disassembly, labeling & laser-leveled setup", ar: "فك وترقيم وإعادة تركيب بالميزان" }, duration: { en: "1.5–2.5 hrs", ar: "1.5–2.5 ساعة" }, rate: "150 – 280 SAR" },
    { item: { en: "Master Italian Bedroom", ar: "غرفة نوم إيطالية كاملة" }, scope: { en: "Hinged/sliding closets, dresser & hydraulic bed", ar: "دولاب سحب/مفصلي، تسريحة وسرير هيدروليك" }, duration: { en: "2.5–4 hrs", ar: "2.5–4 ساعات" }, rate: "250 – 400 SAR" },
    { item: { en: "Custom Dressing Room", ar: "غرفة ملابس مفصلة (دريسنج)" }, scope: { en: "LED wiring care, glass doors & soft-close hinges", ar: "فك الإنارة والأبواب الزجاجية والمفصلات" }, duration: { en: "3–4.5 hrs", ar: "3–4.5 ساعات" }, rate: "300 – 500 SAR" },
    { item: { en: "Full Kitchen Refitting", ar: "فك وتركيب مطبخ كامل" }, scope: { en: "Cabinets, marble/granite alignment & silicone", ar: "خزائن، وزنية الرخام وتثبيت السيليكون" }, duration: { en: "3–5 hrs", ar: "3–5 ساعات" }, rate: "250 – 450 SAR" },
  ],
  "packing-services": [
    { item: { en: "1-Bedroom Packing Kit", ar: "باقة تغليف شقة غرفة" }, scope: { en: "10 cartons + bubble roll + stretch film", ar: "10 كراتين + رول فقاعات + استرتش" }, duration: { en: "1.5–2 hrs", ar: "1.5–2 ساعة" }, rate: "150 – 220 SAR" },
    { item: { en: "2–3 Bedroom Full Packing", ar: "تغليف شامل (غرفتين–3 غرف)" }, scope: { en: "20–25 double-wall cartons + 5-layer wrap", ar: "20–25 كرتون مزدوج + تغليف 5 طبقات" }, duration: { en: "2.5–3.5 hrs", ar: "2.5–3.5 ساعات" }, rate: "250 – 400 SAR" },
    { item: { en: "Full Villa White-Glove Pack", ar: "تغليف فيلا كاملة (فاخر)" }, scope: { en: "40+ cartons, wardrobe boxes, corner shields", ar: "40+ كرتون، كراتين ملابس، زوايا حماية" }, duration: { en: "4–5.5 hrs", ar: "4–5.5 ساعات" }, rate: "450 – 750 SAR" },
    { item: { en: "Fragile Glass & TV Crating", ar: "تغليف شاشات وتحف وزجاج" }, scope: { en: "Foam sheets, corrugated corners & felt pads", ar: "فوم، زوايا كرتونية ولباد مضاد للصدمات" }, duration: { en: "1 hr", ar: "ساعة واحدة" }, rate: "120 – 250 SAR" },
  ],
  "commercial-office-relocation": [
    { item: { en: "Startup Office (5–8 Desks)", ar: "مكتب ناشئ (5–8 مكاتب)" }, scope: { en: "4.5m Closed Dyna + IT sleeves + file crates", ar: "دينا 4.5م + تغليف شاشات + صناديق أرشيف" }, duration: { en: "3–4 hrs", ar: "3–4 ساعات" }, rate: "750 – 1,200 SAR" },
    { item: { en: "Mid-Size Office (10–20 Desks)", ar: "شركة متوسطة (10–20 مكتب)" }, scope: { en: "6m Dyna + workstation carpenters + Friday slot", ar: "دينا 6م + نجارو مكاتب + تنفيذ مسائي/جمعة" }, duration: { en: "4–6 hrs", ar: "4–6 ساعات" }, rate: "1,300 – 2,200 SAR" },
    { item: { en: "Corporate Floor (25+ Desks)", ar: "طابق شركة (25+ مكتب)" }, scope: { en: "Multi-truck fleet + labeled IT & server racks", ar: "أسطول دينا + ترقيم الأقسام والسيرفرات" }, duration: { en: "6–9 hrs", ar: "6–9 ساعات" }, rate: "2,400 – 4,500+ SAR" },
    { item: { en: "Medical Clinic / Showroom", ar: "عيادة طبية / معرض تجاري" }, scope: { en: "Custom glass/equipment padding & tower permits", ar: "تغليف أجهزة وزجاج وتصاريح الأبراج" }, duration: { en: "4–7 hrs", ar: "4–7 ساعات" }, rate: "1,200 – 2,800+ SAR" },
  ],
  "ac-installation-removal": [
    { item: { en: "Single Split AC Transfer", ar: "نقل مكيف سبليت واحد" }, scope: { en: "Freon pump-down, unmount, mount & test", ar: "حبس الفريون، فك، تركيب وفحص التبريد" }, duration: { en: "60–90 mins", ar: "60–90 دقيقة" }, rate: "120 – 180 SAR" },
    { item: { en: "3–4 Split AC Apartment Pack", ar: "باقة 3–4 مكيفات سبليت" }, scope: { en: "Full Freon lock, bracket leveling & drainage", ar: "حبس الفريون، ميزان الحوامل وتوصيل الصرف" }, duration: { en: "2.5–3.5 hrs", ar: "2.5–3.5 ساعات" }, rate: "420 – 650 SAR" },
    { item: { en: "Window AC Removal & Setup", ar: "فك وتركيب مكيف شباك" }, scope: { en: "Frame sealing, foam insulation & secure fit", ar: "إغلاق الإطار، عزل الفوم والتثبيت الآمن" }, duration: { en: "45 mins / unit", ar: "45 دقيقة / وحدة" }, rate: "80 – 120 SAR" },
    { item: { en: "Copper Pipe / Freon Top-Up", ar: "تمديد نحاس / تعبئة فريون" }, scope: { en: "American/Korean copper lines & R410A refill", ar: "نحاس أصلي وفحص ضغط وتعبئة R410A" }, duration: { en: "45–60 mins", ar: "45–60 دقيقة" }, rate: "100 – 220 SAR" },
  ],
  "intercity-moving": [
    { item: { en: "Riyadh ↔ Al Kharj", ar: "الرياض ↔ الخرج" }, scope: { en: "85 km express shuttle (Closed Dyna + crew)", ar: "85 كم رحلة سريعة (دينا مقفلة + عمال)" }, duration: { en: "60–90 mins transit", ar: "60–90 دقيقة" }, rate: "400 – 850 SAR" },
    { item: { en: "Riyadh ↔ Qassim (Buraidah)", ar: "الرياض ↔ القصيم (بريدة)" }, scope: { en: "350 km same-day 6m Dyna + carpentry", ar: "350 كم نفس اليوم (دينا 6م + نجار)" }, duration: { en: "3.5–5 hrs transit", ar: "3.5–5 ساعات" }, rate: "800 – 1,600 SAR" },
    { item: { en: "Riyadh ↔ Dammam & Khobar", ar: "الرياض ↔ الدمام والخبر" }, scope: { en: "400 km same-day Eastern Province express", ar: "400 كم نفس اليوم للمنطقة الشرقية" }, duration: { en: "4–6 hrs transit", ar: "4–6 ساعات" }, rate: "900 – 1,800 SAR" },
    { item: { en: "Riyadh ↔ Jeddah & Makkah", ar: "الرياض ↔ جدة ومكة" }, scope: { en: "950 km insulated 6m Dyna + return trip discount", ar: "950 كم دينا معزولة + خصم رحلات العودة" }, duration: { en: "10–14 hrs transit", ar: "10–14 ساعة" }, rate: "1,400 – 2,800 SAR" },
  ],
};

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
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Hero Section */}
      <PageHero
        breadcrumbItems={breadcrumbItems}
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
                  sizes="(max-width: 1023px) 100vw, 42vw"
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

            {/* Targeted Arabic Keyword Sub-Sections (PDF High-Volume Alignment) */}
            {lang === "ar" && service.slug === "furniture-assembly" && (
              <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                  تركيب ستائر بالرياض مع نجار فك وتركيب بالرياض
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  بالإضافة إلى فك وتركيب غرف نوم ايكيا والمطابخ، نوفر خدمة <strong>تركيب ستائر بالرياض</strong> بكافة أنواعها (الرول، البلاك أوت، الويفي، والستائر المخفية والملكية) باستخدام ميزان الليزر والمثبتات الجدارية القوية، مع إمكانية حجز <strong>نجار فك وتركيب بالرياض</strong> بشكل مستقل أو ضمن باقة النقل الشاملة.
                </p>
              </section>
            )}

            {lang === "ar" && service.slug === "ac-installation-removal" && (
              <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                  تركيب مكيفات بالرياض – تركيب مكيف سبليت ونقل المكيفات
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  نقدم خدمة <strong>تركيب مكيفات بالرياض</strong> لجميع الماركات، وخاصة <strong>تركيب مكيف سبليت بالرياض</strong> مع تأسيس وتمديد مواسير النحاس الكوري الأصلي، وفحص ضغط الفريون. كما نوفر خدمة <strong>نقل مكيفات بالرياض</strong> بين المنازل مع حبس الغاز داخل الكمبروسر وتنظيف الفلاتر وفحص التبريد.
                </p>
              </section>
            )}

            {lang === "ar" && service.slug === "intercity-moving" && (
              <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                  نقل عفش بين المدن: نقل عفش من الرياض الى جدة والدمام ومكة
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  تغطي رحلات <strong>نقل عفش بين المدن</strong> لدينا كافة مناطق المملكة يومياً بدينات مقفلة ومبطنة. يمكنك تصفح المسارات المباشرة لـ{" "}
                  <Link href="/routes/riyadh-to-jeddah" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    نقل عفش من الرياض الى جدة
                  </Link>{" "}
                  أو{" "}
                  <Link href="/routes/riyadh-to-dammam" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    نقل عفش من الرياض الى الدمام
                  </Link>{" "}
                  أو{" "}
                  <Link href="/routes/riyadh-to-qassim" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    نقل عفش من الرياض الى القصيم
                  </Link>{" "}
                  أو{" "}
                  <Link href="/routes/riyadh-to-makkah" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    نقل عفش من الرياض الى مكة
                  </Link>{" "}
                  أو{" "}
                  <Link href="/routes/riyadh-to-madinah" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    نقل عفش من الرياض الى المدينة المنورة
                  </Link>{" "}
                  أو{" "}
                  <Link href="/routes/riyadh-to-taif" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    الطائف
                  </Link>{" "}
                  و{" "}
                  <Link href="/routes/riyadh-to-jubail" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    الجبيل
                  </Link>{" "}
                  و{" "}
                  <Link href="/routes/riyadh-to-tabuk" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    تبوك
                  </Link>{" "}
                  و{" "}
                  <Link href="/routes/riyadh-to-hail" className="font-black text-[#002B49] underline hover:text-[#F5A623]">
                    حائل
                  </Link>{" "}
                  بأسعار تنافسية.
                </p>
              </section>
            )}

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
            {service.slug !== "ac-installation-removal" && (
              <PackingVideosSection
                variant="embedded"
                badgeText={{
                  en: `On-Site ${service.heroTitle.en}`,
                  ar: `توثيق ميداني: ${service.heroTitle.ar}`,
                }}
                titleText={
                  service.slug === "residential-moving"
                    ? {
                        en: "Our Team Packing & Wrapping Villa and Apartment Furniture",
                        ar: "فريقنا أثناء تغليف عفش الفلل والشقق في الرياض",
                      }
                    : service.slug === "packing-services"
                      ? {
                          en: "5-Layer Bubble Wrap, Stretch Film & Carton Packing in Action",
                          ar: "شاهد خطوات التغليف الفقاعي والكرتوني بـ 5 طبقات حماية",
                        }
                      : service.slug === "furniture-assembly"
                        ? {
                            en: "Dismantling, Wrapping & Protecting Bedrooms Before Carpentry Transfer",
                            ar: "تغليف وحماية غرف النوم والمطابخ قبل الفك والتركيب بالرياض",
                          }
                        : service.slug === "commercial-office-relocation"
                          ? {
                              en: "Wrapping Office Desks, Glass Partitions & IT Workstations",
                              ar: "تغليف أثاث المكاتب والشركات والأجهزة الحساسة بالرياض",
                            }
                          : {
                              en: "Long-Haul Thermal & Bubble Wrapping for Intercity Furniture Moving",
                              ar: "التغليف الحراري والفقاعي لحماية العفش في النقل بين المدن",
                            }
                }
                subtitleText={{
                  en: `See how our trained crew prepares and wraps every piece for ${service.heroTitle.en.toLowerCase()} with zero scratches or transit damage.`,
                  ar: `لقطات حقيقية توضح التزام طاقمنا بأعلى معايير التغليف والحماية ضمن خدمة ${service.heroTitle.ar} في الرياض.`,
                }}
              />
            )}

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

            {/* Structured Pricing & Specs Table (SEO + AI Extraction) */}
            {SERVICE_PRICING_TABLES[service.slug] && (
              <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-5 overflow-hidden">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {lang === "ar"
                      ? `جدول أسعار ومواصفات ${service.heroTitle.ar} (2027)`
                      : `2027 ${service.heroTitle.en} Rates & Specifications`}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {lang === "ar"
                      ? "تقديرات واضحة شاملة العمالة والفنيين ومعدات الحماية داخل الرياض."
                      : "Transparent SAR benchmarks including trained crew, technicians, and protective equipment."}
                  </p>
                </div>
                {/* Mobile Rate Cards */}
                <div className="md:hidden space-y-3">
                  {SERVICE_PRICING_TABLES[service.slug].map((row, rIdx) => (
                    <div key={rIdx} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-black text-[#002B49]">{row.item[lang]}</h3>
                        <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                          {row.rate}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{row.scope[lang]}</p>
                      <p className="text-[11px] font-bold text-slate-500 pt-1 border-t border-slate-200">
                        {lang === "ar" ? "المدة التقريبية: " : "Est. Duration: "}{row.duration[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-start border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#002B49] text-white">
                        <th className="py-3 px-4 text-start font-bold rounded-ss-xl">
                          {lang === "ar" ? "الباقة / النوع" : "Package / Tier"}
                        </th>
                        <th className="py-3 px-4 text-start font-bold">
                          {lang === "ar" ? "المواصفات المشمولة" : "Included Scope"}
                        </th>
                        <th className="py-3 px-4 text-start font-bold">
                          {lang === "ar" ? "المدة التقريبية" : "Est. Duration"}
                        </th>
                        <th className="py-3 px-4 text-start font-bold rounded-se-xl">
                          {lang === "ar" ? "السعر (ريال)" : "Rate (SAR)"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {SERVICE_PRICING_TABLES[service.slug].map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-bold text-[#002B49]">{row.item[lang]}</td>
                          <td className="py-3 px-4 text-slate-600">{row.scope[lang]}</td>
                          <td className="py-3 px-4 text-slate-600">{row.duration[lang]}</td>
                          <td className="py-3 px-4 font-black text-emerald-700">{row.rate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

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
                    title: { en: "Apartment Moving", ar: "نقل عفش شقق بالرياض" },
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

        {(service.slug === "residential-moving" || service.slug === "intercity-moving") && (
          <div className="mt-12">
            <MovingCostCalculatorWidget
              defaultScope={service.slug === "intercity-moving" ? "intercity" : "riyadh"}
              defaultProperty="2br"
              heading={{
                ar:
                  service.slug === "intercity-moving"
                    ? "احسب تكلفة نقل العفش بين مدن المملكة فوراً"
                    : "احسب تكلفة نقل عفش شقتك أو منزلك بالرياض",
                en:
                  service.slug === "intercity-moving"
                    ? "Calculate Your Intercity Moving Cost Instantly"
                    : "Calculate Your Apartment & Home Moving Cost",
              }}
              subheading={{
                ar: "تقدير فوري بالريال السعودي يشمل حجم الشاحنة، التغليف، الفك والتركيب، والمكيفات مع خصم منتصف الأسبوع.",
                en: "Instant 2027 SAR estimate covering truck capacity, packing tier, carpentry, Split ACs, and mid-week savings.",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
