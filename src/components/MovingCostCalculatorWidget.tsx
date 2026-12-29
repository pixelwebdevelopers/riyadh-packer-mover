"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  Phone,
  Truck,
  Clock,
  ShieldCheck,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Navigation,
  Box,
  Building,
  Building2,
  Home,
  Crown,
  Landmark,
  Package,
  Layers,
  Wrench,
  Wind,
  ArrowUpDown,
  CalendarCheck,
  RotateCcw,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export type PropertyKey = "single" | "studio" | "2br" | "3br" | "villa" | "palace";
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

export const INTERCITY_DESTINATIONS: IntercityOption[] = [
  { slug: "riyadh-to-al-kharj", ar: "الخرج (85 كم)", en: "Al Kharj (85 km)", km: "85 km", baseAddMin: 100, baseAddMax: 180, hours: "1.5–2h" },
  { slug: "riyadh-to-hofuf", ar: "الأحساء / الهفوف (320 كم)", en: "Hofuf / Al-Ahsa (320 km)", km: "320 km", baseAddMin: 350, baseAddMax: 650, hours: "3.5–4.5h" },
  { slug: "riyadh-to-qassim", ar: "القصيم / بريدة (350 كم)", en: "Qassim / Buraidah (350 km)", km: "350 km", baseAddMin: 400, baseAddMax: 700, hours: "4–5h" },
  { slug: "riyadh-to-dammam", ar: "الدمام (400 كم)", en: "Dammam (400 km)", km: "400 km", baseAddMin: 450, baseAddMax: 800, hours: "4–5.5h" },
  { slug: "riyadh-to-khobar", ar: "الخبر / الظهران (405 كم)", en: "Al Khobar / Dhahran (405 km)", km: "405 km", baseAddMin: 450, baseAddMax: 800, hours: "4–5h" },
  { slug: "riyadh-to-jubail", ar: "الجبيل الصناعية (440 كم)", en: "Al Jubail (440 km)", km: "440 km", baseAddMin: 500, baseAddMax: 900, hours: "4.5–6h" },
  { slug: "riyadh-to-hail", ar: "حائل (640 كم)", en: "Hail (640 km)", km: "640 km", baseAddMin: 650, baseAddMax: 1050, hours: "6.5–8h" },
  { slug: "riyadh-to-taif", ar: "الطائف (790 كم)", en: "Taif (790 km)", km: "790 km", baseAddMin: 750, baseAddMax: 1200, hours: "8–10h" },
  { slug: "riyadh-to-madinah", ar: "المدينة المنورة (850 كم)", en: "Madinah (850 km)", km: "850 km", baseAddMin: 800, baseAddMax: 1300, hours: "9–11h" },
  { slug: "riyadh-to-makkah", ar: "مكة المكرمة (870 كم)", en: "Makkah (870 km)", km: "870 km", baseAddMin: 850, baseAddMax: 1350, hours: "9–12h" },
  { slug: "riyadh-to-jeddah", ar: "جدة (950 كم)", en: "Jeddah (950 km)", km: "950 km", baseAddMin: 900, baseAddMax: 1450, hours: "10–14h" },
  { slug: "riyadh-to-najran", ar: "نجران / شرورة (950 كم)", en: "Najran / Sharurah (950 km)", km: "950 km", baseAddMin: 950, baseAddMax: 1500, hours: "10–13h" },
  { slug: "riyadh-to-yanbu", ar: "ينبع الصناعية (960 كم)", en: "Yanbu (960 km)", km: "960 km", baseAddMin: 920, baseAddMax: 1480, hours: "10–13h" },
  { slug: "riyadh-to-abha", ar: "أبها / خميس مشيط (1,000 كم)", en: "Abha / Khamis (1,000 km)", km: "1,000 km", baseAddMin: 1050, baseAddMax: 1650, hours: "10–13h" },
  { slug: "riyadh-to-jazan", ar: "جازان / صبيا (1,150 كم)", en: "Jazan / Sabya (1,150 km)", km: "1,150 km", baseAddMin: 1150, baseAddMax: 1800, hours: "13–16h" },
  { slug: "riyadh-to-tabuk", ar: "تبوك (1,300 كم)", en: "Tabuk (1,300 km)", km: "1,300 km", baseAddMin: 1250, baseAddMax: 1950, hours: "14–18h" },
];

export interface MovingCostCalculatorWidgetProps {
  defaultScope?: "riyadh" | "intercity";
  defaultCitySlug?: string;
  defaultProperty?: PropertyKey;
  contextLocation?: { ar: string; en: string };
  heading?: { ar: string; en: string };
  subheading?: { ar: string; en: string };
  showFullPageLink?: boolean;
  id?: string;
}

