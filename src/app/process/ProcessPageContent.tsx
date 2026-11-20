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
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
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

  return (
    <div className="min-h-screen bg-slate-50">
      <Breadcrumb
        items={[
          {
            name: { en: "Our Moving Process", ar: "كيف نعمل" },
          },
        ]}
      />

      <PageHero
        badge={{
          en: "Structured 4-Step Relocation Protocol",
          ar: "خطة عمل منظمة تضمن راحة بالك التامة",
        }}
        title={{
          en: "How Our Riyadh Moving Process Works",
          ar: "كيف تتم عملية نقل الأثاث معنا خطوة بخطوة؟",
        }}
        subtitle={{
          en: "A seamless, reliable 4-step relocation journey engineered to deliver zero damage, exact punctuality, and complete peace of mind.",
          ar: "منهجية عمل احترافية ومدروسة تضمن انتقال مقتنياتك من الباب إلى الباب بأعلى درجات الأمان والسرعة دون أي خدش أو مفاجآت في الأسعار.",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        
        {/* Step-by-Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all space-y-5 relative overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#002B49] text-[#F5A623] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#F5A623] uppercase tracking-wider">
                        {lang === "ar" ? `المرحلة ${st.num}` : `Step ${st.num}`}
                      </span>
                      <h2 className="text-lg sm:text-xl font-black text-slate-900">
                        {st.title[lang]}
                      </h2>
                    </div>
                  </div>
                  <span className="text-4xl font-black text-slate-100 hidden sm:block">
                    {st.num}
                  </span>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {st.desc[lang]}
                </p>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                  {st.checklist[lang].map((chk, cIdx) => (
                    <div key={cIdx} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{chk}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ready to Move CTA */}
        <div className="bg-[#002B49] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            {lang === "ar" ? "جاهز لحجز موعد نقلك؟" : "Ready to Schedule Your Move?"}
          </h3>
          <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            {lang === "ar"
              ? "تواصل معنا الآن عبر الهاتف أو الواتساب لتحصل على موعدك المفضل وعرض سعر فوري ومجاني."
              : "Contact our team now via phone or WhatsApp to lock in your moving date and get an instant quote."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:+${phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-[#D98D10] text-[#002B49] font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
              dir="ltr"
            >
              <Phone className="w-4 h-4 fill-[#002B49]" />
              <span>{lang === "ar" ? `اتصل الآن: ${phoneFormatted}` : `Call: ${phoneFormatted}`}</span>
            </a>

            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أرغب ببدء حجز موعد نقل عفش بالرياض."
                  : "Hello, I want to book a moving appointment in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{lang === "ar" ? "حجز فوري عبر واتساب" : "Book via WhatsApp"}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
