"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  Phone,
  CheckCircle2,
  Truck,
  Clock,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Plus,
  Minus,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { CALCULATOR_FAQS_AR, CALCULATOR_FAQS_EN } from "@/data/calculatorData";

type PropertyKey = "single" | "studio" | "2br" | "3br" | "villa" | "palace";
type FloorKey = "ground" | "stairs23" | "stairs4plus";
type PackingKey = "self" | "standard" | "whiteglove";
type CarpentryKey = "basic" | "pax" | "kitchen";

interface IntercityOption {
  slug: string;
  ar: string;
  en: string;
  km: string;
  baseAddMin: number;
  baseAddMax: number;
  hours: string;
}

const INTERCITY_DESTINATIONS: IntercityOption[] = [
  { slug: "riyadh-to-al-kharj", ar: "الخرج (80 كم)", en: "Al Kharj (80 km)", km: "80 km", baseAddMin: 150, baseAddMax: 250, hours: "1.5–2h" },
  { slug: "riyadh-to-hofuf", ar: "الأحساء / الهفوف (320 كم)", en: "Hofuf / Al-Ahsa (320 km)", km: "320 km", baseAddMin: 400, baseAddMax: 700, hours: "3.5–4.5h" },
  { slug: "riyadh-to-qassim", ar: "القصيم / بريدة (350 كم)", en: "Qassim / Buraidah (350 km)", km: "350 km", baseAddMin: 450, baseAddMax: 750, hours: "4–5h" },
  { slug: "riyadh-to-dammam", ar: "الدمام (400 كم)", en: "Dammam (400 km)", km: "400 km", baseAddMin: 500, baseAddMax: 850, hours: "4–5.5h" },
  { slug: "riyadh-to-khobar", ar: "الخبر / الظهران (405 كم)", en: "Al Khobar / Dhahran (405 km)", km: "405 km", baseAddMin: 500, baseAddMax: 850, hours: "4–5h" },
  { slug: "riyadh-to-jubail", ar: "الجبيل الصناعية (440 كم)", en: "Al Jubail (440 km)", km: "440 km", baseAddMin: 550, baseAddMax: 950, hours: "4.5–6h" },
  { slug: "riyadh-to-hail", ar: "حائل (640 كم)", en: "Hail (640 km)", km: "640 km", baseAddMin: 700, baseAddMax: 1150, hours: "6.5–8h" },
  { slug: "riyadh-to-taif", ar: "الطائف (790 كم)", en: "Taif (790 km)", km: "790 km", baseAddMin: 800, baseAddMax: 1300, hours: "8–10h" },
  { slug: "riyadh-to-madinah", ar: "المدينة المنورة (850 كم)", en: "Madinah (850 km)", km: "850 km", baseAddMin: 850, baseAddMax: 1400, hours: "9–11h" },
  { slug: "riyadh-to-makkah", ar: "مكة المكرمة (870 كم)", en: "Makkah (870 km)", km: "870 km", baseAddMin: 900, baseAddMax: 1450, hours: "9–12h" },
  { slug: "riyadh-to-jeddah", ar: "جدة (950 كم)", en: "Jeddah (950 km)", km: "950 km", baseAddMin: 950, baseAddMax: 1550, hours: "10–14h" },
  { slug: "riyadh-to-abha", ar: "أبها / خميس مشيط (950 كم)", en: "Abha / Khamis (950 km)", km: "950 km", baseAddMin: 950, baseAddMax: 1550, hours: "10–13h" },
  { slug: "riyadh-to-najran", ar: "نجران / شرورة (950 كم)", en: "Najran / Sharurah (950 km)", km: "950 km", baseAddMin: 950, baseAddMax: 1600, hours: "10–13h" },
  { slug: "riyadh-to-yanbu", ar: "ينبع الصناعية (960 كم)", en: "Yanbu (960 km)", km: "960 km", baseAddMin: 950, baseAddMax: 1600, hours: "10–13h" },
  { slug: "riyadh-to-jazan", ar: "جازان / صبيا (1,150 كم)", en: "Jazan / Sabya (1,150 km)", km: "1,150 km", baseAddMin: 1150, baseAddMax: 1900, hours: "13–16h" },
  { slug: "riyadh-to-tabuk", ar: "تبوك (1,300 كم)", en: "Tabuk (1,300 km)", km: "1,300 km", baseAddMin: 1300, baseAddMax: 2100, hours: "14–18h" },
];