export const MovingCostCalculatorWidget: React.FC<MovingCostCalculatorWidgetProps> = ({
  defaultScope = "riyadh",
  defaultCitySlug = "riyadh-to-jeddah",
  defaultProperty = "2br",
  contextLocation,
  heading,
  subheading,
  showFullPageLink = true,
  id = "moving-calculator",
}) => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const [scope, setScope] = useState<"riyadh" | "intercity">(defaultScope);
  const [citySlug, setCitySlug] = useState<string>(defaultCitySlug);
  const [backhaul, setBackhaul] = useState<boolean>(false);
  const [property, setProperty] = useState<PropertyKey>(defaultProperty);
  const [floor, setFloor] = useState<FloorKey>("ground");
  const [packing, setPacking] = useState<PackingKey>("standard");
  const [carpentry, setCarpentry] = useState<CarpentryKey>("basic");
  const [acCount, setAcCount] = useState<number>(0);
  const [midweek, setMidweek] = useState<boolean>(true);

  const handleReset = () => {
    setScope(defaultScope);
    setCitySlug(defaultCitySlug);
    setBackhaul(false);
    setProperty(defaultProperty);
    setFloor("ground");
    setPacking("standard");
    setCarpentry("basic");
    setAcCount(0);
    setMidweek(true);
  };

  const propertyOptions: Record<
    PropertyKey,
    {
      label: { ar: string; en: string };
      min: number;
      max: number;
      fleet: { ar: string; en: string };
      duration: { ar: string; en: string };
      packMult: number;
      icon: React.ComponentType<{ className?: string }>;
    }
  > = {
    single: {
      label: { ar: "غرفة / قطع محدودة", en: "Single Room / Partial" },
      min: 280,
      max: 420,
      fleet: { ar: "دينا صغيرة 4.5م + 2 فنيين", en: "4.5m Closed Dyna + 2 Crew" },
      duration: { ar: "2 – 3 ساعات", en: "2 – 3 hrs" },
      packMult: 0.4,
      icon: Box,
    },
    studio: {
      label: { ar: "استوديو / غرفة وصالة", en: "Studio / 1-Bedroom" },
      min: 350,
      max: 550,
      fleet: { ar: "دينا 4.5م مقفلة + 3 عمال + نجار", en: "4.5m Closed Dyna + 3 Crew + Joiner" },
      duration: { ar: "3 – 4 ساعات", en: "3 – 4 hrs" },
      packMult: 0.7,
      icon: Building,
    },
    "2br": {
      label: { ar: "شقة غرفتين وصالة", en: "2-Bedroom Apartment" },
      min: 450,
      max: 700,
      fleet: { ar: "دينا 4.5م / 6م + 4 عمال + نجار", en: "4.5m/6m Dyna + 4 Crew + Joiner" },
      duration: { ar: "4 – 5 ساعات", en: "4 – 5 hrs" },
      packMult: 1,
      icon: Building2,
    },
    "3br": {
      label: { ar: "شقة 3 غرف وصالة", en: "3-Bedroom Apartment" },
      min: 650,
      max: 950,
      fleet: { ar: "دينا جامبو 6م مقفلة + 5 عمال + نجار", en: "6m Jumbo Dyna + 5 Crew + Carpenter" },
      duration: { ar: "5 – 7 ساعات", en: "5 – 7 hrs" },
      packMult: 1.35,
      icon: Home,
    },
    villa: {
      label: { ar: "فيلا / دوبلكس (4–5 غرف)", en: "Duplex / Villa (4–5 BR)" },
      min: 1500,
      max: 2400,
      fleet: { ar: "2 دينا جامبو 6م + 8 فنيين ونجارين", en: "2× 6m Jumbo Dynas + 8 Crew & Joiners" },
      duration: { ar: "7 – 9 ساعات", en: "7 – 9 hrs" },
      packMult: 2.2,
      icon: Crown,
    },
    palace: {
      label: { ar: "فيلا كبيرة / قصر (6+ غرف)", en: "Large Villa / Estate (6+ BR)" },
      min: 2500,
      max: 3800,
      fleet: { ar: "3+ دينات جامبو 6م + 10+ فنيين", en: "3+ Jumbo Dynas + 10+ Specialists" },
      duration: { ar: "8 – 12 ساعة", en: "8 – 12 hrs" },
      packMult: 3,
      icon: Landmark,
    },
  };

  const estimate = useMemo(() => {
    const prop = propertyOptions[property];
    let min = prop.min;
    let max = prop.max;

    const floorAdd =
      floor === "ground"
        ? { min: 0, max: 0 }
        : floor === "stairs23"
          ? { min: 50, max: 100 }
          : { min: 100, max: 200 };
    min += floorAdd.min;
    max += floorAdd.max;

    const packAdd =
      packing === "self"
        ? { min: 0, max: 0 }
        : packing === "standard"
          ? { min: Math.round(80 * prop.packMult), max: Math.round(140 * prop.packMult) }
          : { min: Math.round(180 * prop.packMult), max: Math.round(320 * prop.packMult) };
    min += packAdd.min;
    max += packAdd.max;

    const carpAdd =
      carpentry === "basic"
        ? { min: 0, max: 0 }
        : carpentry === "pax"
          ? { min: 180, max: 350 }
          : { min: 450, max: 850 };
    min += carpAdd.min;
    max += carpAdd.max;

    const acAdd = { min: acCount * 120, max: acCount * 180 };
    min += acAdd.min;
    max += acAdd.max;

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
    const locSuffixAr = contextLocation ? ` (${contextLocation.ar})` : "";
    const locSuffixEn = contextLocation ? ` (${contextLocation.en})` : "";
    const msg = isAr
      ? `السلام عليكم، استخدمت حاسبة تكلفة نقل العفش بالرياض${locSuffixAr}:\n• المسار: ${
          scope === "riyadh" ? `داخل الرياض${locSuffixAr}` : `من الرياض إلى ${estimate.cityObj.ar}`
        }\n• السكن: ${estimate.prop.label.ar}\n• التغليف: ${
          packing === "self" ? "تغليف ذاتي" : packing === "standard" ? "تغليف قياسي" : "تغليف شامل 5 طبقات"
        }\n• المكيفات: ${acCount}\n• التقدير المتوقع: ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()} ريال`
      : `Hello, I used your Riyadh Moving Cost Calculator${locSuffixEn}:\n• Scope: ${
          scope === "riyadh" ? `Inside Riyadh${locSuffixEn}` : `Riyadh to ${estimate.cityObj.en}`
        }\n• Property: ${estimate.prop.label.en}\n• Packing: ${packing}\n• Split ACs: ${acCount}\n• Estimated Range: ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()} SAR`;
    return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(msg)}`;
  }, [isAr, scope, estimate, packing, acCount, contextLocation]);

  return (
    <section
      id={id}
      aria-label={isAr ? "حاسبة تكلفة نقل العفش" : "Interactive Moving Cost Calculator"}
      className="space-y-6"
    >
      {heading && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/15 border border-[#F5A623]/40 text-[#002B49] text-xs font-black">
              <Calculator className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{isAr ? "حاسبة فورية لأسعار 2027" : "Instant 2027 Price Estimator"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] leading-tight">
              {heading[lang]}
            </h2>
            {subheading && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{subheading[lang]}</p>
            )}
          </div>
          {showFullPageLink && (
            <Link
              href={localePath("/moving-cost-calculator-riyadh")}
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#002B49] hover:text-[#F5A623] transition-colors shrink-0"
            >
              <span>{isAr ? "صفحة الحاسبة الكاملة والأسئلة" : "Full Calculator & FAQs"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {/* Step 1: Scope (Visually Distinct with Icons) */}
          <div className="space-y-2.5">
            <span className="text-xs font-black uppercase text-[#002B49] block">
              {isAr ? "1. اختر نطاق النقل" : "1. Select Move Scope"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setScope("riyadh")}
                className={`flex items-start gap-3 p-3.5 rounded-2xl text-start border transition-all ${
                  scope === "riyadh"
                    ? "bg-[#002B49] text-white border-[#002B49] shadow-md"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F5A623]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    scope === "riyadh" ? "bg-[#F5A623] text-[#002B49]" : "bg-white text-[#002B49] border border-slate-200"
                  }`}
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className={`block text-xs sm:text-sm font-black ${scope === "riyadh" ? "text-[#F5A623]" : "text-[#002B49]"}`}>
                    {contextLocation
                      ? isAr
                        ? `داخل الرياض (${contextLocation.ar})`
                        : `Inside Riyadh (${contextLocation.en})`
                      : isAr
                        ? "داخل أحياء الرياض"
                        : "Inside Riyadh"}
                  </span>
                  <span className={`block text-[11px] mt-0.5 ${scope === "riyadh" ? "text-slate-200" : "text-slate-500"}`}>
                    {isAr ? "تغطية 97 حياً • وصول خلال 30 دقيقة" : "All 97 districts • 30-min dispatch"}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setScope("intercity")}
                className={`flex items-start gap-3 p-3.5 rounded-2xl text-start border transition-all ${
                  scope === "intercity"
                    ? "bg-[#002B49] text-white border-[#002B49] shadow-md"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F5A623]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    scope === "intercity" ? "bg-[#F5A623] text-[#002B49]" : "bg-white text-[#002B49] border border-slate-200"
                  }`}
                >
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <span className={`block text-xs sm:text-sm font-black ${scope === "intercity" ? "text-[#F5A623]" : "text-[#002B49]"}`}>
                    {isAr ? "نقل بين مدن المملكة" : "Intercity (Saudi Arabia)"}
                  </span>
                  <span className={`block text-[11px] mt-0.5 ${scope === "intercity" ? "text-slate-200" : "text-slate-500"}`}>
                    {isAr ? "16 مدينة سعودية • خصم عودة 25%" : "16 KSA cities • 25% return savings"}
                  </span>
                </div>
              </button>
            </div>

            {scope === "intercity" && (
              <div className="pt-2 space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <label htmlFor={`${id}-city`} className="block text-xs font-bold text-slate-700">
                  {isAr ? "اختر المدينة:" : "Select Destination City:"}
                </label>
                <select
                  id={`${id}-city`}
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
              {(Object.keys(propertyOptions) as PropertyKey[]).map((key) => {
                const Icon = propertyOptions[key].icon;
                const active = property === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setProperty(key)}
                    className={`p-3 rounded-xl text-start border transition-all flex items-start gap-2.5 ${
                      active
                        ? "bg-amber-50 border-[#F5A623] text-[#002B49] shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${active ? "text-[#F5A623]" : "text-slate-400"}`} />
                    <div>
                      <span className="block text-xs font-black leading-snug">{propertyOptions[key].label[lang]}</span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">
                        {propertyOptions[key].min}–{propertyOptions[key].max} {isAr ? "ريال" : "SAR"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Packing Tier */}
          <div className="space-y-2.5">
            <span className="text-xs font-black uppercase text-[#002B49] block">
              {isAr ? "3. مستوى التغليف" : "3. Packing Level"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { k: "self" as PackingKey, ar: "تغليف ذاتي / أساسي", en: "Self-Packed / Basic", icon: Package },
                { k: "standard" as PackingKey, ar: "تغليف فقاعي واسترتش", en: "Standard Bubble & Stretch", icon: Layers },
                { k: "whiteglove" as PackingKey, ar: "تغليف شامل 5 طبقات + كراتين", en: "5-Layer White-Glove + Cartons", icon: ShieldCheck },
              ].map((opt) => {
                const PackIcon = opt.icon;
                const active = packing === opt.k;
                return (
                  <button
                    key={opt.k}
                    type="button"
                    onClick={() => setPacking(opt.k)}
                    className={`p-3 rounded-xl text-xs font-black border transition-all flex items-center justify-center gap-2 ${
                      active
                        ? "bg-[#002B49] text-[#F5A623] border-[#002B49]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#F5A623]"
                    }`}
                  >
                    <PackIcon className="w-4 h-4 shrink-0" />
                    <span>{isAr ? opt.ar : opt.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Floor & Carpentry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor={`${id}-floor`} className="flex items-center gap-1.5 text-xs font-black uppercase text-[#002B49]">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#F5A623]" />
                <span>{isAr ? "4. الأدوار والمصعد" : "4. Floor & Elevator"}</span>
              </label>
              <select
                id={`${id}-floor`}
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
              <label htmlFor={`${id}-carp`} className="flex items-center gap-1.5 text-xs font-black uppercase text-[#002B49]">
                <Wrench className="w-3.5 h-3.5 text-[#F5A623]" />
                <span>{isAr ? "5. أعمال النجارة والمطابخ" : "5. Carpentry & Kitchen"}</span>
              </label>
              <select
                id={`${id}-carp`}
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
              <div className="flex items-center gap-2.5">
                <Wind className="w-4 h-4 text-[#002B49] shrink-0" />
                <div>
                  <span className="block text-xs font-black text-[#002B49]">
                    {isAr ? "6. مكيفات السبليت" : "6. Split AC Units"}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {isAr ? "120–180 ريال / مكيف" : "120–180 SAR / unit"}
                  </span>
                </div>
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
              <CalendarCheck className="w-4 h-4 text-emerald-700 shrink-0" />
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
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                <ShieldCheck className="w-4 h-4" />
                {isAr ? "تسعيرة 2027" : "2027 Rates"}
              </span>
              <button
                type="button"
                onClick={handleReset}
                title={isAr ? "إعادة تعيين" : "Reset calculator"}
                aria-label={isAr ? "إعادة تعيين الحاسبة" : "Reset calculator"}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="text-center py-2 space-y-1">
            <p className="text-3xl sm:text-4xl font-black text-white">
              {estimate.min.toLocaleString()} – {estimate.max.toLocaleString()}{" "}
              <span className="text-[#F5A623] text-xl">{isAr ? "ريال" : "SAR"}</span>
            </p>
            <p className="text-xs text-slate-300">
              {scope === "riyadh"
                ? contextLocation
                  ? isAr
                    ? `نقل داخل الرياض — ${contextLocation.ar}`
                    : `Inside Riyadh — ${contextLocation.en}`
                  : isAr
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
      </div>
    </section>
  );
};
