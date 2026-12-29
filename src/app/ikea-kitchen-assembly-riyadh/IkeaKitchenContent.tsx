"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Wrench,
  CheckCircle2,
  Ruler,
  ShieldCheck,
  Clock,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Layers,
  Sparkles,
  Hammer,
  Package,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";
import { IKEA_KITCHEN_FAQS_AR, IKEA_KITCHEN_FAQS_EN } from "@/data/ikeaKitchenData";

export const IkeaKitchenContent: React.FC = () => {
  const { lang, dir, localePath } = useLanguage();
  const isAr = lang === "ar";
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const faqs = isAr ? IKEA_KITCHEN_FAQS_AR : IKEA_KITCHEN_FAQS_EN;

  const pricingTable = isAr
    ? [
        {
          service: "تركيب مطبخ ايكيا جديد (METOD / ENHET)",
          scope: "تعليق السكة بالليزر + تجميع الدواليب + وزن المفصلات",
          duration: "4 – 7 ساعات",
          price: "180 – 280 ريال / متر",
        },
        {
          service: "فك ونقل وإعادة تركيب مطبخ ايكيا أو ألومنيوم",
          scope: "فك كامل + تغليف الرخام والواجهات + تركيب وضبط بالموقع الجديد",
          duration: "5 – 8 ساعات",
          price: "550 – 1,350 ريال",
        },
        {
          service: "قص وتعديل الرخام وتفتيح الحوض والفرن",
          scope: "قص رخام/جرانيت/كوريان + تفتيح مجلى وموقد + عزل سيليكون",
          duration: "1.5 – 3 ساعات",
          price: "250 – 550 ريال",
        },
        {
          service: "فك وتركيب دولاب ايكيا باكس (PAX) 2–4 أبواب",
          scope: "فك وتغليف الأبواب السحاب والمرايا + إعادة الوزن",
          duration: "1.5 – 3 ساعات",
          price: "180 – 380 ريال",
        },
        {
          service: "تجميع أو نقل سرير ايكيا (هيدروليك / Malm / أطفال)",
          scope: "فك وتركيب الميكانيزم الهيدروليك وترقيم المسامير",
          duration: "1 – 2 ساعة",
          price: "120 – 220 ريال",
        },
        {
          service: "تركيب ستائر ايكيا والشاشات والرفوف الجدارية",
          scope: "تثبيت دريل هيلتي بخوابير فيشر للخرسانة + ميزان ليزر",
          duration: "1 – 2 ساعة",
          price: "100 – 250 ريال",
        },
      ]
    : [
        {
          service: "New IKEA Kitchen Assembly (METOD / ENHET)",
          scope: "Laser suspension rail + cabinet build + soft-close hinge tuning",
          duration: "4 – 7 hrs",
          price: "180 – 280 SAR / meter",
        },
        {
          service: "Full Kitchen Dismantle, Move & Reinstall",
          scope: "Labeled dismantling + marble wrapping + laser re-leveling",
          duration: "5 – 8 hrs",
          price: "550 – 1,350 SAR",
        },
        {
          service: "Marble / Quartz Countertop Cut & Sink/Hob Cutout",
          scope: "On-site trimming + sink/hob cutout + waterproof silicone seal",
          duration: "1.5 – 3 hrs",
          price: "250 – 550 SAR",
        },
        {
          service: "IKEA PAX Wardrobe (2–4 Sliding/Hinged Doors)",
          scope: "Mirror/track dismantling, protective wrap & re-leveling",
          duration: "1.5 – 3 hrs",
          price: "180 – 380 SAR",
        },
        {
          service: "IKEA Bed / Hydraulic Storage Bed Assembly",
          scope: "Hydraulic piston care + numbered hardware pouches",
          duration: "1 – 2 hrs",
          price: "120 – 220 SAR",
        },
        {
          service: "IKEA Curtain Tracks, Floating Shelves & TV Mount",
          scope: "Concrete hammer-drilling with German Fischer anchors",
          duration: "1 – 2 hrs",
          price: "100 – 250 SAR",
        },
      ];

  const kitchenSystems = isAr
    ? [
        {
          type: "مطابخ ايكيا (METOD / ENHET)",
          anchors: "سكة تعليق حديدية + خوابير فيشر للخرسانة",
          precision: "وزن ليزر لكل خزانة ومفصلات إغلاق هادئ (Soft-Close)",
          moveReady: "قابلة للفك والتعديل وإضافة وحدات جديدة بسهولة",
        },
        {
          type: "مطابخ الألومنيوم والكلادينج السعودية",
          anchors: "زوايا حديدية + براغي خرسانة عالية التحمل",
          precision: "تغيير اتجاه الأبواب وتعديل الجلسات وتسكير الفراغات",
          moveReady: "تتحمل النقل والقص والتعديل بين الشقق والفلل",
        },
        {
          type: "المطابخ الإيطالية والخشب الحديث",
          anchors: "تثبيت مزدوج + حماية زوايا الأكريليك والـ MDF",
          precision: "حماية كاملة للواجهات اللامعة من الخدش أثناء الفك",
          moveReady: "تُنقل مغلفة باللباد والفقاعات مع نجار متخصص",
        },
        {
          type: "غرف ايكيا باكس (PAX) و Hemnes و Besta",
          anchors: "ربط الأمان الجداري + توازن الأبواب السحاب",
          precision: "ترقيم الألواح الخلفية والمفصلات لمنع ارتخاء الخشب المضغوط",
          moveReady: "فك وتركيب احترافي يحافظ على متانة الخشب المضغوط",
        },
      ]
    : [
        {
          type: "IKEA Kitchens (METOD / ENHET)",
          anchors: "Steel suspension rail + Fischer concrete anchors",
          precision: "Laser leveling per cabinet + soft-close hinge calibration",
          moveReady: "Fully modular for layout resizing in new Riyadh homes",
        },
        {
          type: "Saudi Aluminum & Cladding Kitchens",
          anchors: "Heavy steel brackets + masonry anchor bolts",
          precision: "Door swing reversal, corner fillers & frame realignment",
          moveReady: "Highly durable for dismantling, cutting & re-fitting",
        },
        {
          type: "Italian & High-Gloss Lacquer Kitchens",
          anchors: "Dual wall brackets + scratch-free acrylic panel pads",
          precision: "Foam-wrapped gloss doors & concealed drawer runners",
          moveReady: "Transferred wrapped in felt & bubble film by joiners",
        },
        {
          type: "IKEA PAX, Besta & Hemnes Systems",
          anchors: "Anti-tip wall straps + sliding track alignment",
          precision: "Back-panel & cam-lock indexing prevents particleboard play",
          moveReady: "Preserves cam-lock tightness across multiple moves",
        },
      ];

  const caseStudySteps = isAr
    ? [
        { time: "09:00 ص", desc: "قياس جدران المطبخ الجديد في حي الملقا ومقارنتها بمطبخ ايكيا METOD (6.5 متر) في حي النرجس." },
        { time: "09:30 ص", desc: "فك الدواليب السفلية والعلوية وتغليف ألواح الرخام + 3 دواليب ايكيا باكس (PAX)." },
        { time: "11:45 ص", desc: "شحن وحدات المطبخ والرخام عمودياً داخل دينا 4.5م مقفلة ومبطنة إلى حي الملقا." },
        { time: "01:00 م", desc: "تثبيت سكة التعليق بميزان الليزر وخوابير فيشر، وقص 22 سم من الرخام ليتطابق مع الجدار الجديد." },
        { time: "03:00 م", desc: "تركيب الحوض، الشفاط، وضبط جميع المفصلات والأدراج وتسليم المطبخ جاهزاً خلال 6 ساعات." },
      ]
    : [
        { time: "09:00 AM", desc: "Measured new kitchen walls in Al Malqa against the 6.5m IKEA METOD layout in Al Narjis." },
        { time: "09:30 AM", desc: "Dismantled wall/base cabinets, wrapped marble slabs & packed 3 IKEA PAX wardrobes." },
        { time: "11:45 AM", desc: "Transported cabinets & upright marble inside a padded 4.5m closed Dyna to Al Malqa." },
        { time: "01:00 PM", desc: "Laser-mounted METOD rail with Fischer concrete anchors; trimmed 22cm off countertop to fit." },
        { time: "03:00 PM", desc: "Sealed sink & hob cutouts, tuned all soft-close hinges, and handed over in 6 hours." },
      ];

  const targetDistricts = [
    { slug: "al-malqa", ar: "نجار ايكيا حي الملقا", en: "Al Malqa IKEA Assembly" },
    { slug: "hittin", ar: "تركيب مطابخ حي حطين", en: "Hittin Kitchen Joiner" },
    { slug: "al-yasmin", ar: "تركيب مطابخ حي الياسمين", en: "Al Yasmin IKEA Crew" },
    { slug: "al-narjis", ar: "نجار ايكيا حي النرجس", en: "Al Narjis IKEA Joiner" },
    { slug: "al-sahafa", ar: "تركيب مطابخ حي الصحافة", en: "Al Sahafa Assembly" },
    { slug: "al-olaya", ar: "نجار ايكيا حي العليا", en: "Al Olaya IKEA Movers" },
    { slug: "al-rawdah", ar: "تركيب مطابخ حي الروضة", en: "Al Rawdah Carpentry" },
    { slug: "qurtubah", ar: "نجار ايكيا حي قرطبة", en: "Qurtubah IKEA Joiner" },
    { slug: "al-hamra", ar: "تركيب مطابخ حي الحمراء", en: "Al Hamra Kitchens" },
    { slug: "dhahiat-laban", ar: "فك وتركيب ظهرة لبن", en: "Dhahiat Laban Crew" },
    { slug: "al-suwaidi", ar: "نجار مطابخ حي السويدي", en: "Al Suwaidi Joiner" },
    { slug: "al-aziziyah", ar: "تركيب مطابخ العزيزية", en: "Al Aziziyah Carpentry" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#002B49] via-[#001D33] to-[#002B49] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Breadcrumb
            items={[
              { name: { en: "Services", ar: "الخدمات" }, href: "/services" },
              {
                name: {
                  en: "IKEA & Kitchen Disassembly & Assembly",
                  ar: "فك وتركيب مطابخ وايكيا بالرياض",
                },
              },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-black">
                <Wrench className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "معلم تركيب مطابخ ونجار ايكيا معتمد بالرياض • خدمة نفس اليوم"
                    : "Certified IKEA & Kitchen Joiners in Riyadh • Same-Day Service"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
                {isAr ? (
                  <>
                    فك وتركيب مطابخ وايكيا بالرياض –{" "}
                    <span className="text-[#F5A623]">تعديل المقاسات، قص الرخام وتركيب PAX</span>
                  </>
                ) : (
                  <>
                    IKEA &amp; Kitchen Disassembly and Assembly in Riyadh —{" "}
                    <span className="text-[#F5A623]">Laser-Leveled METOD, PAX &amp; Marble Cutting</span>
                  </>
                )}
              </h1>

              <p className="ika-summary text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {isAr
                  ? "نوفر معلم تركيب مطابخ ايكيا ونجار ايكيا بالرياض لفك ونقل وتعديل وتركيب مطابخ ايكيا (METOD و ENHET) والمطابخ الألومنيوم والخشب، مع قص الرخام وتفتيح الحوض والفرن، وفك وتركيب دواليب ايكيا باكس (PAX) وغرف النوم والستائر بميزان الليزر وخوابير فيشر للخرسانة."
                  : "Hire specialist IKEA and kitchen joiners in Riyadh for new flat-pack assembly or full kitchen dismantling, relocation, and resizing. We handle IKEA METOD & ENHET rails, aluminum/wood kitchens, marble/quartz countertop cutting, sink cutouts, and IKEA PAX sliding wardrobes with German Fischer concrete anchors."}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:+${phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black text-sm shadow-lg transition-all"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 fill-[#002B49]" />
                  <span>{isAr ? `اطلب معلم تركيب الآن: ${phoneFormatted}` : `Book IKEA Joiner: ${phoneFormatted}`}</span>
                </a>
                <a
                  href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                    isAr
                      ? "السلام عليكم، أحتاج نجار فك وتركيب مطابخ أو أثاث ايكيا بالرياض."
                      : "Hello, I need IKEA kitchen or wardrobe assembly in Riyadh."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black text-sm shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{isAr ? "أرسل صورة المطبخ أو الكراتين" : "Send Kitchen Photo on WhatsApp"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[290px] sm:h-[360px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl">
                <Image
                  src="/images/ikea-kitchen-assembly-riyadh.webp"
                  alt={
                    isAr
                      ? "فك وتركيب مطابخ ايكيا وغرف النوم بالرياض"
                      : "IKEA kitchen and wardrobe disassembly and assembly in Riyadh"
                  }
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001D33]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-4 end-4 bg-[#001D33]/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">
                    {isAr ? "وزن بالليزر + قص الرخام بالموقع" : "Laser Level + On-Site Marble Cut"}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F5A623] text-[#002B49] font-black">
                    {isAr ? "من 150 ريال" : "From 150 SAR"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Key Figures Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              {
                val: isAr ? "180+ ريال/متر" : "180+ SAR/m",
                lbl: isAr ? "أسعار تركيب مطابخ ايكيا 2027" : "2027 IKEA Kitchen Install Rate",
              },
              {
                val: isAr ? "ميزان ليزر" : "Laser-Leveled",
                lbl: isAr ? "ضبط استقامة الدواليب والمفصلات" : "Precision Rail & Hinge Tuning",
              },
              {
                val: isAr ? "خوابير فيشر" : "Fischer Anchors",
                lbl: isAr ? "تثبيت آمن بجدران الرياض الخرسانية" : "Heavy Concrete Wall Anchoring",
              },
              {
                val: isAr ? "نفس اليوم" : "Same-Day",
                lbl: isAr ? "وصول خلال 30–45 دقيقة بالرياض" : "Rapid Dispatch Across Riyadh",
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
        {/* 2. 2027 Pricing Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "أسعار فك وتركيب مطابخ ايكيا والأثاث بالرياض 2027"
                : "2027 IKEA & Kitchen Assembly Price Guide in Riyadh (SAR)"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isAr
                ? "أسعار واضحة ومنافسة سواء كنت تشتري مطبخاً جديداً من ايكيا الرياض أو تنقل مطبخك إلى منزل آخر:"
                : "Transparent rates whether assembling brand-new IKEA Riyadh flat-packs or relocating an existing kitchen:"}
            </p>
          </div>

          {/* Mobile IKEA Rate Cards */}
          <div className="md:hidden space-y-3">
            {pricingTable.map((row, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">{row.service}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black">
                    {row.price}
                  </span>
                </div>
                <p className="text-xs text-slate-700">{row.scope}</p>
                <p className="text-[11px] font-bold text-slate-500 pt-1 border-t border-slate-200">
                  {isAr ? "المدة التقريبية: " : "Est. Time: "}{row.duration}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "الخدمة" : "Service"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "ما تشمله الخدمة" : "Included Scope"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "المدة التقريبية" : "Est. Time"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "السعر (2027)" : "2027 Rate"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pricingTable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{row.service}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.scope}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.duration}</td>
                    <td className="py-3.5 px-4 font-black text-emerald-700">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Why Specialist IKEA & Kitchen Joiners Matter (6 Cards) */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "لماذا تحتاج معلم مطابخ ونجار ايكيا متخصصاً وليس عاملاً عادياً؟"
                : "6 Technical Standards Our Riyadh IKEA & Kitchen Carpenters Follow"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Hammer,
                title: isAr ? "التثبيت بخوابير فيشر للخرسانة" : "Concrete Hammer-Drilling & Anchors",
                desc: isAr
                  ? "جدران الرياض خرسانية وبلك؛ نستخدم دريل هيلتي وخوابير فيشر تتحمل وزن الدواليب العلوية للأواني بأمان."
                  : "Riyadh villas use concrete and hollow-block walls; we anchor rails with heavy Fischer bolts.",
              },
              {
                icon: Ruler,
                title: isAr ? "قص الرخام وتعديل مقاسات المطبخ" : "Countertop Cutting & Re-Sizing",
                desc: isAr
                  ? "عند نقل المطبخ لشقة جديدة نقوم بقص الرخام وتعديل الزوايا وتفتيح مكان الحوض والفرن بدقة."
                  : "We trim marble/quartz slabs on-site and cut exact openings for sinks, hobs, and hoods.",
              },
              {
                icon: Sparkles,
                title: isAr ? "ضبط المفصلات والليزر (Soft-Close)" : "Laser Leveling & Hinge Calibration",
                desc: isAr
                  ? "وزن جميع الأبواب والأدراج بالليزر لتغلق بسلاسة دون احتكاك أو فراغات غير متساوية."
                  : "Every cabinet door and drawer runner is calibrated for crisp gaps and smooth soft-closing.",
              },
              {
                icon: Package,
                title: isAr ? "ترقيم مسامير ايكيا وميكانيزم PAX" : "IKEA Cam-Lock & PAX Indexing",
                desc: isAr
                  ? "نحفظ مسامير الربط والألواح الخلفية في أكياس مرقمة لكل دولاب للحفاظ على متانة الخشب المضغوط."
                  : "Screws, cam-locks, and PAX sliding tracks are bagged per frame so particleboard stays rigid.",
              },
              {
                icon: Layers,
                title: isAr ? "تغليف ألواح الرخام والزجاج عمودياً" : "Upright Marble & Glass Transport",
                desc: isAr
                  ? "تُنقل ألواح الرخام وأبواب المرايا مغلفة بالفوم والفقاعات ومربوطة عمودياً داخل الدينا لمنع الكسر."
                  : "Marble tops and PAX mirror doors travel strapped upright with foam edge guards.",
              },
              {
                icon: ShieldCheck,
                title: isAr ? "تركيب الستائر والشاشات والشفاطات" : "Curtains, Hoods & Wall TV Mounting",
                desc: isAr
                  ? "تثبيت قضبان الستائر المخفية والرول، الشفاطات، والشاشات ضمن نفس الزيارة بتكلفة موحدة."
                  : "Bundle blackout curtain tracks, cooker hoods, and wall-mounted TVs in one visit.",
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

        {/* 4. Kitchen & IKEA Systems Comparison Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "أنواع المطابخ وأنظمة ايكيا التي نتعامل معها في الرياض"
              : "Kitchen & IKEA Systems We Dismantle, Move & Assemble"}
          </h2>

          {/* Mobile Kitchen Systems Cards */}
          <div className="md:hidden space-y-3">
            {kitchenSystems.map((r, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <h3 className="text-sm font-black text-[#002B49]">{r.type}</h3>
                <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-700 pt-2 border-t border-slate-200">
                  <p><strong className="text-slate-900">{isAr ? "التثبيت: " : "Anchoring: "}</strong>{r.anchors}</p>
                  <p><strong className="text-slate-900">{isAr ? "الدقة: " : "Precision: "}</strong>{r.precision}</p>
                  <p><strong className="text-slate-900">{isAr ? "النقل: " : "Relocation: "}</strong>{r.moveReady}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#002B49] text-white">
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "النوع / النظام" : "System / Type"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "أسلوب التثبيت" : "Wall Anchoring"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "معيار الدقة" : "Precision Standard"}</th>
                  <th className="py-3.5 px-4 text-start font-black">{isAr ? "مرونة النقل والتعديل" : "Relocation Flexibility"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {kitchenSystems.map((r, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-[#002B49]">{r.type}</td>
                    <td className="py-3.5 px-4 text-slate-700">{r.anchors}</td>
                    <td className="py-3.5 px-4 text-slate-700">{r.precision}</td>
                    <td className="py-3.5 px-4 text-slate-600">{r.moveReady}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Packing & Carpentry Videos Section */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "IKEA & Furniture Wrapping",
            ar: "تغليف وحماية أثاث ايكيا والمطابخ",
          }}
          titleText={{
            en: "Watch How We Wrap Bedrooms, PAX Wardrobes & Kitchens Before Moving",
            ar: "شاهد فريقنا أثناء تغليف غرف النوم وايكيا والمطابخ قبل النقل بالرياض",
          }}
          subtitleText={{
            en: "Every cabinet door, mirror panel, and drawer frame is wrapped in bubble wrap and stretch film before loading.",
            ar: "نغلف أبواب الدواليب والمرايا وواجهات المطابخ بالفقاعات والاسترتش لحمايتها من أي خدش أثناء النقل.",
          }}
        />

        {/* 6. Real Case Study + 2nd WebP Image */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative h-[240px] sm:h-[290px] rounded-2xl overflow-hidden border border-slate-200">
              <Image
                src="/images/ikea-carpentry-tools.webp"
                alt={
                  isAr
                    ? "فريق نجاري فك وتركيب مطابخ ايكيا وغرف النوم بالرياض"
                    : "Riyadh IKEA kitchen and PAX wardrobe carpentry team"
                }
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "نموذج عمل حقيقي: حي النرجس ← حي الملقا (6 ساعات)"
                    : "Real Riyadh Job: Al Narjis → Al Malqa Completed in 6 Hours"}
                </span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
                {isAr
                  ? "فك ونقل وتعديل مطبخ ايكيا METOD (6.5م) مع 3 دواليب باكس"
                  : "6.5m IKEA METOD Kitchen + 3 PAX Wardrobes Relocated & Resized"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {caseStudySteps.map((s, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="inline-block px-2 py-0.5 rounded bg-[#002B49] text-[#F5A623] text-[11px] font-black">
                      {s.time}
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. District Coverage & Internal Links */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {isAr
                ? "نجار ايكيا ومعلم تركيب مطابخ في جميع أحياء الرياض"
                : "Same-Day IKEA & Kitchen Assembly Across Riyadh Districts"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {targetDistricts.map((d) => (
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
              href={localePath("/services/furniture-assembly")}
              className="px-4 py-2.5 rounded-xl bg-[#002B49] text-white text-xs sm:text-sm font-black"
            >
              {isAr ? "نجار فك وتركيب أثاث بالرياض" : "Furniture Assembly Service"}
            </Link>
            <Link
              href={localePath("/villa-moving-riyadh")}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black hover:border-[#F5A623]"
            >
              {isAr ? "نقل عفش فلل بالرياض" : "Villa Moving Riyadh"}
            </Link>
            <Link
              href={localePath("/compound-moving-riyadh")}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black hover:border-[#F5A623]"
            >
              {isAr ? "نقل عفش للكمباوندات" : "Compound & Expat Moving"}
            </Link>
            <Link
              href={localePath("/prices")}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B49] text-xs sm:text-sm font-black hover:border-[#F5A623]"
            >
              {isAr ? "جدول الأسعار الكامل 2027" : "Full 2027 Price Guide"}
            </Link>
          </div>
        </section>

        {/* 8. FAQs */}
        <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
            {isAr
              ? "الأسئلة الشائعة حول فك وتركيب مطابخ ايكيا بالرياض"
              : "IKEA & Kitchen Disassembly & Assembly in Riyadh — FAQs"}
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
              ? "تحتاج معلم تركيب مطابخ أو نجار ايكيا بالرياض اليوم؟"
              : "Need a Certified IKEA or Kitchen Joiner in Riyadh Today?"}
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base">
            {isAr
              ? "أرسل صورة المطبخ أو كراتين ايكيا عبر واتساب واحصل على تسعيرة فورية وموعد تركيب في نفس اليوم."
              : "Send a photo of your kitchen or flat-pack boxes on WhatsApp for an instant fixed quote and same-day assembly."}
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
                  ? "أرغب في حجز نجار فك وتركيب مطابخ أو أثاث ايكيا بالرياض"
                  : "I need IKEA kitchen or wardrobe assembly in Riyadh"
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