export const CalculatorContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const faqs = isAr ? CALCULATOR_FAQS_AR : CALCULATOR_FAQS_EN;

  const [scope, setScope] = useState<"riyadh" | "intercity">("riyadh");
  const [citySlug, setCitySlug] = useState<string>("riyadh-to-jeddah");
  const [backhaul, setBackhaul] = useState<boolean>(false);
  const [property, setProperty] = useState<PropertyKey>("2br");
  const [floor, setFloor] = useState<FloorKey>("ground");
  const [packing, setPacking] = useState<PackingKey>("standard");
  const [carpentry, setCarpentry] = useState<CarpentryKey>("basic");
  const [acCount, setAcCount] = useState<number>(0);
  const [midweek, setMidweek] = useState<boolean>(true);

  const propertyOptions: Record<
    PropertyKey,
    {
      label: { ar: string; en: string };
      min: number;
      max: number;
      fleet: { ar: string; en: string };
      duration: { ar: string; en: string };
      packMult: number;
    }
  > = {
    single: {
      label: { ar: "قطعة أثاث / مشوار صغير", en: "Single Item / Mini Move" },
      min: 250,
      max: 350,
      fleet: { ar: "ونيت مقفل 2 طن + عاملين", en: "2-Ton Enclosed Wanait + 2 Loaders" },
      duration: { ar: "1.5 – 2.5 ساعة", en: "1.5 – 2.5 hrs" },
      packMult: 0.5,
    },
    studio: {
      label: { ar: "استوديو / غرفة وصالة", en: "Studio / 1-Bedroom" },
      min: 300,
      max: 450,
      fleet: { ar: "دينا 4.5م مقفلة + 3 عمال", en: "4.5m Closed Dyna + 3 Crew" },
      duration: { ar: "2.5 – 4 ساعات", en: "2.5 – 4 hrs" },
      packMult: 0.75,
    },
    "2br": {
      label: { ar: "شقة غرفتين وصالة", en: "2-Bedroom Apartment" },
      min: 450,
      max: 650,
      fleet: { ar: "دينا 4.5م مقفلة + 4 عمال + نجار", en: "4.5m Closed Dyna + 4 Crew + Carpenter" },
      duration: { ar: "4 – 5.5 ساعات", en: "4 – 5.5 hrs" },
      packMult: 1,
    },
    "3br": {
      label: { ar: "شقة 3 غرف وصالة", en: "3-Bedroom Apartment" },
      min: 650,
      max: 950,
      fleet: { ar: "دينا جامبو 6م مقفلة + 5 عمال + نجار", en: "6m Jumbo Dyna + 5 Crew + Carpenter" },
      duration: { ar: "5 – 7 ساعات", en: "5 – 7 hrs" },
      packMult: 1.35,
    },
    villa: {
      label: { ar: "فيلا / دوبلكس (4–5 غرف)", en: "Duplex / Villa (4–5 BR)" },
      min: 1500,
      max: 2400,
      fleet: { ar: "2 دينا جامبو 6م + 8 فنيين ونجارين", en: "2× 6m Jumbo Dynas + 8 Crew & Joiners" },
      duration: { ar: "7 – 9 ساعات", en: "7 – 9 hrs" },
      packMult: 2.2,
    },
    palace: {
      label: { ar: "فيلا كبيرة / قصر (6+ غرف)", en: "Large Villa / Estate (6+ BR)" },
      min: 2500,
      max: 3800,
      fleet: { ar: "3+ دينات جامبو 6م + 10+ فنيين", en: "3+ Jumbo Dynas + 10+ Specialists" },
      duration: { ar: "8 – 12 ساعة", en: "8 – 12 hrs" },
      packMult: 3,
    },
  };

  const estimate = useMemo(() => {
    const prop = propertyOptions[property];
    let min = prop.min;
    let max = prop.max;

    // Floor & stairs
    const floorAdd =
      floor === "ground"
        ? { min: 0, max: 0 }
        : floor === "stairs23"
          ? { min: 50, max: 100 }
          : { min: 100, max: 200 };
    min += floorAdd.min;
    max += floorAdd.max;

    // Packing tier
    const packAdd =
      packing === "self"
        ? { min: 0, max: 0 }
        : packing === "standard"
          ? { min: Math.round(80 * prop.packMult), max: Math.round(140 * prop.packMult) }
          : { min: Math.round(180 * prop.packMult), max: Math.round(320 * prop.packMult) };
    min += packAdd.min;
    max += packAdd.max;

    // Extra carpentry
    const carpAdd =
      carpentry === "basic"
        ? { min: 0, max: 0 }
        : carpentry === "pax"
          ? { min: 180, max: 350 }
          : { min: 450, max: 850 };
    min += carpAdd.min;
    max += carpAdd.max;

    // Split AC units
    const acAdd = { min: acCount * 120, max: acCount * 180 };
    min += acAdd.min;
    max += acAdd.max;

    // Intercity distance
    const cityObj = INTERCITY_DESTINATIONS.find((c) => c.slug === citySlug) || INTERCITY_DESTINATIONS[0];
    let routeAdd = { min: 0, max: 0 };
    if (scope === "intercity") {
      routeAdd = { min: cityObj.baseAddMin, max: cityObj.baseAddMax };
      if (backhaul) {
        routeAdd.min = Math.round(routeAdd.min * 0.75);
        routeAdd.max = Math.round(routeAdd.max * 0.75);
      }
      min += routeAdd.min;
      max += routeAdd.max;
    }

    // Mid-week discount (10% on local base move)
    let midweekDiscount = 0;
    if (midweek) {
      midweekDiscount = Math.round(prop.min * 0.1);
      min = Math.max(250, min - midweekDiscount);
      max = Math.max(min + 100, max - midweekDiscount);
    }

    return {
      min,
      max,
      prop,
      floorAdd,
      packAdd,
      carpAdd,
      acAdd,
      routeAdd,
      cityObj,
      midweekDiscount,
    };
  }, [scope, citySlug, backhaul, property, floor, packing, carpentry, acCount, midweek]);

  const whatsappSummaryUrl = useMemo(() => {
    const msg = isAr
      ? `السلام عليكم، استخدمت حاسبة تكلفة نقل العفش بالرياض:\n• المسار: ${
          scope === "riyadh" ? "داخل الرياض" : `من الرياض إلى ${estimate.cityObj.ar}`
        }\n• السكن: ${estimate.prop.label.ar}\n• التغليف: ${
          packing === "self" ? "تغليف ذاتي" : packing === "standard" ? "تغليف قياسي" : "تغليف شامل 5 طبقات"
        }\n• المكيفات: ${acCount}\n• التقدير المتوقع: ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()} ريال`
      : `Hello, I used your Riyadh Moving Cost Calculator:\n• Scope: ${
          scope === "riyadh" ? "Inside Riyadh" : `Riyadh to ${estimate.cityObj.en}`
        }\n• Property: ${estimate.prop.label.en}\n• Packing: ${packing}\n• Split ACs: ${acCount}\n• Estimated Range: ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()} SAR`;
    return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(msg)}`;
  }, [isAr, scope, estimate, packing, acCount]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Pricing Guide", ar: "جدول الأسعار" }, href: "/prices" },
              {
                name: {
                  en: "Moving Cost Calculator",
                  ar: "حاسبة تكلفة نقل العفش بالرياض",
                },
              },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Calculator className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "أداة تفاعلية محدثة لعام 2027 • تقدير فوري بالريال"
                    : "Interactive 2027 Tool • Instant SAR Estimate"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    حاسبة تكلفة نقل العفش بالرياض 2027 –{" "}
                    <span className="text-[#F5A623]">احسب سعر نقلك فوراً</span>
                  </>
                ) : (
                  <>
                    Riyadh Moving Cost Calculator (2027) —{" "}
                    <span className="text-[#F5A623]">Instant SAR Price Estimate</span>
                  </>
                )}
              </h1>

              <p className="calc-summary text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isAr
                  ? "كم يكلف نقل العفش في الرياض؟ استخدم حاسبة أسعار نقل الأثاث التفاعلية لتقدير تكلفة نقل شقتك أو فيلتك داخل الرياض أو بين مدن المملكة خلال ثوانٍ حسب نوع السكن والتغليف والأدوار والمكيفات."
                  : "Wondering how much moving house costs in Riyadh? Use our 2027 interactive cost estimator to calculate your exact SAR range by property size, packing level, stairs/elevator access, Split ACs, and intercity distance."}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[220px] sm:h-[260px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/moving-cost-calculator-riyadh.webp"
                  alt={
                    isAr
                      ? "حاسبة تكلفة نقل العفش والأسعار بالرياض 2027"
                      : "Riyadh 2027 interactive moving cost calculator"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* 2. Interactive Calculator Widget */}
        <section
          aria-label={isAr ? "حاسبة تكلفة نقل العفش" : "Interactive Moving Cost Calculator"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Controls (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            {/* Step 1: Scope */}
            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase text-[#002B49] block">
                {isAr ? "1. مسار النقل" : "1. Move Scope"}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setScope("riyadh")}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-black border transition-all ${
                    scope === "riyadh"
                      ? "bg-[#002B49] text-[#F5A623] border-[#002B49] shadow-md"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F5A623]"
                  }`}
                >
                  {isAr ? "داخل أحياء الرياض" : "Inside Riyadh"}
                </button>
                <button
                  type="button"
                  onClick={() => setScope("intercity")}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-black border transition-all ${
                    scope === "intercity"
                      ? "bg-[#002B49] text-[#F5A623] border-[#002B49] shadow-md"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F5A623]"
                  }`}
                >
                  {isAr ? "نقل بين مدن المملكة" : "Intercity (Saudi Arabia)"}
                </button>
              </div>

              {scope === "intercity" && (
                <div className="pt-2 space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <label htmlFor="calc-city" className="block text-xs font-bold text-slate-700">
                    {isAr ? "اختر المدينة:" : "Select Destination City:"}
                  </label>
                  <select
                    id="calc-city"
                    aria-label={isAr ? "المدينة" : "Destination City"}
                    value={citySlug}
                    onChange={(e) => setCitySlug(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm font-bold text-[#002B49]"
                  >
                    {INTERCITY_DESTINATIONS.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {isAr ? c.ar : c.en}
                      </option>
                    ))}
                  </select>

                  <label className="flex items-center gap-2.5 text-xs font-bold text-emerald-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={backhaul}
                      onChange={(e) => setBackhaul(e.target.checked)}
                      className="w-4 h-4 accent-emerald-700"
                    />
                    <span>
                      {isAr
                        ? "تطبيق خصم رحلات العودة اليومية (وفر 25% على النقل بين المدن)"
                        : "Apply 25% Return-Trip Backhaul Discount"}
                    </span>
                  </label>
                </div>
              )}
            </div>

            {/* Step 2: Property Size */}
            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase text-[#002B49] block">
                {isAr ? "2. حجم السكن / الأثاث" : "2. Property / Load Size"}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {(Object.keys(propertyOptions) as PropertyKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setProperty(key)}
                    className={`p-3 rounded-xl text-start border transition-all ${
                      property === key
                        ? "bg-amber-50 border-[#F5A623] text-[#002B49] shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="block text-xs font-black">{propertyOptions[key].label[lang]}</span>
                    <span className="block text-[11px] text-slate-500 mt-0.5">
                      {propertyOptions[key].min}–{propertyOptions[key].max} {isAr ? "ريال" : "SAR"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Packing Tier */}
            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase text-[#002B49] block">
                {isAr ? "3. مستوى التغليف" : "3. Packing Level"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { k: "self" as PackingKey, ar: "تغليف ذاتي / أساسي", en: "Self-Packed / Basic" },
                  { k: "standard" as PackingKey, ar: "تغليف فقاعي واسترتش", en: "Standard Bubble & Stretch" },
                  { k: "whiteglove" as PackingKey, ar: "تغليف شامل 5 طبقات + كراتين", en: "5-Layer White-Glove + Cartons" },
                ].map((opt) => (
                  <button
                    key={opt.k}
                    type="button"
                    onClick={() => setPacking(opt.k)}
                    className={`p-3 rounded-xl text-xs font-black border transition-all ${
                      packing === opt.k
                        ? "bg-[#002B49] text-[#F5A623] border-[#002B49]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F5A623]"
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Floor & Carpentry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="calc-floor" className="block text-xs font-black uppercase text-[#002B49]">
                  {isAr ? "4. الأدوار والمصعد" : "4. Floor & Elevator"}
                </label>
                <select
                  id="calc-floor"
                  aria-label={isAr ? "الأدوار والمصعد" : "Floor and Elevator"}
                  value={floor}
                  onChange={(e) => setFloor(e.target.value as FloorKey)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-bold text-[#002B49]"
                >
                  <option value="ground">{isAr ? "أرضي / فيلا / مصعد متاح (مجاناً)" : "Ground / Villa / Lift Available (0 SAR)"}</option>
                  <option value="stairs23">{isAr ? "درج طابق 2–3 بدون مصعد" : "Stairs 2nd–3rd Floor (No Lift)"}</option>
                  <option value="stairs4plus">{isAr ? "درج طابق 4+ بدون مصعد" : "Stairs 4th+ Floor (No Lift)"}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="calc-carp" className="block text-xs font-black uppercase text-[#002B49]">
                  {isAr ? "5. أعمال النجارة والمطابخ" : "5. Carpentry & Kitchen"}
                </label>
                <select
                  id="calc-carp"
                  aria-label={isAr ? "أعمال النجارة" : "Carpentry Scope"}
                  value={carpentry}
                  onChange={(e) => setCarpentry(e.target.value as CarpentryKey)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-bold text-[#002B49]"
                >
                  <option value="basic">{isAr ? "فك وتركيب الغرف الأساسي (مشمول)" : "Standard Bed & Wardrobe Setup (Included)"}</option>
                  <option value="pax">{isAr ? "دواليب ايكيا PAX سحاب إضافية" : "Extra IKEA PAX Sliding Wardrobes"}</option>
                  <option value="kitchen">{isAr ? "فك ونقل وتعديل مطبخ + قص رخام" : "Full Kitchen Dismantle & Marble Cut"}</option>
                </select>
              </div>
            </div>

            {/* Step 5: Split AC Count + Midweek Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-1">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-black text-[#002B49]">
                    {isAr ? "6. مكيفات السبليت" : "6. Split AC Units"}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {isAr ? "120–180 ريال / مكيف" : "120–180 SAR / unit"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isAr ? "تقليل عدد المكيفات" : "Decrease AC count"}
                    onClick={() => setAcCount((c) => Math.max(0, c - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-[#002B49] font-black"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-black text-sm text-[#002B49]">{acCount}</span>
                  <button
                    type="button"
                    aria-label={isAr ? "زيادة عدد المكيفات" : "Increase AC count"}
                    onClick={() => setAcCount((c) => Math.min(12, c + 1))}
                    className="w-8 h-8 rounded-lg bg-[#002B49] text-[#F5A623] flex items-center justify-center font-black"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <label className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={midweek}
                  onChange={(e) => setMidweek(e.target.checked)}
                  className="w-4 h-4 accent-emerald-700"
                />
                <span className="text-xs font-bold text-emerald-900">
                  {isAr
                    ? "حجز منتصف الأسبوع (الأحد–الأربعاء: خصم 10%)"
                    : "Mid-Week Slot (Sun–Wed: 10% Savings)"}
                </span>
              </label>
            </div>
          </div>

          {/* Right Live Output Panel (5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#002B49] via-[#001D33] to-[#001424] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-700 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#F5A623]">
                {isAr ? "التكلفة التقديرية الفورية" : "Instant Estimated Range"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                <ShieldCheck className="w-4 h-4" />
                {isAr ? "تسعيرة 2027" : "2027 Rates"}
              </span>
            </div>

            <div className="text-center py-2 space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-white">
                {estimate.min.toLocaleString()} – {estimate.max.toLocaleString()}{" "}
                <span className="text-[#F5A623] text-xl">{isAr ? "ريال" : "SAR"}</span>
              </p>
              <p className="text-xs text-slate-300">
                {scope === "riyadh"
                  ? isAr
                    ? "نقل داخل مدينة الرياض"
                    : "Inside Riyadh City"
                  : isAr
                    ? `من الرياض إلى ${estimate.cityObj.ar}`
                    : `Riyadh to ${estimate.cityObj.en}`}
              </p>
            </div>

            {/* Fleet & Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
                <span className="text-slate-300 flex items-center gap-1.5 font-bold">
                  <Truck className="w-3.5 h-3.5 text-[#F5A623]" />
                  {isAr ? "الأسطول والطاقم:" : "Fleet & Crew:"}
                </span>
                <p className="font-black text-white">{estimate.prop.fleet[lang]}</p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
                <span className="text-slate-300 flex items-center gap-1.5 font-bold">
                  <Clock className="w-3.5 h-3.5 text-[#F5A623]" />
                  {isAr ? "المدة المتوقعة:" : "Est. Duration:"}
                </span>
                <p className="font-black text-white">
                  {scope === "riyadh" ? estimate.prop.duration[lang] : estimate.cityObj.hours}
                </p>
              </div>
            </div>

            {/* Itemized Breakdown */}
            <div className="space-y-2 text-xs border-t border-white/10 pt-4">
              <div className="flex justify-between text-slate-200">
                <span>{estimate.prop.label[lang]}</span>
                <span className="font-bold">
                  {estimate.prop.min}–{estimate.prop.max} {isAr ? "ريال" : "SAR"}
                </span>
              </div>
              {estimate.packAdd.max > 0 && (
                <div className="flex justify-between text-slate-200">
                  <span>{isAr ? "خامات التغليف الإضافية" : "Packing Materials"}</span>
                  <span className="font-bold">
                    +{estimate.packAdd.min}–{estimate.packAdd.max} {isAr ? "ريال" : "SAR"}
                  </span>
                </div>
              )}
              {estimate.floorAdd.max > 0 && (
                <div className="flex justify-between text-slate-200">
                  <span>{isAr ? "بدل صعود السلالم" : "Stair Carry Access"}</span>
                  <span className="font-bold">
                    +{estimate.floorAdd.min}–{estimate.floorAdd.max} {isAr ? "ريال" : "SAR"}
                  </span>
                </div>
              )}
              {estimate.carpAdd.max > 0 && (
                <div className="flex justify-between text-slate-200">
                  <span>{isAr ? "نجارة مطابخ / ايكيا إضافية" : "Extra Kitchen / PAX Carpentry"}</span>
                  <span className="font-bold">
                    +{estimate.carpAdd.min}–{estimate.carpAdd.max} {isAr ? "ريال" : "SAR"}
                  </span>
                </div>
              )}
              {estimate.acAdd.max > 0 && (
                <div className="flex justify-between text-slate-200">
                  <span>{isAr ? `فك وتركيب ${acCount} مكيف سبليت` : `${acCount}× Split AC Transfer`}</span>
                  <span className="font-bold">
                    +{estimate.acAdd.min}–{estimate.acAdd.max} {isAr ? "ريال" : "SAR"}
                  </span>
                </div>
              )}
              {scope === "intercity" && (
                <div className="flex justify-between text-slate-200">
                  <span>{isAr ? "خط السفر بين المدن" : "Intercity Highway Transit"}</span>
                  <span className="font-bold">
                    +{estimate.routeAdd.min}–{estimate.routeAdd.max} {isAr ? "ريال" : "SAR"}
                  </span>
                </div>
              )}
              {estimate.midweekDiscount > 0 && (
                <div className="flex justify-between text-emerald-300 font-bold">
                  <span>{isAr ? "خصم منتصف الأسبوع (10%)" : "Mid-Week Savings (10%)"}</span>
                  <span>-{estimate.midweekDiscount} {isAr ? "ريال" : "SAR"}</span>
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>{isAr ? "أرسل هذا التقدير للواتساب وثبّت السعر" : "Send Estimate to WhatsApp"}</span>
              </a>

              <a
                href={`tel:+${phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-xs sm:text-sm transition-all"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#002B49]" />
                <span>{isAr ? `اتصل مباشر: ${phoneFormatted}` : `Call Dispatch: ${phoneFormatted}`}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. Visual Packing & Cost Factors Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-[230px] sm:h-[280px] rounded-2xl overflow-hidden border border-slate-200">
            <Image
              src="/images/calculator-packing-estimate.webp"
              alt={
                isAr
                  ? "تقدير تكلفة التغليف ونقل الأثاث في الرياض"
                  : "Moving crew estimating packing boxes and Dyna truck size in Riyadh"
              }
              fill
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "العوامل التي تحدد تكلفة نقل العفش في الرياض بدقة"
                : "What Determines Your Final Moving Cost in Riyadh?"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? "على عكس التسعيرات العشوائية، تعتمد تسعيرتنا على 4 عناصر واضحة: حجم الشاحنة المطلوبة (ونيت 2 طن، دينا 4.5م، أو جامبو 6م)، كمية خامات التغليف، أعمال النجارة للمطابخ وغرف ايكيا، وعدد مكيفات السبليت."
                : "Rather than guessing, we price moves transparently around four concrete variables: closed truck capacity (2-ton Wanait, 4.5m Dyna, or 6m Jumbo), packing layers, IKEA/kitchen carpentry scope, and Split AC count."}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href={localePath("/prices")} className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs font-black">
                {isAr ? "جدول الأسعار الرسمي 2027" : "Full 2027 Price Guide"}
              </Link>
              <Link href={localePath("/villa-moving-riyadh")} className="px-4 py-2.5 rounded-xl bg-slate-100 text-[#002B49] text-xs font-black">
                {isAr ? "أسعار نقل الفلل" : "Villa Moving Guide"}
              </Link>
              <Link href={localePath("/ikea-kitchen-assembly-riyadh")} className="px-4 py-2.5 rounded-xl bg-slate-100 text-[#002B49] text-xs font-black">
                {isAr ? "أسعار تركيب مطابخ ايكيا" : "IKEA Kitchen Rates"}
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Packing Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Real Value Included",
            ar: "جودة التغليف المشمولة بالتسعيرة",
          }}
          titleText={{
            en: "See the Packing Quality Included in Every Riyadh Moving Estimate",
            ar: "شاهد جودة تغليف الأثاث المشمولة في تقديرات حاسبتنا",
          }}
          subtitleText={{
            en: "Multi-layer bubble wrap, stretch film, and trained movers—never hidden material markups.",
            ar: "تغليف احترافي بالفقاعات والاسترتش وحماية الزوايا دون أي رسوم مفاجئة يوم التنفيذ.",
          }}
        />

        {/* 5. FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "الأسئلة الشائعة حول حاسبة تكلفة نقل العفش بالرياض"
              : "Riyadh Moving Cost Calculator — Frequently Asked Questions"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-50 p-5 border border-slate-200 space-y-2">
                <h3 className="text-base font-black text-[#002B49]">{faq.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
