"use client";

import React from "react";
import Image from "next/image";
import {
  Calendar,
  Wrench,
  Truck,
  CheckCircle2,
  Phone,
  ShieldCheck,
  FileText,
  Clock,
  Sparkles,
  AlertCircle,
  PackageCheck,
  CheckSquare,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageHero } from "@/components/PageHero";
import { PackingVideosSection } from "@/components/PackingVideosSection";
import { useLanguage } from "@/context/LanguageContext";

export const ProcessPageContent: React.FC = () => {
  const { lang } = useLanguage();
  const phoneRaw = "966530328860";
  const phoneFormatted = "0530328860";

  const steps = [
    {
      num: "01",
      icon: Calendar,
      title: {
        en: "Free Assessment & Fixed Quote",
        ar: "المعاينة وتحديد السعر الثابت",
      },
      desc: {
        en: "Contact us via WhatsApp or phone with your current and new addresses, room count, and floor levels. We calculate vehicle capacity and provide an upfront fixed quote with no hidden charges.",
        ar: "تواصل معنا عبر الواتساب أو الاتصال المباشر لتحديد مواقع التحميل والتسليم وحجم الأثاث وعدد الغرف والأدوار، وسنقدم لك تسعيرة شاملة وثابتة دون أي رسوم خفية.",
      },
      checklist: {
        en: ["Instant WhatsApp quotation", "Vehicle & crew sizing", "Scheduled arrival date & time lock"],
        ar: ["عرض سعر فوري عبر الواتساب", "تحديد نوع وحجم سيارات الدينا", "تثبيت موعد وتوقيت الوصول بدقة"],
      },
    },
    {
      num: "02",
      icon: Wrench,
      title: {
        en: "Precision Dismantling & 3-Layer Packing",
        ar: "الفك الهندسي والتغليف متعدد الطبقات",
      },
      desc: {
        en: "Our crew arrives on time. Certified carpenters take apart large bedrooms, kitchens, and majlis seating. Meanwhile, packers wrap every fragile item, mirror, and screen in 3-layer bubble wrap and heavy cartons.",
        ar: "يصل فريقنا في الموعد المحدد تماماً، ويباشر النجارون فك غرف النوم والمطابخ والستائر وترقيم المسامير، بينما يقوم فنيو التغليف بحماية كل قطعة بالبلاستيك الفقاعي والكرتون المقوى.",
      },
      checklist: {
        en: ["Bagged & labeled screw hardware", "Multi-layer bubble wrapping", "Heavy 5-ply cartons for fragile china"],
        ar: ["تجميع وترقيم المسامير لكل غرفة", "تغليف حراري وفقاعي أصلي", "كراتين مقواة مزدوجة للأواني والزجاج"],
      },
    },
    {
      num: "03",
      icon: Truck,
      title: {
        en: "Cushioned Transit in Closed Dyna Trucks",
        ar: "التحميل الهندسي والنقل في شاحنات مقفلة",
      },
      desc: {
        en: "Belongings are loaded methodically inside our insulated, carpet-padded Dyna box trucks. Heavy-duty ratchet tie-down straps prevent shifting over Riyadh's ring roads and highway intersections.",
        ar: "رص الأثاث والصناديق داخل شاحنات دينا مقفلة ومبطنة بعوازل حرارية ومطاط، وتثبيتها بأحزمة شد هيدروليكية لمنع أي حركة أو احتكاك أثناء القيادة في شوارع الرياض.",
      },
      checklist: {
        en: ["Thermal insulation protects from heat", "Carpet-lined interior eliminates scuffs", "Heavy ratchet strap security"],
        ar: ["عزل حراري ضد شمس وحرارة الرياض", "جدران داخلية مبطنة لمنع التجريح", "تثبيت بأحزمة شد قوية"],
      },
    },
    {
      num: "04",
      icon: CheckCircle2,
      title: {
        en: "Unloading, Reassembly & Final Setup",
        ar: "التنزيل وإعادة التركيب والتنظيم النهائي",
      },
      desc: {
        en: "We unload items directly into designated rooms, reassemble all bed frames, wardrobes, and kitchen units, mount curtains and TVs, and remove all empty cartons and packing debris.",
        ar: "تنزيل كل صندوق وقطعة في غرفتها المحددة، وإعادة بناء غرف النوم وضبط المفصلات، وتركيب الستائر والمكيفات، وإزالة كافة مخلفات الكرتون لتسليم المنزل جاهزاً للعيش فوراً.",
      },
      checklist: {
        en: ["Complete furniture reassembly", "TV & curtain laser mounting", "All packing debris hauled away"],
        ar: ["إعادة تركيب كافة الأثاث والمطابخ", "تثبيت الشاشات والستائر بالليزر", "تنظيف المكان وإزالة مخلفات التغليف"],
      },
    },
  ];

  const prepChecklist = [
    {
      title: { en: "Valuables & Legal Documents", ar: "الأوراق الثبوتية والمقتنيات الثمينة" },
      desc: {
        en: "Pack personal passports, family IDs, deeds, cash, and fine jewelry in a dedicated personal overnight bag kept in your private car.",
        ar: "احتفظ بجوازات السفر، بطاقات العائلة، الصكوك، المجوهرات، والمبالغ المالية في حقيبة شخصية خاصة تنقلها بسيارتك الخاصة.",
      },
    },
    {
      title: { en: "Refrigerator & Freezer Defrosting", ar: "تفريغ وإذابة الثلاجة والفريزر" },
      desc: {
        en: "Empty all perishable groceries and unplug refrigeration units 12 to 24 hours prior to moving to allow internal coils to dry completely.",
        ar: "أفرغ الأطعمة وافصل مقبس الثلاجة قبل 12 إلى 24 ساعة من موعد النقل لتجفيف الفريزر من الماء ومنع أي روائح أثناء الانتقال.",
      },
    },
    {
      title: { en: "Washing Machine & Appliance Drainage", ar: "فصل وتصريف مياه الغسالات" },
      desc: {
        en: "Disconnect water inlet and drainage hoses, draining residual water from the drum and pump to prevent interior leaks during transit.",
        ar: "افصل ليات المياه وصرف غسالات الملابس والصحون وتأكد من خلوها من المياه الراكدة لحماية الأثاث المحيط بها في الدينا.",
      },
    },
    {
      title: { en: "First-Night Essentials Box", ar: "صندوق الليلة الأولى الأساسي" },
      desc: {
        en: "Label one box with essential phone chargers, fresh change of clothes, kettle, towels, and basic toiletries so it is opened immediately.",
        ar: "خصص صندوقاً مميزاً يحتوي على شواحن الجوال، ملابس النوم، أدوات النظافة، ومستلزمات القهوة لفتحه مباشرة عند الوصول.",
      },
    },
  ];

  const movingTimeline = [
    {
      time: "08:00 AM",
      title: { en: "Arrival & Room Walkthrough", ar: "وصول الفريق والمعاينة الميدانية" },
      desc: {
        en: "Supervisor coordinates room zoning, carpenters inspect bedroom wardrobes, and floor runners are laid down.",
        ar: "وصول الشاحنة والطاقم، توزيع المهام على النجارين، وفرش ممرات حماية الأرضيات والرخام.",
      },
    },
    {
      time: "08:30 AM – 11:30 AM",
      title: { en: "Dismantling & 3-Layer Packing", ar: "الفك الدقيق والتغليف الاحترافي" },
      desc: {
        en: "Wardrobes, beds, and kitchens dismantled; fragile items, mirrors, and electronics wrapped in thick bubble wrap.",
        ar: "فك غرف النوم والمطابخ، وتغليف التحف والأجهزة والشاشات بالبابلز والكرتون المقوى والسترتش.",
      },
    },
    {
      time: "11:30 AM – 01:00 PM",
      title: { en: "Methodical Closed Dyna Loading", ar: "التحميل الهندسي والتثبيت بالأحزمة" },
      desc: {
        en: "Heaviest boxes and bases loaded first, mattresses and soft sofas protected, and load locked with ratchet straps.",
        ar: "رص الصناديق الثقيلة أولاً، حماية الكنب والفرش، وإحكام شد العفش بأحزمة قوية داخل الصندوق المقفل.",
      },
    },
    {
      time: "01:00 PM – 02:00 PM",
      title: { en: "Secure Highway Transit", ar: "الانطلاق والنقل الآمن عبر المحاور" },
      desc: {
        en: "Enclosed transit across Riyadh highways adhering to steady speeds and avoiding bumpy access roads.",
        ar: "القيادة المتزنة عبر الطرق الدائرية بالرياض وتفادي المطبات للحفاظ على استقرار الأثاث.",
      },
    },
    {
      time: "02:00 PM – 05:00 PM",
      title: { en: "Unloading, Assembly & Handover", ar: "التنزيل، إعادة التركيب، والتسليم" },
      desc: {
        en: "Room-by-room reassembly, leveling of wardrobes, curtain and TV wall mounting, and removal of packing scrap.",
        ar: "تركيب غرف النوم وضبط الأبواب، إعادة تركيب المطابخ والستائر، وإزالة كافة مخلفات الكرتون.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHero
        breadcrumbItems={[
          {
            name: { en: "Our Moving Process", ar: "كيف نعمل" },
          },
        ]}
        badge={{
          en: "Systematic 4-Stage Relocation Protocol",
          ar: "بروتوكول احترافي منظم من 4 مراحل لنقل الأثاث",
        }}
        title={{
          en: "How Our Moving Protocol Works",
          ar: "طريقة عملنا في نقل العفش بالرياض",
        }}
        subtitle={{
          en: "From initial WhatsApp inventory survey to master carpentry assembly and final room setup. Transparent, punctual, and backed by a zero-damage guarantee.",
          ar: "من تقييم العفش المبدئي عبر الواتساب وحتى اكتمال تركيب غرف النوم والمطابخ؛ خطوات واضحة تضمن راحة بالك التامة وسلامة منقولاتك 100%.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        
        {/* 4 Core Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-[#F5A623]">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002B49] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#F5A623]" />
                    </div>
                  </div>

                  <h2 className="text-xl font-black text-[#002B49]">
                    {step.title[lang]}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.desc[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  {step.checklist[lang].map((item, cIdx) => (
                    <div
                      key={cIdx}
                      className="flex items-center gap-2 text-xs font-bold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual In-Action Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full">
            <Image
              src="/images/service-residential.jpg"
              alt={lang === "ar" ? "فريق عمل نقل العفش أثناء تغليف وتحميل الأثاث بالرياض" : "Riyadh moving crew handling and wrapping residential furniture"}
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002B49]/10 text-[#002B49] text-xs font-bold">
                <Truck className="w-4 h-4 text-[#F5A623]" />
                <span>{lang === "ar" ? "دقة في المواعيد وسلامة تامة للمنقولات" : "Punctual Dispatch & Guaranteed Care"}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#002B49]">
                {lang === "ar" ? "فريق عمل مدرب وتجهيزات هندسية متطورة" : "Full-Time Trained Movers & Specialized Moving Equipment"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "لا نعتمد على العمالة اليومية المؤقتة؛ كافة أفراد طاقمنا من النجارين وفنيي التغليف وسائقي الدينا هم موظفون نظاميون متفرغون يخضعون لتدريب مكثف على فك أحدث موديلات غرف النوم والمطابخ وحماية الرخام والأرضيات طوال مسار النقل."
                  : "We operate exclusively with full-time, vetted staff and licensed logistics drivers. Every carpenter and mover is trained in dismantling modern bedroom suites, kitchen cabinetry, and laying protective floor runners so your home remains immaculate."}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5 text-emerald-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {lang === "ar" ? "عقد نقل رسمي وضمان سلامة" : "Written Moving Agreement"}
              </span>
              <span className="flex items-center gap-1.5 text-emerald-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {lang === "ar" ? "أحزمة تثبيت وبطانات صدمات" : "Heavy-Duty Cargo Straps"}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Moving Day Hour-by-Hour Timeline */}
        <PackingVideosSection
          variant="embedded"
          badgeText={{
            en: "Step 2: On-Site Packing Workflow",
            ar: "المرحلة الثانية: التغليف الميداني",
          }}
          titleText={{
            en: "How Our Crew Packs & Wraps Your Home on Moving Day",
            ar: "شاهد خطوات تغليف وتجهيز المنزل يوم الانتقال بالرياض",
          }}
          subtitleText={{
            en: "A closer look at our organized room-by-room wrapping protocol using export-grade cartons, bubble wrap, and stretch film.",
            ar: "نظرة عملية على آلية عمل فريقنا في تغليف الغرف والمقتنيات وترتيب الكراتين وفق جدول يوم النقل.",
          }}
        />

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-12 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#002B49] text-xs font-bold border border-blue-200">
              <Clock className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>{lang === "ar" ? "الجدول الزمني ليوم النقل" : "Moving Day Timeline"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#002B49]">
              {lang === "ar" ? "ماذا تتوقع ساعة بساعة في يوم الانتقال؟" : "Hour-by-Hour Moving Schedule"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {lang === "ar"
                ? "خطة زمنية دقيقة لإنهاء عملية النقل بسلاسة وفي نفس اليوم"
                : "A realistic timeline of how a standard 3-bedroom apartment move unfolds"}
            </p>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {movingTimeline.map((item, tIdx) => (
              <div
                key={tIdx}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-all"
              >
                <div className="w-32 flex-shrink-0">
                  <span className="inline-block px-3 py-1 rounded-xl bg-[#002B49] text-[#F5A623] font-black text-xs">
                    {item.time}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-black text-sm text-[#002B49]">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Pre-Move Preparation Checklist for Homeowners */}
        <div className="bg-[#002B49] text-white rounded-3xl p-6 sm:p-12 shadow-xl border border-blue-900/40 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/40 text-[#F5A623] text-xs font-bold">
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "دليل تجهيز المنزل قبل وصول الفريق" : "Customer Preparation Checklist"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {lang === "ar" ? "نصائح هامة تسهل عليك يوم الانتقال" : "4 Vital Steps to Prepare Your Home"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {lang === "ar"
                ? "إجراءات بسيطة توفر عليك الوقت وتضمن راحة وأمان مقتنياتك الثمينة"
                : "Simple preparation steps that keep your precious assets 100% secure"}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative min-h-[300px] rounded-2xl overflow-hidden border border-slate-700/80 shadow-md">
              <Image
                src="/images/service-packing.jpg"
                alt={lang === "ar" ? "تغليف كرتوني وفقاعي أصلي للأثاث والمقتنيات" : "High-grade bubble wrapping and reinforced carton boxes for furniture protection"}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                <span className="text-white text-xs font-bold leading-relaxed">
                  {lang === "ar" ? "كراتين خماسية الطبقات، رولات فقاعات سميكة، وبطانات لحماية الزجاج والخشب" : "5-ply export cartons, heavy-duty bubble wraps & furniture blankets"}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prepChecklist.map((item, pIdx) => (
                <div
                  key={pIdx}
                  className="p-5 rounded-2xl bg-[#001D33] border border-slate-700/70 space-y-2"
                >
                  <h3 className="font-black text-sm text-[#F5A623] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                    <span>{item.title[lang]}</span>
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-8 sm:p-12 text-[#002B49] shadow-xl text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black">
            {lang === "ar" ? "جاهز للانتقال بسلاسة وبدون أي قلق؟" : "Ready for a Completely Stress-Free Move?"}
          </h2>
          <p className="text-sm font-semibold max-w-xl mx-auto text-[#002B49]/80">
            {lang === "ar"
              ? "تواصل معنا الآن عبر الواتساب أو الاتصال وسنقوم بحجز الموعد وتأمين الشاحنة والطاقم المطلوب في الموعد المحدد."
              : "Contact us now on WhatsApp or direct phone to secure your preferred moving date with full carpentry and packaging."}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أرغب بجدولة موعد لنقل العفش."
                  : "Hello, I would like to schedule a move."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#002B49] hover:bg-[#001D33] text-white font-black text-sm shadow transition-all"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>{lang === "ar" ? "حجز موعد عبر الواتساب" : "Book via WhatsApp"}</span>
            </a>
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#002B49] font-black text-sm shadow transition-all"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{phoneFormatted}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
