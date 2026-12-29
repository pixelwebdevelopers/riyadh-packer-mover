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
  Clock,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Lock,
  Languages,
  FileCheck2,
  Building2,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { COMPOUND_MOVING_FAQS_AR, COMPOUND_MOVING_FAQS_EN } from "@/data/compoundMovingData";

export const CompoundMovingContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const faqs = isAr ? COMPOUND_MOVING_FAQS_AR : COMPOUND_MOVING_FAQS_EN;

  const pricingMatrix = isAr
    ? [
        {
          unit: "استوديو / شقة غرفة نوم (كمباوند)",
          fleet: "دينا 4.5م مقفلة أو ونيت",
          crew: "3 عمال + نجار + مشرف إنجليزي/عربي",
          time: "3 – 4 ساعات",
          rate: "450 – 650 ريال",
        },
        {
          unit: "شقة غرفتين وصالة (كمباوند)",
          fleet: "دينا 4.5م مقفلة ومبطنة",
          crew: "4 عمال + نجار ايكيا + مشرف",
          time: "4 – 5 ساعات",
          rate: "600 – 850 ريال",
        },
        {
          unit: "شقة 3 غرف / تاون هاوس صغير",
          fleet: "دينا جامبو 6م مقفلة",
          crew: "5 عمال + 2 نجار + تغليف 5 طبقات",
          time: "5 – 7 ساعات",
          rate: "850 – 1,250 ريال",
        },
        {
          unit: "فيلا كمباوند (4–5 غرف)",
          fleet: "2 دينا جامبو 6م بتصريح مسبق",
          crew: "7–8 فنيين + نجارين + فني تكييف",
          time: "7 – 9 ساعات",
          rate: "1,500 – 2,600 ريال",
        },
        {
          unit: "فيلا تنفيذية / الحي الدبلوماسي",
          fleet: "2–3 دينات مقفلة (تغليف White-Glove)",
          crew: "طاقم متكامل + ترتيب الغرف والكراتين",
          time: "يوم واحد كامل",
          rate: "2,200 – 3,500+ ريال",
        },
      ]
    : [
        {
          unit: "Compound Studio / 1-Bedroom Suite",
          fleet: "4.5m Closed Dyna or Express Wanait",
          crew: "3 Movers + Joiner + Bilingual Lead",
          time: "3 – 4 hrs",
          rate: "450 – 650 SAR",
        },
        {
          unit: "2-Bedroom Compound Apartment",
          fleet: "4.5m Felt-Lined Closed Dyna",
          crew: "4 Movers + IKEA Carpenter + Lead",
          time: "4 – 5 hrs",
          rate: "600 – 850 SAR",
        },
        {
          unit: "3-Bedroom Flat / Small Townhouse",
          fleet: "6m Jumbo Closed Dyna",
          crew: "5 Movers + 2 Joiners + 5-Layer Wrap",
          time: "5 – 7 hrs",
          rate: "850 – 1,250 SAR",
        },
        {
          unit: "Compound Family Villa (4–5 BR)",
          fleet: "2× Pre-Cleared 6m Jumbo Dynas",
          crew: "7–8 Crew + Joiners + AC Technician",
          time: "7 – 9 hrs",
          rate: "1,500 – 2,600 SAR",
        },
        {
          unit: "Executive / Diplomatic Quarter Residence",
          fleet: "2–3 Closed Dynas (White-Glove Tier)",
          crew: "Full Crew + Room-by-Room Unpacking",
          time: "1 Full Day",
          rate: "2,200 – 3,500+ SAR",
        },
      ];

  const compoundCorridors = [
    {
      zone: isAr ? "الحي الدبلوماسي (السفارات)" : "Diplomatic Quarter (DQ)",
      rule: isAr ? "تصريح أمني مسبق قبل 48 ساعة • دخول من 8 ص – 4 م" : "48h Security Gate Pass • Weekday 8 AM – 4 PM",
      focus: isAr ? "فلل السفارات، الشقق الدبلوماسية، والأثاث الفاخر" : "Embassy residences, diplomatic villas & fine art crating",
      link: "/areas/al-olaya",
    },
    {
      zone: isAr ? "كافد وحي العقيق والملقا" : "KAFD, Al Aqiq & Al Malqa Compounds",
      rule: isAr ? "تنسيق مواقف الأبراج وتصاريح دخول الكمباوندات" : "Tower loading docks & gated compound permit desk",
      focus: isAr ? "انتقالات التنفيذيين، كراتين الملابس، وتركيب ايكيا" : "Corporate expat flats, wardrobe boxes & IKEA Pax assembly",
      link: "/areas/al-malqa",
    },
    {
      zone: isAr ? "حي حطين والياسمين والنرجس" : "Hittin, Al Yasmin & Al Narjis",
      rule: isAr ? "تصريح بوابة باللوحات والهويات • بدون إزعاج الجيران" : "Plate & ID gate clearance • Quiet neighborhood loading",
      focus: isAr ? "تاون هاوس وفلل العائلات الوافدة والأثاث الأوروبي" : "Expat family townhouses, patios & European bedrooms",
      link: "/areas/hittin",
    },
    {
      zone: isAr ? "الحمراء وقرطبة (شرق الرياض)" : "Al Hamra & Qurtubah (East Riyadh)",
      rule: isAr ? "الالتزام بمواعيد إدارة المرافق من الأحد للخميس" : "Sun–Thu facility management windows",
      focus: isAr ? "المجمعات السكنية الكبرى، المدارس الدولية، والتخزين" : "Large family compounds near international schools",
      link: "/areas/al-hamra",
    },
  ];

  const caseStudySteps = isAr
    ? [
        { time: "قبل النقل بـ 24 ساعة", desc: "إرسال صور إقامات الطاقم ولوحات الشاحنات لإدارة الكمباوند في الحي الدبلوماسي." },
        { time: "08:00 ص", desc: "دخول سلس من البوابة الأمنية، وفرش لباد الحماية في المدخل والدرج الرخامي." },
        { time: "08:30 ص", desc: "تغليف الأثاث الأوروبي بـ 5 طبقات وتعبئة 38 كرتون ملابس وأدوات مطبخ مرقمة." },
        { time: "12:15 م", desc: "التحرك بدينا جامبو 6م مقفلة نحو الكمباوند الجديد في حي الملقا." },
        { time: "03:30 م", desc: "إعادة تركيب غرف النوم والستائر والشاشات وتفريغ الكراتين الرئيسية بنجاح." },
      ]
    : [
        { time: "24h Prior", desc: "Submitted crew IDs & Dyna truck plates to DQ compound security for instant gate clearance." },
        { time: "08:00 AM", desc: "Smooth gate entry; floor runners and corner guards installed to protect compound deposit." },
        { time: "08:30 AM", desc: "5-layer wrapping for European dining & Majlis sets + 38 labeled wardrobe & kitchen cartons." },
        { time: "12:15 PM", desc: "6m Jumbo closed Dyna departs DQ directly for the new gated compound in Al Malqa." },
        { time: "03:30 PM", desc: "IKEA Pax & bedrooms laser-leveled, TVs/curtains mounted, and zero deposit deductions." },
      ];

  const popularDistricts = [
    { slug: "al-malqa", ar: "كمباوندات حي الملقا", en: "Al Malqa Movers" },
    { slug: "hittin", ar: "كمباوندات حي حطين", en: "Hittin Movers" },
    { slug: "al-yasmin", ar: "كمباوندات حي الياسمين", en: "Al Yasmin Movers" },
    { slug: "al-narjis", ar: "كمباوندات حي النرجس", en: "Al Narjis Movers" },
    { slug: "al-nakheel", ar: "كمباوندات حي النخيل", en: "Al Nakheel Movers" },
    { slug: "al-olaya", ar: "حي العليا وكافد", en: "Al Olaya & KAFD" },
    { slug: "al-hamra", ar: "كمباوندات حي الحمراء", en: "Al Hamra Movers" },
    { slug: "qurtubah", ar: "كمباوندات حي قرطبة", en: "Qurtubah Movers" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Services", ar: "الخدمات" }, href: "/services" },
              { name: { en: "Compound & Expat Relocation", ar: "نقل عفش للكمباوندات والأجانب" } },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Languages className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "خدمة متخصصة للكمباوندات والأجانب • مشرفون بالعربية والإنجليزية"
                    : "Bilingual EN/AR Supervisors • DQ, KAFD & North Riyadh Compounds"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    نقل عفش للكمباوندات والأجانب بالرياض –{" "}
                    <span className="text-[#F5A623]">تصاريح دخول فورية وتغليف فندقي</span>
                  </>
                ) : (
                  <>
                    Compound &amp; Expat Relocation in Riyadh —{" "}
                    <span className="text-[#F5A623]">Gate-Pass Ready, White-Glove Movers</span>
                  </>
                )}
              </h1>

              <p className="cm-summary text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isAr
                  ? "نوفر خدمة نقل عفش للكمباوندات والأجانب في الرياض وفق اشتراطات إدارات المجمعات السكنية والحي الدبلوماسي: تجهيز تصاريح الدخول بالهويات ولوحات الشاحنات، الالتزام بمواعيد أيام الأسبوع، حماية المصاعد والمداخل للحفاظ على مبلغ التأمين، وفك وتركيب أثاث ايكيا والأثاث الأوروبي بإشراف ثنائي اللغة."
                  : "Relocating between compounds in North Riyadh, KAFD, or the Diplomatic Quarter requires strict security coordination. We handle pre-cleared gate permits, weekday moving windows, elevator & wall protection to safeguard your security deposit, and English-speaking supervisors for seamless IKEA & European furniture setup."}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg transition-all"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? `اتصل للحجز والتصريح: ${phoneFormatted}` : `Call English Desk: ${phoneFormatted}`}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr
                      ? "السلام عليكم، أرغب في نقل عفش داخل كمباوند بالرياض."
                      : "Hello, I need a compound / expat moving quote in Riyadh."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "تواصل عبر واتساب (عربي / EN)" : "WhatsApp Video Quote (EN/AR)"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[290px] sm:h-[360px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/compound-moving-riyadh.webp"
                  alt={
                    isAr
                      ? "فريق نقل عفش للكمباوندات والأجانب بالرياض مع تغليف احترافي"
                      : "English-speaking compound and expat relocation crew in Riyadh"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001D33]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 bg-[#001D33]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">
                    {isAr ? "حماية 100% لتأمين الكمباوند" : "100% Compound Deposit Safe"}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F5A623] text-[#002B49] font-black">
                    {isAr ? "من 450 ريال" : "From 450 SAR"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Key Figures Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              {
                val: isAr ? "24 ساعة مسبقاً" : "24h Pre-Cleared",
                lbl: isAr ? "تجهيز تصاريح دخول الكمباوند" : "IDs & Truck Plates Gate Passes",
              },
              {
                val: isAr ? "عربي / EN" : "EN / AR Lead",
                lbl: isAr ? "مشرف ميداني ثنائي اللغة" : "English-Speaking On-Site Supervisor",
              },
              {
                val: isAr ? "الأحد – الخميس" : "Sun–Thu Slots",
                lbl: isAr ? "الالتزام الكامل بساعات المجمعات" : "Strict Compound Hour Compliance",
              },
              {
                val: isAr ? "5 طبقات حماية" : "White-Glove",
                lbl: isAr ? "تغليف للمجالس والمصاعد والرخام" : "Elevator, Wall & Furniture Protection",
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
        {/* 2. Compound Gate-Pass & Security Clearance Workflow */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "كيف نُدير تصاريح دخول الكمباوندات وإجراءات الأمن بالرياض؟"
                : "How Our Riyadh Compound Gate-Pass & Security Protocol Works"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "أغلب الكمباوندات في شمال الرياض والحي الدبلوماسي تمنع دخول الشاحنات بدون تصريح مسبق. نتولى هذا التنسيق بالكامل:"
                : "Most gated compounds in North Riyadh, KAFD, and the Diplomatic Quarter deny unannounced trucks. We clear every hurdle ahead of time:"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                icon: FileCheck2,
                title: isAr ? "إرسال بيانات الهويات واللوحات" : "Crew IDs & Truck Plates",
                desc: isAr
                  ? "نرسل لك ملفاً جاهزاً بأسماء العمال وإقاماتهم ولوحة سيارة الدينا لتسليمه لإدارة الكمباوند."
                  : "We send driver Iqamas, crew roster, and Dyna license plates 24–48h early for gate approval.",
              },
              {
                step: "02",
                icon: Clock,
                title: isAr ? "جدولة أيام الأسبوع المسموحة" : "Weekday Permit Windows",
                desc: isAr
                  ? "نلتزم بمواعيد النقل الرسمية (الأحد إلى الخميس 8 ص – 4:30 م) وتجنب أوقات الراحة والجمعة."
                  : "Scheduled strictly within Sun–Thu compound hours (8 AM–4:30 PM), avoiding Friday restrictions.",
              },
              {
                step: "03",
                icon: ShieldCheck,
                title: isAr ? "حماية المصاعد والمداخل" : "Lobby & Elevator Padding",
                desc: isAr
                  ? "نغطي المصاعد وزوايا الجدران والرخام بلباد حماية لضمان عدم خصم أي ريال من مبلغ التأمين."
                  : "Protective pads across elevators and marble hallways ensure zero damage to common property.",
              },
              {
                step: "04",
                icon: Package,
                title: isAr ? "ترتيب الغرف وإزالة الكراتين" : "Unpacking & Box Removal",
                desc: isAr
                  ? "تركيب غرف النوم وايكيا والستائر مع توزيع الكراتين المرقمة حسب الغرفة لتسكن في نفس اليوم."
                  : "Labeled boxes placed room-by-room, wardrobes laser-leveled, and used cartons cleared away.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-[#F5A623]/70">{item.step}</span>
                </div>
                <h3 className="text-base font-black text-slate-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 2027 Compound Moving Rates Matrix */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "أسعار نقل عفش الكمباوندات والأجانب بالرياض 2027"
                : "2027 Compound & Expat Relocation Rates in Riyadh"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "باقات ثابتة وواضحة تشمل المشرف ثنائي اللغة، التغليف بـ 5 طبقات، ونجار الفك والتركيب:"
                : "All-inclusive fixed SAR packages with bilingual supervisor, 5-layer packing, and certified carpentry:"}
            </p>
          </div>

          {/* Mobile Compound Package Cards */}
          <div className="md:hidden space-y-3">
            {pricingMatrix.map((row, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">{row.unit}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.rate}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs">
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">{isAr ? "الشاحنة" : "Truck"}</span>
                    <span className="font-semibold text-slate-800">{row.fleet}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-slate-500">{isAr ? "المدة" : "Est. Time"}</span>
                    <span className="font-semibold text-slate-800">{row.time}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[11px] font-bold text-slate-500">{isAr ? "الطاقم والإشراف" : "Crew & Supervision"}</span>
                    <span className="font-semibold text-slate-800">{row.crew}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "نوع الوحدة السكنية" : "Compound Residence"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "الشاحنة المخصصة" : "Assigned Truck"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "الطاقم والإشراف" : "Crew & Supervision"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "المدة" : "Est. Time"}
                  </th>
                  <th className="py-3.5 px-4 text-start font-black">
                    {isAr ? "السعر (2027)" : "2027 Rate (SAR)"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pricingMatrix.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.unit}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.fleet}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.crew}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.time}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Major Riyadh Expat Compounds & Corridors Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "تغطية أبرز مناطق الكمباوندات في الرياض"
                : "Major Riyadh Compound Corridors & Security Rules"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "خبرة ميدانية في أنظمة الدخول والتحميل داخل أشهر مجمعات الرياض السكنية:"
                : "Hands-on operational familiarity with gate clearance and loading bays across Riyadh's top expat hubs:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {compoundCorridors.map((c, idx) => (
              <Link
                key={idx}
                href={localePath(c.link)}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#F5A623] transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-black text-[#002B49] group-hover:text-[#F5A623] transition-colors flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#F5A623]" />
                    <span>{c.zone}</span>
                  </h3>
                  <ArrowIcon className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs font-bold text-emerald-700">{c.rule}</p>
                <p className="text-xs sm:text-sm text-slate-600">{c.focus}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 4B. Expat Appliance & White-Glove Unpacking Standards */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-[240px] sm:h-[290px] rounded-2xl overflow-hidden border border-slate-200">
            <Image
              src="/images/compound-unpacking.webp"
              alt={
                isAr
                  ? "شركة نقل اثاث للكمباوندات والحي الدبلوماسي بالرياض مع التغليف والترتيب"
                  : "White-glove packing and unpacking service for Riyadh expat compounds"
              }
              fill
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "نقل الأجهزة المنزلية (220 فولت) وخدمة الترتيب الشامل للمقيمين"
                : "Expat Appliance Care, Plumbing & White-Glove Unpacking"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? "في انتقالات المقيمين والبعثات الدبلوماسية بالحي الدبلوماسي وكافد، نهتم بفصل وتوصيل الغسالات وغسالات الصحون بأمان، تثبيت الشاشات والستائر على الجدران الخرسانية بميزان الليزر، وتفريغ كراتين الملابس والمطبخ ليكون المنزل جاهزاً للسكن من اليوم الأول."
                : "For corporate, embassy, and family relocations across DQ and KAFD, our crew safely disconnects and reconnects washers/dishwashers, checks 220V/60Hz appliance placement, laser-mounts TVs and curtain tracks into concrete walls, and unpacks wardrobe boxes."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-bold text-[#002B49]">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                {isAr ? "فصل وتوصيل الغسالات والمجففات بأمان" : "Washer, Dryer & Dishwasher Plumbing Prep"}
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                {isAr ? "تفريغ الكراتين وإزالة مخلفات التغليف" : "Same-Day Unpacking & Carton Removal"}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Packing Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "White-Glove Compound Packing",
            ar: "تغليف احترافي لمقتنيات الكمباوندات",
          }}
          titleText={{
            en: "See How Our Crew Packs Expat Homes & Compound Villas in Riyadh",
            ar: "شاهد فريقنا أثناء تغليف أثاث شقق وفلل الكمباوندات بالرياض",
          }}
          subtitleText={{
            en: "Real on-site wrapping of sofas, European furniture, and fragile household items before closed Dyna loading.",
            ar: "لقطات حقيقية لتغليف الكنب والأثاث الأوروبي والمقتنيات الحساسة بالفقاعات والاسترتش قبل التحميل.",
          }}
        />

        {/* 6. Real Case Study (DQ -> Al Malqa Compound) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1.5 border-b border-slate-100 pb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#002B49] border border-blue-200 text-xs font-black">
              <Lock className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>
                {isAr
                  ? "تجربة نقل حقيقية: الحي الدبلوماسي ← كمباوند الملقا"
                  : "Real Expat Move: Diplomatic Quarter → Al Malqa Compound"}
              </span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "نقل فيلا كمباوند 4 غرف مع تصريح أمني مسبق خلال 7.5 ساعات"
                : "4-Bedroom Expat Compound Relocation Completed in 7.5 Hours"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {caseStudySteps.map((st, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#002B49] text-[#F5A623] text-xs font-black">
                  {st.time}
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Internal Linking: Popular Compound Districts + Related Pages */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "أحياء الكمباوندات والمقيمين الأكثر تغطية في الرياض"
                : "Riyadh Compound Districts & Related Guides"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {popularDistricts.map((d) => (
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
            <Link
              href={localePath("/villa-moving-riyadh")}
              className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs sm:text-sm font-black hover:bg-[#001D33]"
            >
              {isAr ? "نقل عفش فلل بالرياض" : "Villa Moving in Riyadh"}
            </Link>
            <Link
              href={localePath("/house-shifting-riyadh")}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black hover:border-[#F5A623]"
            >
              {isAr ? "نقل عفش منازل بالرياض" : "House Shifting Riyadh"}
            </Link>
            <Link
              href={localePath("/storage-riyadh")}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black hover:border-[#F5A623]"
            >
              {isAr ? "تخزين اثاث بالرياض" : "Climate-Safe Storage"}
            </Link>
            <Link
              href={localePath("/prices")}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black hover:border-[#F5A623]"
            >
              {isAr ? "جدول الأسعار 2027" : "2027 Pricing Guide"}
            </Link>
          </div>
        </section>

        {/* 8. FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "الأسئلة الشائعة حول نقل عفش الكمباوندات والأجانب بالرياض"
              : "Compound & Expat Moving in Riyadh — FAQs"}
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

        {/* 9. Bottom CTA */}
        <section className="bg-gradient-to-r from-[#002B49] to-[#001A2E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {isAr
              ? "تنتقل داخل كمباوند في الرياض؟ نجهز تصريحك اليوم"
              : "Moving Into or Out of a Riyadh Compound?"}
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? "أرسل اسم الكمباوند ومقطعاً سريعاً للأثاث عبر واتساب لنرسل لك التسعيرة وملف تصريح الدخول فوراً."
              : "Message us your compound name and a quick WhatsApp video for a fixed quote plus pre-cleared driver IDs & truck plates."}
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
                  ? "أرغب في حجز نقل عفش داخل كمباوند بالرياض"
                  : "I need compound relocation service in Riyadh"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "تواصل عبر واتساب" : "WhatsApp English Desk"}</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
