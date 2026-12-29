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
  Building2,
  Sparkles,
  Award,
  Layers,
  Trees,
  Lock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { MovingCostCalculatorWidget } from "@/components/MovingCostCalculatorWidget";
import { useLanguage } from "@/context/LanguageContext";
import { VILLA_MOVING_FAQS_AR, VILLA_MOVING_FAQS_EN } from "@/data/villaMovingData";

export const VillaMovingContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const faqs = isAr ? VILLA_MOVING_FAQS_AR : VILLA_MOVING_FAQS_EN;

  const villaPricingMatrix = isAr
    ? [
        {
          size: "فيلا دوبلكس / تاون هاوس (3–4 غرف)",
          trucks: "1 دينا جامبو 6م + 1 دينا 4.5م",
          crew: "6 عمال + 2 نجار + فني تكييف",
          duration: "5 – 7 ساعات",
          price: "1,500 – 1,950 ريال",
        },
        {
          size: "فيلا عائلية متوسطة (5 غرف + مجلسين)",
          trucks: "2 دينا جامبو 6م مقفلة",
          crew: "8 عمال + 2 نجار + فني تكييف",
          duration: "7 – 9 ساعات",
          price: "1,950 – 2,600 ريال",
        },
        {
          size: "فيلا زاوية كبيرة (6–7 غرف + ملحق)",
          trucks: "3 دينات جامبو 6م مقفلة",
          crew: "10 عمال + 3 نجارين + فنيي تكييف",
          duration: "8 – 11 ساعة",
          price: "2,600 – 3,400 ريال",
        },
        {
          size: "قصر / استراحة كبرى (1,000+ م²)",
          trucks: "4+ دينات جامبو 6م (جدولة يوم أو يومين)",
          crew: "12+ فني تغليف ونجارة وتكييف",
          duration: "1 – 2 يوم",
          price: "3,500 – 5,500+ ريال",
        },
        {
          size: "فيلا داخل كمباوند (شمال الرياض / الدبلوماسي)",
          trucks: "2 – 3 دينات مقفلة بتصريح مسبق",
          crew: "طاقم متكامل + مشرف لغة إنجليزية",
          duration: "7 – 9 ساعات",
          price: "1,850 – 3,200 ريال",
        },
      ]
    : [
        {
          size: "Townhouse / Duplex Villa (3–4 Bedrooms)",
          trucks: "1× 6m Jumbo + 1× 4.5m Closed Dyna",
          crew: "6 Movers + 2 Carpenters + AC Tech",
          duration: "5 – 7 hrs",
          price: "1,500 – 1,950 SAR",
        },
        {
          size: "Standard Family Villa (5 Bedrooms + 2 Majlis)",
          trucks: "2× 6m Jumbo Closed Dynas",
          crew: "8 Movers + 2 Carpenters + AC Tech",
          duration: "7 – 9 hrs",
          price: "1,950 – 2,600 SAR",
        },
        {
          size: "Large Corner Villa (6–7 Bedrooms + Annex)",
          trucks: "3× 6m Jumbo Closed Dynas",
          crew: "10 Movers + 3 Carpenters + 2 AC Techs",
          duration: "8 – 11 hrs",
          price: "2,600 – 3,400 SAR",
        },
        {
          size: "Royal Estate / Palace (1,000+ m²)",
          trucks: "4+ Jumbo 6m Dynas (1 or 2-Day Plan)",
          crew: "12+ Packers, Joiners & HVAC Techs",
          duration: "1 – 2 Days",
          price: "3,500 – 5,500+ SAR",
        },
        {
          size: "Gated Compound Villa (North Riyadh / DQ)",
          trucks: "2–3 Pre-Cleared Closed Dynas",
          crew: "Full Crew + English-Speaking Supervisor",
          duration: "7 – 9 hrs",
          price: "1,850 – 3,200 SAR",
        },
      ];

  const roomPackingSpecs = isAr
    ? [
        {
          zone: "المجالس العربية والكنب الفاخر",
          materials: "بلاستيك فقاعي 2 طبقة + لباد قماشي + استرتش 60 ميكرون",
          handling: "حماية الأقمشة المخملية والجلد من الغبار والحرارة مع تثبيت الوسائد بأكياس محكمة.",
        },
        {
          zone: "طاولات الرخام، النجف والمرايا",
          materials: "حمايات زوايا فوم + ألواح كرتون مزدوج + صناديق خشبية/مبطنة",
          handling: "فصل ألواح الرخام والزجاج ونقلها عمودياً داخل الدينا لتفادي أي ضغط أو كسر.",
        },
        {
          zone: "غرف النوم الرئيسية والدريسنج روم",
          materials: "أكياس ترقيم للمسامير + تغليف فوم للأبواب السحاب والمرايا",
          handling: "فك وتركيب غرف ايكيا باكس، الغرف الإيطالية والتركية، والأسرة الهيدروليك بميزان ليزر.",
        },
        {
          zone: "المطابخ الكبيرة والأجهزة الكهربائية",
          materials: "كراتين أطقم ضغط مزدوج + ورق تغليف + أقفال أمان للثلاجات",
          handling: "فك وتركيب المطابخ، قص الرخام عند الحاجة، ونقل الثلاجات والدبل دور عمودياً.",
        },
        {
          zone: "الحديقة، الملحق، والخزائن الحديدية",
          materials: "أحزمة رفع ثقيلة + عربات مطاطية + غلاف مقاوم للشمس",
          handling: "نقل جلسات الحوش والبرجولات، أجهزة السير الرياضية، والخزائن الثقيلة دون خدش البلاط.",
        },
      ]
    : [
        {
          zone: "Formal Majlis & Designer Sofas",
          materials: "2-Layer Bubble Wrap + Moving Blankets + 60-Micron Stretch",
          handling: "Seals velvet, linen, and leather upholstery against Riyadh dust with bagged cushions.",
        },
        {
          zone: "Marble Tables, Chandeliers & Mirrors",
          materials: "Foam Corner Guards + Double-Wall Cartons + Padded Crates",
          handling: "Marble slabs and glass panels are detached and strapped vertically inside the truck.",
        },
        {
          zone: "Master Suites & Walk-In Closets",
          materials: "Labeled Hardware Pouches + Foam Sheet Wrapping",
          handling: "Laser-leveled dismantling & reassembly of IKEA Pax, Italian, and hydraulic beds.",
        },
        {
          zone: "Fitted Kitchens & Heavy Appliances",
          materials: "Double-Wall Dish Boxes + Kraft Paper + Door Locks",
          handling: "Cabinet dismantling, countertop adjustment, and upright French-door fridge transport.",
        },
        {
          zone: "Garden Patio, Annex & Heavy Safes",
          materials: "Heavy Lifting Straps + Soft-Rubber Dollies + UV Film",
          handling: "Relocates pergolas, outdoor lounges, treadmills, and fireproof safes without tile scuffs.",
        },
      ];

  const caseStudyTimeline = isAr
    ? [
        { time: "07:30 ص", step: "وصول المشرف وفريق الـ 8 فنيين لفيلا الياسمين، وفرش لباد حماية الدرج الرخامي والمدخل." },
        { time: "08:00 ص", step: "فك 6 مكيفات سبليت مع حبس الفريون + بدء فك 4 غرف نوم والمطبخ الرئيسي بالتوازي." },
        { time: "10:15 ص", step: "إتمام تغليف المجلسين وطاولة الطعام الرخامية و48 كرتوناً للأواني والملابس." },
        { time: "12:00 م", step: "تحرك سيارتي دينا جامبو 6م مقفلة مباشرة إلى الفيلا الجديدة في حي حطين." },
        { time: "02:30 م", step: "تركيب غرف النوم والدواليب بالليزر وإعادة تثبيت 6 مكيفات سبليت واختبار التبريد." },
        { time: "04:00 م", step: "تسليم الفيلا مرتبة بالكامل وفحص جميع القطع مع العميل خلال 8.5 ساعات فقط." },
      ]
    : [
        { time: "07:30 AM", step: "8-person crew & supervisor arrive at Al Yasmin villa; felt runners laid across marble stairs." },
        { time: "08:00 AM", step: "HVAC tech locks Freon in 6 Split ACs while 2 carpenters dismantle 4 bedrooms & kitchen." },
        { time: "10:15 AM", step: "Both Majlis sets, marble dining table & 48 double-wall kitchen/wardrobe cartons sealed." },
        { time: "12:00 PM", step: "2× 6m Jumbo closed Dynas depart directly for the new villa in Hittin." },
        { time: "02:30 PM", step: "Bedrooms re-leveled with laser alignment; all 6 Split ACs mounted and cooling-tested." },
        { time: "04:00 PM", step: "Final room-by-room walkthrough & handover completed in 8.5 hours with zero damage." },
      ];

  const villaDistricts = [
    { slug: "al-malqa", ar: "نقل عفش فلل حي الملقا", en: "Al Malqa Villa Movers" },
    { slug: "hittin", ar: "نقل عفش فلل حي حطين", en: "Hittin Villa Movers" },
    { slug: "al-yasmin", ar: "نقل عفش فلل حي الياسمين", en: "Al Yasmin Villa Movers" },
    { slug: "al-narjis", ar: "نقل عفش فلل حي النرجس", en: "Al Narjis Villa Movers" },
    { slug: "al-qirawan", ar: "نقل عفش فلل حي القيروان", en: "Al Qirawan Villa Movers" },
    { slug: "al-nakheel", ar: "نقل عفش فلل حي النخيل", en: "Al Nakheel Villa Movers" },
    { slug: "al-mohammadiyah", ar: "نقل عفش فلل حي المحمدية", en: "Al Mohammadiyah Movers" },
    { slug: "al-rahmaniyah", ar: "نقل عفش فلل حي الرحمانية", en: "Al Rahmaniyah Movers" },
    { slug: "al-sahafa", ar: "نقل عفش فلل حي الصحافة", en: "Al Sahafa Villa Movers" },
    { slug: "qurtubah", ar: "نقل عفش فلل حي قرطبة", en: "Qurtubah Villa Movers" },
    { slug: "al-hamra", ar: "نقل عفش فلل حي الحمراء", en: "Al Hamra Villa Movers" },
    { slug: "irqah", ar: "نقل عفش فلل حي عرقة", en: "Irqah Villa Movers" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Services", ar: "الخدمات" }, href: "/services" },
              { name: { en: "Villa Moving in Riyadh", ar: "نقل عفش فلل بالرياض" } },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Award className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "خدمة متخصصة للفلل والقصور والكمباوندات • تغطية 24/7"
                    : "Dedicated Villa, Palace & Compound Relocation • 24/7 Riyadh"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    نقل عفش فلل وقصور بالرياض –{" "}
                    <span className="text-[#F5A623]">أسطول جامبو وطاقم نجارة وتغليف متكامل</span>
                  </>
                ) : (
                  <>
                    Villa Moving in Riyadh —{" "}
                    <span className="text-[#F5A623]">Turnkey Luxury Villa &amp; Compound Relocation</span>
                  </>
                )}
              </h1>

              <p className="vm-summary text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isAr
                  ? "نقل عفش فلل بالرياض يتطلب تخطيطاً هندسياً يختلف كلياً عن نقل الشقق: حماية الدرج الرخامي، تغليف المجالس الملكية والنجف، فك وتركيب المطابخ وغرف النوم الإيطالية وايكيا، نقل مكيفات السبليت مع حبس الفريون، وتنسيق أسطول دينات جامبو 6م مقفلة لإتمام النقل في يوم واحد."
                  : "Moving a multi-floor villa in Riyadh requires far more than a truck: marble staircase runners, 5-layer Majlis and chandelier crating, master joiners for walk-in closets and fitted kitchens, Freon-safe Split AC transfer, and synchronized 6m Jumbo Dyna convoys."}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg transition-all"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? `معاينة واتصال مجاني: ${phoneFormatted}` : `Free Villa Survey: ${phoneFormatted}`}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr
                      ? "السلام عليكم، أرغب في تسعيرة لنقل عفش فيلا بالرياض."
                      : "Hello, I would like a fixed quote for villa moving in Riyadh."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "أرسل فيديو الفيلا عبر واتساب" : "Send Villa Video on WhatsApp"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[290px] sm:h-[360px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/villa-moving-riyadh.webp"
                  alt={
                    isAr
                      ? "نقل عفش فلل بالرياض مع فك وتركيب وتغليف احترافي"
                      : "Villa moving and luxury furniture packing crew in Riyadh"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001D33]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 bg-[#001D33]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">
                    {isAr ? "نقل فيلا كاملة في نفس اليوم" : "Same-Day Full Villa Handover"}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F5A623] text-[#002B49] font-black">
                    {isAr ? "من 1,500 ريال" : "From 1,500 SAR"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Key Figures Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              {
                val: isAr ? "1,500+ ريال" : "1,500+ SAR",
                lbl: isAr ? "بداية باقات نقل الفلل 2027" : "2027 Villa Packages Starting Rate",
              },
              {
                val: isAr ? "2 – 4 دينات 6م" : "2–4 Jumbo 6m",
                lbl: isAr ? "شاحنات جامبو مقفلة ومبطنة" : "Enclosed Felt-Lined Dyna Trucks",
              },
              {
                val: isAr ? "6 – 10 فنيين" : "6–10 Specialists",
                lbl: isAr ? "نجارين + فنيي تكييف + عمال" : "Joiners, AC Techs & Packers",
              },
              {
                val: isAr ? "ضمان 100%" : "100% Insured",
                lbl: isAr ? "عقد مكتوب وحماية للرخام والنجف" : "Written Contract & Marble Protection",
              },
            ].map((kpi, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-center space-y-1"
              >
                <p className="text-lg sm:text-2xl font-black text-[#F5A623]">{kpi.val}</p>
                <p className="text-[11px] sm:text-xs text-slate-200 font-medium">{kpi.lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 2. 2027 Villa Pricing & Fleet Matrix */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "جدول أسعار نقل عفش الفلل والقصور بالرياض لعام 2027"
                : "2027 Villa Moving Cost & Fleet Size Matrix in Riyadh"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "تقديرات شاملة وشفافة حسب مساحة الفيلا وعدد الشاحنات والفنيين المطلوبين لإنجاز النقل بأمان:"
                : "Transparent turnkey estimates matched to villa square meterage, truck count, and specialist crew size:"}
            </p>
          </div>

          {/* Mobile Villa Rate Cards */}
          <div className="md:hidden space-y-3">
            {villaPricingMatrix.map((row, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-black text-[#002B49]">{row.size}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.price}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs">
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">
                      {isAr ? "الشاحنات المخصصة" : "Assigned Fleet"}
                    </span>
                    <span className="font-semibold text-slate-800">{row.trucks}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">
                      {isAr ? "المدة المتوقعة" : "Est. Time"}
                    </span>
                    <span className="font-semibold text-slate-800">{row.duration}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[11px] font-bold text-slate-500">
                      {isAr ? "الطاقم الفني" : "Specialist Crew"}
                    </span>
                    <span className="font-semibold text-slate-800">{row.crew}</span>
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
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "نوع وحجم الفيلا" : "Villa Size / Type"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "الشاحنات المخصصة" : "Assigned Fleet"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "الطاقم الفني" : "Specialist Crew"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "المدة المتوقعة" : "Est. Time"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "السعر التقديري (2027)" : "2027 Rate (SAR)"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {villaPricingMatrix.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.size}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.trucks}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.crew}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.duration}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2.5 Interactive Villa Moving Cost Calculator */}
        <MovingCostCalculatorWidget
          defaultProperty="villa"
          heading={{
            ar: "احسب تكلفة نقل عفش فيلتك أو قصرك في الرياض فوراً",
            en: "Calculate Your Riyadh Villa Moving Cost Instantly",
          }}
          subheading={{
            ar: "حدّد حجم الفيلا أو الدوبلكس، مستوى التغليف الفاخر، أعمال المطابخ وايكيا، وعدد مكيفات السبليت لمعرفة التكلفة التقديرية بالريال.",
            en: "Configure duplex or estate size, 5-layer white-glove packing, kitchen carpentry, and Split AC units for a tailored SAR estimate.",
          }}
        />

        {/* 3. Specialized Villa Protocols (6 Cards) */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "لماذا يختلف نقل عفش الفلل بالرياض عن نقل الشقق العادية؟"
                : "6 Specialized Protocols Required for Riyadh Villa Moves"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "تعاملت فرقنا مع مئات الفلل في شمال وشرق وغرب الرياض، وصممنا 6 معايير حماية خاصة بمباني الفلل:"
                : "Multi-level residences, marble interiors, and expansive majlis areas demand dedicated villa logistics:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                title: isAr ? "حماية الدرج الرخامي والباركيه" : "Marble Stair & Floor Runners",
                desc: isAr
                  ? "فرش بطانيات وألواح حماية على الدرج الداخلي والمداخل الرخامية، واستخدام عربات مطاطية تمنع أي خدش."
                  : "Heavy padded runners protect marble staircases, hallways, and parquet floors during heavy lifting.",
              },
              {
                icon: Sparkles,
                title: isAr ? "تغليف المجالس الملكية والنجف" : "Royal Majlis & Chandelier Care",
                desc: isAr
                  ? "تغليف خماسي للكنب الفاخر والمرايا وطاولات الرخام مع صناديق مبطنة مخصصة للنجف والتحف الزجاجية."
                  : "5-layer bubble & felt wrapping for formal Majlis sets plus custom crating for chandeliers and marble.",
              },
              {
                icon: Wrench,
                title: isAr ? "نجارو مطابخ وغرف نوم إيطالية وايكيا" : "Master Villa Carpentry & Kitchens",
                desc: isAr
                  ? "فك وتركيب الدواليب السحاب، غرف الملابس، المطابخ التفصيل، والستائر المخفية باستخدام ميزان الليزر."
                  : "Certified joiners handle IKEA Pax, European bedrooms, walk-in closets, and modular kitchens.",
              },
              {
                icon: Wind,
                title: isAr ? "نقل مكيفات السبليت مع حبس الفريون" : "Multi-Unit Split AC Transfer",
                desc: isAr
                  ? "فنيو تكييف لنقل 4 إلى 10 مكيفات سبليت في الفيلا مع حبس الغاز وتمديد النحاس واختبار التبريد."
                  : "Dedicated HVAC techs transfer 4–10+ Split AC units safely with Freon pump-down and cooling tests.",
              },
              {
                icon: Trees,
                title: isAr ? "الحديقة، الملحق، والخزائن الثقيلة" : "Patio, Annex, Gym & Safe Moving",
                desc: isAr
                  ? "نقل أثاث الحوش والبرجولات، غرف السائقين والملاحق، أجهزة الجيم، والخزائن الحديدية بأحزمة رفع."
                  : "Covers outdoor pergolas, maid/driver annexes, treadmills, and heavy safes with lifting straps.",
              },
              {
                icon: Lock,
                title: isAr ? "تصاريح دخول الكمباوندات والأحياء المغلقة" : "Gated Compound Permit Handling",
                desc: isAr
                  ? "إرسال بيانات السائقين ولوحات الشاحنات لإدارة الكمباوند مسبقاً لضمان دخول سلس بدون أي تأخير."
                  : "Pre-arranged gate passes and security rosters for North Riyadh and Diplomatic Quarter compounds.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-[#F5A623] transition-all space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Room-by-Room Packing Specification Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "مواصفات التغليف حسب كل قسم داخل الفيلا"
                : "Villa Room-by-Room Packing & Material Specifications"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "لكل قطعة في الفيلا خامات تغليف مخصصة تحميها من الغبار وحرارة الرياض والاحتكاك:"
                : "Each zone of your villa receives tailored wrapping materials engineered for Riyadh heat and transit safety:"}
            </p>
          </div>

          {/* Mobile Room Packing Cards */}
          <div className="md:hidden space-y-3">
            {roomPackingSpecs.map((r, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <h3 className="text-sm font-black text-[#002B49]">{r.zone}</h3>
                <p className="text-xs font-bold text-slate-700">{r.materials}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{r.handling}</p>
              </div>
            ))}
          </div>

          {/* Desktop Room Packing Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "القسم / الغرفة" : "Villa Zone"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "خامات التغليف المستخدمة" : "Packing Materials"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "أسلوب التعامل والتحميل" : "Handling & Loading Protocol"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {roomPackingSpecs.map((r, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{r.zone}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">{r.materials}</td>
                    <td className="py-3.5 px-4 text-slate-600">{r.handling}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Real Villa Packing Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Villa Packing in Action",
            ar: "توثيق ميداني لتغليف أثاث الفلل",
          }}
          titleText={{
            en: "Our Team Wrapping Luxury Villa Furniture & Majlis Sets in Riyadh",
            ar: "شاهد فريقنا أثناء تغليف أثاث الفلل والمجالس الفاخرة بالرياض",
          }}
          subtitleText={{
            en: "Real footage of our Riyadh villa crew applying bubble wrap, stretch film, and corner guards prior to Jumbo Dyna loading.",
            ar: "مقاطع حقيقية توضح دقة طاقمنا في تغليف الكنب والمجالس وغرف النوم بالفقاعات والاسترتش قبل التحميل في شاحنات الجامبو.",
          }}
        />

        {/* 6. Real Riyadh Villa Case Study (Al Yasmin -> Hittin) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative h-[240px] sm:h-[290px] rounded-2xl overflow-hidden border border-slate-200">
              <Image
                src="/images/villa-team-packing.webp"
                alt={
                  isAr
                    ? "شركة نقل عفش فلل بالرياض مع الفك والتركيب وتغليف المجالس"
                    : "Turnkey Riyadh villa carpentry, bedroom assembly & furniture packing"
                }
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                {isAr
                  ? "مقارنة: باقة نقل عفش فيلا المتكاملة مقابل حجز دينا فقط"
                  : "Turnkey Villa Moving Package vs. Truck-Only Comparison"}
              </h2>
              <div className="md:hidden space-y-2.5">
                {(isAr
                  ? [
                      { f: "تغليف 5 طبقات + كراتين", a: "مشمول بالكامل", b: "غير مشمول" },
                      { f: "نجارو مطابخ وغرف نوم وايكيا", a: "2–3 نجارين بالليزر", b: "غير مشمول" },
                      { f: "حماية الدرج الرخامي والباركيه", a: "لباد وألواح حماية كاملة", b: "توصيل للباب فقط" },
                      { f: "نقل مكيفات السبليت وحبس الفريون", a: "فني تكييف مختص", b: "غير مشمول" },
                    ]
                  : [
                      { f: "5-Layer Bubble & Carton Packing", a: "Fully Included", b: "Not Included" },
                      { f: "Master Kitchen & IKEA Joiners", a: "2–3 Laser-Level Joiners", b: "Not Included" },
                      { f: "Marble Stair & Floor Runners", a: "Full Felt Runners Included", b: "Curbside Only" },
                      { f: "Split AC Freon-Lock Transfer", a: "Certified HVAC Tech", b: "Not Included" },
                    ]
                ).map((r, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 text-xs">
                    <p className="font-black text-[#002B49]">{r.f}</p>
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200">
                      <span className="font-black text-emerald-700">{r.a}</span>
                      <span className="text-slate-500">{r.b}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-start border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#002B49] text-white">
                      <th className="py-3 px-4 text-start font-black">{isAr ? "البند" : "Feature"}</th>
                      <th className="py-3 px-4 text-start font-black">{isAr ? "الباقة الشاملة للفلل" : "Turnkey Villa Package"}</th>
                      <th className="py-3 px-4 text-start font-black">{isAr ? "دينا فقط" : "Truck-Only"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {(isAr
                      ? [
                          { f: "تغليف 5 طبقات + كراتين", a: "مشمول بالكامل", b: "غير مشمول" },
                          { f: "نجارو مطابخ وغرف نوم وايكيا", a: "2–3 نجارين بالليزر", b: "غير مشمول" },
                          { f: "حماية الدرج الرخامي والباركيه", a: "لباد وألواح حماية كاملة", b: "توصيل للباب فقط" },
                          { f: "نقل مكيفات السبليت وحبس الفريون", a: "فني تكييف مختص", b: "غير مشمول" },
                        ]
                      : [
                          { f: "5-Layer Bubble & Carton Packing", a: "Fully Included", b: "Not Included" },
                          { f: "Master Kitchen & IKEA Joiners", a: "2–3 Laser-Level Joiners", b: "Not Included" },
                          { f: "Marble Stair & Floor Runners", a: "Full Felt Runners Included", b: "Curbside Only" },
                          { f: "Split AC Freon-Lock Transfer", a: "Certified HVAC Tech", b: "Not Included" },
                        ]
                    ).map((r, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="py-3 px-4 font-bold text-[#002B49]">{r.f}</td>
                        <td className="py-3 px-4 font-black text-emerald-700">{r.a}</td>
                        <td className="py-3 px-4 text-slate-500">{r.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 6B. Real Riyadh Villa Case Study (Al Yasmin -> Hittin) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black">
                <Clock className="w-3.5 h-3.5" />
                <span>{isAr ? "نموذج عملية نقل فيلا حقيقية بالرياض" : "Real Riyadh Villa Relocation Case Study"}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                {isAr
                  ? "نقل فيلا 5 غرف من حي الياسمين إلى حي حطين في 8.5 ساعات"
                  : "5-Bedroom Villa Move: Al Yasmin to Hittin Completed in 8.5 Hours"}
              </h2>
            </div>
            <div className="flex-shrink-0 bg-[#002B49] text-white px-5 py-3 rounded-2xl text-center">
              <p className="text-[11px] text-slate-300 font-bold">
                {isAr ? "الأسطول والطاقم" : "Fleet & Crew"}
              </p>
              <p className="text-sm font-black text-[#F5A623]">
                {isAr ? "2 دينا جامبو 6م • 8 فنيين" : "2× 6m Dynas • 8 Crew"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {caseStudyTimeline.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#002B49] text-[#F5A623] text-xs font-black">
                  {item.time}
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {item.step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Villa Districts Internal Linking Hub */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "أحياء الفلل والقصور الأكثر طلباً في الرياض"
                : "Top Villa Neighborhoods We Serve Across Riyadh"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "فرقنا متمركزة بالقرب من أرقى أحياء الفلل في شمال وشرق وغرب الرياض لضمان وصول فوري:"
                : "Stationed near Riyadh's premier villa districts for rapid 20–30 minute arrival:"}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {villaDistricts.map((d) => (
              <Link
                key={d.slug}
                href={localePath(`/areas/${d.slug}`)}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#F5A623] hover:shadow-md transition-all group flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2 text-xs sm:text-sm font-black text-[#002B49] group-hover:text-[#F5A623] transition-colors">
                  <MapPin className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{isAr ? d.ar : d.en}</span>
                </span>
                <ArrowIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {[
              { href: "/areas/north-riyadh", ar: "نقل عفش فلل شمال الرياض", en: "North Riyadh Villa Movers" },
              { href: "/areas/east-riyadh", ar: "نقل عفش فلل شرق الرياض", en: "East Riyadh Villa Movers" },
              { href: "/areas/west-riyadh", ar: "نقل عفش فلل غرب الرياض", en: "West Riyadh Villa Movers" },
              { href: "/areas/south-riyadh", ar: "نقل عفش فلل جنوب الرياض", en: "South Riyadh Villa Movers" },
            ].map((sec) => (
              <Link
                key={sec.href}
                href={localePath(sec.href)}
                className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs sm:text-sm font-black hover:bg-[#001D33]"
              >
                {isAr ? sec.ar : sec.en}
              </Link>
            ))}
          </div>
        </section>

        {/* 8. What Affects Villa Moving Cost & How to Save */}
        <section className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "كيف تحصل على أفضل سعر عند نقل فيلا بالرياض؟"
                : "How to Save 15–20% on Your Riyadh Villa Move"}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {(isAr
                ? [
                    "احجز في منتصف الأسبوع (الأحد – الأربعاء) لتفادي ضغط نهاية الأسبوع ونهاية الشهر.",
                    "أرسل فيديو سريعاً لغرف الفيلا والمطبخ عبر واتساب لتحديد مقاس الدينا بدقة ومنع التكاليف التقديرية.",
                    "اطلب باقة الفك والتركيب والتغليف المجمعة بدلاً من حجز نجار وفني تكييف منفصلين.",
                    "تأكد من حجز موقف أمام مدخل الفيلا أو استخراج تصريح الكمباوند قبل موعد الوصول بـ 24 ساعة.",
                  ]
                : [
                    "Book mid-week (Sunday–Wednesday) outside end-of-month peak moving surges.",
                    "Send a 60-second WhatsApp walkthrough video so we assign the exact Dyna convoy without guesswork.",
                    "Bundle carpentry, Split AC transfer, and 5-layer packing into one turnkey fixed-price contract.",
                    "Reserve street parking or compound gate clearance 24 hours before arrival.",
                  ]
              ).map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-1" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-amber-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-black text-[#002B49]">
              {isAr ? "خدمات مرتبطة بنقل الفلل" : "Related Riyadh Moving Guides"}
            </h3>
            <div className="space-y-2.5 text-sm">
              <Link
                href={localePath("/house-shifting-riyadh")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 font-bold text-[#002B49]"
              >
                <span>{isAr ? "نقل عفش منازل بالرياض" : "House Shifting in Riyadh"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                href={localePath("/storage-riyadh")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 font-bold text-[#002B49]"
              >
                <span>{isAr ? "تخزين عفش الفلل بالرياض" : "Climate-Safe Villa Storage"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                href={localePath("/prices")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 font-bold text-[#002B49]"
              >
                <span>{isAr ? "جدول الأسعار الكامل 2027" : "Full 2027 Moving Price Guide"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                href={localePath("/fleet")}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 font-bold text-[#002B49]"
              >
                <span>{isAr ? "أسطول شاحنات جامبو 6م" : "6m Jumbo Closed Dyna Fleet"}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 9. Deep Villa FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] mb-2">
              {isAr
                ? "الأسئلة الشائعة حول نقل عفش الفلل والقصور بالرياض"
                : "Villa Moving in Riyadh — Frequently Asked Questions"}
            </h2>
            <p className="text-sm text-slate-600">
              {isAr
                ? "إجابات دقيقة حول الأسعار، حماية الرخام والنجف، المكيفات، وتصاريح الكمباوندات."
                : "Detailed answers covering 2027 rates, marble protection, Split ACs, and compound permits."}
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

        {/* 10. Bottom Conversion CTA */}
        <section className="bg-gradient-to-r from-[#002B49] to-[#001A2E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr
              ? "جاهز لنقل فيلتك في الرياض بأمان تام وفي نفس اليوم؟"
              : "Ready for Stress-Free Villa Relocation in Riyadh?"}
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? "احصل على معاينة مجانية وعرض سعر مكتوب يشمل شاحنات الجامبو والنجارين والتغليف الخماسي وفنيي التكييف."
              : "Request a free villa survey and written fixed-price quote including 6m Jumbo Dynas, master carpenters, 5-layer packing, and Split AC transfer."}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                isAr
                  ? "أرغب في حجز معاينة وتسعيرة لنقل عفش فيلا بالرياض"
                  : "I would like to book a villa moving survey in Riyadh"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "تواصل عبر واتساب الآن" : "Chat on WhatsApp Now"}</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
