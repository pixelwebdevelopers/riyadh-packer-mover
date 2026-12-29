"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Wrench,
  Package,
  Wind,
  Clock,
  MapPin,
  ChevronRight,
  ChevronLeft,
  ClipboardCheck,
  Building2,
  Home,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { MovingCostCalculatorWidget } from "@/components/MovingCostCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import {
  HOUSE_SHIFTING_FAQS_EN,
  HOUSE_SHIFTING_FAQS_AR,
} from "@/data/houseShiftingData";

export const HouseShiftingContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const faqs = isAr ? HOUSE_SHIFTING_FAQS_AR : HOUSE_SHIFTING_FAQS_EN;

  const pricingRows = isAr
    ? [
        { size: "استوديو / غرفة وصالة", price: "300 – 450 ريال", crew: "دينا 4.5م + نجار + 3 عمال", time: "2 – 3 ساعات" },
        { size: "شقة غرفتين وصالة", price: "450 – 650 ريال", crew: "دينا 4.5م + نجار + 4 عمال", time: "3 – 5 ساعات" },
        { size: "شقة 3 غرف وصالة", price: "650 – 950 ريال", crew: "دينا جامبو 6م + نجارين + 5 عمال", time: "5 – 7 ساعات" },
        { size: "شقة 4 غرف / دور أرضي", price: "950 – 1,450 ريال", crew: "دينا جامبو + فنيين + 6 عمال", time: "6 – 8 ساعات" },
        { size: "فيلا متوسطة / تاون هاوس", price: "1,500 – 2,200 ريال", crew: "2 دينا مقفلة + 2 نجارين + فني تكييف", time: "7 – 9 ساعات" },
        { size: "فيلا كبيرة / قصر", price: "2,200 – 3,500+ ريال", crew: "2–3 دينا جامبو + فريق متكامل", time: "يوم كامل" },
      ]
    : [
        { size: "Studio / 1-Bedroom Flat", price: "300 – 450 SAR", crew: "4.5m Closed Dyna + Carpenter + 3 Crew", time: "2 – 3 Hours" },
        { size: "2-Bedroom Apartment", price: "450 – 650 SAR", crew: "4.5m Closed Dyna + Carpenter + 4 Crew", time: "3 – 5 Hours" },
        { size: "3-Bedroom Apartment", price: "650 – 950 SAR", crew: "6m Jumbo Dyna + 2 Carpenters + 5 Crew", time: "5 – 7 Hours" },
        { size: "4-Bedroom Floor / Duplex", price: "950 – 1,450 SAR", crew: "6m Jumbo Dyna + Specialists + 6 Crew", time: "6 – 8 Hours" },
        { size: "Standard Villa / Townhouse", price: "1,500 – 2,200 SAR", crew: "2 Closed Dynas + 2 Carpenters + AC Tech", time: "7 – 9 Hours" },
        { size: "Large Villa / Compound Residence", price: "2,200 – 3,500+ SAR", crew: "2–3 Jumbo Dynas + Full White-Glove Team", time: "Full Day" },
      ];

  const comparisonRows = isAr
    ? [
        { factor: "سلامة الأثاث والزجاج", pro: "تغليف 5 طبقات + بطانيات مبطنة + ضمان", diy: "خطر خدش وكسر مرتفع أثناء التحميل" },
        { factor: "فك وتركيب غرف النوم والمطابخ", pro: "نجارون محترفون لـ ايكيا والإيطالي", diy: "أخطاء تركيب أو تلف المفصلات" },
        { factor: "حماية من غبار وحرارة الرياض", pro: "شاحنات دينا صندوقية مقفلة ومكيفة العزل", diy: "سيارات مكشوفة معرضة للشمس والغبار" },
        { factor: "الوقت والجهد البدني", pro: "إنجاز كامل في نفس اليوم (3–8 ساعات)", diy: "يستغرق 2 إلى 4 أيام مع إرهاق شديد" },
        { factor: "فك وتركيب المكيفات السبليت", pro: "حبس غاز الفريون وفحص المواسير النحاسية", diy: "تكلفة فني خارجي وفقدان غاز التبريد" },
      ]
    : [
        { factor: "Furniture & Glass Safety", pro: "5-layer bubble wrap, felt blankets & guarantee", diy: "High scratch & breakage risk on stairs" },
        { factor: "IKEA & Wardrobe Carpentry", pro: "Certified carpenters with laser alignment", diy: "Stripped screws or misaligned doors" },
        { factor: "Riyadh Dust & Heat Shield", pro: "100% enclosed padded Dyna box trucks", diy: "Open pickups exposed to sand & UV heat" },
        { factor: "Total Time & Effort", pro: "Completed same day in 3–8 hours", diy: "2–4 exhausting days & multiple trips" },
        { factor: "Split AC & Appliances", pro: "Freon-lock removal & certified re-mount", diy: "Separate technician fees & gas loss" },
      ];

  const processSteps = isAr
    ? [
        { title: "1. معاينة مجانية وتسعيرة ثابتة", desc: "أرسل صوراً أو فيديو عبر واتساب 0530328860 واحصل على سعر نهائي مكتوب خلال 10 دقائق." },
        { title: "2. التغليف الاحترافي خماسي الطبقات", desc: "تغليف الكنب والمراتب والزجاج والشاشات بالفقاعات والكراتين المقواة والاسترتش." },
        { title: "3. فك الأثاث والأجهزة بدقة", desc: "فك غرف النوم والمطابخ والستائر وترقيم كل قطعة وبراغيها، وحبس فريون المكيفات." },
        { title: "4. التحميل المبطن في دينا مقفلة", desc: "ترتيب الأثاث داخل دينا مقفلة مع فواصل إسفنجية وأحزمة تثبيت تمنع الحركة." },
        { title: "5. النقل الآمن وتفادي أوقات الذروة", desc: "نقل سريع عبر شبكة طرق الرياض مع الالتزام بتصاريح الكمباوندات وساعات السماح." },
        { title: "6. التركيب والتشغيل والتسليم النهائي", desc: "إعادة تركيب الغرف والمكيفات وتوزيع الكراتين بالغرف وفق رغبتك مع فحص شامل." },
      ]
    : [
        { title: "1. Free WhatsApp or On-Site Survey", desc: "Share room photos or a quick video on 0530328860 to lock in a transparent fixed SAR quote within 10 minutes." },
        { title: "2. 5-Layer Protective Packing", desc: "We wrap sofas, mattresses, TVs, and crystalware in thermal bubble wrap, 60-micron stretch film, and double-wall cartons." },
        { title: "3. Master Carpentry & AC Disconnect", desc: "Carpenters dismantle beds, wardrobes, and kitchens with labeled hardware bags while HVAC techs lock split AC Freon." },
        { title: "4. Padded Enclosed Dyna Loading", desc: "Heavy items are strapped into felt-lined enclosed Dyna box trucks with corner guards for elevators and hallways." },
        { title: "5. Timed Riyadh Route Transit", desc: "Drivers navigate Riyadh ring roads outside truck-ban peak windows and coordinate gated compound entry passes." },
        { title: "6. Full Reassembly & Room Setup", desc: "Furniture is re-leveled, curtains and AC units are reinstalled, and boxes are placed in their designated rooms." },
      ];

  const checklistItems = isAr
    ? [
        "تصوير الأثاث وإرسال الموقعين عبر واتساب لتثبيت السعر قبل الموعد بـ 2–4 أيام",
        "استخراج تصريح دخول شاحنة النقل إذا كان السكن داخل كمباوند أو برج إداري",
        "فصل الثلاجة والفريزر قبل النقل بـ 6 ساعات لتجفيفها ومنع الروائح",
        "الاحتفاظ بالمستندات الرسمية (الهوية، الإقامة، جوازات السفر) والمجوهرات في حقيبة شخصية",
        "تجهيز حقيبة لليوم الأول تحتوي على الملابس الأساسية والشواحن والأدوية",
        "إبلاغ الفريق مسبقاً بوجود خزائن ثقيلة أو أجهزة حساسة أو تحف ثمينة",
      ]
    : [
        "Send room photos & pickup/drop-off districts via WhatsApp 2–4 days ahead to lock your slot",
        "Request a moving-truck gate pass from your gated compound or residential tower management",
        "Defrost refrigerators and empty washing machine hoses 6 hours before crew arrival",
        "Keep passports, Iqamas, jewelry, cash, and laptops in your personal carry bag",
        "Pack an essentials box (chargers, medications, first-night clothes, kettle)",
        "Flag oversized safes, marble tables, or delicate chandeliers during the survey",
      ];

  const popularDistricts = [
    { slug: "al-malqa", en: "Al Malqa", ar: "حي الملقا", zone: isAr ? "شمال الرياض" : "North Riyadh" },
    { slug: "al-yasmin", en: "Al Yasmin", ar: "حي الياسمين", zone: isAr ? "شمال الرياض" : "North Riyadh" },
    { slug: "hittin", en: "Hittin", ar: "حي حطين", zone: isAr ? "شمال الرياض" : "North Riyadh" },
    { slug: "al-narjis", en: "Al Narjis", ar: "حي النرجس", zone: isAr ? "شمال الرياض" : "North Riyadh" },
    { slug: "al-sahafa", en: "Al Sahafa", ar: "حي الصحافة", zone: isAr ? "شمال الرياض" : "North Riyadh" },
    { slug: "al-olaya", en: "Al Olaya", ar: "حي العليا", zone: isAr ? "وسط الرياض" : "Central Riyadh" },
    { slug: "al-rawdah", en: "Al Rawdah", ar: "حي الروضة", zone: isAr ? "شرق الرياض" : "East Riyadh" },
    { slug: "qurtubah", en: "Qurtubah", ar: "حي قرطبة", zone: isAr ? "شرق الرياض" : "East Riyadh" },
    { slug: "dhahrat-laban", en: "Dhahrat Laban", ar: "ضاحية لبن", zone: isAr ? "غرب الرياض" : "West Riyadh" },
    { slug: "al-aziziyah", en: "Al Aziziyah", ar: "حي العزيزية", zone: isAr ? "جنوب الرياض" : "South Riyadh" },
  ];

  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="relative bg-[#002B49] text-white pt-10 pb-14 sm:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <Breadcrumb
              items={[
                {
                  name: {
                    en: "House Shifting Riyadh",
                    ar: "نقل عفش منازل بالرياض",
                  },
                },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/15 border border-[#F5A623]/40 text-[#F5A623] text-xs font-extrabold">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {isAr
                    ? "خدمة نقل منازل معتمدة بالرياض — متاحون 24/7"
                    : "2027 Official Guide • 24/7 Licensed House Shifting in Riyadh"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">
                {isAr ? (
                  <>
                    نقل عفش منازل بالرياض <span className="text-[#F5A623]">بأعلى معايير الأمان</span>
                  </>
                ) : (
                  <>
                    House Shifting in Riyadh — <span className="text-[#F5A623]">Complete Home &amp; Villa Relocation</span>
                  </>
                )}
              </h1>

              {/* Featured Snippet / Quick Answer Box (40-55 words) */}
              <div className="hs-summary bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 sm:p-5 text-slate-100 text-sm sm:text-base leading-relaxed">
                {isAr ? (
                  <p>
                    نوفر خدمة <strong>نقل عفش منازل بالرياض</strong> للشقق والفلل والكمباوندات بأسعار تبدأ من 300 ريال، وتشمل دينا نقل أثاث مقفلة، ونجارين محترفين لفك وتركيب غرف النوم وايكيا، وتغليفاً خماسي الطبقات، وفك وتركيب المكيفات مع ضمان سلامة 100%.
                  </p>
                ) : (
                  <p>
                    <strong>House shifting in Riyadh</strong> with Riyadh Packers Movers starts from 300 SAR for studios, 450–950 SAR for apartments, and 1,500+ SAR for villas. Every move includes enclosed Dyna box trucks, certified IKEA/European carpenters, 5-layer protective packing, and Freon-safe split AC transfer across all Riyadh districts.
                  </p>
                )}
              </div>

              {/* Dual CTA Buttons */}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm sm:text-base shadow-lg transition-all"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? "اتصل الآن: 0530328860" : "Call Now: 0530328860"}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr
                      ? "السلام عليكم، أرغب في حجز خدمة نقل عفش منزل في الرياض والحصول على عرض سعر."
                      : "Hello, I need a quote for house shifting in Riyadh."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm sm:text-base shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "تسعيرة فورية عبر واتساب" : "Get Fixed WhatsApp Quote"}</span>
                </a>
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{isAr ? "وصول خلال 30 دقيقة" : "20–30 Min Dispatch"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{isAr ? "دينات مقفلة ومبطنة" : "Closed Dyna Trucks"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{isAr ? "نجارون متخصصون" : "Master Carpenters"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{isAr ? "ضمان ضد الكسر" : "Zero-Damage Guarantee"}</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden border-2 border-[#F5A623]/40 shadow-2xl">
                <Image
                  src="/images/service-residential.jpg"
                  alt={isAr ? "فريق نقل عفش منازل بالرياض مع دينا مقفلة" : "House shifting in Riyadh crew loading enclosed Dyna truck"}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002B49]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 bg-[#002B49]/90 backdrop-blur-sm border border-white/15 rounded-2xl p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#F5A623] font-bold">
                      {isAr ? "تغطية شاملة لأحياء الرياض" : "All 5 Riyadh Zones Covered"}
                    </p>
                    <p className="text-sm font-black text-white">
                      {isAr ? "أكثر من 78 حياً سكنياً" : "78+ Districts • Same-Day Moving"}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F5A623] text-[#002B49] text-xs font-black">
                    {isAr ? "من 300 ريال" : "From 300 SAR"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick-Jump Table of Contents */}
      <section className="bg-white border-b border-slate-200 py-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-3 overflow-x-auto text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap">
          <span className="text-[#002B49] font-black">{isAr ? "محتويات الدليل:" : "Jump to:"}</span>
          <a href="#pricing-table" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "الأسعار 2027" : "2027 Rates"}
          </a>
          <a href="#included-services" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "ما تشمله الخدمة" : "What's Included"}
          </a>
          <a href="#property-types" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "الشقق والفلل والكمباوند" : "Villas, Flats & Compounds"}
          </a>
          <a href="#process-steps" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "خطوات النقل" : "6-Step Process"}
          </a>
          <a href="#comparison" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "مقارنة النقل الاحترافي" : "Pro vs DIY"}
          </a>
          <a href="#checklist" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "قائمة التحضير" : "Pre-Move Checklist"}
          </a>
          <a href="#faqs" className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#002B49] hover:text-white transition-colors">
            {isAr ? "الأسئلة الشائعة" : "FAQs"}
          </a>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 3. 2027 House Shifting Cost Table (Table Snippet Optimized) */}
        <section id="pricing-table" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-3">
              {isAr
                ? "كم تكلفة نقل عفش المنازل في الرياض؟ (جدول أسعار 2027)"
                : "How Much Does House Shifting Cost in Riyadh? (2027 Rate Table)"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isAr
                ? "تعتمد تكلفة نقل المنزل في الرياض على حجم الأثاث، وعدد الغرف، ووجود مصعد أو أدوار مرتفعة، وخدمات التغليف وفك المكيفات. الجدول التالي يوضح متوسط الأسعار الشاملة بدون أي رسوم خفية:"
                : "House shifting rates in Riyadh depend on bedroom count, furniture volume, floor access, and add-ons such as split AC transfer or full fragile kitchen packing. Below are transparent 2027 market rates with zero hidden fees:"}
            </p>
          </div>

          {/* Mobile Card View (No Horizontal Scroll) */}
          <div className="md:hidden space-y-3">
            {pricingRows.map((row, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-black text-slate-900 leading-snug">{row.size}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-[#002B49] text-[#F5A623] text-xs font-black">
                    {row.price}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/80 text-xs">
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">
                      {isAr ? "الشاحنة والفريق" : "Truck & Crew"}
                    </span>
                    <span className="font-semibold text-slate-800">{row.crew}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">
                      {isAr ? "المدة التقريبية" : "Est. Duration"}
                    </span>
                    <span className="font-semibold text-slate-800">{row.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "حجم المنزل" : "Home Size"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "السعر المتوقع (ريال)" : "2027 Price Range (SAR)"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "الشاحنة والفريق" : "Truck & Crew"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "المدة التقريبية" : "Est. Duration"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pricingRows.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.size}</td>
                    <td className="py-3.5 px-4 font-black text-[#002B49]">{row.price}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.crew}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 bg-blue-50/70 border border-blue-200 rounded-2xl p-4">
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              {isAr
                ? "تبحث عن تفاصيل إضافية؟ راجع دليل الأسعار الكامل أو اطلب معاينة مجانية عبر واتساب."
                : "Want a detailed room-by-room breakdown? Check our full pricing guide or request a fixed quote."}
            </p>
            <Link
              href={localePath("/prices")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#002B49] hover:text-[#F5A623] transition-colors"
            >
              <span>{isAr ? "عرض دليل الأسعار الكامل" : "View Full 2027 Pricing Guide"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* 3.5 Interactive House Shifting Cost Calculator */}
        <MovingCostCalculatorWidget
          defaultProperty="3br"
          heading={{
            ar: "احسب تكلفة نقل عفش منزلك في الرياض فوراً",
            en: "Calculate Your Riyadh House Shifting Cost Instantly",
          }}
          subheading={{
            ar: "اختر حجم الشقة أو المنزل، التغليف، الأدوار، وعدد المكيفات للحصول على تسعيرة تقديرية فورية بالريال وإرسالها للواتساب.",
            en: "Select your home size, packing level, floor access, and Split ACs for an instant 2027 SAR estimate.",
          }}
        />

        {/* 4. What's Included in End-to-End House Shifting */}
        <section id="included-services" className="space-y-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-3">
              {isAr
                ? "ماذا تشمل خدمة نقل عفش المنازل المتكاملة بالرياض؟"
                : "What Is Included in Turnkey House Shifting in Riyadh?"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isAr
                ? "تم تصميم باقات نقل المنازل لدينا لتتولى كل تفاصيل الانتقال من الباب إلى الباب دون أن تضطر لحمل أي قطعة أو القلق بشأن تركيب الأثاث."
                : "Our house shifting packages cover every stage from initial packing to final bedroom leveling so your family settles into the new home the very same evening."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Package,
                title: isAr ? "تغليف خماسي الطبقات" : "5-Layer Bubble & Carton Packing",
                desc: isAr
                  ? "كراتين مقواة مزدوجة الجدار، رولات فقاعات هوائية، تغليف استرتش 60 ميكرون، وحماية زوايا للمرايا والشاشات."
                  : "Double-wall export cartons, heavy-duty bubble wrap, 60-micron stretch film, and corner guards for TVs, mirrors, and fragile kitchenware.",
                link: "/services/packing-services",
              },
              {
                icon: Wrench,
                title: isAr ? "فك وتركيب غرف النوم والمطابخ" : "Master IKEA & Villa Carpentry",
                desc: isAr
                  ? "نجارون متخصصون لفك وتركيب غرف النوم (ايكيا، هوم سنتر، إيطالي)، الدواليب السحاب، الأسرة الهيدروليك، والستائر."
                  : "Certified carpenters dismantle and re-level IKEA Pax wardrobes, hydraulic beds, dressing rooms, curtains, and modular kitchen units.",
                link: "/services/furniture-assembly",
              },
              {
                icon: Truck,
                title: isAr ? "شاحنات دينا مقفلة ومبطنة" : "Enclosed Felt-Lined Dyna Fleet",
                desc: isAr
                  ? "سيارات دينا 4.5م و6م جامبو مقفلة بالكامل ومزودة ببطانيات عازلة وأحزمة تثبيت لحماية العفش من الغبار والحرارة."
                  : "4.5m and 6m Jumbo enclosed Dyna box trucks lined with moving blankets and ratchet straps to shield furniture from Riyadh dust and heat.",
                link: "/fleet",
              },
              {
                icon: Wind,
                title: isAr ? "فك وتركيب المكيفات السبليت" : "Freon-Safe Split AC Transfer",
                desc: isAr
                  ? "فنيون مختصون لفك المكيفات مع حبس غاز الفريون داخل الكمبروسر، وفحص المواسير النحاسية، وإعادة التركيب والتشغيل."
                  : "Qualified HVAC technicians lock Freon gas inside the condenser before removal, inspect copper piping, and test cooling after installation.",
                link: "/services/ac-installation-removal",
              },
              {
                icon: Building2,
                title: isAr ? "حماية المصاعد والسلالم والمداخل" : "Elevator, Floor & Wall Protection",
                desc: isAr
                  ? "فرش بطانيات حماية داخل المصاعد وعلى أرضيات الرخام والباركيه لمنع أي احتكاك أو خدش أثناء إنزال ورفع الأثاث."
                  : "We pad apartment elevators, marble lobbies, and wooden staircases before moving heavy wardrobes, sofas, and refrigerators.",
                link: "/services/residential-moving",
              },
              {
                icon: Home,
                title: isAr ? "الترتيب بالغرف وضمان السلامة" : "Room-by-Room Setup & Guarantee",
                desc: isAr
                  ? "توزيع الكراتين والأثاث داخل كل غرفة حسب طلبك، وتركيب الغسالات والأجهزة الكهربائية مع فحص شامل قبل التسليم."
                  : "Every carton and furniture piece is placed in its designated room, reassembled, and inspected with you before final handover.",
                link: "/process",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-[#F5A623] transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  href={localePath(item.link)}
                  className="inline-flex items-center gap-1 text-xs font-black text-[#002B49] hover:text-[#F5A623] transition-colors"
                >
                  <span>{isAr ? "اقرأ التفاصيل" : "Explore Service Details"}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "House & Villa Shifting in Action",
            ar: "توثيق عملي لنقل عفش المنازل",
          }}
          titleText={{
            en: "Our Team Packing & Shifting Villas and Apartments in Riyadh",
            ar: "فريقنا أثناء تغليف وتجهيز عفش المنازل والفلل والشقق بالرياض",
          }}
          subtitleText={{
            en: "Watch how we wrap family sofas, bedrooms, and household belongings for same-day villa and apartment shifting in Riyadh.",
            ar: "شاهد دقة طاقمنا في تغليف الكنب وغرف النوم ومحتويات المنزل بالكامل لضمان نقل عفش منازل وفلل آمن في نفس اليوم.",
          }}
        />

        {/* 5. House Shifting by Property Type (Apartments, Villas, Gated Compounds) */}
        <section id="property-types" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-3">
              {isAr
                ? "حلول نقل مخصصة للشقق والفلل والكمباوندات في الرياض"
                : "Tailored House Shifting for Apartments, Villas & Compounds in Riyadh"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isAr
                ? "تختلف متطلبات نقل شقة سكنية في وسط الرياض عن نقل فيلا كبيرة في شمال الرياض أو منزل داخل كمباوند مغلق. لذلك نخصص حجم الدينا وعدد النجارين وخطة التحميل حسب نوع العقار:"
                : "Moving a high-rise apartment in Al Olaya requires a completely different logistics plan than shifting a 5-bedroom villa in Al Malqa or a gated compound in Hittin."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200 space-y-3">
              <h3 className="text-lg font-black text-[#002B49]">
                {isAr ? "1. نقل أثاث الشقق والأدوار العليا" : "1. Apartment & High-Rise Shifting"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr
                  ? "مثالي للشقق في العليا والروضة والسليمانية وضاحية لبن. ننسق استخدام المصاعد، ونوفر عمال رفع مدربين للسلالم الضيقة دون خدش الجدران."
                  : "Ideal for 1–4 bedroom flats in Al Olaya, Al Rawdah, and Dhahrat Laban. Crews coordinate service elevators, protect lobby marble, and maneuver narrow staircases safely."}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isAr ? "دينا 4.5م تناسب الشوارع الداخلية" : "4.5m Dyna fits tight residential streets"}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isAr ? "إنجاز سريع خلال 3–6 ساعات" : "Fast 3–6 hour turnaround"}</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200 space-y-3">
              <h3 className="text-lg font-black text-[#002B49]">
                {isAr ? "2. نقل عفش الفلل والقصور بالرياض" : "2. Family Villa & Duplex Shifting"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr
                  ? "مخصص للفلل في الملقا والياسمين والنرجس وحطين. نرسل شاحنتين جامبو أو أكثر مع فريقين للنجارة والتغليف وفك المجالس والمطابخ الكبيرة."
                  : "Built for multi-story villas in Al Malqa, Al Yasmin, Al Narjis, and Hittin. Multiple 6m Jumbo Dynas, dual carpentry teams, and heavy-duty crating for majlis sets and chandeliers."}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isAr ? "مشرف ميداني طوال يوم النقل" : "Dedicated move supervisor on-site"}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isAr ? "فك وتركيب غرف الملابس والمطابخ" : "Dressing rooms & kitchen cabinetry"}</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200 space-y-3">
              <h3 className="text-lg font-black text-[#002B49]">
                {isAr ? "3. نقل المنازل في الكمباوندات المغلقة" : "3. Expat & Gated Compound Shifting"}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr
                  ? "خبرة كاملة بأنظمة الكمباوندات في الرياض من حيث تصاريح البوابات، وتحديد مواعيد الدخول الهادئة، وإرسال فريق ناطق بالعربية والإنجليزية."
                  : "Full compliance with Riyadh compound security: advance truck & crew gate passes, weekday quiet-hour scheduling, and bilingual English/Arabic team leaders."}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isAr ? "التزام تام بساعات دخول الكمباوند" : "Strict compound gate-pass compliance"}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isAr ? "فريق يتحدث العربية والإنجليزية" : "English & Arabic speaking supervisors"}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 6. 6-Step House Shifting Process (Ordered List Snippet Optimized) */}
        <section id="process-steps" className="space-y-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-3">
              {isAr
                ? "كيف تتم عملية نقل منزلك في الرياض؟ (6 خطوات منظمة)"
                : "How Does House Shifting in Riyadh Work? (6-Step Process)"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isAr
                ? "نتبع بروتوكولاً واضحاً من 6 مراحل يضمن تسليم كل قطعة أثاث في مكانها الصحيح دون تأخير أو فوضى:"
                : "We follow a standardized 6-step relocation workflow so every item is accounted for, protected, and reassembled on schedule:"}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0">
            {processSteps.map((step, idx) => (
              <li
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2.5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/15 text-[#002B49] text-xs font-black">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
                  <span>{isAr ? `المرحلة ${idx + 1}` : `Step ${idx + 1}`}</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. Pro House Shifting vs DIY Comparison Table */}
        <section id="comparison" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-3">
              {isAr
                ? "مقارنة: شركة نقل عفش محترفة مقابل النقل الفردي في الرياض"
                : "Professional House Shifting vs. DIY Moving in Riyadh"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isAr
                ? "لماذا يفضل معظم سكان الرياض الاستعانة بشركة نقل منازل متخصصة بدلاً من استئجار سيارة نقل عشوائية؟"
                : "Compare hiring a licensed Riyadh house shifting team against renting an open pickup truck on moving day:"}
            </p>
          </div>

          {/* Mobile Comparison Cards */}
          <div className="md:hidden space-y-3">
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 shadow-xs"
              >
                <h3 className="text-sm font-black text-[#002B49]">{row.factor}</h3>
                <div className="grid grid-cols-1 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="rounded-xl bg-emerald-50/70 p-2.5 border border-emerald-200/70">
                    <span className="block text-[11px] font-black text-emerald-800 mb-0.5">
                      {isAr ? "نقل عفش احترافي (شركتنا)" : "Riyadh Packers Movers"}
                    </span>
                    <span className="font-semibold text-emerald-900">{row.pro}</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200/70">
                    <span className="block text-[11px] font-bold text-slate-500 mb-0.5">
                      {isAr ? "النقل الفردي / سيارات مكشوفة" : "DIY / Open Pickup"}
                    </span>
                    <span className="text-slate-600">{row.diy}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Comparison Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "معيار المقارنة" : "Comparison Factor"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "نقل عفش احترافي (شركتنا)" : "Riyadh Packers Movers"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "النقل الفردي / سيارات مكشوفة" : "DIY / Open Pickup"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.factor}</td>
                    <td className="py-3.5 px-4 text-emerald-700 font-semibold">{row.pro}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.diy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. Riyadh Truck-Ban Timing & Pre-Move Checklist */}
        <section id="checklist" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#002B49]">
                {isAr ? "قائمة التحضير قبل يوم نقل المنزل" : "6-Point Riyadh House Shifting Checklist"}
              </h2>
            </div>
            <ul className="space-y-3">
              {checklistItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#002B49] text-white rounded-3xl p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/20 text-[#F5A623] text-xs font-bold">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{isAr ? "معلومة لوجستية مهمة بالرياض" : "Riyadh Traffic & Truck-Ban Tip"}</span>
              </div>
              <h3 className="text-xl font-black text-white">
                {isAr ? "تفادي ساعات منع الشاحنات وحرارة الظهيرة" : "Beat Riyadh Truck-Ban Hours & Peak Heat"}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                {isAr
                  ? "تشهد المحاور الرئيسية بالرياض مثل طريق الملك فهد والدائري الشمالي والشرقي قيوداً على حركة الشاحنات خلال فترات الذروة الصباحية والمسائية. لذلك نبدأ تحميل المنازل مبكراً عند الساعة 8:00 صباحاً أو ننفذ النقل الليلي لضمان وصول أسرع وأكثر برودة."
                  : "Major arteries like King Fahd Road, Khurais Road, and the Northern Ring enforce heavy-vehicle peak restrictions. Starting your house shift at 8:00 AM or scheduling an evening dispatch ensures faster transit and protects heat-sensitive electronics."}
              </p>
            </div>
            <Link
              href={localePath("/routes")}
              className="inline-flex items-center gap-2 text-sm font-black text-[#F5A623] hover:underline"
            >
              <span>{isAr ? "هل تنتقل خارج الرياض؟ تصفح خطوط المدن" : "Moving outside Riyadh? View Intercity Routes"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* 9. Riyadh Districts Internal Linking Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                {isAr ? "أحياء الرياض المشمولة بخدمة نقل المنازل" : "Riyadh Districts Covered for House Shifting"}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {isAr
                  ? "وصول سريع خلال 20 إلى 30 دقيقة إلى جميع أحياء شمال ووسط وشرق وغرب وجنوب الرياض."
                  : "20–30 minute dispatch across North, Central, East, West, and South Riyadh."}
              </p>
            </div>
            <Link
              href={localePath("/areas")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#002B49] text-white text-xs sm:text-sm font-bold hover:bg-[#001D33] transition-colors"
            >
              <span>{isAr ? "عرض جميع الأحياء (78+ حي)" : "View All 78+ Riyadh Districts"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {popularDistricts.map((d) => (
              <Link
                key={d.slug}
                href={localePath(`/areas/${d.slug}`)}
                className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-[#F5A623] hover:bg-white transition-all group"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5A623]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{d.zone}</span>
                </div>
                <p className="text-sm font-black text-slate-900 group-hover:text-[#002B49] mt-1">
                  {isAr ? d.ar : d.en}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 10. People Also Ask / FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-2">
              {isAr ? "الأسئلة الشائعة حول نقل عفش المنازل بالرياض" : "House Shifting Riyadh — Frequently Asked Questions"}
            </h2>
            <p className="text-sm text-slate-600">
              {isAr
                ? "إجابات مباشرة على أكثر الاستفسارات شيوعاً حول الأسعار والتغليف والنجارة والكمباوندات."
                : "Direct answers to common questions about pricing, packing, carpentry, and compound moves."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-50 p-5 border border-slate-200 space-y-2">
                <h3 className="text-base font-black text-[#002B49]">{faq.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. Bottom Conversion CTA */}
        <section className="bg-gradient-to-r from-[#002B49] to-[#001A2E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr
              ? "جاهز لنقل منزلك في الرياض بدون أي توتر؟"
              : "Ready for Stress-Free House Shifting in Riyadh?"}
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? "احصل على تسعيرة ثابتة خلال 10 دقائق واحجز دينا مقفلة مع فريق النجارين والتغليف الآن."
              : "Get a fixed SAR quote in 10 minutes and book an enclosed Dyna truck with our carpentry and packing crew today."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm sm:text-base transition-all"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{isAr ? "اتصل: 0530328860" : "Call 0530328860"}</span>
            </a>
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                isAr
                  ? "السلام عليكم، أرغب بحجز خدمة نقل عفش منزل في الرياض."
                  : "Hello, I want to book house shifting in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm sm:text-base transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "احجز عبر واتساب" : "Book via WhatsApp"}</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
